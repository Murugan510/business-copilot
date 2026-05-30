import { Mic, MicOff, Send } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { VoiceStatusBanner } from '@/components/chat/VoiceStatusBanner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { mergeVoiceTranscript } from '@/services/voice/mergeVoiceTranscript'
import { isSpeechRecognitionSupported } from '@/services/voice/speechSupport'
import { useAppStore } from '@/store/useAppStore'

export function VoiceInputButton({
  disabled,
  onListeningChange,
}: {
  disabled?: boolean
  onListeningChange?: (listening: boolean) => void
}) {
  const { t } = useTranslation()
  const locale = useAppStore((s) => s.locale)
  const draft = useAppStore((s) => s.draft)
  const setDraft = useAppStore((s) => s.setDraft)
  const sendMessage = useAppStore((s) => s.sendMessage)
  const baseRef = useRef('')
  const pendingRef = useRef(false)

  const onComplete = useCallback(
    (finalText: string) => {
      if (!pendingRef.current || disabled) return
      pendingRef.current = false
      const prefix = baseRef.current.trim()
      baseRef.current = ''
      const q = mergeVoiceTranscript(prefix, finalText)
      if (q) void sendMessage(q)
    },
    [disabled, sendMessage],
  )

  const { isListening, toggle } = useSpeechRecognition({
    locale,
    onListeningChange: (v) => {
      onListeningChange?.(v)
      if (v) {
        baseRef.current = draft.trim()
        pendingRef.current = true
      }
    },
    onTranscript: (text) => {
      setDraft(mergeVoiceTranscript(baseRef.current, text))
    },
    onComplete,
  })

  if (!isSpeechRecognitionSupported()) return null

  return (
    <Button
      type="button"
      variant={isListening ? 'default' : 'outline'}
      size="icon"
      className="size-11 shrink-0 rounded-xl"
      disabled={disabled}
      onClick={toggle}
      aria-pressed={isListening}
      aria-label={isListening ? t('voice.stopListening') : t('voice.startListening')}
    >
      {isListening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
    </Button>
  )
}

export function ChatComposer() {
  const { t } = useTranslation()
  const draft = useAppStore((s) => s.draft)
  const setDraft = useAppStore((s) => s.setDraft)
  const sendMessage = useAppStore((s) => s.sendMessage)
  const isProcessing = useAppStore((s) => s.isProcessing)
  const [isListening, setIsListening] = useState(false)

  const submit = () => {
    if (!draft.trim() || isProcessing) return
    void sendMessage()
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      className="border-t border-border p-4"
    >
      <VoiceStatusBanner isListening={isListening} />
      <div className="mt-2 flex gap-2">
        <VoiceInputButton disabled={isProcessing} onListeningChange={setIsListening} />
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={t('companion.placeholder')}
          disabled={isProcessing}
          className="h-11 flex-1 rounded-xl"
        />
        <Button
          type="submit"
          size="icon"
          className="size-11 rounded-xl"
          disabled={isProcessing || !draft.trim()}
        >
          <Send className="size-4" />
        </Button>
      </div>
    </form>
  )
}
