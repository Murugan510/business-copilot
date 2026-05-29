import { loadCatalog } from '@/data/loadCatalog'
import { getLocaleStrings } from '@/features/i18n/catalogFromLocale'
import type { AnalyticsIntent, AnalyticsResult } from '@/types/analytics'
import type { Locale } from '@/types/app'
import type { ChartSpec } from '@/types/chart'
import { normalizeInsightLocale } from '@/services/insightsEngine/templates'

import { filterByDateRange } from '@/services/analytics/utils'

import { baseLayout, CHART_COLORS, DEFAULT_CHART_CONFIG } from './theme'

function requireBreakdown(analytics: AnalyticsResult) {
  if (!analytics.breakdown?.length) {
    throw new Error(`Missing breakdown data for ${analytics.intent}`)
  }
  return analytics.breakdown
}

function buildDailyRevenueTrend(analytics: AnalyticsResult, locale: Locale) {
  const strings = getLocaleStrings(normalizeInsightLocale(locale))
  const { salesDaily } = loadCatalog()
  const start = analytics.entities.periodStart ?? '2025-01-01'
  const end = analytics.entities.periodEnd ?? '2025-03-31'
  const rows = filterByDateRange(salesDaily, start, end)

  const totalsByDate = new Map<string, number>()
  for (const row of rows) {
    totalsByDate.set(row.date, (totalsByDate.get(row.date) ?? 0) + row.revenue)
  }

  const points = [...totalsByDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, value]) => ({ date, value }))

  return {
    points,
    caption: strings.charts.sales_overview,
    axis: strings.charts.axis,
  }
}

function buildSalesOverviewChart(analytics: AnalyticsResult, locale: Locale): ChartSpec {
  const { points, caption, axis } = buildDailyRevenueTrend(analytics, locale)

  return {
    id: 'sales-overview-trend',
    intent: 'sales_overview',
    kind: 'line',
    caption,
    data: [
      {
        type: 'scatter',
        mode: 'lines',
        x: points.map((point) => point.date),
        y: points.map((point) => point.value),
        line: { color: CHART_COLORS[0], width: 2.5, shape: 'spline' },
        fill: 'tozeroy',
        fillcolor: 'rgba(37, 99, 235, 0.08)',
        hovertemplate: '%{x}<br>₹%{y:,.0f}<extra></extra>',
      },
    ],
    layout: baseLayout({
      height: 280,
      xaxis: { title: { text: axis.date }, type: 'date' },
      yaxis: { title: { text: axis.revenue }, tickformat: ',.0f' },
    }),
    config: DEFAULT_CHART_CONFIG,
  }
}

function buildTopProductsChart(analytics: AnalyticsResult, locale: Locale): ChartSpec {
  const strings = getLocaleStrings(normalizeInsightLocale(locale))
  const breakdown = requireBreakdown(analytics).slice(0, 5)

  return {
    id: 'top-products-bar',
    intent: 'top_products',
    kind: 'horizontalBar',
    caption: strings.charts.top_products,
    data: [
      {
        type: 'bar',
        orientation: 'h',
        y: breakdown.map((item) => item.label),
        x: breakdown.map((item) => item.value),
        marker: { color: CHART_COLORS[0] },
        hovertemplate: '%{y}<br>₹%{x:,.0f}<extra></extra>',
      },
    ],
    layout: baseLayout({
      height: 280,
      margin: { l: 120, r: 20, t: 12, b: 48 },
      xaxis: { title: { text: strings.charts.axis.revenue }, tickformat: ',.0f' },
      yaxis: { automargin: true },
    }),
    config: DEFAULT_CHART_CONFIG,
  }
}

function buildRegionalPerformanceChart(analytics: AnalyticsResult, locale: Locale): ChartSpec {
  const strings = getLocaleStrings(normalizeInsightLocale(locale))
  const breakdown = requireBreakdown(analytics)

  return {
    id: 'regional-performance-bar',
    intent: 'regional_performance',
    kind: 'bar',
    caption: strings.charts.regional_performance,
    data: [
      {
        type: 'bar',
        x: breakdown.map((item) => item.label),
        y: breakdown.map((item) => item.value),
        marker: { color: CHART_COLORS },
        hovertemplate: '%{x}<br>₹%{y:,.0f}<extra></extra>',
      },
    ],
    layout: baseLayout({
      height: 280,
      xaxis: { title: { text: strings.charts.axis.region } },
      yaxis: { title: { text: strings.charts.axis.revenue }, tickformat: ',.0f' },
    }),
    config: DEFAULT_CHART_CONFIG,
  }
}

function buildRevenueDeclineChart(analytics: AnalyticsResult, locale: Locale): ChartSpec {
  const strings = getLocaleStrings(normalizeInsightLocale(locale))
  const series = analytics.series ?? []
  const comparison = analytics.comparison

  const labels = series.map((point) => point.label)
  const values = series.map((point) => point.value)

  const caption = comparison
    ? strings.charts.revenue_declineComparison
        .replace('{{label}}', comparison.label)
        .replace('{{change}}', `${comparison.changePercent}%`)
    : strings.charts.revenue_decline

  return {
    id: 'revenue-decline-comparison',
    intent: 'revenue_decline',
    kind: 'comparison',
    caption,
    data: [
      {
        type: 'bar',
        x: labels,
        y: values,
        marker: {
          color: values.map((_, index) =>
            index === values.length - 1 ? CHART_COLORS[2] : CHART_COLORS[0],
          ),
        },
        hovertemplate: '%{x}<br>₹%{y:,.0f}<extra></extra>',
      },
    ],
    layout: baseLayout({
      height: 280,
      xaxis: { title: { text: strings.charts.axis.period } },
      yaxis: { title: { text: strings.charts.axis.revenue }, tickformat: ',.0f' },
    }),
    config: DEFAULT_CHART_CONFIG,
  }
}

function buildChannelMixChart(analytics: AnalyticsResult, locale: Locale): ChartSpec {
  const strings = getLocaleStrings(normalizeInsightLocale(locale))
  const breakdown = requireBreakdown(analytics)

  return {
    id: 'channel-mix-donut',
    intent: 'channel_mix',
    kind: 'donut',
    caption: strings.charts.channel_mix,
    data: [
      {
        type: 'pie',
        labels: breakdown.map((item) => item.label),
        values: breakdown.map((item) => item.value),
        hole: 0.55,
        marker: { colors: CHART_COLORS },
        textinfo: 'label+percent',
        textposition: 'outside',
        hovertemplate: '%{label}<br>₹%{value:,.0f}<br>%{percent}<extra></extra>',
      },
    ],
    layout: baseLayout({
      height: 300,
      showlegend: true,
      legend: { orientation: 'h', y: -0.1 },
      margin: { l: 20, r: 20, t: 12, b: 64 },
    }),
    config: DEFAULT_CHART_CONFIG,
  }
}

const CHART_BUILDERS: Record<
  AnalyticsIntent,
  (analytics: AnalyticsResult, locale: Locale) => ChartSpec
> = {
  sales_overview: buildSalesOverviewChart,
  top_products: buildTopProductsChart,
  regional_performance: buildRegionalPerformanceChart,
  revenue_decline: buildRevenueDeclineChart,
  channel_mix: buildChannelMixChart,
}

export function buildCharts(
  intent: AnalyticsIntent,
  analytics: AnalyticsResult,
  locale: Locale = 'en',
): ChartSpec[] {
  return [CHART_BUILDERS[intent](analytics, locale)]
}

export const CHART_KIND_BY_INTENT: Record<AnalyticsIntent, ChartSpec['kind']> = {
  sales_overview: 'line',
  top_products: 'horizontalBar',
  regional_performance: 'bar',
  revenue_decline: 'comparison',
  channel_mix: 'donut',
}
