import { getLocaleStrings } from '@/features/i18n/localeStrings'
import { shouldUseCoachOnly } from '@/services/nlp/classifyCoachIntent'
import { classifyIntent } from '@/services/nlp/classifyIntent'
import type { InsightLocale, InsightResponse } from '@/types/insight'

import { buildConversationShell } from './buildConversationShell'
import { buildCoachInsightShell } from './processCoachQuestion'
import { processQuestion } from './processQuestion'
import { QuestionProcessingError } from './processQuestion'

export type ProcessResult =
  | { mode: 'analytics'; insight: InsightResponse }
  | { mode: 'coaching'; insight: InsightResponse }
  | { mode: 'conversation'; insight: InsightResponse }

export { QuestionProcessingError } from './processQuestion'

export function processUserQuestion(question: string, locale: InsightLocale): ProcessResult {
  const trimmed = question.trim()
  if (!trimmed) {
    throw new QuestionProcessingError(getLocaleStrings(locale).errors.emptyQuestion)
  }

  const analyticsIntent = classifyIntent(trimmed)

  if (shouldUseCoachOnly(trimmed, Boolean(analyticsIntent))) {
    return {
      mode: 'coaching',
      insight: buildCoachInsightShell(trimmed, locale),
    }
  }

  if (analyticsIntent) {
    return {
      mode: 'analytics',
      insight: processQuestion(trimmed, locale),
    }
  }

  if (shouldUseCoachOnly(trimmed, false)) {
    return {
      mode: 'coaching',
      insight: buildCoachInsightShell(trimmed, locale),
    }
  }

  // Greetings, small talk, and anything else → friendly conversational reply (Gemini or static)
  return {
    mode: 'conversation',
    insight: buildConversationShell(trimmed, locale),
  }
}
