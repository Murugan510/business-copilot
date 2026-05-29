import { loadCatalog } from '@/data/loadCatalog'
import type { AnalyticsEntities, AnalyticsResult } from '@/types/analytics'

import { filterByDateRange, formatCurrency, percentChange, sumRevenue } from '../utils'

const DECLINE_WEEK_START = '2025-02-10'
const DECLINE_WEEK_END = '2025-02-16'
const PRIOR_WEEK_START = '2025-02-03'
const PRIOR_WEEK_END = '2025-02-09'

export function queryRevenueDecline(entities: AnalyticsEntities): AnalyticsResult {
  const { salesDaily } = loadCatalog()

  const priorWeek = filterByDateRange(salesDaily, PRIOR_WEEK_START, PRIOR_WEEK_END)
  const declineWeek = filterByDateRange(salesDaily, DECLINE_WEEK_START, DECLINE_WEEK_END)

  const filteredPrior = entities.regionId
    ? priorWeek.filter((row) => row.regionId === entities.regionId)
    : priorWeek
  const filteredDecline = entities.regionId
    ? declineWeek.filter((row) => row.regionId === entities.regionId)
    : declineWeek

  const scopedPrior = sumRevenue(filteredPrior)
  const scopedDecline = sumRevenue(filteredDecline)
  const scopedChange = percentChange(scopedDecline, scopedPrior)

  return {
    intent: 'revenue_decline',
    entities: {
      periodStart: DECLINE_WEEK_START,
      periodEnd: DECLINE_WEEK_END,
      regionId: entities.regionId,
    },
    summary: `Revenue fell ${Math.abs(scopedChange)}% in the week of Feb 10–16 vs the prior week (${formatCurrency(scopedPrior)} → ${formatCurrency(scopedDecline)}). The dip is visible across regions during the mid-February period.`,
    metrics: [
      {
        key: 'prior_week_revenue',
        label: 'Prior week revenue',
        value: scopedPrior,
        unit: 'currency',
      },
      {
        key: 'decline_week_revenue',
        label: 'Decline week revenue',
        value: scopedDecline,
        unit: 'currency',
      },
      {
        key: 'week_over_week_change',
        label: 'Week-over-week change',
        value: scopedChange,
        unit: 'percent',
      },
    ],
    comparison: {
      label: 'Feb 3–9 vs Feb 10–16',
      current: scopedDecline,
      previous: scopedPrior,
      changePercent: scopedChange,
    },
    series: [
      { label: 'Feb 3–9', value: scopedPrior },
      { label: 'Feb 10–16', value: scopedDecline },
    ],
    generatedAt: new Date().toISOString(),
  }
}
