import { getLocaleStrings } from '@/features/i18n/catalogFromLocale'
import {
  formatCurrencyKpi,
  formatPercentKpi,
} from '@/features/i18n/formatNumber'
import type { AnalyticsResult } from '@/types/analytics'
import type { InsightLocale } from '@/types/insight'

function metricValue(result: AnalyticsResult, key: string): number {
  return result.metrics.find((metric) => metric.key === key)?.value ?? 0
}

export function buildTemplateContext(
  result: AnalyticsResult,
  locale: InsightLocale,
): Record<string, string> {
  const strings = getLocaleStrings(locale)
  const leader = result.breakdown?.[0]
  const janToMar = metricValue(result, 'jan_to_mar_change')
  const weekChange = metricValue(result, 'week_over_week_change')
  const onlineGrowth = metricValue(result, 'online_jan_to_mar')

  const momentumPositive = janToMar >= 0
  const momentumLabel = momentumPositive
    ? strings.insight.momentum.improved
    : strings.insight.momentum.softened

  const declineDirection =
    weekChange < 0 ? strings.insight.decline.fell : strings.insight.decline.rose

  return {
    totalRevenue: formatCurrencyKpi(metricValue(result, 'total_revenue'), locale),
    targetAttainment: formatPercentKpi(metricValue(result, 'target_attainment'), locale),
    janToMarChange: formatPercentKpi(janToMar, locale, { showSign: true }),
    momentumLabel,
    topProduct: leader?.label ?? strings.insight.defaults.topProduct,
    topProductRevenue: formatCurrencyKpi(metricValue(result, 'top_product_revenue'), locale),
    electronicsShare: formatPercentKpi(metricValue(result, 'electronics_share'), locale),
    catalogCoverage: formatPercentKpi(metricValue(result, 'catalog_coverage'), locale),
    leaderRegion: leader?.label ?? strings.insight.defaults.leaderRegion,
    leaderRevenue: formatCurrencyKpi(metricValue(result, 'leader_revenue'), locale),
    leaderShare: formatPercentKpi(metricValue(result, 'leader_share'), locale),
    leaderTargetAttainment: formatPercentKpi(
      metricValue(result, 'leader_target_attainment'),
      locale,
    ),
    priorWeekRevenue: formatCurrencyKpi(metricValue(result, 'prior_week_revenue'), locale),
    declineWeekRevenue: formatCurrencyKpi(metricValue(result, 'decline_week_revenue'), locale),
    weekOverWeekChange: formatPercentKpi(Math.abs(weekChange), locale),
    declineDirection,
    onlineShare: formatPercentKpi(metricValue(result, 'online_share'), locale),
    onlineGrowth: formatPercentKpi(onlineGrowth, locale, { showSign: true }),
    onlineTargetAttainment: formatPercentKpi(
      metricValue(result, 'online_target_attainment'),
      locale,
    ),
    topChannel:
      result.breakdown?.find((item) => item.rank === 1)?.label ??
      strings.insight.defaults.topChannel,
  }
}

export function interpolateTemplate(
  template: string,
  context: Record<string, string>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => context[key] ?? '')
}
