export type CoachSource = 'gemini' | 'static'

export interface CoachEnhancement {
  coachSummary: string
  possibleCauses: string[]
  coachingActions: string[]
  risks: string[]
  opportunities: string[]
  nextQuestions: string[]
  source: CoachSource
}

export type CoachStatus = 'idle' | 'loading' | 'ready' | 'unavailable'
