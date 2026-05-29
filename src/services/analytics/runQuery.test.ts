import { describe, expect, it } from 'vitest'

import { classifyIntent } from '@/services/nlp/classifyIntent'

import { runQuery } from './runQuery'
import { sumRevenue } from './utils'
import { loadCatalog } from '@/data/loadCatalog'

describe('runQuery', () => {
  const catalog = loadCatalog()

  it('sales_overview returns Q1 totals and monthly series', () => {
    const result = runQuery('sales_overview', {
      periodStart: '2025-01-01',
      periodEnd: '2025-03-31',
    })

    const expected = sumRevenue(catalog.salesDaily)
    expect(result.intent).toBe('sales_overview')
    expect(result.metrics[0]?.value).toBe(expected)
    expect(result.series).toHaveLength(3)
    expect(result.metrics[0]?.value).toBeGreaterThan(1_000_000)
    expect(result.metrics[1]?.value).toBeGreaterThan(0)
  })

  it('top_products ranks electronics first', () => {
    const result = runQuery('top_products', {
      periodStart: '2025-01-01',
      periodEnd: '2025-03-31',
    })

    const topId = result.breakdown?.[0]?.id
    const topProduct = catalog.products.find((product) => product.id === topId)
    expect(result.intent).toBe('top_products')
    expect(topProduct?.category).toBe('electronics')
    expect((result.metrics[1]?.value ?? 0) > 50).toBe(true)
  })

  it('regional_performance shows south as the leader', () => {
    const result = runQuery('regional_performance', {
      periodStart: '2025-01-01',
      periodEnd: '2025-03-31',
    })

    expect(result.breakdown?.[0]?.id).toBe('south')
    expect(result.breakdown?.[0]?.value ?? 0).toBeGreaterThan(result.breakdown?.[1]?.value ?? 0)
  })

  it('revenue_decline detects the mid-February dip', () => {
    const result = runQuery('revenue_decline', {})

    expect(result.comparison?.changePercent).toBeLessThan(0)
    expect(result.comparison?.current ?? 0).toBeLessThan(result.comparison?.previous ?? 0)
  })

  it('channel_mix shows online growing jan to mar', () => {
    const result = runQuery('channel_mix', {
      periodStart: '2025-01-01',
      periodEnd: '2025-03-31',
    })

    const online = result.breakdown?.find((item) => item.id === 'online')
    expect(online).toBeDefined()
    expect(result.metrics[1]?.value).toBeGreaterThan(0)
    expect(result.series?.[1]?.value ?? 0).toBeGreaterThan(result.series?.[0]?.value ?? 0)
  })

  it('end-to-end classifyIntent + runQuery', () => {
    const question = 'How is our online channel mix trending in Q1?'
    const { intent, entities } = classifyIntent(question)
    const result = runQuery(intent, entities)

    expect(intent).toBe('channel_mix')
    expect(result.intent).toBe('channel_mix')
    expect(result.summary.length).toBeGreaterThan(0)
  })
})
