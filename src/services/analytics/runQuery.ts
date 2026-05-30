import type { AnalyticsIntent, AnalyticsResult } from '@/types/analytics'

import {
  queryAttentionNeeded,
  queryRegionalPerformance,
  queryRevenueDecline,
  querySalesOverview,
  queryTopProducts,
} from './queries'

export function runQuery(intent: AnalyticsIntent): AnalyticsResult {
  switch (intent) {
    case 'sales_overview':
      return querySalesOverview()
    case 'top_products':
      return queryTopProducts()
    case 'regional_performance':
      return queryRegionalPerformance()
    case 'revenue_decline':
      return queryRevenueDecline()
    case 'attention_needed':
      return queryAttentionNeeded()
  }
}
