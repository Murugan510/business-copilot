import { Mic, MicOff } from 'lucide-react'
import { useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { mergeVoiceTranscript } from '@/services/voice/mergeVoiceTranscript'
import { isSpeechRecognitionSupported } from '@/services/voice/speechSupport'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/utils/cn'

interface ComposerMicButtonProps {
  value: string
  onChange: (value: string) => void
  onComplete: (finalText: string) => void
  disabled?: boolean
  onListeningChange?: (listening: boolean) => void
  className?: string
}

export function ComposerMicButton({
  value,
  onChange,
  onComplete,
  disabled,
  onListeningChange,
  className,
}: ComposerMicButtonProps) {
  const { t } = useTranslation()
  const locale = useAppStore((s) => s.locale)
  const baseRef = useRef('')
  const pendingRef = useRef(false)
  const speechSupported = isSpeechRecognitionSupported()

  const handleComplete = useCallback(
    (finalText: string) => {
      if (!pendingRef.current || disabled || !speechSupported) return
      pendingRef.current = false
      const prefix = baseRef.current.trim()
      baseRef.current = ''
      const q = mergeVoiceTranscript(prefix, finalText)
      if (!q) return
      onChange(q)
      onComplete(q)
    },
    [disabled, onChange, onComplete, speechSupported],
  )

  const { isListening, toggle } = useSpeechRecognition({
    locale,
    onListeningChange: (listening) => {
      onListeningChange?.(listening)
      if (listening) {
        baseRef.current = value.trim()
        pendingRef.current = true
      }
    },
    onTranscript: (text) => {
      onChange(mergeVoiceTranscript(baseRef.current, text))
    },
    onComplete: handleComplete,
  })

  return (
    <Button
      type="button"
      variant={isListening ? 'default' : 'outline'}
      size="icon"
      className={cn('size-10 shrink-0 rounded-xl sm:size-11', className)}
      disabled={disabled}
      onClick={speechSupported ? toggle : undefined}
      aria-pressed={isListening}
      aria-label={
        speechSupported
          ? isListening
            ? t('voice.stopListening')
            : t('voice.startListening')
          : t('voice.startListening')
      }
      title={!speechSupported ? t('voice.unavailable') : undefined}
    >
      {isListening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
    </Button>
  )
}
