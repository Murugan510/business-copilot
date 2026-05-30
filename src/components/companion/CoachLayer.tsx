import { Brain, ChevronDown, Loader2, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import type { InsightResponse } from '@/types/insight'
import { cn } from '@/utils/cn'

interface CoachLayerProps {
  insight: InsightResponse
}

function CoachSection({
  title,
  items,
  variant = 'default',
}: {
  title: string
  items: string[]
  variant?: 'default' | 'risk' | 'opportunity'
}) {
  if (items.length === 0) return null

  const styles = {
    default: 'border-border/70 bg-muted/20',
    risk: 'border-red-500/25 bg-red-500/5',
    opportunity: 'border-emerald-500/25 bg-emerald-500/5',
  }

  return (
    <div className={cn('rounded-xl border p-3', styles[variant])}>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h4>
      <ul className="space-y-1.5 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-violet-500/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CoachLayer({ insight }: CoachLayerProps) {
  const { t } = useTranslation()
  const loading = insight.coachStatus === 'loading'
  const coach = insight.coach

  if (insight.coachStatus === 'unavailable' && !coach) return null

  return (
    <details className="group overflow-hidden rounded-xl border-2 border-violet-500/30 bg-gradient-to-br from-violet-50/80 to-indigo-50/50 shadow-sm dark:from-violet-950/30 dark:to-indigo-950/20">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-violet-900 dark:text-violet-200">
          <Brain className="size-4 shrink-0" aria-hidden />
          <span aria-hidden>🧠</span>
          {t('coach.title')}
        </h3>
        <div className="flex shrink-0 items-center gap-2">
          {loading ? (
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
              <span className="sr-only">{t('coach.loading')}</span>
            </span>
          ) : null}
          {coach?.source === 'gemini' ? (
            <span className="flex items-center gap-1 rounded-full bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
              <Sparkles className="size-3" />
              {t('coach.aiEnhanced')}
            </span>
          ) : null}
          <ChevronDown
            className="size-4 text-violet-700 transition-transform group-open:rotate-180 dark:text-violet-300"
            aria-hidden
          />
        </div>
      </summary>

      <div className="space-y-3 border-t border-violet-500/20 px-4 pb-4 pt-3">
        {loading ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              {t('coach.loading')}
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-20 w-full rounded-lg" />
          </div>
        ) : coach ? (
          <>
            {insight.mode === 'analytics' && coach.coachSummary ? (
              <p className="text-sm leading-relaxed text-foreground">{coach.coachSummary}</p>
            ) : null}
            <CoachSection title={t('coach.possibleCauses')} items={coach.possibleCauses} />
            <CoachSection
              title={t('coach.suggestedActions')}
              items={coach.coachingActions}
              variant="default"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <CoachSection title={t('coach.risks')} items={coach.risks} variant="risk" />
              <CoachSection
                title={t('coach.opportunities')}
                items={coach.opportunities}
                variant="opportunity"
              />
            </div>
          </>
        ) : null}
      </div>
    </details>
  )
}
