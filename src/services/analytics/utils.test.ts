import { describe, expect, it } from 'vitest'

import { loadCatalog } from '@/data/loadCatalog'

import { filterByDateRange, percentChange, sumRevenue } from './utils'

describe('analytics utils', () => {
  it('sums revenue for a date range', () => {
    const { salesDaily } = loadCatalog()
    const febRows = filterByDateRange(salesDaily, '2025-02-10', '2025-02-16')
    const priorRows = filterByDateRange(salesDaily, '2025-02-03', '2025-02-09')

    expect(sumRevenue(febRows)).toBeLessThan(sumRevenue(priorRows))
  })

  it('calculates percent change', () => {
    expect(percentChange(80, 100)).toBe(-20)
    expect(percentChange(120, 100)).toBe(20)
  })
})
