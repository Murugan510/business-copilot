import type { InsightLocale } from '@/types/insight'

import { catalog } from '@/data/loadCatalog'
import { attainment, percentChange } from '@/services/analytics/utils'

export type AttentionSeverity = 'critical' | 'warning' | 'positive'

export interface AttentionSignal {
  id: string
  severity: AttentionSeverity
}

export function getAttentionSignalIds(): AttentionSignal[] {
  return [
    { id: 'north_missed_target', severity: 'critical' },
    { id: 'electronics_declined', severity: 'warning' },
    { id: 'online_growing', severity: 'positive' },
  ]
}

export function getAttentionQuestionId(signalId: string): string {
  return signalId
}

/** Context values for localized attention copy */
export function getAttentionContext(locale: InsightLocale) {
  void locale
  const north = catalog.regions.find((r) => r.id === 'north')
  const online = catalog.targets.channels.find((c) => c.channel === 'Online')
  const onlineGrowth = percentChange(online?.mar ?? 0, online?.jan ?? 0)
  const northAttainment = attainment(north?.q1Revenue ?? 0, north?.q1Target ?? 1)

  return {
    northAttainment: `${northAttainment}%`,
    onlineGrowth: `${onlineGrowth >= 0 ? '+' : ''}${onlineGrowth}%`,
    declinePercent: `${catalog.targets.declineWeek.changePercent}%`,
  }
}
