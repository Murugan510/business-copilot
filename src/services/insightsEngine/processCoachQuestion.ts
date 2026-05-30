import { runQuery } from '@/services/analytics/runQuery'
import { getStaticCoachHeadline } from '@/services/ai/staticCoachFallback'
import type { InsightLocale, InsightResponse } from '@/types/insight'

import { buildInsight } from './buildInsight'

/** Coaching-only response: minimal analytics anchor + coach content filled async */
export function buildCoachInsightShell(question: string, locale: InsightLocale): InsightResponse {
  const analytics = runQuery('attention_needed')
  const base = buildInsight('attention_needed', analytics, locale)

  return {
    ...base,
    mode: 'coaching',
    headline: getStaticCoachHeadline(locale),
    bullets: [question],
    followUpQuestions: base.followUpQuestions,
    coach: null,
    coachStatus: 'loading',
    generatedAt: new Date().toISOString(),
  }
}
