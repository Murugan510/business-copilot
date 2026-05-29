import { describe, expect, it } from 'vitest'

import { ANALYTICS_INTENTS } from '@/types/analytics'
import { classifyIntent } from '@/services/nlp/classifyIntent'
import { runQuery } from '@/services/analytics/runQuery'

import { buildInsight } from './buildInsight'

const INTENT_QUESTIONS = {
  sales_overview: 'Give me a Q1 sales overview',
  top_products: 'What are our top products this quarter?',
  regional_performance: 'Which region is performing best?',
  revenue_decline: 'Why did revenue decline in February?',
  channel_mix: 'How is our online channel mix trending in Q1?',
} as const

describe('buildInsight', () => {
  for (const intent of ANALYTICS_INTENTS) {
    it(`builds mock insight for ${intent} (en)`, () => {
      const analytics = runQuery(intent, {})
      const insight = buildInsight(intent, analytics, 'en')

      expect(insight.source).toBe('mock')
      expect(insight.intent).toBe(intent)
      expect(insight.locale).toBe('en')
      expect(insight.summary.length).toBeGreaterThan(10)
      expect(insight.kpis).toHaveLength(3)
      expect(insight.followUpQuestions).toHaveLength(3)
      insight.kpis.forEach((kpi) => {
        expect(kpi.value.length).toBeGreaterThan(0)
        expect(kpi.label.length).toBeGreaterThan(0)
      })
    })
  }

  it('uses Tamil templates for ta locale', () => {
    const analytics = runQuery('regional_performance', {})
    const insight = buildInsight('regional_performance', analytics, 'ta')

    expect(insight.locale).toBe('ta')
    expect(insight.summary).toMatch(/பிராந்தியம்|வருவாய்/)
    expect(insight.kpis[0]?.label).toBe('முன்னணி பிராந்திய வருவாய்')
    expect(insight.followUpQuestions[0]).toMatch(/ஆன்லைன்|சேனல்|பிராந்தியம்|பொருள்|Q1|வருவாய்/)
  })

  it('formats KPI currency values compactly', () => {
    const analytics = runQuery('sales_overview', {})
    const insight = buildInsight('sales_overview', analytics, 'en')
    const totalRevenue = insight.kpis.find((kpi) => kpi.id === 'total_revenue')

    expect(totalRevenue?.value).toMatch(/^₹\d+(\.\d+)?[KM]$/)
  })

  it('end-to-end classify → query → insight', () => {
    const question = INTENT_QUESTIONS.channel_mix
    const { intent, entities } = classifyIntent(question)
    const analytics = runQuery(intent, entities)
    const insight = buildInsight(intent, analytics, 'en')

    expect(insight.intent).toBe('channel_mix')
    expect(insight.followUpQuestions).toContain('Give me a Q1 sales overview')
  })
})
