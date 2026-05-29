import { beforeEach, describe, expect, it } from 'vitest'

import { resetAppStore } from '@/store/useAppStore'

import { runSendMessageHarness } from './sendMessageHarness'

describe('runSendMessageHarness', () => {
  beforeEach(() => {
    resetAppStore()
  })

  it('demonstrates end-to-end state for a sales question', async () => {
    const result = await runSendMessageHarness('How are sales this month?')

    expect(result.isProcessing).toBe(false)
    expect(result.messages).toHaveLength(2)
    expect(result.messages[0]?.role).toBe('user')
    expect(result.messages[0]?.content).toBe('How are sales this month?')
    expect(result.messages[1]?.role).toBe('assistant')
    expect(result.messages[1]?.content).toBe(result.currentInsight?.summary)
    expect(result.currentInsight).not.toBeNull()
    expect(result.currentInsight?.kpis.length).toBeGreaterThan(0)
    expect(result.currentInsight?.followUpQuestions.length).toBeGreaterThan(0)
  })
})
