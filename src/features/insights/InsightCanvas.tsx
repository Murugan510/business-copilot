import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ChartEvidencePanel } from '@/features/charts/ChartEvidencePanel'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store/useAppStore'

import { FollowUpRecommendations } from './FollowUpRecommendations'
import { InsightEmptyState } from './InsightEmptyState'
import { InsightObservationsCard } from './InsightObservationsCard'
import { InsightSkeleton } from './InsightSkeleton'
import { InsightSummaryCard } from './InsightSummaryCard'
import { KpiGrid } from './KpiGrid'

export function InsightCanvas() {
  const { t } = useTranslation()
  const currentInsight = useAppStore((state) => state.currentInsight)
  const isProcessing = useAppStore((state) => state.isProcessing)
  const isEnhancing = useAppStore((state) => state.isEnhancing)

  const showSkeleton = isProcessing && !currentInsight
  const showUpdating = (isProcessing || isEnhancing) && Boolean(currentInsight)

  return (
    <Card className="flex h-full min-h-[min(640px,calc(100svh-8rem))] flex-col overflow-hidden border-border/80 shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">{t('insight.canvasTitle')}</h2>
          <p className="text-xs text-muted-foreground">{t('insight.canvasSubtitle')}</p>
        </div>
        {showUpdating ? (
          <Badge variant="secondary" className="gap-1.5 font-normal">
            <Loader2 className="size-3 animate-spin" />
            {isEnhancing ? t('insight.enhancing') : t('insight.updating')}
          </Badge>
        ) : null}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {showSkeleton ? (
          <InsightSkeleton />
        ) : !currentInsight ? (
          <InsightEmptyState />
        ) : (
          <div className="flex flex-col gap-6">
            <InsightSummaryCard insight={currentInsight} />
            <InsightObservationsCard observations={currentInsight.observations} />
            <Separator />
            <section className="space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {t('insight.metricsTitle')}
                </h3>
                <p className="text-xs text-muted-foreground">{t('insight.metricsSubtitle')}</p>
              </div>
              <KpiGrid kpis={currentInsight.kpis} />
            </section>
            <Separator />
            <ChartEvidencePanel insight={currentInsight} />
            <Separator />
            <FollowUpRecommendations questions={currentInsight.followUpQuestions} />
          </div>
        )}
      </div>
    </Card>
  )
}
