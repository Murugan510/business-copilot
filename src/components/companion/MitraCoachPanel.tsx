import { useTranslation } from 'react-i18next'

import { StarterQuestionChips } from '@/components/chat/ChatPrimitives'
import { useAppStore } from '@/store/useAppStore'

export function MitraCoachPanel() {
  const { t } = useTranslation()
  const sendMessage = useAppStore((s) => s.sendMessage)
  const isProcessing = useAppStore((s) => s.isProcessing)

  const prompts = t('coach.prompts', { returnObjects: true }) as string[]

  return (
    <div className="w-full max-w-lg space-y-3 rounded-xl border border-violet-500/25 bg-violet-500/5 p-4 text-left">
      <div className="space-y-1">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <span aria-hidden>🧠</span>
          {t('coach.panelTitle')}
        </h3>
        <p className="text-xs text-muted-foreground">{t('coach.panelDescription')}</p>
      </div>
      <StarterQuestionChips
        questions={prompts}
        onSelect={(q) => void sendMessage(q)}
        disabled={isProcessing}
      />
    </div>
  )
}
