import { Check, ChevronDown, Languages } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ACTIVE_LOCALES, LOCALE_REGISTRY } from '@/features/i18n/localeConfig'
import { useAppStore } from '@/store/useAppStore'
import type { Locale } from '@/types/app'
import { cn } from '@/utils/cn'

export function LanguageSelector() {
  const { t } = useTranslation()
  const locale = useAppStore((s) => s.locale)
  const setLocale = useAppStore((s) => s.setLocale)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return
      setOpen(false)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const selectLocale = (code: Locale) => {
    setLocale(code)
    setOpen(false)
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={t('language.label')}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'inline-flex h-9 items-center gap-2 rounded-full border border-border/80 bg-background/80 px-2.5 text-sm shadow-sm backdrop-blur-sm transition-colors',
          'hover:border-primary/30 hover:bg-muted/50',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30',
          open && 'border-primary/40 bg-muted/40',
        )}
      >
        <Languages className="size-4 text-muted-foreground" aria-hidden />
        <span className="rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wide text-primary">
          {locale}
        </span>
        <ChevronDown
          className={cn(
            'size-3.5 text-muted-foreground transition-transform',
            open && 'rotate-180',
          )}
          aria-hidden
        />
      </button>

      {open ? (
        <div
          role="listbox"
          aria-label={t('language.label')}
          className="absolute right-0 top-[calc(100%+0.375rem)] z-50 w-56 overflow-hidden rounded-xl border border-border/80 bg-popover p-1 shadow-lg"
        >
          <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {t('language.label')}
          </p>
          {ACTIVE_LOCALES.map((code) => {
            const definition = LOCALE_REGISTRY[code]
            const selected = code === locale

            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => selectLocale(code)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                  selected ? 'bg-primary/10 text-foreground' : 'text-foreground hover:bg-muted/60',
                )}
              >
                <span
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold uppercase',
                    selected
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground',
                  )}
                >
                  {code}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium leading-tight">
                    {definition.nativeLabel}
                  </span>
                  <span className="block text-xs text-muted-foreground">{definition.label}</span>
                </span>
                {selected ? (
                  <Check className="size-4 shrink-0 text-primary" aria-hidden />
                ) : (
                  <span className="size-4 shrink-0" aria-hidden />
                )}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
