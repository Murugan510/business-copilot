import { useCallback, useEffect, useRef, useState } from 'react'

import { getRecognitionLanguage } from '@/services/voice/speechLocales'
import {
  getSpeechRecognitionConstructor,
  isSpeechRecognitionSupported,
} from '@/services/voice/speechSupport'
import type { Locale } from '@/types/app'

interface Options {
  locale: Locale
  onTranscript: (text: string, isFinal: boolean) => void
  onListeningChange?: (listening: boolean) => void
  onComplete?: (finalText: string) => void
}

export function useSpeechRecognition({
  locale,
  onTranscript,
  onListeningChange,
  onComplete,
}: Options) {
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const latestRef = useRef('')
  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const setListening = useCallback(
    (v: boolean) => {
      setIsListening(v)
      onListeningChange?.(v)
    },
    [onListeningChange],
  )

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    recognitionRef.current = null
    setListening(false)
  }, [setListening])

  const start = useCallback(() => {
    if (!isSpeechRecognitionSupported() || isListening) return
    const Ctor = getSpeechRecognitionConstructor()
    if (!Ctor) return

    latestRef.current = ''
    const rec = new Ctor()
    rec.lang = getRecognitionLanguage(locale)
    rec.continuous = false
    rec.interimResults = true
    rec.onresult = (e: SpeechRecognitionEvent) => {
      let t = ''
      for (let i = e.resultIndex; i < e.results.length; i++)
        t += e.results[i]?.[0]?.transcript ?? ''
      const trimmed = t.trim()
      if (!trimmed) return
      if (e.results[e.results.length - 1]?.isFinal) latestRef.current = trimmed
      onTranscript(trimmed, e.results[e.results.length - 1]?.isFinal ?? false)
    }
    rec.onerror = () => stop()
    rec.onend = () => {
      recognitionRef.current = null
      setListening(false)
      const final = latestRef.current.trim()
      if (final) onCompleteRef.current?.(final)
    }
    try {
      rec.start()
      recognitionRef.current = rec
      setListening(true)
    } catch {
      setListening(false)
    }
  }, [isListening, locale, onTranscript, setListening, stop])

  useEffect(() => () => recognitionRef.current?.abort(), [])
  useEffect(() => {
    if (isListening) recognitionRef.current?.stop()
  }, [locale, isListening])

  return {
    isListening,
    start,
    stop,
    toggle: () => (isListening ? stop() : start()),
    supported: isSpeechRecognitionSupported(),
  }
}
