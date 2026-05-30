import type { InsightResponse } from '@/types/insight'

export function formatConversationReply(insight: InsightResponse): {
  content: string
  bullets: string[]
} {
  return {
    content: insight.headline,
    bullets: insight.bullets,
  }
}
