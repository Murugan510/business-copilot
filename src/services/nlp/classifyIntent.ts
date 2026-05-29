import type { AnalyticsEntities, AnalyticsIntent, IntentClassification } from '@/types/analytics'

interface IntentRule {
  intent: AnalyticsIntent
  keywords: string[]
}

const INTENT_RULES: IntentRule[] = [
  {
    intent: 'revenue_decline',
    keywords: [
      'decline',
      'declining',
      'drop',
      'dropped',
      'decrease',
      'decreased',
      'down',
      'dip',
      'fall',
      'falling',
      'slump',
      'slowdown',
    ],
  },
  {
    intent: 'top_products',
    keywords: [
      'top product',
      'top products',
      'best product',
      'best selling',
      'bestseller',
      'best sellers',
      'product ranking',
      'leading product',
      'highest selling product',
    ],
  },
  {
    intent: 'regional_performance',
    keywords: [
      'by region',
      'regional',
      'region performance',
      'regions',
      'south region',
      'north region',
      'east region',
      'west region',
      'which region',
      'strongest region',
      'best region',
    ],
  },
  {
    intent: 'channel_mix',
    keywords: [
      'channel',
      'channels',
      'channel mix',
      'online',
      'retail',
      'partner',
      'distribution',
      'sales mix',
      'where are we selling',
    ],
  },
  {
    intent: 'sales_overview',
    keywords: [
      'overview',
      'summary',
      'total sales',
      'total revenue',
      'how are sales',
      'how are we doing',
      'sales performance',
      'revenue summary',
      'overall performance',
      'q1',
      'quarter',
    ],
  },
]

const REGION_ALIASES: Record<string, string> = {
  south: 'south',
  north: 'north',
  east: 'east',
  west: 'west',
}

const CHANNEL_ALIASES: Record<string, string> = {
  online: 'online',
  retail: 'retail',
  partner: 'partner',
  partners: 'partner',
}

const CATEGORY_ALIASES: Record<string, string> = {
  electronics: 'electronics',
  electronic: 'electronics',
  apparel: 'apparel',
  clothing: 'apparel',
  home: 'home',
}

function extractEntities(question: string): AnalyticsEntities {
  const normalized = question.toLowerCase()
  const entities: AnalyticsEntities = {}

  for (const [alias, regionId] of Object.entries(REGION_ALIASES)) {
    if (normalized.includes(alias)) {
      entities.regionId = regionId
      break
    }
  }

  for (const [alias, channel] of Object.entries(CHANNEL_ALIASES)) {
    if (normalized.includes(alias)) {
      entities.channel = channel
      break
    }
  }

  for (const [alias, category] of Object.entries(CATEGORY_ALIASES)) {
    if (normalized.includes(alias)) {
      entities.category = category
      break
    }
  }

  if (normalized.includes('january') || normalized.includes('jan ')) {
    entities.periodStart = '2025-01-01'
    entities.periodEnd = '2025-01-31'
  } else if (normalized.includes('february') || normalized.includes('feb ')) {
    entities.periodStart = '2025-02-01'
    entities.periodEnd = '2025-02-28'
  } else if (normalized.includes('march') || normalized.includes('mar ')) {
    entities.periodStart = '2025-03-01'
    entities.periodEnd = '2025-03-31'
  } else if (normalized.includes('q1') || normalized.includes('quarter')) {
    entities.periodStart = '2025-01-01'
    entities.periodEnd = '2025-03-31'
  }

  return entities
}

export function classifyIntent(question: string): IntentClassification {
  const normalized = question.trim().toLowerCase()

  if (!normalized) {
    return {
      intent: 'sales_overview',
      entities: { periodStart: '2025-01-01', periodEnd: '2025-03-31' },
      matchedKeywords: [],
    }
  }

  const entities = extractEntities(question)

  for (const rule of INTENT_RULES) {
    const matchedKeywords = rule.keywords.filter((keyword) => normalized.includes(keyword))
    if (matchedKeywords.length > 0) {
      return {
        intent: rule.intent,
        entities,
        matchedKeywords,
      }
    }
  }

  return {
    intent: 'sales_overview',
    entities:
      entities.periodStart && entities.periodEnd
        ? entities
        : { ...entities, periodStart: '2025-01-01', periodEnd: '2025-03-31' },
    matchedKeywords: [],
  }
}
