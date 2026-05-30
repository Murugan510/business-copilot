import type { InsightResponse } from './insight'

export type Locale = 'en' | 'ta' | 'hi'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  /** Assistant insight bullets shown inline in the conversation thread */
  bullets?: string[]
  /** Full insight payload for inline canvas rendering in chat */
  insight?: InsightResponse
  isError?: boolean
  timestamp: number
}

export type CurrentInsight = InsightResponse | null
