import { Send } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ComposerMicButton } from '@/components/chat/ComposerMicButton'
import { VoiceStatusBanner } from '@/components/chat/VoiceStatusBanner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store/useAppStore'

export function BottomComposer() {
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
    <div className="sticky bottom-0 z-10 shrink-0 border-t border-border/80 bg-background/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="px-1"
      >
        <VoiceStatusBanner isListening={isListening} />
        <div className="mt-2 flex gap-2 rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/[0.08] via-primary/[0.04] to-violet-500/[0.06] p-2 shadow-md shadow-primary/10 ring-1 ring-primary/10 transition-all focus-within:border-primary/55 focus-within:shadow-lg focus-within:shadow-primary/15 focus-within:ring-2 focus-within:ring-primary/25">
          <ComposerMicButton
            value={draft}
            onChange={setDraft}
            onComplete={(q) => void sendMessage(q)}
            disabled={isProcessing}
            onListeningChange={setIsListening}
          />
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t('companion.placeholder')}
            disabled={isProcessing}
            className="h-11 flex-1 border-0 bg-transparent px-1 shadow-none placeholder:font-medium placeholder:text-foreground/45 focus-visible:ring-0"
          />
          <Button
            type="submit"
            size="icon"
            className="size-11 shrink-0 rounded-xl bg-primary shadow-sm hover:bg-primary/90"
            disabled={isProcessing || !draft.trim()}
            aria-label={t('companion.send')}
          >
            <Send className="size-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
