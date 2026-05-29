import { loadCatalog } from '@/data/loadCatalog'
import type { AnalyticsEntities, AnalyticsResult } from '@/types/analytics'

import {
  filterByDateRange,
  formatCurrency,
  formatPercent,
  percentChange,
  sumRevenue,
} from '../utils'

const DEFAULT_START = '2025-01-01'
const DEFAULT_END = '2025-03-31'

export function querySalesOverview(entities: AnalyticsEntities): AnalyticsResult {
  const { salesDaily, targets } = loadCatalog()
  const start = entities.periodStart ?? DEFAULT_START
  const end = entities.periodEnd ?? DEFAULT_END

  const periodRows = filterByDateRange(salesDaily, start, end)
  const totalRevenue = sumRevenue(periodRows)
  const attainment = Number(((totalRevenue / targets.totalRevenue) * 100).toFixed(1))

  const janRevenue = sumRevenue(filterByDateRange(salesDaily, '2025-01-01', '2025-01-31'))
  const marRevenue = sumRevenue(filterByDateRange(salesDaily, '2025-03-01', '2025-03-31'))
  const janToMarChange = percentChange(marRevenue, janRevenue)

  return {
    intent: 'sales_overview',
    entities: { periodStart: start, periodEnd: end },
    summary: `Q1 sales reached ${formatCurrency(totalRevenue)} (${attainment}% of target). Revenue ${janToMarChange >= 0 ? 'grew' : 'fell'} ${formatPercent(Math.abs(janToMarChange))} from January to March.`,
    metrics: [
      {
        key: 'total_revenue',
        label: 'Total revenue',
        value: totalRevenue,
        unit: 'currency',
      },
      {
        key: 'target_attainment',
        label: 'Target attainment',
        value: attainment,
        unit: 'percent',
        changeLabel: `Target ${formatCurrency(targets.totalRevenue)}`,
      },
      {
        key: 'jan_to_mar_change',
        label: 'Jan → Mar change',
        value: janToMarChange,
        unit: 'percent',
      },
    ],
    series: [
      { label: 'Jan', value: janRevenue },
      {
        label: 'Feb',
        value: sumRevenue(filterByDateRange(salesDaily, '2025-02-01', '2025-02-28')),
      },
      { label: 'Mar', value: marRevenue },
    ],
    generatedAt: new Date().toISOString(),
  }
}
