import { useTranslation } from 'react-i18next'

import { StarterQuestionChips } from '@/components/chat/ChatPrimitives'
import { useAppStore } from '@/store/useAppStore'
import type { InsightResponse } from '@/types/insight'

interface ExploreFurtherProps {
  insight: InsightResponse
}

export function ExploreFurther({ insight }: ExploreFurtherProps) {
  const { t } = useTranslation()
  const sendMessage = useAppStore((s) => s.sendMessage)
  const isProcessing = useAppStore((s) => s.isProcessing)

  const questions = [...insight.followUpQuestions, ...(insight.coach?.nextQuestions ?? [])].filter(
    (q, i, arr) => arr.indexOf(q) === i,
  )

  if (questions.length === 0) return null

  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <span aria-hidden>💡</span>
        {t('insight.followUps')}
      </h3>
      <StarterQuestionChips
        questions={questions}
        onSelect={(q) => void sendMessage(q)}
        disabled={isProcessing}
      />
    </section>
  )
}
