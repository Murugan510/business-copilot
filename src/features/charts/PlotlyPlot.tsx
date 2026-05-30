import type { ComponentProps } from 'react'
import createPlotlyComponentModule from 'react-plotly.js/factory'
import PlotlyModule from 'plotly.js-dist-min'

import { resolveDefaultExport } from './plotlyInterop'

const createPlotlyComponent = resolveDefaultExport(createPlotlyComponentModule)
const Plotly = resolveDefaultExport(PlotlyModule)
const Plot = createPlotlyComponent(Plotly as never)

type PlotlyPlotProps = ComponentProps<typeof Plot>

export default function PlotlyPlot(props: PlotlyPlotProps) {
  return <Plot {...props} />
}
