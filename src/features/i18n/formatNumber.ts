import type { Locale } from '@/types/app'

const INR_SYMBOL = '₹'

export function getIntlLocale(locale: Locale): string {
  return locale === 'ta' ? 'ta-IN' : 'en-IN'
}

export function formatCurrencyFull(value: number, locale: Locale): string {
  return new Intl.NumberFormat(getIntlLocale(locale), {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(getIntlLocale(locale)).format(Math.round(value))
}

export function formatPercent(value: number, locale: Locale, options?: { showSign?: boolean }): string {
  const rounded = Number(value.toFixed(Math.abs(value % 1) < 0.05 ? 0 : 1))
  const formatted = new Intl.NumberFormat(getIntlLocale(locale), {
    style: 'percent',
    maximumFractionDigits: 1,
    signDisplay: options?.showSign ? 'exceptZero' : 'auto',
  }).format(rounded / 100)

  if (!options?.showSign && rounded > 0 && !formatted.includes('%')) {
    return `${rounded}%`
  }

  if (!options?.showSign) {
    return `${rounded}%`
  }

  return formatted.includes('%') ? formatted : `${rounded > 0 ? '+' : ''}${rounded}%`
}

export function formatCurrencyKpi(value: number, locale: Locale): string {
  const abs = Math.abs(value)

  if (abs >= 1_000_000) {
    const scaled = value / 1_000_000
    const formatted = scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1)
    return `${INR_SYMBOL}${formatted}M`
  }

  if (abs >= 1_000) {
    const scaled = value / 1_000
    const formatted = scaled % 1 === 0 ? scaled.toFixed(0) : scaled.toFixed(1)
    return `${INR_SYMBOL}${formatted}K`
  }

  return formatCurrencyFull(value, locale)
}

export function formatPercentKpi(value: number, locale: Locale, options?: { showSign?: boolean }): string {
  const rounded = Number(value.toFixed(Math.abs(value % 1) < 0.05 ? 0 : 1))
  if (options?.showSign && rounded > 0) {
    return `+${rounded}%`
  }
  return `${rounded}%`
}

export function formatCountKpi(value: number, locale: Locale): string {
  return formatNumber(value, locale)
}
