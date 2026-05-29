import type { Config, Layout } from 'plotly.js'

export const CHART_COLORS: string[] = [
  'hsl(222 47% 35%)',
  'hsl(215 16% 47%)',
  'hsl(199 89% 48%)',
  'hsl(220 14% 71%)',
  'hsl(222 47% 55%)',
]

export const DEFAULT_CHART_CONFIG: Partial<Config> = {
  displayModeBar: false,
  responsive: true,
  displaylogo: false,
}

export function baseLayout(overrides: Partial<Layout> = {}): Partial<Layout> {
  return {
    autosize: true,
    margin: { l: 52, r: 20, t: 12, b: 48 },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    font: {
      family: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      size: 12,
      color: 'hsl(215 16% 47%)',
    },
    xaxis: {
      gridcolor: 'hsl(220 13% 91%)',
      zerolinecolor: 'hsl(220 13% 91%)',
    },
    yaxis: {
      gridcolor: 'hsl(220 13% 91%)',
      zerolinecolor: 'hsl(220 13% 91%)',
    },
    ...overrides,
  }
}
