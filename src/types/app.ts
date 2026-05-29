export type Locale = 'en' | 'ta'

import type { InsightResponse } from './insight'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  /** Full insight payload for inline charts/KPIs in the conversation thread. */
  insight?: InsightResponse
}
