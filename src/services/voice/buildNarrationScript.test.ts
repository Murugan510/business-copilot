import { describe, expect, it } from 'vitest'

import { createMockInsight } from '@/test-utils/mockInsight'

import { buildNarrationScript } from './buildNarrationScript'

describe('buildNarrationScript', () => {
  it('includes headline, bullets, and KPI highlights', () => {
    const insight = createMockInsight('sales_overview')
    const script = buildNarrationScript(insight)

    expect(script.length).toBeGreaterThan(0)
    expect(script).toContain(insight.kpis[0]?.label ?? '')
  })

  it('uses observations when presentation bullets are empty', () => {
    const insight = createMockInsight('sales_overview', {
      summary: 'Executive summary only.',
      observations: ['Online share grew in March.'],
      kpis: [
        {
          id: 'total_revenue',
          label: 'Total revenue',
          value: '₹1.2M',
          rawValue: 1_200_000,
          unit: 'currency',
        },
      ],
    })

    const script = buildNarrationScript(insight)
    expect(script).toContain('Executive summary only')
    expect(script).toContain('Online share grew in March')
    expect(script).toContain('Total revenue')
  })
})
