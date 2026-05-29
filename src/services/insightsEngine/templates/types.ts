import type { AnalyticsIntent } from '@/types/analytics'

export interface KpiTemplateSpec {
  metricKey: string
  labelKey: string
}

export interface IntentInsightTemplate {
  summary: string
  kpiSpecs: KpiTemplateSpec[]
}

export interface LocaleInsightCatalog {
  locale: 'en' | 'ta'
  kpiLabels: Record<string, string>
  intents: Record<AnalyticsIntent, IntentInsightTemplate>
  followUps: Record<AnalyticsIntent, string[]>
}
