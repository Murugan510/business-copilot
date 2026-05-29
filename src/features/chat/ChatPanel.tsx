import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { Card } from '@/components/ui/card'
import { useAppStore } from '@/store/useAppStore'

import { ChatComposer } from './ChatComposer'
import { MessageThread } from './MessageThread'
import { StarterQuestionChips } from './StarterQuestionChips'

export function ChatPanel() {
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
    <Card className="flex h-full min-h-[min(720px,calc(100svh-7rem))] flex-col overflow-hidden border-border/80 shadow-sm">
      <div className="space-y-3 border-b border-border px-4 py-4">
        <div>
          <h2 className="text-sm font-semibold text-foreground">{t('chat.workspaceTitle')}</h2>
          <p className="text-xs text-muted-foreground">{t('chat.workspaceSubtitle')}</p>
        </div>
        <StarterQuestionChips
          questions={starterQuestions}
          onSelect={(question) => void sendMessage(question)}
          disabled={isBusy}
        />
      </div>
      <MessageThread />
      <ChatComposer />
    </Card>
  )
}
