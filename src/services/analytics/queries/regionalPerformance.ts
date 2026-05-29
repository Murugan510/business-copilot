import { loadCatalog } from '@/data/loadCatalog'
import type { AnalyticsEntities, AnalyticsResult } from '@/types/analytics'

import {
  filterByDateRange,
  formatCurrency,
  formatPercent,
  groupBy,
  percentChange,
  toBreakdown,
} from '../utils'

const DEFAULT_START = '2025-01-01'
const DEFAULT_END = '2025-03-31'

export function queryRegionalPerformance(entities: AnalyticsEntities): AnalyticsResult {
  const { regions, salesDaily, targets } = loadCatalog()
  const start = entities.periodStart ?? DEFAULT_START
  const end = entities.periodEnd ?? DEFAULT_END

  const periodRows = filterByDateRange(salesDaily, start, end)
  const byRegion = groupBy(periodRows, (row) => row.regionId)
  const regionName = new Map(regions.map((region) => [region.id, region.name]))

  const breakdown = toBreakdown(
    byRegion,
    (regionId) => regionName.get(regionId) ?? regionId,
    (regionId) => regionId,
  )

  const leader = breakdown[0]
  const leaderTarget = targets.byRegion[leader?.id ?? 'south'] ?? 0
  const leaderAttainment = leaderTarget
    ? Number(((leader.value / leaderTarget) * 100).toFixed(1))
    : 0

  const regionFocus = entities.regionId
    ? (breakdown.find((item) => item.id === entities.regionId) ?? leader)
    : leader

  const weakest = breakdown[breakdown.length - 1]
  const spread = percentChange(leader?.value ?? 0, weakest?.value ?? 1)

  return {
    intent: 'regional_performance',
    entities: { periodStart: start, periodEnd: end, regionId: entities.regionId },
    summary: `${regionFocus?.label ?? 'South'} is the strongest region at ${formatCurrency(regionFocus?.value ?? 0)} (${leaderAttainment}% of target). The gap vs the lowest region is ${formatPercent(spread)}.`,
    metrics: [
      {
        key: 'leader_revenue',
        label: 'Leading region revenue',
        value: leader?.value ?? 0,
        unit: 'currency',
      },
      {
        key: 'leader_share',
        label: 'Leading region share',
        value: leader?.share ?? 0,
        unit: 'percent',
      },
      {
        key: 'leader_target_attainment',
        label: 'Leader target attainment',
        value: leaderAttainment,
        unit: 'percent',
      },
    ],
    breakdown,
    comparison: entities.regionId
      ? undefined
      : {
          label: 'Leader vs lowest region',
          current: leader?.value ?? 0,
          previous: weakest?.value ?? 0,
          changePercent: spread,
        },
    generatedAt: new Date().toISOString(),
  }
}
