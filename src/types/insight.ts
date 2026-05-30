import type { AnalyticsIntent, AnalyticsResult } from './analytics'
import type { CoachEnhancement, CoachStatus } from './coach'

export type InsightLocale = 'en' | 'ta' | 'hi'

export type InsightMode = 'analytics' | 'coaching' | 'conversation'

export type KpiUnit = 'currency' | 'percent' | 'count' | 'text'

export interface KpiCard {
  id: string
  label: string
  value: string
  rawValue: number
  unit: KpiUnit
  helperText?: string
}

export interface RecommendedAction {
  title: string
  reason: string
  nextStep: string
}

export interface InsightResponse {
  mode: InsightMode
  intent: AnalyticsIntent
  locale: InsightLocale
  entities: AnalyticsResult['entities']
  analytics: AnalyticsResult
  headline: string
  bullets: string[]
  kpis: KpiCard[]
  recommendedActions: RecommendedAction[]
  followUpQuestions: string[]
  generatedAt: string
  coach?: CoachEnhancement | null
  coachStatus?: CoachStatus
}

export interface DailyBriefing {
  revenue: string
  growthPercent: string
  growthRaw: number
  targetAchievement: string
  topRegion: string
  attentionNeeded: string
  headline: string
  recommendedAction: string
  quarterId: string
  periodLabel: string
}
