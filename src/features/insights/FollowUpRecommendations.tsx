import { useTranslation } from 'react-i18next'

import { StarterQuestionChips } from '@/features/chat/StarterQuestionChips'
import { useAppStore } from '@/store/useAppStore'

interface FollowUpRecommendationsProps {
  questions: string[]
}

export function FollowUpRecommendations({ questions }: FollowUpRecommendationsProps) {
  const { t } = useTranslation()
  const sendMessage = useAppStore((state) => state.sendMessage)
  const isProcessing = useAppStore((state) => state.isProcessing)
  const isEnhancing = useAppStore((state) => state.isEnhancing)
  const isBusy = isProcessing || isEnhancing

  if (questions.length === 0) {
    return null
  }

  return (
    <section className="space-y-3" aria-label={t('insight.followUpTitle')}>
      <div>
        <h3 className="text-sm font-semibold text-foreground">{t('insight.followUpTitle')}</h3>
        <p className="text-xs text-muted-foreground">{t('insight.followUpSubtitle')}</p>
      </div>
      <StarterQuestionChips
        questions={questions}
        onSelect={(question) => void sendMessage(question)}
        disabled={isBusy}
      />
    </section>
  )
}
