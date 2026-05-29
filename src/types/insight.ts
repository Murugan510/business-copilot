import type { AnalyticsEntities, AnalyticsIntent, AnalyticsResult } from './analytics'

export type InsightLocale = 'en' | 'ta'

export type InsightSource = 'mock' | 'gemini-enhanced'

export type KpiUnit = 'currency' | 'percent' | 'count' | 'text'

export interface KpiCard {
  id: string
  label: string
  value: string
  rawValue: number
  unit: KpiUnit
  helperText?: string
}

export interface InsightResponse {
  intent: AnalyticsIntent
  locale: InsightLocale
  entities: AnalyticsEntities
  analytics: AnalyticsResult
  summary: string
  mockSummary: string
  kpis: KpiCard[]
  followUpQuestions: string[]
  observations: string[]
  source: InsightSource
  generatedAt: string
}
