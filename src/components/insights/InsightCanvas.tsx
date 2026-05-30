import { Loader2 } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { ListenButton } from '@/components/insights/ListenButton'
import { StarterQuestionChips } from '@/components/chat/ChatPrimitives'
import { PlotlyChart } from '@/features/charts/PlotlyChart'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { buildCharts } from '@/services/chartBuilder/buildCharts'
import { useAppStore } from '@/store/useAppStore'

function InsightSkeleton() {
  return (
    <div className="space-y-4 p-4">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-48 w-full" />
    </div>
  )
}

function AttentionCards() {
  const insight = useAppStore((s) => s.currentInsight)
  const { t } = useTranslation()
  if (!insight || insight.intent !== 'attention_needed') return null

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold">{t('insight.attentionCards')}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {insight.kpis.map((kpi) => (
          <Card key={kpi.id} className="border-amber-500/20 bg-amber-500/5 shadow-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">{kpi.label}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-2xl font-semibold">{kpi.value}</p>
              {kpi.helperText ? (
                <p className="text-xs text-muted-foreground">{kpi.helperText}</p>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

export function InsightCanvas() {
  const { t } = useTranslation()
  const insight = useAppStore((s) => s.currentInsight)
  const isProcessing = useAppStore((s) => s.isProcessing)
  const sendMessage = useAppStore((s) => s.sendMessage)

  const charts = useMemo(
    () => (insight ? buildCharts(insight.intent, insight.analytics, insight.locale) : []),
    [insight],
  )

  return (
    <Card className="flex h-full min-h-[min(640px,calc(100svh-10rem))] flex-col overflow-hidden border-border/80 shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold">{t('companion.insights')}</h2>
          <p className="text-xs text-muted-foreground">{t('companion.insightsHint')}</p>
        </div>
        {isProcessing ? (
          <Badge variant="secondary" className="gap-1.5 font-normal">
            <Loader2 className="size-3 animate-spin" /> {t('insight.updating')}
          </Badge>
        ) : null}
      </div>

      <ScrollArea className="min-h-0 flex-1">
        {isProcessing && !insight ? (
          <InsightSkeleton />
        ) : !insight ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-20 text-center">
            <h3 className="text-lg font-semibold">{t('insight.emptyTitle')}</h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              {t('insight.emptyDescription')}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-6 p-4">
            <section className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold">{t('insight.summary')}</h3>
                <ListenButton insight={insight} />
              </div>
              <p className="text-lg font-semibold leading-snug">{insight.headline}</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {insight.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </section>

            <Separator />

            {insight.intent !== 'attention_needed' ? (
              <section className="space-y-3">
                <h3 className="text-sm font-semibold">{t('insight.kpis')}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {insight.kpis.map((kpi) => (
                    <div
                      key={kpi.id}
                      className="rounded-xl border border-border/70 bg-muted/20 p-3"
                    >
                      <p className="text-xs text-muted-foreground">{kpi.label}</p>
                      <p className="text-xl font-semibold">{kpi.value}</p>
                      {kpi.helperText ? (
                        <p className="text-xs text-muted-foreground">{kpi.helperText}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {insight.intent === 'attention_needed' ? (
              <>
                <Separator />
                <AttentionCards />
              </>
            ) : null}

            {charts.length > 0 ? (
              <>
                <Separator />
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold">{t('insight.charts')}</h3>
                  {charts.map((spec) => (
                    <div key={spec.id} className="rounded-xl border border-border/70 p-3">
                      <PlotlyChart spec={spec} />
                    </div>
                  ))}
                </section>
              </>
            ) : null}

            <Separator />

            <section className="space-y-3">
              <h3 className="text-sm font-semibold">{t('insight.recommendedActions')}</h3>
              <ul className="space-y-2 text-sm">
                {insight.recommendedActions.map((a) => (
                  <li
                    key={a.title}
                    className="rounded-lg border border-border/70 bg-card px-3 py-2"
                  >
                    {a.title}
                  </li>
                ))}
              </ul>
            </section>

            <Separator />

            <section className="space-y-3">
              <h3 className="text-sm font-semibold">{t('insight.followUps')}</h3>
              <StarterQuestionChips
                questions={insight.followUpQuestions}
                onSelect={(q) => void sendMessage(q)}
                disabled={isProcessing}
              />
            </section>
          </div>
        )}
      </ScrollArea>
    </Card>
  )
}
