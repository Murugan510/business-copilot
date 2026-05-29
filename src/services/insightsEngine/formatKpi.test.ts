import { describe, expect, it } from 'vitest'

import { formatCurrencyKpi, formatKpiValue, formatPercentKpi } from './formatKpi'

describe('formatKpi', () => {
  it('formats currency into compact INR', () => {
    expect(formatCurrencyKpi(168_000)).toBe('₹168K')
    expect(formatCurrencyKpi(1_162_473)).toBe('₹1.2M')
    expect(formatCurrencyKpi(850)).toBe('₹850')
  })

  it('formats percent values', () => {
    expect(formatPercentKpi(12)).toBe('12%')
    expect(formatPercentKpi(10.1)).toBe('10.1%')
    expect(formatPercentKpi(-21.7)).toBe('-21.7%')
    expect(formatPercentKpi(18, { showSign: true })).toBe('+18%')
  })

  it('formats via unit helper', () => {
    expect(formatKpiValue(168_000, 'currency')).toBe('₹168K')
    expect(formatKpiValue(12, 'percent')).toBe('12%')
  })
})
