import i18n from './i18n'
import type { InsightLocale } from '@/types/insight'

export function getLocaleStrings(locale: InsightLocale) {
  return {
    errors: {
      emptyQuestion: i18n.t('errors.emptyQuestion', { lng: locale }),
      unsupported: i18n.t('errors.unsupported', { lng: locale }),
      processing: i18n.t('errors.processing', { lng: locale }),
    },
  }
}
