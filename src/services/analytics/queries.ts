import { catalog } from '@/data/loadCatalog'
import type { AnalyticsResult } from '@/types/analytics'
import { attainment, formatCurrency, percentChange, round } from './utils'

export function querySalesOverview(): AnalyticsResult {
  const { targets, regions } = catalog
  const jan = targets.monthly[0]?.revenue ?? 0
  const mar = targets.monthly[2]?.revenue ?? 0
  const growth = percentChange(mar, jan)
  const topRegion = [...regions].sort((a, b) => b.q1Revenue - a.q1Revenue)[0]

  return {
    intent: 'sales_overview',
    entities: { period: 'Q1 2025' },
    summary: 'Q1 sales overview',
    metrics: [
      { key: 'total_revenue', label: 'Total revenue', value: targets.q1Revenue, unit: 'currency' },
      {
        key: 'target_attainment',
        label: 'Target attainment',
        value: attainment(targets.q1Revenue, targets.q1Total),
        unit: 'percent',
      },
      {
        key: 'jan_to_mar_change',
        label: 'Jan → Mar change',
        value: growth,
        unit: 'percent',
        changeLabel: growth >= 0 ? 'Momentum improved' : 'Momentum softened',
      },
      {
        key: 'top_region',
        label: 'Top region',
        value: topRegion?.q1Revenue ?? 0,
        unit: 'currency',
        changeLabel: topRegion?.name,
      },
    ],
    series: targets.monthly.map((m) => ({ label: m.month.slice(0, 3), value: m.revenue })),
  }
}

export function queryTopProducts(): AnalyticsResult {
  const top = catalog.products.slice(0, 5)
  const leader = top[0]

  return {
    intent: 'top_products',
    entities: { period: 'Q1 2025' },
    summary: 'Top products by revenue',
    metrics: [
      {
        key: 'top_product_revenue',
        label: 'Top product revenue',
        value: leader?.q1Revenue ?? 0,
        unit: 'currency',
        changeLabel: leader?.name,
      },
      {
        key: 'electronics_share',
        label: 'Electronics share',
        value: leader?.sharePercent ?? 0,
        unit: 'percent',
      },
      {
        key: 'catalog_coverage',
        label: 'Top 5 share of Q1',
        value: round(
          top.reduce((s, p) => s + p.sharePercent, 0),
          1,
        ),
        unit: 'percent',
      },
    ],
    breakdown: top.map((p) => ({
      label: p.name,
      value: p.q1Revenue,
      rank: p.rank,
      share: p.sharePercent,
    })),
  }
}

export function queryRegionalPerformance(): AnalyticsResult {
  const sorted = [...catalog.regions].sort((a, b) => b.q1Revenue - a.q1Revenue)
  const leader = sorted[0]
  const laggard = sorted.find((r) => r.status === 'declining') ?? sorted[sorted.length - 1]

  return {
    intent: 'regional_performance',
    entities: { period: 'Q1 2025' },
    summary: 'Regional performance comparison',
    metrics: [
      {
        key: 'leader_revenue',
        label: 'Leading region revenue',
        value: leader?.q1Revenue ?? 0,
        unit: 'currency',
        changeLabel: leader?.name,
      },
      {
        key: 'leader_share',
        label: 'Leading region share',
        value: round(((leader?.q1Revenue ?? 0) / catalog.targets.q1Revenue) * 100, 1),
        unit: 'percent',
      },
      {
        key: 'laggard_attainment',
        label: 'Lowest attainment',
        value: attainment(laggard?.q1Revenue ?? 0, laggard?.q1Target ?? 1),
        unit: 'percent',
        changeLabel: laggard?.name,
      },
    ],
    breakdown: sorted.map((r, i) => ({
      label: r.name,
      value: r.q1Revenue,
      rank: i + 1,
      share: round((r.q1Revenue / catalog.targets.q1Revenue) * 100, 1),
    })),
  }
}

export function queryRevenueDecline(): AnalyticsResult {
  const { declineWeek } = catalog.targets

  return {
    intent: 'revenue_decline',
    entities: { region: declineWeek.region, period: declineWeek.label },
    summary: 'Revenue decline analysis',
    metrics: [
      {
        key: 'prior_week_revenue',
        label: 'Prior week revenue',
        value: declineWeek.priorWeekRevenue,
        unit: 'currency',
      },
      {
        key: 'decline_week_revenue',
        label: 'Decline week revenue',
        value: declineWeek.declineWeekRevenue,
        unit: 'currency',
      },
      {
        key: 'week_over_week_change',
        label: 'Week-over-week change',
        value: declineWeek.changePercent,
        unit: 'percent',
      },
    ],
    comparison: [
      {
        label: 'Prior week',
        value: declineWeek.priorWeekRevenue,
        priorValue: declineWeek.priorWeekRevenue,
        changePercent: 0,
      },
      {
        label: declineWeek.label,
        value: declineWeek.declineWeekRevenue,
        priorValue: declineWeek.priorWeekRevenue,
        changePercent: declineWeek.changePercent,
      },
    ],
  }
}

export function queryAttentionNeeded(): AnalyticsResult {
  const north = catalog.regions.find((r) => r.id === 'north')
  const online = catalog.targets.channels.find((c) => c.channel === 'Online')
  const retail = catalog.targets.channels.find((c) => c.channel === 'Retail')
  const onlineGrowth = percentChange(online?.mar ?? 0, online?.jan ?? 0)

  return {
    intent: 'attention_needed',
    entities: { period: 'Q1 2025', region: 'North' },
    summary: 'Items needing manager attention',
    series: [
      { label: 'Jan', value: online?.jan ?? 0, group: 'Online' },
      { label: 'Feb', value: online?.feb ?? 0, group: 'Online' },
      { label: 'Mar', value: online?.mar ?? 0, group: 'Online' },
      { label: 'Jan', value: retail?.jan ?? 0, group: 'Retail' },
      { label: 'Feb', value: retail?.feb ?? 0, group: 'Retail' },
      { label: 'Mar', value: retail?.mar ?? 0, group: 'Retail' },
    ],
    metrics: [
      {
        key: 'north_attainment',
        label: 'North target attainment',
        value: attainment(north?.q1Revenue ?? 0, north?.q1Target ?? 1),
        unit: 'percent',
        changeLabel: 'Missed target',
      },
      {
        key: 'north_growth',
        label: 'North growth',
        value: north?.growthPercent ?? 0,
        unit: 'percent',
        changeLabel: 'Declining',
      },
      {
        key: 'online_growth',
        label: 'Online channel growth',
        value: onlineGrowth,
        unit: 'percent',
        changeLabel: 'Growing',
      },
      {
        key: 'decline_impact',
        label: 'Decline week drop',
        value: catalog.targets.declineWeek.changePercent,
        unit: 'percent',
        changeLabel: catalog.targets.declineWeek.label,
      },
    ],
  }
}

export function getAttentionSummary(): { headline: string; action: string } {
  const north = catalog.regions.find((r) => r.id === 'north')
  return {
    headline: `North region missed target at ${attainment(north?.q1Revenue ?? 0, north?.q1Target ?? 1)}% attainment.`,
    action: 'Review North region pipeline and recovery plan for the decline week.',
  }
}

export function getBriefingMetrics() {
  const { targets, regions } = catalog
  const jan = targets.monthly[0]?.revenue ?? 0
  const mar = targets.monthly[2]?.revenue ?? 0
  const growth = percentChange(mar, jan)
  const topRegion = [...regions].sort((a, b) => b.q1Revenue - a.q1Revenue)[0]
  const attention = getAttentionSummary()
  const { quarter } = targets

  return {
    revenue: formatCurrency(targets.q1Revenue),
    growthPercent: `${growth >= 0 ? '+' : ''}${growth}%`,
    growthRaw: growth,
    targetAchievement: `${attainment(targets.q1Revenue, targets.q1Total)}%`,
    topRegion: topRegion?.name ?? '—',
    attentionNeeded: attention.headline,
    quarterId: quarter.id,
    periodLabel: `${quarter.id} · ${quarter.periodLabel}`,
    headline:
      growth >= 0
        ? `Revenue increased ${Math.abs(growth)}% from January to March.`
        : `Revenue decreased ${Math.abs(growth)}% from January to March.`,
    recommendedAction: attention.action,
  }
}
