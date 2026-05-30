import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { PlotlyChart } from '@/features/charts/PlotlyChart'
import { buildCharts } from '@/services/chartBuilder/buildCharts'
import type { InsightResponse } from '@/types/insight'

interface ChartRendererProps {
  insight: InsightResponse
}

export function ChartRenderer({ insight }: ChartRendererProps) {
  const { t } = useTranslation()

  const charts = useMemo(
    () => buildCharts(insight.intent, insight.analytics, insight.locale),
    [insight],
  )

  if (charts.length === 0) return null

  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <span aria-hidden>📈</span>
        {t('insight.charts')}
      </h3>
      <div className="space-y-4">
        {charts.map((spec) => (
          <div
            key={spec.id}
            className="overflow-hidden rounded-xl border border-border/70 bg-card p-3 shadow-sm"
          >
            <PlotlyChart spec={spec} />
          </div>
        ))}
      </div>
    </section>
  )
}
