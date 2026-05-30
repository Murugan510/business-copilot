import { IndianRupee, Target, TrendingDown, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getDailyBriefing } from '@/services/briefing/getDailyBriefing'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/utils/cn'

type BriefingTone = 'neutral' | 'positive' | 'warning' | 'critical'

const toneStyles: Record<
  BriefingTone,
  { card: string; value: string; badge: string; dot: string }
> = {
  neutral: {
    card: 'border-primary/25 bg-primary/5',
    value: 'text-primary',
    badge: 'bg-primary/10 text-primary',
    dot: 'bg-primary',
  },
  positive: {
    card: 'border-emerald-500/30 bg-emerald-500/5',
    value: 'text-emerald-700 dark:text-emerald-300',
    badge: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
    dot: 'bg-emerald-500',
  },
  warning: {
    card: 'border-amber-500/30 bg-amber-500/5',
    value: 'text-amber-800 dark:text-amber-300',
    badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  critical: {
    card: 'border-red-500/30 bg-red-500/5',
    value: 'text-red-700 dark:text-red-300',
    badge: 'bg-red-500/15 text-red-700 dark:text-red-300',
    dot: 'bg-red-500',
  },
}

function parsePercent(value: string): number {
  return Number.parseFloat(value.replace(/[^0-9.-]/g, ''))
}

function toneForTarget(percent: number): BriefingTone {
  if (percent >= 100) return 'positive'
  if (percent >= 85) return 'warning'
  return 'critical'
}

export function DailyBriefingCard() {
  const { t } = useTranslation()
  const locale = useAppStore((s) => s.locale)
  const briefing = getDailyBriefing(locale)

  const growthValue = parsePercent(briefing.growthPercent)
  const targetValue = parsePercent(briefing.targetAchievement)
  const growthTone: BriefingTone = growthValue >= 0 ? 'positive' : 'critical'
  const targetTone = toneForTarget(targetValue)
  const headlineTone = growthValue >= 0 ? 'positive' : 'critical'
  const headline = t(growthValue >= 0 ? 'briefing.headlineUp' : 'briefing.headlineDown', {
    percent: Math.abs(growthValue),
  })

  const stats = [
    {
      id: 'revenue',
      label: t('briefing.revenue'),
      value: briefing.revenue,
      status: t('briefing.status.quarterTotal'),
      tone: 'neutral' as BriefingTone,
      icon: IndianRupee,
    },
    {
      id: 'growth',
      label: t('briefing.growth'),
      value: briefing.growthPercent,
      status: growthValue >= 0 ? t('briefing.status.growing') : t('briefing.status.declining'),
      tone: growthTone,
      icon: growthValue >= 0 ? TrendingUp : TrendingDown,
    },
    {
      id: 'target',
      label: t('briefing.targetAchievement'),
      value: briefing.targetAchievement,
      status: targetValue >= 100 ? t('briefing.status.onTrack') : t('briefing.status.belowTarget'),
      tone: targetTone,
      icon: Target,
    },
  ]

  return (
    <Card className="border-border/80 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span aria-hidden>📊</span>
            {t('briefing.title')}
          </CardTitle>
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold tracking-wide text-muted-foreground">
            {briefing.periodLabel}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">{t('briefing.periodHint')}</p>
        <p
          className={cn(
            'text-sm font-medium',
            headlineTone === 'positive'
              ? 'text-emerald-700 dark:text-emerald-300'
              : 'text-red-700 dark:text-red-300',
          )}
        >
          {headline}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-3">
          {stats.map((stat) => {
            const style = toneStyles[stat.tone]
            const Icon = stat.icon

            return (
              <div
                key={stat.id}
                className={cn('rounded-xl border p-4 transition-colors', style.card)}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>
                  <Icon className="size-4 shrink-0 opacity-70" aria-hidden />
                </div>
                <p className={cn('mt-1 text-2xl font-semibold tracking-tight', style.value)}>
                  {stat.value}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className={cn('size-1.5 rounded-full', style.dot)} aria-hidden />
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                      style.badge,
                    )}
                  >
                    {stat.status}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
