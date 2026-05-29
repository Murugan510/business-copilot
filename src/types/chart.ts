import type { Config, Data, Layout } from 'plotly.js'

import type { AnalyticsIntent } from './analytics'

export type ChartKind = 'line' | 'bar' | 'horizontalBar' | 'comparison' | 'donut'

export interface ChartSpec {
  id: string
  intent: AnalyticsIntent
  kind: ChartKind
  caption: string
  data: Data[]
  layout: Partial<Layout>
  config?: Partial<Config>
}
