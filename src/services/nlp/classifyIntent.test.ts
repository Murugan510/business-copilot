import { describe, expect, it } from 'vitest'

import { classifyIntent } from './classifyIntent'

describe('classifyIntent', () => {
  it('classifies sales overview questions', () => {
    const result = classifyIntent('Give me a Q1 sales overview')
    expect(result.intent).toBe('sales_overview')
    expect(result.entities.periodStart).toBe('2025-01-01')
    expect(result.entities.periodEnd).toBe('2025-03-31')
  })

  it('classifies top products before generic overview keywords', () => {
    const result = classifyIntent('What are our top products this quarter?')
    expect(result.intent).toBe('top_products')
  })

  it('classifies regional performance', () => {
    const result = classifyIntent('Show regional performance for the south region')
    expect(result.intent).toBe('regional_performance')
    expect(result.entities.regionId).toBe('south')
  })

  it('classifies revenue decline', () => {
    const result = classifyIntent('Why did revenue decline in February?')
    expect(result.intent).toBe('revenue_decline')
    expect(result.matchedKeywords).toContain('decline')
  })

  it('classifies channel mix', () => {
    const result = classifyIntent('What is our online channel mix?')
    expect(result.intent).toBe('channel_mix')
    expect(result.entities.channel).toBe('online')
  })
})
