import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { ChartSpec } from '@/types/chart'

import { PlotlyChart } from './PlotlyChart'

interface ChartCardProps {
  spec: ChartSpec
}

export function ChartCard({ spec }: ChartCardProps) {
  return (
    <Card className="border-border/80 shadow-none">
      <CardHeader className="pb-2">
        <CardDescription className="text-xs leading-relaxed">{spec.caption}</CardDescription>
        <CardTitle className="sr-only">{spec.caption}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <PlotlyChart spec={spec} />
      </CardContent>
    </Card>
  )
}
