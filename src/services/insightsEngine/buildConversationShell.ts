import { getStaticConversationalReply } from '@/services/ai/staticConversationFallback'
import { runQuery } from '@/services/analytics/runQuery'
import type { InsightLocale, InsightResponse } from '@/types/insight'

import { buildInsight } from './buildInsight'

/** Friendly conversational response — no charts; may be enhanced by Gemini async */
export function buildConversationShell(question: string, locale: InsightLocale): InsightResponse {
  const staticReply = getStaticConversationalReply(question, locale)
  const analytics = runQuery('sales_overview')
  const base = buildInsight('sales_overview', analytics, locale)

  return {
    ...base,
    mode: 'conversation',
    headline: staticReply.reply,
    bullets: staticReply.bullets,
    followUpQuestions: staticReply.suggestions,
    recommendedActions: [],
    kpis: [],
    coach: null,
    coachStatus: isGeminiPending() ? 'loading' : 'idle',
    generatedAt: new Date().toISOString(),
  }
}

function isGeminiPending(): boolean {
  return Boolean(import.meta.env.VITE_GEMINI_API_KEY?.trim())
}
