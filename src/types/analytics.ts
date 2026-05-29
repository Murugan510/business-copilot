export const ANALYTICS_INTENTS = [
  'sales_overview',
  'top_products',
  'regional_performance',
  'revenue_decline',
  'channel_mix',
] as const

export type AnalyticsIntent = (typeof ANALYTICS_INTENTS)[number]

export interface AnalyticsEntities {
  regionId?: string
  channel?: string
  category?: string
  periodStart?: string
  periodEnd?: string
}

export interface IntentClassification {
  intent: AnalyticsIntent
  entities: AnalyticsEntities
  matchedKeywords: string[]
}

export type MetricUnit = 'currency' | 'percent' | 'count'

export interface AnalyticsMetric {
  key: string
  label: string
  value: number
  unit?: MetricUnit
  change?: number
  changeLabel?: string
}

export interface AnalyticsSeriesPoint {
  label: string
  value: number
}

export interface AnalyticsBreakdownItem {
  id: string
  label: string
  value: number
  share?: number
  rank?: number
}

export interface AnalyticsComparison {
  label: string
  current: number
  previous: number
  changePercent: number
}

export interface AnalyticsResult {
  intent: AnalyticsIntent
  entities: AnalyticsEntities
  summary: string
  metrics: AnalyticsMetric[]
  series?: AnalyticsSeriesPoint[]
  breakdown?: AnalyticsBreakdownItem[]
  comparison?: AnalyticsComparison
  generatedAt: string
}
