import { lazy, Suspense, useMemo } from 'react'

import { Skeleton } from '@/components/ui/skeleton'
import { DEFAULT_CHART_CONFIG } from '@/services/chartBuilder/theme'
import type { ChartSpec } from '@/types/chart'

const LazyPlotlyPlot = lazy(() => import('./PlotlyPlot'))

interface PlotlyChartProps {
  spec: ChartSpec
}

function ChartFallback() {
  return <Skeleton className="h-full min-h-[240px] w-full rounded-lg" />
}

export function PlotlyChart({ spec }: PlotlyChartProps) {
  const layout = useMemo(
    () => ({
      ...spec.layout,
      autosize: true,
    }),
    [spec.layout],
  )

  const config = useMemo(
    () => ({
      ...DEFAULT_CHART_CONFIG,
      ...spec.config,
    }),
    [spec.config],
  )

  return (
    <div className="h-[min(320px,50vh)] w-full min-w-0">
      <Suspense fallback={<ChartFallback />}>
        <LazyPlotlyPlot
          data={spec.data}
          layout={layout}
          config={config}
          useResizeHandler
          className="size-full"
          style={{ width: '100%', height: '100%' }}
        />
      </Suspense>
    </div>
  )
}
