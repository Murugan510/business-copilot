import { describe, it } from 'vitest'

import { ANALYTICS_INTENTS } from '@/types/analytics'
import { runQuery } from '@/services/analytics/runQuery'

import { buildCharts, CHART_KIND_BY_INTENT } from './buildCharts'

describe('chart examples (documentation)', () => {
  it('prints chart mapping for all intents', () => {
    for (const intent of ANALYTICS_INTENTS) {
      const analytics = runQuery(intent, {})
      const [chart] = buildCharts(intent, analytics)
      console.log(
        JSON.stringify(
          {
            intent,
            chartKind: CHART_KIND_BY_INTENT[intent],
            caption: chart?.caption,
            traceTypes: chart?.data.map((trace) => trace.type),
          },
          null,
          2,
        ),
      )
    }
  })
})
