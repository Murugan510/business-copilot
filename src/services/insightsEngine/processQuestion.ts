import { getLocaleStrings } from '@/features/i18n/catalogFromLocale'
import { runQuery } from '@/services/analytics/runQuery'
import { classifyIntent } from '@/services/nlp/classifyIntent'
import type { Locale } from '@/types/app'
import type { InsightResponse } from '@/types/insight'

import { buildInsight } from './buildInsight'

const BUSINESS_HINTS = [
  'sales',
  'revenue',
  'product',
  'region',
  'channel',
  'q1',
  'quarter',
  'month',
  'performance',
  'online',
  'retail',
  'partner',
  'decline',
  'target',
  'overview',
  'electronics',
  'south',
  'north',
  'east',
  'west',
  'விற்பனை',
  'வருவாய்',
  'பொருள்',
  'பிராந்தியம்',
  'சேனல்',
  'காலாண்டு',
  'மாதம்',
] as const

export class QuestionProcessingError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'QuestionProcessingError'
  }
}

function isLikelyBusinessQuestion(question: string): boolean {
  const normalized = question.toLowerCase()
  return BUSINESS_HINTS.some((hint) => normalized.includes(hint.toLowerCase()))
}

export function processQuestion(question: string, locale: Locale): InsightResponse {
  const strings = getLocaleStrings(locale)
  const trimmed = question.trim()

  if (!trimmed) {
    throw new QuestionProcessingError(strings.errors.emptyQuestion)
  }

  const classification = classifyIntent(trimmed)

  if (classification.matchedKeywords.length === 0 && !isLikelyBusinessQuestion(trimmed)) {
    throw new QuestionProcessingError(strings.errors.unsupported)
  }

  const analytics = runQuery(classification.intent, classification.entities)
  return buildInsight(classification.intent, analytics, locale)
}
