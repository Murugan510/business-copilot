import type { AnalyticsIntent } from '@/types/analytics'

import { LOCALE_INTENT_KEYWORDS } from './intentKeywords'

interface IntentRule {
  intent: AnalyticsIntent
  keywords: string[]
  priority: number
}

const BASE_RULES: IntentRule[] = [
  {
    intent: 'attention_needed',
    priority: 90,
    keywords: [
      'attention',
      'needs attention',
      'need attention',
      'what needs',
      'priority',
      'focus',
      'urgent',
      'concern',
      'alert',
      'what should i do',
      'next step',
      'needs focus',
      'north region',
      'in north',
    ],
  },
  {
    intent: 'revenue_decline',
    priority: 80,
    keywords: [
      'decline',
      'declined',
      'dropped',
      'drop',
      'fell',
      'decrease',
      'decreased',
      'down',
      'electronics sales',
      'electronics declining',
      'why are electronics',
      'why did revenue',
      'revenue drop',
      'revenue fell',
    ],
  },
  {
    intent: 'top_products',
    priority: 70,
    keywords: [
      'top product',
      'top products',
      'best product',
      'best products',
      'product performance',
      'best selling',
      'top selling',
      'show products',
      'show top',
    ],
  },
  {
    intent: 'regional_performance',
    priority: 60,
    keywords: [
      'region',
      'regional',
      'regional performance',
      'territory',
      'by region',
      'north',
      'south',
      'east',
      'west',
      'performance by region',
    ],
  },
  {
    intent: 'sales_overview',
    priority: 50,
    keywords: [
      'sales',
      'revenue',
      'overview',
      'how are sales',
      'how are we doing',
      'this month',
      'q1',
      'quarter',
      'sales this month',
      'monthly sales',
      'compare',
      'last quarter',
      'online channel',
    ],
  },
]

function mergeLocaleKeywords(): IntentRule[] {
  const merged = BASE_RULES.map((rule) => ({ ...rule, keywords: [...rule.keywords] }))

  for (const localeKeywords of Object.values(LOCALE_INTENT_KEYWORDS)) {
    for (const rule of merged) {
      const extra = localeKeywords[rule.intent]
      if (extra) rule.keywords.push(...extra)
    }
  }

  return merged
}

const rules = mergeLocaleKeywords()

export function classifyIntent(question: string): AnalyticsIntent | null {
  const normalized = question.toLowerCase().trim()
  if (!normalized) return null

  let best: { intent: AnalyticsIntent; score: number } | null = null

  for (const rule of rules) {
    for (const keyword of rule.keywords) {
      const key = keyword.toLowerCase()
      if (!normalized.includes(key)) continue

      const score = rule.priority + key.length
      if (!best || score > best.score) {
        best = { intent: rule.intent, score }
      }
    }
  }

  return best?.intent ?? null
}
