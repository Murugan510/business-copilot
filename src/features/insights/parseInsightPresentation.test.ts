import { describe, expect, it } from 'vitest'

import { runQuery } from '@/services/analytics/runQuery'
import type { InsightResponse } from '@/types/insight'

import { parseInsightPresentation } from './parseInsightPresentation'

const sampleAnalytics = runQuery('sales_overview', {})

const sampleInsight: InsightResponse = {
  intent: 'sales_overview',
  locale: 'en',
  entities: sampleAnalytics.entities,
  analytics: sampleAnalytics,
  summary:
    'Q1 closed at ₹1.2M with 36.3% of plan. Momentum improved at +10.1% from January to March.',
  mockSummary:
    'Q1 closed at ₹1.2M with 36.3% of plan. Momentum improved at +10.1% from January to March.',
  kpis: [
    {
      id: 'total_revenue',
      label: 'Total revenue',
      value: '₹1.2M',
      rawValue: 1_162_473,
      unit: 'currency',
    },
  ],
  followUpQuestions: [],
  observations: [],
  source: 'mock',
  generatedAt: '2025-01-01T00:00:00.000Z',
}

describe('parseInsightPresentation', () => {
  it('splits summary into headline and bullets', () => {
    const result = parseInsightPresentation(sampleInsight)

    expect(result.headline).toContain('Q1 closed')
    expect(result.bullets.length).toBeGreaterThan(0)
  })

  it('uses summary as headline only when observations are present', () => {
    const result = parseInsightPresentation({
      ...sampleInsight,
      observations: ['Channel mix shifted toward online.'],
    })

    expect(result.headline).toBe(sampleInsight.summary)
    expect(result.bullets).toEqual([])
  })
})
