import type { ComponentProps } from 'react'
import createPlotlyComponentModule from 'react-plotly.js/factory'
import PlotlyModule from 'plotly.js-dist-min'

import { resolveDefaultExport } from './plotlyInterop'

const createPlotlyComponent = resolveDefaultExport(createPlotlyComponentModule)
const Plotly = resolveDefaultExport(PlotlyModule)

if (typeof createPlotlyComponent !== 'function') {
  throw new Error('react-plotly.js/factory did not export createPlotlyComponent')
}

const Plot = createPlotlyComponent(Plotly)

type PlotlyPlotProps = ComponentProps<typeof Plot>

export default function PlotlyPlot(props: PlotlyPlotProps) {
  return <Plot {...props} />
}
