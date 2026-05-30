import { useCallback, useEffect, useState } from 'react'

import { buildNarrationScript } from '@/services/voice/buildNarrationScript'
import { getNarrationLanguage, pickVoiceForLocale } from '@/services/voice/speechLocales'
import { isSpeechSynthesisSupported } from '@/services/voice/speechSupport'
import type { Locale } from '@/types/app'
import type { InsightResponse } from '@/types/insight'

export function useSpeechNarration(locale: Locale) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const supported = isSpeechSynthesisSupported()

  const stop = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [supported])

  const speakInsight = useCallback(
    (insight: InsightResponse) => {
      if (!supported) return
      stop()
      const text = buildNarrationScript(insight)
      const u = new SpeechSynthesisUtterance(text)
      u.lang = getNarrationLanguage(locale)
      const voice = pickVoiceForLocale(locale, window.speechSynthesis.getVoices())
      if (voice) u.voice = voice
      u.onend = () => setIsSpeaking(false)
      u.onerror = () => setIsSpeaking(false)
      setIsSpeaking(true)
      window.speechSynthesis.speak(u)
    },
    [locale, stop, supported],
  )

  useEffect(() => {
    if (!supported) return
    const fn = () => window.speechSynthesis.getVoices()
    fn()
    window.speechSynthesis.addEventListener('voiceschanged', fn)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', fn)
      stop()
    }
  }, [stop, supported])

  return {
    isSpeaking,
    speakInsight,
    stop,
    supported,
    toggle: (insight: InsightResponse) => (isSpeaking ? stop() : speakInsight(insight)),
  }
}
