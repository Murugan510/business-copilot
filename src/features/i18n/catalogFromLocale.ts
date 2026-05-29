import type { AnalyticsIntent } from '@/types/analytics'
import type { InsightLocale } from '@/types/insight'

import en from './locales/en.json'
import ta from './locales/ta.json'
import type { IntentInsightTemplate, KpiTemplateSpec, LocaleInsightCatalog } from '@/services/insightsEngine/templates/types'

type LocaleFile = typeof en

const LOCALE_FILES: Record<InsightLocale, LocaleFile> = {
  en,
  ta,
}

const INTENT_KPI_SPECS: Record<AnalyticsIntent, KpiTemplateSpec[]> = {
  sales_overview: [
    { metricKey: 'total_revenue', labelKey: 'total_revenue' },
    { metricKey: 'target_attainment', labelKey: 'target_attainment' },
    { metricKey: 'jan_to_mar_change', labelKey: 'jan_to_mar_change' },
  ],
  top_products: [
    { metricKey: 'top_product_revenue', labelKey: 'top_product_revenue' },
    { metricKey: 'electronics_share', labelKey: 'electronics_share' },
    { metricKey: 'catalog_coverage', labelKey: 'catalog_coverage' },
  ],
  regional_performance: [
    { metricKey: 'leader_revenue', labelKey: 'leader_revenue' },
    { metricKey: 'leader_share', labelKey: 'leader_share' },
    { metricKey: 'leader_target_attainment', labelKey: 'leader_target_attainment' },
  ],
  revenue_decline: [
    { metricKey: 'prior_week_revenue', labelKey: 'prior_week_revenue' },
    { metricKey: 'decline_week_revenue', labelKey: 'decline_week_revenue' },
    { metricKey: 'week_over_week_change', labelKey: 'week_over_week_change' },
  ],
  channel_mix: [
    { metricKey: 'online_share', labelKey: 'online_share' },
    { metricKey: 'online_jan_to_mar', labelKey: 'online_jan_to_mar' },
    { metricKey: 'online_target_attainment', labelKey: 'online_target_attainment' },
  ],
}

const INTENTS: AnalyticsIntent[] = [
  'sales_overview',
  'top_products',
  'regional_performance',
  'revenue_decline',
  'channel_mix',
]

export function buildInsightCatalog(locale: InsightLocale): LocaleInsightCatalog {
  const file = LOCALE_FILES[locale]
  const kpiLabels = file.insight.kpi as Record<string, string>

  const intents = INTENTS.reduce(
    (acc, intent) => {
      const template = file.insight.templates[intent as keyof typeof file.insight.templates]
      acc[intent] = {
        summary: template.summary,
        kpiSpecs: INTENT_KPI_SPECS[intent],
      }
      return acc
    },
    {} as Record<AnalyticsIntent, IntentInsightTemplate>,
  )

  const followUps = INTENTS.reduce(
    (acc, intent) => {
      acc[intent] = [...file.insight.followUps[intent as keyof typeof file.insight.followUps]]
      return acc
    },
    {} as Record<AnalyticsIntent, string[]>,
  )

  return {
    locale,
    kpiLabels,
    intents,
    followUps,
  }
}

export function getLocaleStrings(locale: InsightLocale): LocaleFile {
  return LOCALE_FILES[locale]
}
