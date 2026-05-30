import type { InsightLocale } from '@/types/insight'

import { buildBusinessContext } from './buildBusinessContext'
import { generateGeminiJson, isGeminiConfigured } from './geminiClient'
import {
  getStaticConversationalReply,
  type ConversationalReply,
} from './staticConversationFallback'

const LOCALE_NAMES: Record<InsightLocale, string> = {
  en: 'English',
  ta: 'Tamil',
  hi: 'Hindi',
}

interface ConversationJsonShape {
  reply: string
  bullets: string[]
  suggestions: string[]
}

function buildConversationPrompt(question: string, locale: InsightLocale): string {
  const lang = LOCALE_NAMES[locale]
  const context = buildBusinessContext()
  const starters = getStaticConversationalReply(question, locale).suggestions

  return `You are Mitra, a friendly and professional AI business companion for retail/e-commerce sales managers.

Respond ONLY in ${lang}. Be warm, concise, and professional — like a trusted colleague, not a robot.

Current business snapshot (use lightly if relevant; do not dump numbers unless asked):
${context}

User message: "${question}"

If the user is greeting you, greet them back appropriately for the time of day and briefly introduce what you can help with.
If they ask for help, explain you can answer questions about sales, regions, products, risks, and coaching.
Always steer toward actionable business topics without being pushy.

Return JSON only:
{
  "reply": "1-3 sentences, friendly and professional",
  "bullets": ["optional short follow-up points, 0-3 items"],
  "suggestions": ["3 suggested questions the user could ask next — pick from or similar to: ${starters.join(' | ')}"]
}`
}

function normalizeConversationJson(
  raw: ConversationJsonShape,
  fallback: ConversationalReply,
): ConversationalReply {
  return {
    reply: raw.reply?.trim() || fallback.reply,
    bullets: Array.isArray(raw.bullets) ? raw.bullets.slice(0, 3) : fallback.bullets,
    suggestions:
      Array.isArray(raw.suggestions) && raw.suggestions.length > 0
        ? raw.suggestions.slice(0, 4)
        : fallback.suggestions,
    source: 'gemini',
  }
}

export async function fetchConversationalReply(
  question: string,
  locale: InsightLocale,
): Promise<ConversationalReply> {
  const fallback = getStaticConversationalReply(question, locale)

  if (!isGeminiConfigured()) {
    return fallback
  }

  try {
    const prompt = buildConversationPrompt(question, locale)
    const raw = await generateGeminiJson<ConversationJsonShape>(prompt)
    if (!raw) return fallback
    return normalizeConversationJson(raw, fallback)
  } catch (error) {
    console.warn('[Mitra] Conversation reply failed:', error)
    return fallback
  }
}

export { isGeminiConfigured }
