/** Central locale registry — extend here for Kannada, Telugu, Malayalam */
export interface LocaleDefinition {
  code: string
  label: string
  nativeLabel: string
  speechRecognition: string
  speechNarration: string
  voicePreferences: string[]
  active: boolean
}

export const LOCALE_REGISTRY = {
  en: {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    speechRecognition: 'en-IN',
    speechNarration: 'en-IN',
    voicePreferences: ['en-in', 'en-gb', 'en-us', 'en'],
    active: true,
  },
  ta: {
    code: 'ta',
    label: 'Tamil',
    nativeLabel: 'தமிழ்',
    speechRecognition: 'ta-IN',
    speechNarration: 'ta-IN',
    voicePreferences: ['ta-in', 'ta'],
    active: true,
  },
  hi: {
    code: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    speechRecognition: 'hi-IN',
    speechNarration: 'hi-IN',
    voicePreferences: ['hi-in', 'hi'],
    active: true,
  },
  kn: {
    code: 'kn',
    label: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    speechRecognition: 'kn-IN',
    speechNarration: 'kn-IN',
    voicePreferences: ['kn-in', 'kn'],
    active: false,
  },
  te: {
    code: 'te',
    label: 'Telugu',
    nativeLabel: 'తెలుగు',
    speechRecognition: 'te-IN',
    speechNarration: 'te-IN',
    voicePreferences: ['te-in', 'te'],
    active: false,
  },
  ml: {
    code: 'ml',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    speechRecognition: 'ml-IN',
    speechNarration: 'ml-IN',
    voicePreferences: ['ml-in', 'ml'],
    active: false,
  },
} as const satisfies Record<string, LocaleDefinition>

export type LocaleCode = keyof typeof LOCALE_REGISTRY
export type ActiveLocale = 'en' | 'ta' | 'hi'

export const ACTIVE_LOCALES = (Object.keys(LOCALE_REGISTRY) as LocaleCode[]).filter(
  (code): code is ActiveLocale => LOCALE_REGISTRY[code].active,
)

export function isActiveLocale(value: string): value is ActiveLocale {
  return value === 'en' || value === 'ta' || value === 'hi'
}

export function normalizeLocale(value: string): ActiveLocale {
  if (isActiveLocale(value)) return value
  return 'en'
}

export function getLocaleDefinition(code: ActiveLocale): LocaleDefinition {
  return LOCALE_REGISTRY[code]
}
