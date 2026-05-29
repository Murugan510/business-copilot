import { Mic, MicOff } from 'lucide-react'
import { useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { isVoiceInputSupported } from '@/services/voice'
import { useAppStore } from '@/store/useAppStore'

interface VoiceInputButtonProps {
  disabled?: boolean
  onListeningChange?: (isListening: boolean) => void
}

export function VoiceInputButton({ disabled, onListeningChange }: VoiceInputButtonProps) {
  const { t } = useTranslation()
  const locale = useAppStore((state) => state.locale)
  const draft = useAppStore((state) => state.draft)
  const setDraft = useAppStore((state) => state.setDraft)
  const sendMessage = useAppStore((state) => state.sendMessage)
  const baseDraftRef = useRef('')
  const pendingAutoSendRef = useRef(false)

  const handleListeningChange = useCallback(
    (isListening: boolean) => {
      if (isListening) {
        baseDraftRef.current = draft.trim()
        pendingAutoSendRef.current = true
      }
      onListeningChange?.(isListening)
    },
    [draft, onListeningChange],
  )

  const handleTranscript = useCallback(
    (text: string, isFinal: boolean) => {
      const base = baseDraftRef.current
      const combined = base ? `${base} ${text}` : text
      setDraft(combined)
      if (isFinal) {
        baseDraftRef.current = combined.trim()
      }
    },
    [setDraft],
  )

  const handleRecognitionComplete = useCallback(
    (finalText: string) => {
      if (!pendingAutoSendRef.current || disabled) {
        return
      }
      pendingAutoSendRef.current = false

      const base = baseDraftRef.current
      const fromSpeech = (base ? `${base} ${finalText}` : finalText).trim()
      const question = fromSpeech || useAppStore.getState().draft.trim()
      if (!question) {
        return
      }

      setDraft('')
      void sendMessage(question)
    },
    [disabled, sendMessage, setDraft],
  )

  const { isListening, toggleListening } = useSpeechRecognition({
    locale,
    onTranscript: handleTranscript,
    onListeningChange: handleListeningChange,
    onRecognitionComplete: handleRecognitionComplete,
  })

  if (!isVoiceInputSupported()) {
    return null
  }

  return (
    <Button
      type="button"
      variant={isListening ? 'default' : 'outline'}
      size="icon"
      className="size-11 shrink-0 rounded-xl"
      disabled={disabled}
      onClick={toggleListening}
      aria-pressed={isListening}
      aria-label={isListening ? t('voice.stopListening') : t('voice.startListening')}
      title={isListening ? t('voice.stopListening') : t('voice.startListening')}
    >
      {isListening ? <MicOff className="size-4" aria-hidden /> : <Mic className="size-4" aria-hidden />}
    </Button>
  )
}
