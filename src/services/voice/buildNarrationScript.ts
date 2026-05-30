import type { InsightResponse } from '@/types/insight'

/** Summary → key findings → recommended actions → coach insights for speech synthesis */
export function buildNarrationScript(insight: InsightResponse): string {
  const actionTitles = insight.recommendedActions.map((a) => a.title)
  const coachParts = insight.coach
    ? [
        insight.coach.coachSummary,
        ...insight.coach.coachingActions.slice(0, 2),
        ...insight.coach.opportunities.slice(0, 1),
      ]
    : []

  const parts = [insight.headline, ...insight.bullets, ...actionTitles, ...coachParts].filter(
    Boolean,
  )
  return parts.join('. ')
}
