import i18n from './i18n'
import { normalizeLocale as normalizeActiveLocale } from './localeConfig'
import type { AnalyticsIntent } from '@/types/analytics'
import type { InsightLocale } from '@/types/insight'

export interface ActionTemplate {
  title: string
  reason: string
  nextStep: string
}

interface IntentTemplate {
  headline: string
  bullets: string[]
  kpiKeys: string[]
  recommendedActions: ActionTemplate[]
}

export interface InsightCatalog {
  momentumImproved: string
  momentumSoftened: string
  kpiLabels: Record<string, string>
  chartTitles: Record<AnalyticsIntent, string>
  intents: Record<AnalyticsIntent, IntentTemplate>
  followUps: Record<AnalyticsIntent, string[]>
}

export function getInsightCatalog(locale: InsightLocale): InsightCatalog {
  return i18n.t('insightCatalog', { returnObjects: true, lng: locale }) as InsightCatalog
}

export function normalizeLocale(locale: string): InsightLocale {
  return normalizeActiveLocale(locale)
}
