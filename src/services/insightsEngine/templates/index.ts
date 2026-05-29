import { buildInsightCatalog } from '@/features/i18n/catalogFromLocale'
import type { InsightLocale } from '@/types/insight'

import type { LocaleInsightCatalog } from './types'

export function normalizeInsightLocale(locale: string): InsightLocale {
  return locale === 'ta' ? 'ta' : 'en'
}

export function getInsightCatalog(locale: string): LocaleInsightCatalog {
  return buildInsightCatalog(normalizeInsightLocale(locale))
}

export type { IntentInsightTemplate, KpiTemplateSpec, LocaleInsightCatalog } from './types'
