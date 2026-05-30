import { lazy, Suspense } from 'react'
import type { Config, Layout } from 'plotly.js'

import { Skeleton } from '@/components/ui/skeleton'
import type { ChartSpec } from '@/types/chart'

const LazyPlot = lazy(() => import('./PlotlyPlot'))

const readOnlyLayout: Partial<Layout> = {
  dragmode: false,
  xaxis: { fixedrange: true },
  yaxis: { fixedrange: true },
}

const readOnlyConfig: Partial<Config> = {
  displayModeBar: false,
  responsive: true,
  scrollZoom: false,
  doubleClick: false,
  editable: false,
}

export function PlotlyChart({ spec }: { spec: ChartSpec }) {
  return (
    <div className="h-[280px] w-full">
      <Suspense fallback={<Skeleton className="h-full w-full" />}>
        <LazyPlot
          data={spec.data}
          layout={{
            ...spec.layout,
            ...readOnlyLayout,
            autosize: true,
            xaxis: { ...spec.layout.xaxis, ...readOnlyLayout.xaxis },
            yaxis: { ...spec.layout.yaxis, ...readOnlyLayout.yaxis },
          }}
          config={{ ...readOnlyConfig, ...spec.config }}
          useResizeHandler
          className="size-full select-none"
          style={{ width: '100%', height: '100%' }}
        />
      </Suspense>
    </div>
  )
}
