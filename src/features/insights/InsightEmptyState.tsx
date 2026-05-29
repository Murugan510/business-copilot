import { Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { StarterQuestionChips } from '@/features/chat/StarterQuestionChips'
import { useAppStore } from '@/store/useAppStore'

export function InsightEmptyState() {
  const { t } = useTranslation()
  const sendMessage = useAppStore((state) => state.sendMessage)
  const isProcessing = useAppStore((state) => state.isProcessing)
  const isEnhancing = useAppStore((state) => state.isEnhancing)
  const isBusy = isProcessing || isEnhancing

  const starterQuestions = useMemo(
    () => t('starterQuestions', { returnObjects: true }) as string[],
    [t],
  )

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Sparkles className="size-6" />
      </div>
      <div className="max-w-md space-y-2">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {t('insight.emptyTitle')}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t('insight.emptyDescription')}
        </p>
      </div>
      <StarterQuestionChips
        questions={starterQuestions}
        onSelect={(question) => void sendMessage(question)}
        disabled={isBusy}
        className="justify-center"
      />
    </div>
  )
}
