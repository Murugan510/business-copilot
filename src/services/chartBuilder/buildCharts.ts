import type { Config, Layout } from 'plotly.js'

import type { AnalyticsIntent, AnalyticsResult } from '@/types/analytics'
import type { ChartSpec } from '@/types/chart'
import type { InsightLocale } from '@/types/insight'

import { getInsightCatalog } from '@/features/i18n/insightCatalog'

const baseLayout: Partial<Layout> = {
  paper_bgcolor: 'rgba(0,0,0,0)',
  plot_bgcolor: 'rgba(0,0,0,0)',
  margin: { l: 48, r: 16, t: 40, b: 48 },
  font: { family: 'inherit', size: 12, color: '#64748b' },
  showlegend: false,
  dragmode: false,
  xaxis: { fixedrange: true },
  yaxis: { fixedrange: true },
}

const baseConfig: Partial<Config> = {
  displayModeBar: false,
  responsive: true,
  scrollZoom: false,
  doubleClick: false,
  editable: false,
}

export function buildCharts(
  intent: AnalyticsIntent,
  analytics: AnalyticsResult,
  locale: InsightLocale,
): ChartSpec[] {
  const catalog = getInsightCatalog(locale)
  const title = catalog.chartTitles[intent]

  switch (intent) {
    case 'sales_overview':
      return [
        {
          id: 'sales-trend',
          title,
          data: [
            {
              type: 'scatter',
              mode: 'lines+markers',
              x: analytics.series?.map((p) => p.label) ?? [],
              y: analytics.series?.map((p) => p.value) ?? [],
              line: { color: '#2563eb', width: 2 },
              marker: { size: 7 },
            },
          ],
          layout: { ...baseLayout, title: { text: title, font: { size: 14 } } },
          config: baseConfig,
        },
      ]

    case 'regional_performance':
      return [
        {
          id: 'regional-bar',
          title,
          data: [
            {
              type: 'bar',
              x: analytics.breakdown?.map((b) => b.label) ?? [],
              y: analytics.breakdown?.map((b) => b.value) ?? [],
              marker: { color: '#2563eb' },
            },
          ],
          layout: { ...baseLayout, title: { text: title, font: { size: 14 } } },
          config: baseConfig,
        },
      ]

    case 'top_products':
      return [
        {
          id: 'products-hbar',
          title,
          data: [
            {
              type: 'bar',
              orientation: 'h',
              y: analytics.breakdown?.map((b) => b.label).reverse() ?? [],
              x: analytics.breakdown?.map((b) => b.value).reverse() ?? [],
              marker: { color: '#0ea5e9' },
            },
          ],
          layout: {
            ...baseLayout,
            title: { text: title, font: { size: 14 } },
            margin: { l: 120, r: 16, t: 40, b: 48 },
          },
          config: baseConfig,
        },
      ]

    case 'revenue_decline':
      return [
        {
          id: 'decline-compare',
          title,
          data: [
            {
              type: 'bar',
              x: analytics.comparison?.map((c) => c.label) ?? [],
              y: analytics.comparison?.map((c) => c.value) ?? [],
              marker: { color: ['#94a3b8', '#ef4444'] },
            },
          ],
          layout: { ...baseLayout, title: { text: title, font: { size: 14 } } },
          config: baseConfig,
        },
      ]

    case 'attention_needed': {
      const months = ['Jan', 'Feb', 'Mar']
      const online = analytics.series?.filter((p) => p.group === 'Online') ?? []
      const retail = analytics.series?.filter((p) => p.group === 'Retail') ?? []

      return [
        {
          id: 'channel-momentum',
          title,
          data: [
            {
              type: 'scatter',
              mode: 'lines+markers',
              name: 'Online',
              x: months,
              y: online.map((p) => p.value),
              line: { color: '#059669', width: 2 },
              marker: { size: 7 },
            },
            {
              type: 'scatter',
              mode: 'lines+markers',
              name: 'Retail',
              x: months,
              y: retail.map((p) => p.value),
              line: { color: '#64748b', width: 2 },
              marker: { size: 7 },
            },
          ],
          layout: {
            ...baseLayout,
            title: { text: title, font: { size: 14 } },
            showlegend: true,
          },
          config: baseConfig,
        },
      ]
    }
  }
}
