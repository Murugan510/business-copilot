import type { AnalyticsIntent, AnalyticsResult } from '@/types/analytics'
import type { InsightLocale, InsightResponse, KpiCard } from '@/types/insight'

import { getInsightCatalog } from '@/features/i18n/insightCatalog'
import { buildTemplateContext, formatKpiValue, interpolate } from './formatKpi'

function buildKpis(result: AnalyticsResult, locale: InsightLocale): KpiCard[] {
  const catalog = getInsightCatalog(locale)
  const template = catalog.intents[result.intent]

  return template.kpiKeys.map((key) => {
    const metric = result.metrics.find((m) => m.key === key)
    const label = catalog.kpiLabels[key] ?? metric?.label ?? key
    const rawValue = metric?.value ?? 0
    const unit = (metric?.unit ?? 'count') as KpiCard['unit']

    return {
      id: key,
      label,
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
  locale: InsightLocale,
): InsightResponse {
  const catalog = getInsightCatalog(locale)
  const template = catalog.intents[intent]
  const context = buildTemplateContext(analyticsResult, locale)

  return {
    intent,
    locale,
    mode: 'analytics' as const,
    entities: analyticsResult.entities,
    analytics: analyticsResult,
    headline: interpolate(template.headline, context),
    bullets: template.bullets.map((b) => interpolate(b, context)),
    kpis: buildKpis(analyticsResult, locale),
    recommendedActions: template.recommendedActions.map((action) => ({
      title: interpolate(action.title, context),
      reason: interpolate(action.reason, context),
      nextStep: interpolate(action.nextStep, context),
    })),
    followUpQuestions: catalog.followUps[intent],
    generatedAt: new Date().toISOString(),
  }
}
