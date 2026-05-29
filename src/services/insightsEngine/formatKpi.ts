import type { MetricUnit } from '@/types/analytics'
import type { Locale } from '@/types/app'
import {
  formatCountKpi,
  formatCurrencyKpi,
  formatPercentKpi,
} from '@/features/i18n/formatNumber'
import type { KpiUnit } from '@/types/insight'

export {
  formatCountKpi,
  formatCurrencyKpi,
  formatCurrencyFull,
  formatNumber,
  formatPercentKpi,
} from '@/features/i18n/formatNumber'

export function toKpiUnit(unit?: MetricUnit): KpiUnit {
  if (unit === 'currency' || unit === 'percent' || unit === 'count') {
    return unit
  }
  return 'count'
}

export function formatKpiValue(
  value: number,
  unit: MetricUnit | KpiUnit | undefined,
  locale: Locale,
): string {
  switch (unit) {
    case 'currency':
      return formatCurrencyKpi(value, locale)
    case 'percent':
      return formatPercentKpi(value, locale)
    case 'count':
    case 'text':
    default:
      return formatCountKpi(value, locale)
  }
}
