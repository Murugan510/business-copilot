import { describe, it } from 'vitest'

import { runQuery } from '@/services/analytics/runQuery'
import { ANALYTICS_INTENTS } from '@/types/analytics'

import { buildInsight } from './buildInsight'

describe('insight examples (documentation)', () => {
  it('prints sample InsightResponse for all intents', () => {
    for (const intent of ANALYTICS_INTENTS) {
      const analytics = runQuery(intent, {})
      const insight = buildInsight(intent, analytics, 'en')
      console.log(JSON.stringify({ intent, insight }, null, 2))
    }
  })
})
