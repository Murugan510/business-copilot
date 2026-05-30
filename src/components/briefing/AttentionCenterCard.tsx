import { AlertTriangle, ChevronRight, TrendingDown, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  getAttentionContext,
  getAttentionSignalIds,
  type AttentionSeverity,
} from '@/services/briefing/getAttentionSignals'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/utils/cn'

const severityStyles: Record<
  AttentionSeverity,
  { card: string; badge: string; dot: string; icon: typeof AlertTriangle }
> = {
  critical: {
    card: 'border-red-500/30 bg-red-500/5 hover:border-red-500/50 hover:bg-red-500/10',
    badge: 'bg-red-500/15 text-red-700 dark:text-red-300',
    dot: 'bg-red-500',
    icon: AlertTriangle,
  },
  warning: {
    card: 'border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50 hover:bg-amber-500/10',
    badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
    dot: 'bg-amber-500',
    icon: TrendingDown,
  },
  positive: {
    card: 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50 hover:bg-emerald-500/10',
    badge: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    icon: TrendingUp,
  },
}

export function AttentionCenterCard() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const locale = useAppStore((s) => s.locale)
  const queueQuestion = useAppStore((s) => s.queueQuestion)
  const context = getAttentionContext(locale)
  const signals = getAttentionSignalIds()

  const items = t('attentionCenter.items', { returnObjects: true, ...context }) as Record<
    string,
    string
  >
  const questions = t('attentionCenter.questions', { returnObjects: true }) as Record<
    string,
    string
  >
  const severityLabels = t('attentionCenter.severity', { returnObjects: true }) as Record<
    AttentionSeverity,
    string
  >

  const handleClick = (signalId: string) => {
    const question = questions[signalId]
    if (!question) return
    queueQuestion(question)
    navigate('/companion', { state: { question } })
  }

  return (
    <Card className="border-border/80 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <span aria-hidden>🚨</span>
          {t('attentionCenter.title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {signals.map((signal) => {
          const style = severityStyles[signal.severity]
          const Icon = style.icon
          return (
            <button
              key={signal.id}
              type="button"
              onClick={() => handleClick(signal.id)}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors',
                style.card,
              )}
            >
              <span className={cn('mt-2 size-2 shrink-0 rounded-full', style.dot)} aria-hidden />
              <Icon className="mt-0.5 size-4 shrink-0 opacity-80" aria-hidden />
              <div className="min-w-0 flex-1 space-y-1">
                <span
                  className={cn(
                    'inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                    style.badge,
                  )}
                >
                  {severityLabels[signal.severity]}
                </span>
                <p className="font-medium leading-snug">{items[signal.id]}</p>
              </div>
              <ChevronRight className="mt-1 size-4 shrink-0 opacity-50" aria-hidden />
            </button>
          )
        })}
      </CardContent>
    </Card>
  )
}
