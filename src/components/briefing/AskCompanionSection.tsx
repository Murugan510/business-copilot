import { Send } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { ComposerMicButton } from '@/components/chat/ComposerMicButton'
import { StarterQuestionChips } from '@/components/chat/ChatPrimitives'
import { VoiceStatusBanner } from '@/components/chat/VoiceStatusBanner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/utils/cn'

export function AskCompanionSection() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queueQuestion = useAppStore((s) => s.queueQuestion)
  const isProcessing = useAppStore((s) => s.isProcessing)
  const [question, setQuestion] = useState('')
  const [isListening, setIsListening] = useState(false)

  const homeQuestions = useMemo(
    () => t('home.companionQuestions', { returnObjects: true }) as string[],
    [t],
  )

  const goToCompanion = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed || isProcessing) return
    queueQuestion(trimmed)
    setQuestion('')
    navigate('/companion', { state: { question: trimmed } })
  }

  const hasQuestion = question.trim().length > 0

  return (
    <div className="sticky bottom-0 z-10 shrink-0 border-t border-border/80 bg-background/95 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mb-2 px-1">
        <StarterQuestionChips
          questions={homeQuestions}
          onSelect={goToCompanion}
          disabled={isProcessing}
          compact
        />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          goToCompanion(question)
        }}
        className="px-1"
      >
        <VoiceStatusBanner isListening={isListening} />
        <div
          className={cn(
            'mt-2 flex items-center gap-2 rounded-2xl border-2 p-2 shadow-md transition-all',
            'border-primary/30 bg-gradient-to-br from-primary/[0.08] via-primary/[0.04] to-violet-500/[0.06]',
            'shadow-primary/10 ring-1 ring-primary/10',
            'focus-within:border-primary/55 focus-within:shadow-lg focus-within:shadow-primary/15 focus-within:ring-2 focus-within:ring-primary/25',
          )}
        >
          <ComposerMicButton
            value={question}
            onChange={setQuestion}
            onComplete={goToCompanion}
            disabled={isProcessing}
            onListeningChange={setIsListening}
          />
          <Input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t('companion.placeholder')}
            disabled={isProcessing}
            aria-label={t('home.askCompanion')}
            className="h-10 flex-1 border-0 bg-transparent px-1 text-sm shadow-none placeholder:font-medium placeholder:text-foreground/45 focus-visible:ring-0 sm:h-11"
          />
          <Button
            type="submit"
            size="icon"
            className={cn(
              'size-10 shrink-0 rounded-xl shadow-sm transition-colors sm:size-11',
              hasQuestion ? 'bg-primary hover:bg-primary/90' : 'bg-primary/80 hover:bg-primary',
            )}
            disabled={isProcessing || !hasQuestion}
            aria-label={t('companion.send')}
          >
            <Send className="size-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
