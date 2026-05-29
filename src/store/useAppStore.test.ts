import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { runQuery } from '@/services/analytics/runQuery'
import * as geminiClient from '@/services/ai/geminiClient'
import * as enhanceInsightModule from '@/services/ai/enhanceInsight'
import * as processQuestionModule from '@/services/insightsEngine/processQuestion'
import type { InsightResponse } from '@/types/insight'

import { resetAppStore, useAppStore } from './useAppStore'

vi.mock('@/services/ai/geminiClient', async (importOriginal) => {
  const actual = await importOriginal<typeof geminiClient>()
  return {
    ...actual,
    isGeminiConfigured: vi.fn(() => false),
  }
})

const mockAnalytics = runQuery('sales_overview', {})

const mockInsight: InsightResponse = {
  intent: 'sales_overview',
  locale: 'en',
  entities: mockAnalytics.entities,
  analytics: mockAnalytics,
  summary: 'Revenue increased 12% this month.',
  mockSummary: 'Revenue increased 12% this month.',
  kpis: [],
  followUpQuestions: ['Which region is performing best?'],
  observations: [],
  source: 'mock',
  generatedAt: '2025-01-01T00:00:00.000Z',
}

describe('useAppStore', () => {
  beforeEach(() => {
    resetAppStore()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('sendMessage success path updates messages and currentInsight', async () => {
    await useAppStore.getState().sendMessage('How are sales this month?')

    const state = useAppStore.getState()

    expect(state.isProcessing).toBe(false)
    expect(state.messages).toHaveLength(2)
    expect(state.messages[0]?.role).toBe('user')
    expect(state.messages[0]?.content).toBe('How are sales this month?')
    expect(state.messages[1]?.role).toBe('assistant')
    expect(state.currentInsight).not.toBeNull()
    expect(state.messages[1]?.insight).toEqual(state.currentInsight)
    expect(state.messages[1]?.content).toBe(state.currentInsight?.summary)
    expect(state.draft).toBe('')
  })

  it('uses draft when sendMessage is called without text', async () => {
    useAppStore.getState().setDraft('Give me a Q1 sales overview')
    await useAppStore.getState().sendMessage()

    const state = useAppStore.getState()
    expect(state.messages[0]?.content).toBe('Give me a Q1 sales overview')
    expect(state.draft).toBe('')
  })

  it('unsupported question adds error assistant message and preserves insight', async () => {
    vi.spyOn(processQuestionModule, 'processQuestion').mockReturnValue(mockInsight)

    await useAppStore.getState().sendMessage('Give me a Q1 sales overview')
    const insightBefore = useAppStore.getState().currentInsight

    vi.restoreAllMocks()

    await useAppStore.getState().sendMessage('What is the weather today?')

    const state = useAppStore.getState()

    expect(state.isProcessing).toBe(false)
    expect(state.messages).toHaveLength(4)
    expect(state.messages[3]?.role).toBe('assistant')
    expect(state.messages[3]?.content).toMatch(/could not understand|புரிந்துகொள்ளவில்லை/)
    expect(state.currentInsight).toEqual(insightBefore)
  })

  it('transitions isProcessing during sendMessage', async () => {
    const processingStates: boolean[] = []

    vi.spyOn(processQuestionModule, 'processQuestion').mockImplementation(() => {
      processingStates.push(useAppStore.getState().isProcessing)
      return mockInsight
    })

    await useAppStore.getState().sendMessage('How are sales this month?')

    expect(processingStates).toContain(true)
    expect(useAppStore.getState().isProcessing).toBe(false)
  })

  it('clears conversation state', async () => {
    await useAppStore.getState().sendMessage('Give me a Q1 sales overview')
    useAppStore.getState().clearConversation()

    const state = useAppStore.getState()
    expect(state.messages).toEqual([])
    expect(state.currentInsight).toBeNull()
    expect(state.draft).toBe('')
    expect(state.isProcessing).toBe(false)
  })

  it('does not send while already processing', async () => {
    useAppStore.setState({ isProcessing: true })
    await useAppStore.getState().sendMessage('Second question while busy')
    expect(useAppStore.getState().messages).toHaveLength(0)
  })

  it('enhances insight when Gemini is configured', async () => {
    vi.mocked(geminiClient.isGeminiConfigured).mockReturnValue(true)

    const enhancedInsight: InsightResponse = {
      ...mockInsight,
      summary: 'Gemini-enhanced summary.',
      observations: ['Observation from AI'],
      followUpQuestions: ['Enhanced follow-up?'],
      source: 'gemini-enhanced',
    }

    vi.spyOn(processQuestionModule, 'processQuestion').mockReturnValue(mockInsight)
    vi.spyOn(enhanceInsightModule, 'tryEnhanceInsight').mockResolvedValue(enhancedInsight)

    await useAppStore.getState().sendMessage('How are sales this month?')

    const state = useAppStore.getState()
    expect(state.isEnhancing).toBe(false)
    expect(state.currentInsight?.source).toBe('gemini-enhanced')
    expect(state.messages[1]?.content).toBe('Gemini-enhanced summary.')
    expect(state.messages[1]?.insight?.observations).toEqual(['Observation from AI'])
    expect(state.currentInsight?.observations).toEqual(['Observation from AI'])
  })

  it('handles unexpected processing errors', async () => {
    vi.spyOn(processQuestionModule, 'processQuestion').mockImplementation(() => {
      throw new Error('boom')
    })

    await useAppStore.getState().sendMessage('Give me a Q1 sales overview')

    const state = useAppStore.getState()
    expect(state.isProcessing).toBe(false)
    expect(state.messages[1]?.content).toMatch(/Something went wrong|பிழை/)
    expect(state.currentInsight).toBeNull()
  })
})
