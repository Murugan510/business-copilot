import { create } from 'zustand'

import i18n from '@/features/i18n/i18n'
import { getLocaleStrings } from '@/features/i18n/localeStrings'
import { normalizeLocale } from '@/features/i18n/insightCatalog'
import { fetchCoachEnhancement } from '@/services/ai/coachService'
import { fetchConversationalReply } from '@/services/ai/conversationService'
import { formatConversationReply } from '@/services/insightsEngine/formatConversationReply'
import {
  processUserQuestion,
  QuestionProcessingError,
} from '@/services/insightsEngine/processUserQuestion'
import type { ChatMessage, Locale } from '@/types/app'
import type { InsightResponse } from '@/types/insight'

import { applyCoachToInsight, applyConversationToInsight } from './coachPatch'

const PROCESSING_DELAY_MS = 450

function createMessage(
  role: ChatMessage['role'],
  content: string,
  options?: { bullets?: string[]; insight?: InsightResponse; isError?: boolean },
): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    bullets: options?.bullets,
    insight: options?.insight,
    isError: options?.isError,
    timestamp: Date.now(),
  }
}

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function patchMessageInsight(messageId: string, patch: Partial<InsightResponse>) {
  return (state: { messages: ChatMessage[] }) => ({
    messages: state.messages.map((m) =>
      m.id === messageId && m.insight ? { ...m, insight: { ...m.insight, ...patch } } : m,
    ),
  })
}

function commitInsightUpdate(messageId: string, insight: InsightResponse, generatedAt: string) {
  useAppStore.setState((state) => ({
    messages: state.messages.map((m) =>
      m.id === messageId
        ? {
            ...m,
            content: insight.headline,
            bullets: insight.bullets,
            insight,
          }
        : m,
    ),
    currentInsight:
      state.currentInsight?.generatedAt === generatedAt ? insight : state.currentInsight,
  }))
}

async function loadInsightEnrichment(
  messageId: string,
  question: string,
  locale: Locale,
  insight: InsightResponse,
) {
  if (insight.mode === 'conversation') {
    const reply = await fetchConversationalReply(question, locale)
    const updated = applyConversationToInsight(insight, reply)
    commitInsightUpdate(messageId, updated, insight.generatedAt)
    return
  }

  const coach = await fetchCoachEnhancement(question, locale, insight)
  const updated = applyCoachToInsight(insight, coach)
  commitInsightUpdate(messageId, updated, insight.generatedAt)
}

interface AppState {
  locale: Locale
  messages: ChatMessage[]
  currentInsight: InsightResponse | null
  isProcessing: boolean
  draft: string
  pendingQuestion: string | null
  setLocale: (locale: Locale) => void
  setDraft: (text: string) => void
  queueQuestion: (question: string) => void
  sendMessage: (text?: string) => Promise<void>
  clearConversation: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  locale: 'en',
  messages: [],
  currentInsight: null,
  isProcessing: false,
  draft: '',
  pendingQuestion: null,

  setLocale: (locale) => {
    void i18n.changeLanguage(locale)
    set({ locale })
  },

  setDraft: (draft) => set({ draft }),

  queueQuestion: (question) => set({ pendingQuestion: question.trim() }),

  clearConversation: () =>
    set({
      messages: [],
      currentInsight: null,
      draft: '',
      isProcessing: false,
      pendingQuestion: null,
    }),

  sendMessage: async (text) => {
    const state = get()
    const question = (text ?? state.draft).trim()
    if (!question || state.isProcessing) return

    const locale = normalizeLocale(get().locale)
    const userMessage = createMessage('user', question)

    set({
      messages: [...state.messages, userMessage],
      draft: '',
      isProcessing: true,
      pendingQuestion: null,
    })

    const previousInsight = get().currentInsight

    try {
      void i18n.changeLanguage(locale)
      await delay(PROCESSING_DELAY_MS)

      const result = processUserQuestion(question, locale)
      let insight = result.insight

      if (result.mode === 'conversation') {
        insight = { ...insight, coachStatus: insight.coachStatus ?? 'loading' }
      } else {
        insight = { ...insight, coachStatus: 'loading' }
      }

      const reply = formatConversationReply(insight)
      const assistantMessage = createMessage('assistant', reply.content, {
        bullets: reply.bullets,
        insight,
      })

      set({
        messages: [...get().messages, assistantMessage],
        currentInsight: insight,
        isProcessing: false,
      })

      void loadInsightEnrichment(assistantMessage.id, question, locale, insight).catch(() => {
        useAppStore.setState(
          patchMessageInsight(assistantMessage.id, {
            coachStatus: insight.mode === 'conversation' ? 'idle' : 'unavailable',
          }),
        )
      })
    } catch (error) {
      const message =
        error instanceof QuestionProcessingError
          ? error.message
          : getLocaleStrings(locale).errors.processing

      set({
        messages: [...get().messages, createMessage('assistant', message, { isError: true })],
        currentInsight: previousInsight,
        isProcessing: false,
      })
    }
  },
}))
