import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { createMockInsight } from '@/test-utils/mockInsight'

import {
  applyGeminiEnhancement,
  enhanceInsight,
  tryEnhanceInsight,
} from './enhanceInsight'
import * as geminiClient from './geminiClient'

describe('enhanceInsight', () => {
  beforeEach(() => {
    vi.spyOn(geminiClient, 'isGeminiConfigured').mockReturnValue(true)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns null when Gemini is not configured', async () => {
    vi.spyOn(geminiClient, 'isGeminiConfigured').mockReturnValue(false)

    const result = await enhanceInsight({
      question: 'How are sales?',
      analyticsResult: createMockInsight().analytics,
      locale: 'en',
      mockSummary: 'Mock summary',
      mockFollowUpQuestions: ['Follow up?'],
    })

    expect(result).toBeNull()
  })

  it('applies validated Gemini enhancement to mock insight', () => {
    const mockInsight = createMockInsight()

    const enhanced = applyGeminiEnhancement(mockInsight, {
      enhancedSummary: 'Executive summary from Gemini.',
      observations: ['Observation one', 'Observation two'],
      recommendations: ['Q1', 'Q2', 'Q3'],
    })

    expect(enhanced.summary).toBe('Executive summary from Gemini.')
    expect(enhanced.mockSummary).toBe(mockInsight.mockSummary)
    expect(enhanced.observations).toEqual(['Observation one', 'Observation two'])
    expect(enhanced.followUpQuestions).toEqual(['Q1', 'Q2', 'Q3'])
    expect(enhanced.source).toBe('gemini-enhanced')
  })

  it('falls back to mock insight when Gemini fails', async () => {
    vi.spyOn(geminiClient, 'generateGeminiJson').mockRejectedValue(new Error('network'))

    const mockInsight = createMockInsight()
    const result = await tryEnhanceInsight(
      {
        question: 'How are sales?',
        analyticsResult: mockInsight.analytics,
        locale: 'en',
        mockSummary: mockInsight.mockSummary,
        mockFollowUpQuestions: mockInsight.followUpQuestions,
      },
      mockInsight,
    )

    expect(result).toEqual(mockInsight)
    expect(result.source).toBe('mock')
  })

  it('returns enhancement when Gemini responds with valid JSON', async () => {
    vi.spyOn(geminiClient, 'generateGeminiJson').mockResolvedValue({
      enhancedSummary: 'Enhanced narrative.',
      observations: ['Grounded observation'],
      recommendations: ['A', 'B', 'C'],
    })

    const mockInsight = createMockInsight()
    const result = await tryEnhanceInsight(
      {
        question: 'How are sales?',
        analyticsResult: mockInsight.analytics,
        locale: 'en',
        mockSummary: mockInsight.mockSummary,
        mockFollowUpQuestions: mockInsight.followUpQuestions,
      },
      mockInsight,
    )

    expect(result.source).toBe('gemini-enhanced')
    expect(result.summary).toBe('Enhanced narrative.')
  })
})
