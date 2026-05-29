import type { SalesDailyRecord } from '@/types/catalog'

export function sumRevenue(records: SalesDailyRecord[]): number {
  return records.reduce((total, row) => total + row.revenue, 0)
}

export function sumUnits(records: SalesDailyRecord[]): number {
  return records.reduce((total, row) => total + row.units, 0)
}

export function filterByDateRange(
  records: SalesDailyRecord[],
  start: string,
  end: string,
): SalesDailyRecord[] {
  return records.filter((row) => row.date >= start && row.date <= end)
}

export function groupBy<T extends string>(
  records: SalesDailyRecord[],
  key: (row: SalesDailyRecord) => T,
): Map<T, SalesDailyRecord[]> {
  const groups = new Map<T, SalesDailyRecord[]>()

  for (const row of records) {
    const groupKey = key(row)
    const bucket = groups.get(groupKey) ?? []
    bucket.push(row)
    groups.set(groupKey, bucket)
  }

  return groups
}

export function toBreakdown<T extends string>(
  groups: Map<T, SalesDailyRecord[]>,
  labelFor: (key: T) => string,
  idFor: (key: T) => string = (key) => key,
): { id: string; label: string; value: number; share: number; rank: number }[] {
  const total = sumRevenue([...groups.values()].flat())
  const items = [...groups.entries()]
    .map(([key, rows]) => ({
      id: idFor(key),
      label: labelFor(key),
      value: sumRevenue(rows),
    }))
    .sort((a, b) => b.value - a.value)
    .map((item, index) => ({
      ...item,
      share: total === 0 ? 0 : Number(((item.value / total) * 100).toFixed(1)),
      rank: index + 1,
    }))

  return items
}

export function percentChange(current: number, previous: number): number {
  if (previous === 0) {
    return 0
  }
  return Number((((current - previous) / previous) * 100).toFixed(1))
}

export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? '+' : ''
  return `${sign}${value}%`
}
