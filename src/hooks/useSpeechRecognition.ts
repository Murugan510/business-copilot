import { useCallback, useEffect, useRef, useState } from 'react'

import {
  getRecognitionLanguage,
  getSpeechRecognitionConstructor,
  isSpeechRecognitionSupported,
} from '@/services/voice'
import type { Locale } from '@/types/app'

interface UseSpeechRecognitionOptions {
  locale: Locale
  onTranscript: (text: string, isFinal: boolean) => void
  onListeningChange?: (isListening: boolean) => void
  /** Fires when recognition session ends (mic stops). */
  onRecognitionComplete?: (finalText: string) => void
}

export function useSpeechRecognition({
  locale,
  onTranscript,
  onListeningChange,
  onRecognitionComplete,
}: UseSpeechRecognitionOptions) {
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const latestTranscriptRef = useRef('')
  const supported = isSpeechRecognitionSupported()

  const onRecognitionCompleteRef = useRef(onRecognitionComplete)
  onRecognitionCompleteRef.current = onRecognitionComplete

  const setListening = useCallback(
    (value: boolean) => {
      setIsListening(value)
      onListeningChange?.(value)
    },
    [onListeningChange],
  )

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    recognitionRef.current = null
    setListening(false)
  }, [setListening])

  const startListening = useCallback(() => {
    if (!supported || isListening) {
      return
    }

    const SpeechRecognitionCtor = getSpeechRecognitionConstructor()
    if (!SpeechRecognitionCtor) {
      return
    }

    latestTranscriptRef.current = ''

    const recognition = new SpeechRecognitionCtor()
    recognition.lang = getRecognitionLanguage(locale)
    recognition.continuous = false
    recognition.interimResults = true

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let transcript = ''
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        transcript += event.results[index]?.[0]?.transcript ?? ''
      }
      const trimmed = transcript.trim()
      if (!trimmed) {
        return
      }
      const isFinal = event.results[event.results.length - 1]?.isFinal ?? false
      if (isFinal) {
        latestTranscriptRef.current = trimmed
      }
      onTranscript(trimmed, isFinal)
    }

    recognition.onerror = () => {
      stopListening()
    }

    recognition.onend = () => {
      recognitionRef.current = null
      setListening(false)
      const finalText = latestTranscriptRef.current.trim()
      if (finalText) {
        onRecognitionCompleteRef.current?.(finalText)
      }
    }

    try {
      recognition.start()
      recognitionRef.current = recognition
      setListening(true)
    } catch {
      recognitionRef.current = null
      setListening(false)
    }
  }, [isListening, locale, onTranscript, setListening, stopListening, supported])

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening()
      return
    }
    startListening()
  }, [isListening, startListening, stopListening])

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort()
      recognitionRef.current = null
    }
  }, [])

  useEffect(() => {
    if (isListening) {
      recognitionRef.current?.stop()
    }
  }, [locale])

  return {
    supported,
    isListening,
    startListening,
    stopListening,
    toggleListening,
  }
}
