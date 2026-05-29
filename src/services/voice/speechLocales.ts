import type { Locale } from '@/types/app'

const RECOGNITION_LOCALES: Record<Locale, string> = {
  en: 'en-IN',
  ta: 'ta-IN',
}

const NARRATION_LOCALES: Record<Locale, string> = {
  en: 'en-IN',
  ta: 'ta-IN',
}

const VOICE_PREFERENCE_PREFIXES: Record<Locale, string[]> = {
  en: ['en-in', 'en-gb', 'en-us', 'en'],
  ta: ['ta-in', 'ta'],
}

export function getRecognitionLanguage(locale: Locale): string {
  return RECOGNITION_LOCALES[locale]
}

export function getNarrationLanguage(locale: Locale): string {
  return NARRATION_LOCALES[locale]
}

function normalizeLangTag(lang: string): string {
  return lang.toLowerCase().replace('_', '-')
}

export function pickVoiceForLocale(
  locale: Locale,
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) {
    return undefined
  }

  const prefixes = VOICE_PREFERENCE_PREFIXES[locale]

  for (const prefix of prefixes) {
    const match = voices.find((voice) => normalizeLangTag(voice.lang).startsWith(prefix))
    if (match) {
      return match
    }
  }

  const fallbackPrefix = locale === 'ta' ? 'ta' : 'en'
  return voices.find((voice) => normalizeLangTag(voice.lang).startsWith(fallbackPrefix))
}
