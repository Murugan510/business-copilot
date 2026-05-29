import { Send } from 'lucide-react'
import type { FormEvent, KeyboardEvent } from 'react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { VoiceInputButton, VoiceStatusBanner } from '@/features/voice'
import { useAppStore } from '@/store/useAppStore'

export function ChatComposer() {
  const { t } = useTranslation()
  const draft = useAppStore((state) => state.draft)
  const setDraft = useAppStore((state) => state.setDraft)
  const sendMessage = useAppStore((state) => state.sendMessage)
  const isProcessing = useAppStore((state) => state.isProcessing)
  const isEnhancing = useAppStore((state) => state.isEnhancing)
  const isBusy = isProcessing || isEnhancing
  const [isListening, setIsListening] = useState(false)

  const submit = () => {
    if (!draft.trim() || isBusy) {
      return
    }
    void sendMessage()
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border-t border-border bg-background/80 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="mb-2 flex justify-end">
        <VoiceStatusBanner isListening={isListening} />
      </div>
      <div className="flex gap-2">
        <VoiceInputButton disabled={isBusy} onListeningChange={setIsListening} />
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t('chat.placeholder')}
          disabled={isBusy}
          aria-label={t('chat.placeholder')}
          className="h-11 flex-1 rounded-xl bg-background"
        />
        <Button
          type="submit"
          size="icon"
          className="size-11 shrink-0 rounded-xl"
          disabled={isBusy || !draft.trim()}
          aria-label={t('chat.send')}
        >
          <Send className="size-4" />
        </Button>
      </div>
    </form>
  )
}
