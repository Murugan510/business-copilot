import type { InsightLocale } from '@/types/insight'

import { getBriefingMetrics } from '../analytics/queries'
import type { DailyBriefing } from '@/types/insight'

export function getDailyBriefing(locale: InsightLocale): DailyBriefing {
  const metrics = getBriefingMetrics()
  // Tamil translations applied via i18n in UI layer; data values stay consistent
  void locale
  return metrics
}
