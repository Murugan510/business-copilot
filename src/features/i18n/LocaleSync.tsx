import { useEffect } from 'react'

import { useAppStore } from '@/store/useAppStore'

import i18n from './i18n'

export function LocaleSync() {
  const locale = useAppStore((state) => state.locale)

  useEffect(() => {
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale)
    }
  }, [locale])

  return null
}
