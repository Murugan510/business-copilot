import type { KpiCard as KpiCardType } from '@/types/insight'

import { InsightKpiCard } from './InsightKpiCard'

interface KpiGridProps {
  kpis: KpiCardType[]
}

export function KpiGrid({ kpis }: KpiGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {kpis.map((kpi) => (
        <InsightKpiCard key={kpi.id} kpi={kpi} />
      ))}
    </div>
  )
}
