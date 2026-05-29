import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'

import { LanguageSelector } from '@/features/i18n/LanguageSelector'
import { cn } from '@/utils/cn'

export function AppHeader() {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/ask', label: t('nav.ask') },
  ] as const

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="text-sm font-semibold tracking-tight text-foreground">
          {t('app.name')}
        </Link>
        <div className="flex items-center gap-3">
          <nav className="flex items-center gap-1">
            {navItems.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  pathname === to
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
