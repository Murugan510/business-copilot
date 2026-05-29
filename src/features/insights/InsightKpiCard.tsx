import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { KpiCard as KpiCardType } from '@/types/insight'

interface InsightKpiCardProps {
  kpi: KpiCardType
}

export function InsightKpiCard({ kpi }: InsightKpiCardProps) {
  return (
    <Card className="border-border/80 shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {kpi.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-2xl font-semibold tracking-tight text-foreground">{kpi.value}</p>
        {kpi.helperText ? (
          <p className="mt-1 text-xs text-muted-foreground">{kpi.helperText}</p>
        ) : null}
      </CardContent>
    </Card>
  )
}
