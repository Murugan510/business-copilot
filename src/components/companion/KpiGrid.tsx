import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import type { InsightResponse } from '@/types/insight'
import { cn } from '@/utils/cn'

interface KpiGridProps {
  insight: InsightResponse
}

export function KpiGrid({ insight }: KpiGridProps) {
  const { t } = useTranslation()

  if (insight.kpis.length === 0) return null

  const isAttention = insight.intent === 'attention_needed'

  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <span aria-hidden>📊</span>
        {t('insight.kpis')}
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {insight.kpis.map((kpi) => (
          <div
            key={kpi.id}
            className={cn(
              'rounded-xl border bg-card p-4 shadow-sm',
              isAttention ? 'border-amber-500/25 bg-amber-500/5' : 'border-border/70',
            )}
          >
            <p className="text-xs font-medium text-muted-foreground">{kpi.label}</p>
            <p className="mt-1 text-xl font-semibold tracking-tight">{kpi.value}</p>
            {kpi.helperText ? (
              <p className="mt-1 text-xs text-muted-foreground">{kpi.helperText}</p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}

export function KpiGridSkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-20 rounded-xl" />
      ))}
    </div>
  )
}
