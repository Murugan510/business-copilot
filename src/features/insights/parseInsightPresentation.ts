import type { InsightResponse } from '@/types/insight'

export interface InsightPresentation {
  headline: string
  bullets: string[]
}

export function parseInsightPresentation(insight: InsightResponse): InsightPresentation {
  if (insight.observations.length > 0) {
    return {
      headline: insight.summary,
      bullets: [],
    }
  }

  const sentences = insight.summary
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean)

  const headline = sentences[0] ?? insight.summary
  const sentenceBullets = sentences.slice(1)

  const kpiBullets = insight.kpis.map((kpi) => {
    const helper = kpi.helperText ? ` — ${kpi.helperText}` : ''
    return `${kpi.label}: ${kpi.value}${helper}`
  })

  return {
    headline,
    bullets: sentenceBullets.length > 0 ? sentenceBullets : kpiBullets.slice(0, 3),
  }
}

export function formatIntentLabel(
  intent: InsightResponse['intent'],
  locale: InsightResponse['locale'],
): string {
  const labels: Record<InsightResponse['intent'], { en: string; ta: string }> = {
    sales_overview: { en: 'Sales overview', ta: 'விற்பனை சுருக்கம்' },
    top_products: { en: 'Top products', ta: 'முதன்மை பொருட்கள்' },
    regional_performance: { en: 'Regional performance', ta: 'பிராந்திய செயல்திறன்' },
    revenue_decline: { en: 'Revenue decline', ta: 'வருவாய் வீழ்ச்சி' },
    channel_mix: { en: 'Channel mix', ta: 'சேனல் கலவை' },
  }

  return labels[intent][locale]
}
