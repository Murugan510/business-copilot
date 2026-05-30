export type AnalyticsIntent =
  | 'sales_overview'
  | 'top_products'
  | 'regional_performance'
  | 'revenue_decline'
  | 'attention_needed'

export interface AnalyticsEntities {
  region?: string
  product?: string
  channel?: string
  period?: string
}

export interface MetricValue {
  key: string
  label: string
  value: number
  unit: 'currency' | 'percent' | 'count' | 'text'
  changeLabel?: string
}

export interface SeriesPoint {
  label: string
  value: number
  group?: string
}

export interface BreakdownItem {
  label: string
  value: number
  rank: number
  share?: number
}

export interface ComparisonItem {
  label: string
  value: number
  priorValue: number
  changePercent: number
}

export interface AnalyticsResult {
  intent: AnalyticsIntent
  entities: AnalyticsEntities
  summary: string
  metrics: MetricValue[]
  series?: SeriesPoint[]
  breakdown?: BreakdownItem[]
  comparison?: ComparisonItem[]
}
