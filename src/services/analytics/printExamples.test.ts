import { describe, it } from 'vitest'

import { classifyIntent } from '@/services/nlp/classifyIntent'

import { runQuery } from './runQuery'

const EXAMPLES = [
  'Give me a Q1 sales overview',
  'What are our top products this quarter?',
  'Which region is performing best?',
  'Why did revenue decline in February?',
  'How is our online channel mix trending in Q1?',
] as const

describe('analytics examples (documentation)', () => {
  it('prints sample outputs for all intents', () => {
    for (const question of EXAMPLES) {
      const classification = classifyIntent(question)
      const result = runQuery(classification.intent, classification.entities)
      console.log(
        JSON.stringify(
          {
            question,
            intent: classification.intent,
            entities: classification.entities,
            matchedKeywords: classification.matchedKeywords,
            result,
          },
          null,
          2,
        ),
      )
    }
  })
})
