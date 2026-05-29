import { Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { InsightResponse } from '@/types/insight'

import { InsightListenButton } from '@/features/voice'

import { formatIntentLabel, parseInsightPresentation } from './parseInsightPresentation'

interface InsightSummaryCardProps {
  insight: InsightResponse
  /** Nested inside conversation insight — flatter card styling. */
  embedded?: boolean
}

export function InsightSummaryCard({ insight, embedded = false }: InsightSummaryCardProps) {
  const { t } = useTranslation()
  const { headline, bullets } = parseInsightPresentation(insight)
  const isAiEnhanced = insight.source === 'gemini-enhanced'

  return (
    <Card
      className={
        embedded
          ? 'border-0 bg-transparent shadow-none'
          : 'border-border/80 bg-gradient-to-br from-card to-muted/20 shadow-sm'
      }
    >
      <CardHeader className="space-y-2 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {formatIntentLabel(insight.intent, insight.locale)}
            </p>
            {isAiEnhanced ? (
              <Badge variant="secondary" className="gap-1 font-normal">
                <Sparkles className="size-3" aria-hidden />
                {t('insight.aiEnhanced')}
              </Badge>
            ) : null}
          </div>
          <InsightListenButton insight={insight} />
        </div>
        <CardTitle className="text-xl leading-snug font-semibold tracking-tight text-foreground">
          {headline}
        </CardTitle>
      </CardHeader>
      {bullets.length > 0 ? (
        <CardContent className="pt-0">
          <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" aria-hidden />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      ) : null}
    </Card>
  )
}
