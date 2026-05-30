export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0)
}

export function round(value: number, digits = 1): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export function percentChange(current: number, prior: number): number {
  if (prior === 0) return 0
  return round(((current - prior) / prior) * 100)
}

export function attainment(actual: number, target: number): number {
  if (target === 0) return 0
  return round((actual / target) * 100)
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000) return `₹${round(value / 1_000_000, 1)}M`
  if (value >= 1_000) return `₹${round(value / 1_000, 0)}K`
  return `₹${Math.round(value)}`
}
