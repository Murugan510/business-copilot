import { getLocaleStrings } from '@/features/i18n/localeStrings'
import { classifyIntent } from '@/services/nlp/classifyIntent'
import { runQuery } from '@/services/analytics/runQuery'
import type { InsightLocale } from '@/types/insight'

import { buildInsight } from './buildInsight'

export class QuestionProcessingError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'QuestionProcessingError'
  }
}

export function processQuestion(question: string, locale: InsightLocale) {
  const trimmed = question.trim()
  if (!trimmed) {
    throw new QuestionProcessingError(getLocaleStrings(locale).errors.emptyQuestion)
  }

  const intent = classifyIntent(trimmed)
  if (!intent) {
    throw new QuestionProcessingError(getLocaleStrings(locale).errors.unsupported)
  }

  const analytics = runQuery(intent)
  return buildInsight(intent, analytics, locale)
}
