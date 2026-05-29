import { runQuery } from '@/services/analytics/runQuery'
import { buildInsight } from '@/services/insightsEngine/buildInsight'
import type { AnalyticsIntent } from '@/types/analytics'
import type { InsightResponse } from '@/types/insight'

export function createMockInsight(
  intent: AnalyticsIntent = 'sales_overview',
  overrides: Partial<InsightResponse> = {},
): InsightResponse {
  const analytics = runQuery(intent, {})
  const base = buildInsight(intent, analytics, 'en')
  return { ...base, ...overrides, analytics: overrides.analytics ?? base.analytics }
}
