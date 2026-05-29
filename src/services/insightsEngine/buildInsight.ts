import type { AnalyticsIntent, AnalyticsResult } from '@/types/analytics'
import type { InsightLocale, InsightResponse, KpiCard } from '@/types/insight'

import { formatKpiValue, toKpiUnit } from './formatKpi'
import { buildTemplateContext, interpolateTemplate } from './templateContext'
import { getInsightCatalog, normalizeInsightLocale } from './templates'

function buildKpiCards(result: AnalyticsResult, locale: InsightLocale): KpiCard[] {
  const catalog = getInsightCatalog(locale)
  const template = catalog.intents[result.intent]

  return template.kpiSpecs.map((spec) => {
    const metric = result.metrics.find((item) => item.key === spec.metricKey)
    const rawValue = metric?.value ?? 0
    const unit = toKpiUnit(metric?.unit)

    return {
      id: spec.metricKey,
      label: catalog.kpiLabels[spec.labelKey] ?? metric?.label ?? spec.labelKey,
      value: formatKpiValue(rawValue, unit, locale),
      rawValue,
      unit,
      helperText: metric?.changeLabel,
    }
  })
}

export function buildInsight(
  intent: AnalyticsIntent,
  analyticsResult: AnalyticsResult,
  locale: string,
): InsightResponse {
  const resolvedLocale = normalizeInsightLocale(locale)
  const catalog = getInsightCatalog(resolvedLocale)
  const template = catalog.intents[intent]
  const context = buildTemplateContext(analyticsResult, resolvedLocale)

  if (intent === 'channel_mix') {
    const topChannel = analyticsResult.breakdown?.find((item) => item.rank === 1)
    context.topChannel = topChannel?.label ?? context.topChannel
  }

  return {
    intent,
    locale: resolvedLocale,
    entities: analyticsResult.entities,
    analytics: analyticsResult,
    summary: interpolateTemplate(template.summary, context),
    mockSummary: interpolateTemplate(template.summary, context),
    kpis: buildKpiCards(analyticsResult, resolvedLocale),
    followUpQuestions: catalog.followUps[intent],
    observations: [],
    source: 'mock',
    generatedAt: new Date().toISOString(),
  }
}
