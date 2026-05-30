import { Activity } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { LanguageSelector } from '@/features/i18n/LanguageSelector'
import { cn } from '@/utils/cn'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-primary/10 text-primary'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
  )

export function AppHeader() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Activity className="size-4" aria-hidden />
          </span>
          {t('app.name')}
        </NavLink>
        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-1" aria-label="Main">
            <NavLink to="/" end className={linkClass}>
              {t('nav.home')}
            </NavLink>
            <NavLink to="/companion" className={linkClass}>
              {t('nav.companion')}
            </NavLink>
          </nav>
          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
