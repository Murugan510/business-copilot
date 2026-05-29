import type { AnalyticsResult } from '@/types/analytics'
import type { EnhanceInsightInput, GeminiEnhancement } from '@/types/ai'
import type { InsightResponse } from '@/types/insight'

import { generateGeminiJson, isGeminiConfigured } from './geminiClient'

interface GeminiEnhancementPayload {
  enhancedSummary: string
  observations: string[]
  recommendations: string[]
}

function sanitizeAnalyticsForPrompt(analytics: AnalyticsResult) {
  return {
    intent: analytics.intent,
    entities: analytics.entities,
    summary: analytics.summary,
    metrics: analytics.metrics.map((metric) => ({
      key: metric.key,
      label: metric.label,
      value: metric.value,
      unit: metric.unit,
    })),
    series: analytics.series,
    breakdown: analytics.breakdown,
    comparison: analytics.comparison,
  }
}

function buildEnhancementPrompt(input: EnhanceInsightInput): string {
  const language = input.locale === 'ta' ? 'Tamil' : 'English'
  const analyticsJson = JSON.stringify(sanitizeAnalyticsForPrompt(input.analyticsResult), null, 2)

  return `You are a business intelligence writing assistant for Business Copilot.

CRITICAL RULES:
- The analytics JSON is the ONLY source of truth for numbers and facts.
- Do NOT invent, calculate, or modify any metrics, KPIs, percentages, or revenue figures.
- Do NOT generate chart data or new KPI values.
- Your job is to rewrite and explain what is already in the analytics.
- Respond entirely in ${language}.

User question:
${input.question}

Analytics result (source of truth):
${analyticsJson}

Template summary from the rules engine (you may improve clarity, not numbers):
${input.mockSummary}

Current follow-up suggestions:
${input.mockFollowUpQuestions.map((q) => `- ${q}`).join('\n')}

Return JSON only with this exact shape:
{
  "enhancedSummary": "One or two executive sentences using ONLY facts from analytics",
  "observations": ["2 to 4 short bullet observations grounded in analytics"],
  "recommendations": ["Exactly 3 follow-up questions the user could ask next, in ${language}"]
}`
}

function validateEnhancement(payload: GeminiEnhancementPayload): GeminiEnhancement | null {
  const enhancedSummary = payload.enhancedSummary?.trim()
  if (!enhancedSummary) {
    return null
  }

  const observations = (payload.observations ?? [])
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 5)

  const recommendations = (payload.recommendations ?? [])
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3)

  if (recommendations.length === 0) {
    return null
  }

  return {
    enhancedSummary,
    observations,
    recommendations,
  }
}

export async function enhanceInsight(
  input: EnhanceInsightInput,
): Promise<GeminiEnhancement | null> {
  if (!isGeminiConfigured()) {
    return null
  }

  try {
    const raw = await generateGeminiJson<GeminiEnhancementPayload>(buildEnhancementPrompt(input))
    return validateEnhancement(raw)
  } catch (error) {
    console.error('[Gemini] enhanceInsight failed:', error)
    return null
  }
}

export function applyGeminiEnhancement(
  mockInsight: InsightResponse,
  enhancement: GeminiEnhancement,
): InsightResponse {
  return {
    ...mockInsight,
    summary: enhancement.enhancedSummary,
    followUpQuestions: enhancement.recommendations,
    observations: enhancement.observations,
    source: 'gemini-enhanced',
    generatedAt: new Date().toISOString(),
  }
}

export async function tryEnhanceInsight(
  input: EnhanceInsightInput,
  mockInsight: InsightResponse,
): Promise<InsightResponse> {
  const enhancement = await enhanceInsight(input)
  if (!enhancement) {
    return mockInsight
  }
  return applyGeminiEnhancement(mockInsight, enhancement)
}
