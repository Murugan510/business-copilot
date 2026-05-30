import type { ActiveLocale } from '@/features/i18n/localeConfig'
import { getLocaleDefinition, normalizeLocale } from '@/features/i18n/localeConfig'

export function getRecognitionLanguage(locale: ActiveLocale): string {
  return getLocaleDefinition(locale).speechRecognition
}

export function getNarrationLanguage(locale: ActiveLocale): string {
  return getLocaleDefinition(locale).speechNarration
}

export function pickVoiceForLocale(
  locale: ActiveLocale,
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | undefined {
  const prefs = getLocaleDefinition(locale).voicePreferences
  for (const pref of prefs) {
    const match = voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(pref))
    if (match) return match
  }
  const fallbackPrefix = locale
  return voices.find((v) => v.lang.toLowerCase().startsWith(fallbackPrefix))
}

export { normalizeLocale }
