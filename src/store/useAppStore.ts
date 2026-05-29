import { create } from 'zustand'

import i18n from '@/features/i18n/i18n'
import { getLocaleStrings } from '@/features/i18n/catalogFromLocale'
import { tryEnhanceInsight } from '@/services/ai/enhanceInsight'
import { isGeminiConfigured } from '@/services/ai/geminiClient'
import {
  processQuestion,
  QuestionProcessingError,
} from '@/services/insightsEngine/processQuestion'
import type { ChatMessage, Locale } from '@/types/app'
import type { InsightResponse } from '@/types/insight'

import { createChatMessage } from './createChatMessage'

interface AppState {
  locale: Locale
  messages: ChatMessage[]
  draft: string
  isProcessing: boolean
  isEnhancing: boolean
  currentInsight: InsightResponse | null
  setDraft: (text: string) => void
  setLocale: (locale: Locale) => void
  sendMessage: (text?: string) => Promise<void>
  clearConversation: () => void
}

const initialState = {
  locale: 'en' as Locale,
  messages: [] as ChatMessage[],
  draft: '',
  isProcessing: false,
  isEnhancing: false,
  currentInsight: null as InsightResponse | null,
}

function processingErrorMessage(error: unknown, locale: Locale): string {
  if (error instanceof QuestionProcessingError) {
    return error.message
  }

  return getLocaleStrings(locale).errors.processing
}

function createAssistantMessage(content: string, insight?: InsightResponse): ChatMessage {
  return {
    ...createChatMessage('assistant', content),
    insight,
  }
}

function replaceLastAssistantMessage(
  messages: ChatMessage[],
  updates: { content?: string; insight?: InsightResponse },
): ChatMessage[] {
  const lastIndex = messages.length - 1
  if (lastIndex < 0 || messages[lastIndex]?.role !== 'assistant') {
    return messages
  }

  const updated = [...messages]
  const current = updated[lastIndex]
  updated[lastIndex] = {
    ...current,
    content: updates.content ?? current.content,
    insight: updates.insight ?? current.insight,
    timestamp: Date.now(),
  }
  return updated
}

export const useAppStore = create<AppState>((set, get) => ({
  ...initialState,

  setDraft: (text) => set({ draft: text }),

  setLocale: (locale) => {
    void i18n.changeLanguage(locale)
    set({ locale })
  },

  clearConversation: () =>
    set({
      messages: [],
      draft: '',
      currentInsight: null,
      isProcessing: false,
      isEnhancing: false,
    }),

  sendMessage: async (text) => {
    const state = get()
    const question = (text ?? state.draft).trim()

    if (!question || state.isProcessing || state.isEnhancing) {
      return
    }

    const userMessage = createChatMessage('user', question)

    set({
      messages: [...state.messages, userMessage],
      draft: '',
      isProcessing: true,
      isEnhancing: false,
    })

    const previousInsight = get().currentInsight
    const locale = get().locale

    try {
      const mockInsight = await Promise.resolve(processQuestion(question, locale))

      let messagesWithAssistant = [
        ...get().messages,
        createAssistantMessage(mockInsight.summary, mockInsight),
      ]

      set({
        messages: messagesWithAssistant,
        currentInsight: mockInsight,
        isProcessing: false,
        isEnhancing: isGeminiConfigured(),
      })

      if (!isGeminiConfigured()) {
        return
      }

      const enhancedInsight = await tryEnhanceInsight(
        {
          question,
          analyticsResult: mockInsight.analytics,
          locale,
          mockSummary: mockInsight.mockSummary,
          mockFollowUpQuestions: mockInsight.followUpQuestions,
        },
        mockInsight,
      )

      messagesWithAssistant = replaceLastAssistantMessage(messagesWithAssistant, {
        content: enhancedInsight.summary,
        insight: enhancedInsight,
      })

      set({
        messages: messagesWithAssistant,
        currentInsight: enhancedInsight,
        isEnhancing: false,
      })
    } catch (error) {
      const assistantMessage = createChatMessage(
        'assistant',
        processingErrorMessage(error, locale),
      )

      set({
        messages: [...get().messages, assistantMessage],
        currentInsight: previousInsight,
        isProcessing: false,
        isEnhancing: false,
      })
    }
  },
}))

export function resetAppStore(): void {
  useAppStore.setState({ ...initialState })
  void i18n.changeLanguage('en')
}
