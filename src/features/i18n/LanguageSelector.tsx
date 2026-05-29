import { useTranslation } from 'react-i18next'

import { useAppStore } from '@/store/useAppStore'
import type { Locale } from '@/types/app'
import { cn } from '@/utils/cn'

const LOCALES: Locale[] = ['en', 'ta']

export function LanguageSelector() {
  const { t } = useTranslation()
  const locale = useAppStore((state) => state.locale)
  const setLocale = useAppStore((state) => state.setLocale)

  return (
    <div className="flex items-center gap-2">
      <span className="sr-only">{t('language.label')}</span>
      <div
        className="flex rounded-lg border border-border bg-muted/40 p-0.5"
        role="group"
        aria-label={t('language.label')}
      >
        {LOCALES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setLocale(value)}
            className={cn(
              'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
              locale === value
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
            aria-pressed={locale === value}
          >
            {t(`language.${value}`)}
          </button>
        ))}
      </div>
    </div>
  )
}
