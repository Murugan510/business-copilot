import { Loader2, Moon, Sparkles, Sun, Sunset } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { fetchDailyCoachFocus } from '@/services/ai/coachService'
import { getAttentionSignalIds } from '@/services/briefing/getAttentionSignals'
import { getDailyBriefing } from '@/services/briefing/getDailyBriefing'
import { useAppStore } from '@/store/useAppStore'
import { getDailyCompanionGreetingKey, getTimeOfDay } from '@/utils/getTimeGreeting'
import { cn } from '@/utils/cn'

export function DailyCompanionCard() {
  const { t } = useTranslation()
  const locale = useAppStore((s) => s.locale)
  const briefing = getDailyBriefing(locale)
  const signals = getAttentionSignalIds()
  const items = t('attentionCenter.items', { returnObjects: true }) as Record<string, string>
  const userName = import.meta.env.VITE_USER_NAME?.trim() || t('dailyCompanion.defaultName')
  const timeOfDay = useMemo(() => getTimeOfDay(), [])
  const greeting = t(getDailyCompanionGreetingKey(), { name: userName })

  const TimeIcon = {
    morning: Sun,
    afternoon: Sun,
    evening: Sunset,
    night: Moon,
  }[timeOfDay]

  const iconClass = cn(
    'size-5',
    timeOfDay === 'morning' && 'text-amber-500',
    timeOfDay === 'afternoon' && 'text-orange-500',
    timeOfDay === 'evening' && 'text-violet-500',
    timeOfDay === 'night' && 'text-indigo-400',
  )

  const [focusResult, setFocusResult] = useState<{
    focus: string
    source: 'gemini' | 'static'
  } | null>(null)

  useEffect(() => {
    let cancelled = false
    void fetchDailyCoachFocus(locale).then((result) => {
      if (!cancelled) setFocusResult(result)
    })
    return () => {
      cancelled = true
    }
  }, [locale])

  return (
    <Card className="border-violet-500/20 bg-gradient-to-br from-violet-50/50 to-background shadow-sm dark:from-violet-950/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <TimeIcon className={iconClass} aria-hidden />
          {greeting}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{t('dailyCompanion.subtitle')}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ol className="space-y-2 text-sm">
          {signals.map((signal, index) => (
            <li key={signal.id} className="flex gap-2">
              <span className="font-semibold text-muted-foreground">{index + 1}.</span>
              <span>{items[signal.id]}</span>
            </li>
          ))}
        </ol>

        <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-800 dark:text-violet-300">
            {t('dailyCompanion.recommendedFocus')}
          </p>
          {!focusResult ? (
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              {t('coach.loading')}
            </div>
          ) : (
            <p className="mt-1 text-sm font-medium">{focusResult.focus}</p>
          )}
          {focusResult?.source === 'gemini' ? (
            <p className="mt-2 flex items-center gap-1 text-[10px] text-violet-600 dark:text-violet-400">
              <Sparkles className="size-3" />
              {t('coach.aiEnhanced')}
            </p>
          ) : null}
        </div>

        <p className="text-xs text-muted-foreground">
          {t(briefing.growthRaw >= 0 ? 'briefing.headlineUp' : 'briefing.headlineDown', {
            percent: Math.abs(briefing.growthRaw),
          })}{' '}
          · {briefing.targetAchievement} {t('briefing.targetAchievement')}
        </p>
      </CardContent>
    </Card>
  )
}
