import { catalog } from '@/data/loadCatalog'
import { getBriefingMetrics } from '@/services/analytics/queries'
import { attainment, percentChange } from '@/services/analytics/utils'
import type { InsightResponse } from '@/types/insight'

export function buildBusinessContext(insight?: InsightResponse): string {
  const briefing = getBriefingMetrics()
  const north = catalog.regions.find((r) => r.id === 'north')
  const south = catalog.regions.find((r) => r.id === 'south')
  const online = catalog.targets.channels.find((c) => c.channel === 'Online')
  const onlineGrowth = percentChange(online?.mar ?? 0, online?.jan ?? 0)
  const northAttainment = attainment(north?.q1Revenue ?? 0, north?.q1Target ?? 1)

  const lines = [
    `Q1 revenue: ${briefing.revenue} (${briefing.targetAchievement} of target)`,
    `Jan→Mar growth: ${briefing.growthPercent}`,
    `Top region: ${briefing.topRegion}`,
    `North region: ${northAttainment}% attainment, ${north?.growthPercent ?? 0}% growth, status ${north?.status ?? 'unknown'}`,
    `South region: ${attainment(south?.q1Revenue ?? 0, south?.q1Target ?? 1)}% attainment, ${south?.growthPercent ?? 0}% growth`,
    `Online channel Jan→Mar growth: ${onlineGrowth}%`,
    `Decline week (${catalog.targets.declineWeek.label}): ${catalog.targets.declineWeek.changePercent}% in ${catalog.targets.declineWeek.region}`,
    `Attention: ${briefing.attentionNeeded}`,
  ]

  if (insight) {
    lines.push(`User question context: ${insight.headline}`)
    insight.kpis.forEach((k) => lines.push(`KPI — ${k.label}: ${k.value}`))
    insight.bullets.forEach((b) => lines.push(`Finding: ${b}`))
  }

  return lines.join('\n')
}
