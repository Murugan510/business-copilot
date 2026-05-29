import type { AnalyticsEntities, AnalyticsIntent, AnalyticsResult } from '@/types/analytics'

import { queryChannelMix } from './queries/channelMix'
import { queryRegionalPerformance } from './queries/regionalPerformance'
import { queryRevenueDecline } from './queries/revenueDecline'
import { querySalesOverview } from './queries/salesOverview'
import { queryTopProducts } from './queries/topProducts'

export function runQuery(
  intent: AnalyticsIntent,
  entities: AnalyticsEntities = {},
): AnalyticsResult {
  switch (intent) {
    case 'sales_overview':
      return querySalesOverview(entities)
    case 'top_products':
      return queryTopProducts(entities)
    case 'regional_performance':
      return queryRegionalPerformance(entities)
    case 'revenue_decline':
      return queryRevenueDecline(entities)
    case 'channel_mix':
      return queryChannelMix(entities)
    default: {
      const exhaustive: never = intent
      return exhaustive
    }
  }
}
