import type { ConversationalReply } from '@/services/ai/staticConversationFallback'
import type { CoachEnhancement } from '@/types/coach'
import type { InsightResponse } from '@/types/insight'

export function applyCoachToInsight(
  insight: InsightResponse,
  coach: CoachEnhancement,
): InsightResponse {
  if (insight.mode === 'coaching') {
    return {
      ...insight,
      headline: coach.coachSummary,
      bullets: coach.possibleCauses.slice(0, 3),
      followUpQuestions: coach.nextQuestions,
      coach,
      coachStatus: 'ready',
    }
  }
  return { ...insight, coach, coachStatus: 'ready' }
}

export function applyConversationToInsight(
  insight: InsightResponse,
  reply: ConversationalReply,
): InsightResponse {
  return {
    ...insight,
    headline: reply.reply,
    bullets: reply.bullets,
    followUpQuestions: reply.suggestions,
    coachStatus: 'idle',
  }
}
