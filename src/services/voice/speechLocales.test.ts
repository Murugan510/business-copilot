import { describe, expect, it } from 'vitest'

import {
  getNarrationLanguage,
  getRecognitionLanguage,
  pickVoiceForLocale,
} from './speechLocales'

describe('speechLocales', () => {
  it('maps app locale to Indian English and Tamil recognition tags', () => {
    expect(getRecognitionLanguage('en')).toBe('en-IN')
    expect(getRecognitionLanguage('ta')).toBe('ta-IN')
    expect(getNarrationLanguage('en')).toBe('en-IN')
    expect(getNarrationLanguage('ta')).toBe('ta-IN')
  })

  it('prefers en-IN and ta-IN voices when available', () => {
    const voices = [
      { lang: 'en-US', name: 'US' },
      { lang: 'en-IN', name: 'India' },
      { lang: 'ta-IN', name: 'Tamil India' },
    ] as SpeechSynthesisVoice[]

    expect(pickVoiceForLocale('en', voices)?.lang).toBe('en-IN')
    expect(pickVoiceForLocale('ta', voices)?.lang).toBe('ta-IN')
  })
})
