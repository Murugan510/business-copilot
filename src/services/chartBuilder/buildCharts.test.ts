import { describe, expect, it } from 'vitest'

import { ANALYTICS_INTENTS } from '@/types/analytics'
import { runQuery } from '@/services/analytics/runQuery'

import { buildCharts, CHART_KIND_BY_INTENT } from './buildCharts'

describe('buildCharts', () => {
  for (const intent of ANALYTICS_INTENTS) {
    it(`builds ${CHART_KIND_BY_INTENT[intent]} chart for ${intent}`, () => {
      const analytics = runQuery(intent, {})
      const charts = buildCharts(intent, analytics)

      expect(charts).toHaveLength(1)
      expect(charts[0]?.kind).toBe(CHART_KIND_BY_INTENT[intent])
      expect(charts[0]?.intent).toBe(intent)
      expect(charts[0]?.caption.length).toBeGreaterThan(0)
      expect(charts[0]?.data.length).toBeGreaterThan(0)
    })
  }

  it('sales_overview line chart includes daily points', () => {
    const analytics = runQuery('sales_overview', {
      periodStart: '2025-01-01',
      periodEnd: '2025-03-31',
    })
    const [chart] = buildCharts('sales_overview', analytics)

    expect(chart?.kind).toBe('line')
    expect(chart?.data[0]?.type).toBe('scatter')
    expect((chart?.data[0] as { x?: string[] }).x?.length).toBeGreaterThan(30)
  })

  it('channel_mix produces donut pie trace', () => {
    const analytics = runQuery('channel_mix', {})
    const [chart] = buildCharts('channel_mix', analytics)

    expect(chart?.kind).toBe('donut')
    expect(chart?.data[0]?.type).toBe('pie')
    expect((chart?.data[0] as { hole?: number }).hole).toBeGreaterThan(0)
  })
})
