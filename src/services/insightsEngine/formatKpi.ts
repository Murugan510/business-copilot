import type { AnalyticsResult } from '@/types/analytics'
import type { InsightLocale } from '@/types/insight'
import { getInsightCatalog } from '@/features/i18n/insightCatalog'
import { catalog as dataCatalog } from '@/data/loadCatalog'
import { attainment, formatCurrency, percentChange, round } from '../analytics/utils'

export interface TemplateContext {
  totalRevenue: string
  targetAttainment: string
  janToMarChange: string
  topRegion: string
  topProduct: string
  electronicsShare: string
  leaderRegion: string
  laggardRegion: string
  laggardAttainment: string
  priorWeekRevenue: string
  declineWeekRevenue: string
  weekChange: string
  declineRegion: string
  northAttainment: string
  northGrowth: string
  onlineGrowth: string
  momentum: string
}

export function buildTemplateContext(
  result: AnalyticsResult,
  locale: InsightLocale,
): TemplateContext {
  void locale
  const metric = (key: string) => result.metrics.find((m) => m.key === key)
  const north = dataCatalog.regions.find((r) => r.id === 'north')
  const online = dataCatalog.targets.channels.find((c) => c.channel === 'Online')
  const fallbackNorthAttainment = attainment(north?.q1Revenue ?? 0, north?.q1Target ?? 1)
  const fallbackOnlineGrowth = percentChange(online?.mar ?? 0, online?.jan ?? 0)

  const insightCatalog = getInsightCatalog(locale)
  const janChange = metric('jan_to_mar_change')
  const northGrowth = metric('north_growth')

  return {
    totalRevenue: formatCurrency(metric('total_revenue')?.value ?? 0),
    targetAttainment: `${metric('target_attainment')?.value ?? 0}%`,
    janToMarChange: `${janChange?.value ?? 0}%`,
    topRegion:
      metric('top_region')?.changeLabel ?? metric('leader_revenue')?.changeLabel ?? 'South',
    topProduct: result.breakdown?.[0]?.label ?? 'Electronics',
    electronicsShare: `${metric('electronics_share')?.value ?? 0}%`,
    leaderRegion: metric('leader_revenue')?.changeLabel ?? 'South',
    laggardRegion: metric('laggard_attainment')?.changeLabel ?? 'North',
    laggardAttainment: `${metric('laggard_attainment')?.value ?? 0}%`,
    priorWeekRevenue: formatCurrency(metric('prior_week_revenue')?.value ?? 0),
    declineWeekRevenue: formatCurrency(metric('decline_week_revenue')?.value ?? 0),
    weekChange: `${metric('week_over_week_change')?.value ?? 0}%`,
    declineRegion: result.entities.region ?? 'North',
    northAttainment: `${metric('north_attainment')?.value ?? fallbackNorthAttainment}%`,
    northGrowth: `${northGrowth?.value ?? north?.growthPercent ?? 0}%`,
    onlineGrowth: `${metric('online_growth')?.value ?? fallbackOnlineGrowth}%`,
    momentum:
      (janChange?.value ?? 0) >= 0
        ? insightCatalog.momentumImproved
        : insightCatalog.momentumSoftened,
  }
}

export function interpolate(template: string, context: TemplateContext): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: keyof TemplateContext) => context[key] ?? '')
}

export function formatKpiValue(value: number, unit: string, locale: InsightLocale): string {
  void locale
  if (unit === 'currency') return formatCurrency(value)
  if (unit === 'percent') return `${round(value, unit === 'percent' ? 1 : 0)}%`
  return String(value)
}
