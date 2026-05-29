import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ChartEvidencePanel } from '@/features/charts/ChartEvidencePanel'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { FollowUpRecommendations } from '@/features/insights/FollowUpRecommendations'
import { InsightObservationsCard } from '@/features/insights/InsightObservationsCard'
import { InsightSummaryCard } from '@/features/insights/InsightSummaryCard'
import { KpiGrid } from '@/features/insights/KpiGrid'
import type { InsightResponse } from '@/types/insight'

interface ConversationInsightCardProps {
  insight: InsightResponse
  isEnhancing?: boolean
}

export function ConversationInsightCard({
  insight,
  isEnhancing = false,
}: ConversationInsightCardProps) {
  const { t } = useTranslation()

  return (
    <article className="w-full max-w-full space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {isEnhancing ? (
        <div className="flex justify-end">
          <Badge variant="secondary" className="gap-1.5 font-normal">
            <Loader2 className="size-3 animate-spin" aria-hidden />
            {t('insight.enhancing')}
          </Badge>
        </div>
      ) : null}
      <InsightSummaryCard insight={insight} embedded />
      <InsightObservationsCard observations={insight.observations} />
      <Separator />
      <section className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{t('insight.metricsTitle')}</h3>
          <p className="text-xs text-muted-foreground">{t('insight.metricsSubtitle')}</p>
        </div>
        <KpiGrid kpis={insight.kpis} />
      </section>
      <Separator />
      <ChartEvidencePanel insight={insight} />
      <Separator />
      <FollowUpRecommendations questions={insight.followUpQuestions} />
    </article>
  )
}
