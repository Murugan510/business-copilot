import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ListenButton } from '@/components/insights/ListenButton'
import type { InsightResponse } from '@/types/insight'

interface InsightSummaryProps {
  insight: InsightResponse
}

export function InsightSummary({ insight }: InsightSummaryProps) {
  const { t } = useTranslation()
  const isThinking =
    insight.mode === 'conversation' && insight.coachStatus === 'loading' && !insight.headline

  return (
    <section className="space-y-2">
      <div className="flex items-start justify-between gap-3">
        {isThinking ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            {t('conversation.thinking')}
          </div>
        ) : (
          <p className="text-base font-semibold leading-snug text-foreground">{insight.headline}</p>
        )}
        {!isThinking ? <ListenButton insight={insight} /> : null}
      </div>
      {insight.bullets.length > 0 ? (
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {insight.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
