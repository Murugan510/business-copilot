import { useCallback, useEffect, useRef, useState } from 'react'

import {
  getNarrationLanguage,
  isSpeechSynthesisSupported,
  pickVoiceForLocale,
} from '@/services/voice'
import type { Locale } from '@/types/app'

function loadVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) {
    return []
  }
  return window.speechSynthesis.getVoices()
}

interface UseSpeechNarrationOptions {
  locale: Locale
}

export function useSpeechNarration({ locale }: UseSpeechNarrationOptions) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const supported = isSpeechSynthesisSupported()

  const stop = useCallback(() => {
    if (!supported) {
      return
    }
    window.speechSynthesis.cancel()
    utteranceRef.current = null
    setIsSpeaking(false)
  }, [supported])

  const speak = useCallback(
    (text: string) => {
      if (!supported || !text.trim()) {
        return
      }

      stop()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = getNarrationLanguage(locale)

      const voices = loadVoices()
      const voice = pickVoiceForLocale(locale, voices)
      if (voice) {
        utterance.voice = voice
      }

      utterance.onend = () => {
        utteranceRef.current = null
        setIsSpeaking(false)
      }

      utterance.onerror = () => {
        utteranceRef.current = null
        setIsSpeaking(false)
      }

      utteranceRef.current = utterance
      setIsSpeaking(true)
      window.speechSynthesis.speak(utterance)
    },
    [locale, stop, supported],
  )

  const toggle = useCallback(
    (text: string) => {
      if (isSpeaking) {
        stop()
        return
      }
      speak(text)
    },
    [isSpeaking, speak, stop],
  )

  useEffect(() => {
    if (!supported) {
      return
    }

    const refreshVoices = () => {
      loadVoices()
    }

    refreshVoices()
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices)
      stop()
    }
  }, [stop, supported])

  useEffect(() => {
    stop()
  }, [locale, stop])

  return {
    supported,
    isSpeaking,
    speak,
    stop,
    toggle,
  }
}
