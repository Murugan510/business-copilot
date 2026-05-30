import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { useAppStore } from '@/store/useAppStore'

/** Keeps react-i18next in sync with Zustand locale (no page refresh). */
export function LocaleSync() {
  const locale = useAppStore((s) => s.locale)
  const { i18n } = useTranslation()

  useEffect(() => {
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale)
    }
  }, [i18n, locale])

  return null
}
