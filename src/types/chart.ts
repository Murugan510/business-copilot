import type { Config, Data, Layout } from 'plotly.js'

export interface ChartSpec {
  id: string
  title: string
  data: Data[]
  layout: Partial<Layout>
  config?: Partial<Config>
}
