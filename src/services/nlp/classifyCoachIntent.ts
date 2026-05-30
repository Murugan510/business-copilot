/** Coaching / advice questions — not pure analytics lookups */

const COACH_KEYWORDS = [
  'how can i improve',
  'how to improve',
  'what should i focus',
  'focus this week',
  'biggest risks',
  'what are the risks',
  'prepare for',
  'review meeting',
  'sales review',
  'team discuss',
  'ask my team',
  'recovery plan',
  'create recovery',
  'coach me',
  'suggest actions',
  'suggestions for',
  'what else should',
  'what should i be thinking',
  'advice',
  'recommendations for',
  'help me',
  'what should we do',
  'action plan',
  'improve sales',
  'improve business',
  'बिक्री में सुधार',
  'ध्यान देना चाहिए',
  'जोखिम',
  'समीक्षा',
  'टीम',
  'सुझाव',
  'सुधार',
  'மேம்படுத்த',
  'கவனம் செலுத்த',
  'அபாய',
  'review meeting',
  'குழு',
  'பரிந்துரை',
]

export function isCoachQuestion(question: string): boolean {
  const normalized = question.toLowerCase().trim()
  return COACH_KEYWORDS.some((k) => normalized.includes(k.toLowerCase()))
}

/** Coach-only when explicit coaching phrasing and not a simple data lookup */
export function shouldUseCoachOnly(question: string, hasAnalyticsIntent: boolean): boolean {
  if (!isCoachQuestion(question)) return false
  if (!hasAnalyticsIntent) return true

  const normalized = question.toLowerCase()
  const explicitCoach =
    normalized.includes('improve') ||
    normalized.includes('coach') ||
    normalized.includes('risk') ||
    normalized.includes('review meeting') ||
    normalized.includes('recovery plan') ||
    normalized.includes('team') ||
    normalized.includes('focus this week') ||
    normalized.includes('suggest') ||
    normalized.includes('advice') ||
    normalized.includes('सुझाव') ||
    normalized.includes('सुधार') ||
    normalized.includes('பரிந்துரை')

  return explicitCoach
}
