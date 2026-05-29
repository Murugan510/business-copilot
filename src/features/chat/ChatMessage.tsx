import { useTranslation } from 'react-i18next'

import { useAppStore } from '@/store/useAppStore'
import type { ChatMessage as ChatMessageType } from '@/types/app'
import { cn } from '@/utils/cn'

import { ConversationInsightCard } from './ConversationInsightCard'

interface ChatMessageProps {
  message: ChatMessageType
  isLatestAssistant?: boolean
}

export function ChatMessage({ message, isLatestAssistant = false }: ChatMessageProps) {
  const { t } = useTranslation()
  const isEnhancing = useAppStore((state) => state.isEnhancing)
  const isUser = message.role === 'user'
  const isError =
    !isUser &&
    !message.insight &&
    (message.content.includes(t('errors.assistantErrorHint')) ||
      message.content.includes(t('errors.processingErrorHint')) ||
      message.content === t('errors.unsupported') ||
      message.content === t('errors.emptyQuestion') ||
      message.content === t('errors.processing'))

  if (!isUser && message.insight) {
    return (
      <div className="flex w-full justify-start">
        <ConversationInsightCard
          insight={message.insight}
          isEnhancing={isLatestAssistant && isEnhancing}
        />
      </div>
    )
  }

  return (
    <div className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm',
          isUser && 'bg-primary text-primary-foreground',
          !isUser && !isError && 'border border-border bg-card text-card-foreground',
          !isUser &&
            isError &&
            'border border-destructive/30 bg-destructive/5 text-foreground',
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  )
}
