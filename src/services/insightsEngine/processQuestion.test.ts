import { describe, expect, it } from 'vitest'

import { processQuestion, QuestionProcessingError } from './processQuestion'

describe('processQuestion', () => {
  it('returns InsightResponse for supported business questions', () => {
    const insight = processQuestion('How are sales this month?', 'en')

    expect(insight.source).toBe('mock')
    expect(insight.summary.length).toBeGreaterThan(0)
    expect(insight.kpis.length).toBeGreaterThan(0)
  })

  it('throws for unsupported questions', () => {
    expect(() => processQuestion('What is the weather today?', 'en')).toThrow(
      QuestionProcessingError,
    )
  })

  it('throws for empty questions', () => {
    expect(() => processQuestion('   ', 'en')).toThrow(QuestionProcessingError)
  })
})
