import { parseInsightPresentation } from '@/features/insights/parseInsightPresentation'
import type { InsightResponse } from '@/types/insight'

const MAX_KPI_HIGHLIGHTS = 3

/** Plain-text script for speech synthesis (headline, bullets, KPI highlights). */
export function buildNarrationScript(insight: InsightResponse): string {
  const { headline, bullets } = parseInsightPresentation(insight)
  const narrativeBullets = bullets.length > 0 ? bullets : insight.observations

  const kpiHighlights = insight.kpis.slice(0, MAX_KPI_HIGHLIGHTS).map((kpi) => {
    const helper = kpi.helperText ? `, ${kpi.helperText}` : ''
    return `${kpi.label}: ${kpi.value}${helper}`
  })

  const segments = [headline, ...narrativeBullets, ...kpiHighlights].filter(Boolean)
  return segments.join('. ')
}
