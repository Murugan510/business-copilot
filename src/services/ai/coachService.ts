import type { CoachEnhancement } from '@/types/coach'
import type { InsightLocale, InsightResponse } from '@/types/insight'

import { buildBusinessContext } from './buildBusinessContext'
import { generateGeminiJson, isGeminiConfigured } from './geminiClient'
import { getStaticCoachEnhancement, getStaticDailyFocus } from './staticCoachFallback'

const LOCALE_NAMES: Record<InsightLocale, string> = {
  en: 'English',
  ta: 'Tamil',
  hi: 'Hindi',
}

interface CoachJsonShape {
  coachSummary: string
  possibleCauses: string[]
  coachingActions: string[]
  risks: string[]
  opportunities: string[]
  nextQuestions: string[]
}

function buildCoachPrompt(
  question: string,
  locale: InsightLocale,
  insight: InsightResponse | undefined,
  mode: 'enhance' | 'coaching' | 'daily',
): string {
  const lang = LOCALE_NAMES[locale]
  const context = buildBusinessContext(insight)

  return `You are Mitra, an expert business coach for retail/e-commerce sales managers.

Respond ONLY in ${lang}. Keep each bullet concise (under 120 characters).

Business data (source of truth — do not contradict these numbers):
${context}

User question: ${question}
Mode: ${mode}

Return JSON with exactly these keys:
{
  "coachSummary": "2 sentence coaching takeaway",
  "possibleCauses": ["...", "...", "..."],
  "coachingActions": ["...", "...", "..."],
  "risks": ["...", "..."],
  "opportunities": ["...", "..."],
  "nextQuestions": ["...", "...", "..."]
}

Be practical, specific to the data, and action-oriented.`
}

function normalizeCoachJson(raw: CoachJsonShape): CoachEnhancement {
  const pick = (arr: string[] | undefined, fallback: string[]) =>
    Array.isArray(arr) && arr.length > 0 ? arr.slice(0, 4) : fallback

  const fallback = getStaticCoachEnhancement('en')

  return {
    coachSummary: raw.coachSummary?.trim() || fallback.coachSummary,
    possibleCauses: pick(raw.possibleCauses, fallback.possibleCauses),
    coachingActions: pick(raw.coachingActions, fallback.coachingActions),
    risks: pick(raw.risks, fallback.risks),
    opportunities: pick(raw.opportunities, fallback.opportunities),
    nextQuestions: pick(raw.nextQuestions, fallback.nextQuestions),
    source: 'gemini',
  }
}

export async function fetchCoachEnhancement(
  question: string,
  locale: InsightLocale,
  insight?: InsightResponse,
): Promise<CoachEnhancement> {
  const fallback = getStaticCoachEnhancement(locale)

  if (!isGeminiConfigured()) {
    return fallback
  }

  try {
    const mode = insight ? 'enhance' : 'coaching'
    const prompt = buildCoachPrompt(question, locale, insight, mode)
    const raw = await generateGeminiJson<CoachJsonShape>(prompt)
    if (!raw) return fallback
    return normalizeCoachJson(raw)
  } catch (error) {
    console.warn('[Mitra Coach] Enhancement failed:', error)
    return fallback
  }
}

export async function fetchDailyCoachFocus(locale: InsightLocale): Promise<{
  focus: string
  source: CoachEnhancement['source']
}> {
  const fallback = getStaticDailyFocus(locale)

  if (!isGeminiConfigured()) {
    return { focus: fallback, source: 'static' }
  }

  try {
    const prompt = buildCoachPrompt(
      'What should the sales manager focus on today?',
      locale,
      undefined,
      'daily',
    )
    const raw = await generateGeminiJson<{ coachSummary: string }>(prompt)
    const focus = raw?.coachSummary?.trim()
    if (focus) return { focus, source: 'gemini' }
    return { focus: fallback, source: 'static' }
  } catch {
    return { focus: fallback, source: 'static' }
  }
}

export { isGeminiConfigured }
