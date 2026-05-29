import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { buildCharts } from '@/services/chartBuilder'
import type { InsightResponse } from '@/types/insight'

import { ChartCard } from './ChartCard'

interface ChartEvidencePanelProps {
  insight: InsightResponse
}

export function ChartEvidencePanel({ insight }: ChartEvidencePanelProps) {
  const { t } = useTranslation()
  const charts = useMemo(
    () => buildCharts(insight.intent, insight.analytics, insight.locale),
    [insight.analytics, insight.intent, insight.locale],
  )

  if (charts.length === 0) {
    return null
  }

  return (
    <section className="space-y-3" aria-label={t('insight.chartsTitle')}>
      <div>
        <h3 className="text-sm font-semibold text-foreground">{t('insight.chartsTitle')}</h3>
        <p className="text-xs text-muted-foreground">{t('insight.chartsSubtitle')}</p>
      </div>
      <div className="flex flex-col gap-4">
        {charts.map((spec) => (
          <ChartCard key={spec.id} spec={spec} />
        ))}
      </div>
    </section>
  )
}
