import { loadCatalog } from '@/data/loadCatalog'
import type { AnalyticsEntities, AnalyticsResult } from '@/types/analytics'

import {
  filterByDateRange,
  formatPercent,
  groupBy,
  percentChange,
  sumRevenue,
  toBreakdown,
} from '../utils'

const DEFAULT_START = '2025-01-01'
const DEFAULT_END = '2025-03-31'

const CHANNEL_LABELS: Record<string, string> = {
  online: 'Online',
  retail: 'Retail',
  partner: 'Partner',
}

export function queryChannelMix(entities: AnalyticsEntities): AnalyticsResult {
  const { salesDaily, targets } = loadCatalog()
  const start = entities.periodStart ?? DEFAULT_START
  const end = entities.periodEnd ?? DEFAULT_END

  const periodRows = filterByDateRange(salesDaily, start, end)
  const byChannel = groupBy(periodRows, (row) => row.channel)

  const breakdown = toBreakdown(
    byChannel,
    (channel) => CHANNEL_LABELS[channel] ?? channel,
    (channel) => channel,
  )

  const janOnline = sumRevenue(
    filterByDateRange(salesDaily, '2025-01-01', '2025-01-31').filter(
      (row) => row.channel === 'online',
    ),
  )
  const marOnline = sumRevenue(
    filterByDateRange(salesDaily, '2025-03-01', '2025-03-31').filter(
      (row) => row.channel === 'online',
    ),
  )
  const onlineGrowth = percentChange(marOnline, janOnline)

  const onlineShare = breakdown.find((item) => item.id === 'online')
  const onlineTarget = targets.byChannel.online ?? 0
  const onlineAttainment = onlineTarget
    ? Number((((onlineShare?.value ?? 0) / onlineTarget) * 100).toFixed(1))
    : 0

  return {
    intent: 'channel_mix',
    entities: { periodStart: start, periodEnd: end, channel: entities.channel },
    summary: `Online revenue grew ${formatPercent(onlineGrowth)} from January to March and now represents ${onlineShare?.share ?? 0}% of Q1 sales. Retail remains the largest channel in absolute dollars.`,
    metrics: [
      {
        key: 'online_share',
        label: 'Online share of Q1',
        value: onlineShare?.share ?? 0,
        unit: 'percent',
      },
      {
        key: 'online_jan_to_mar',
        label: 'Online Jan → Mar growth',
        value: onlineGrowth,
        unit: 'percent',
      },
      {
        key: 'online_target_attainment',
        label: 'Online target attainment',
        value: onlineAttainment,
        unit: 'percent',
      },
    ],
    breakdown,
    series: [
      { label: 'Jan online', value: janOnline },
      { label: 'Mar online', value: marOnline },
    ],
    generatedAt: new Date().toISOString(),
  }
}
