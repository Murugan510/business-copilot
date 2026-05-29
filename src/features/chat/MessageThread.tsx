import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { ScrollArea } from '@/components/ui/scroll-area'
import { InsightSkeleton } from '@/features/insights/InsightSkeleton'
import { useAppStore } from '@/store/useAppStore'

import { ChatMessage } from './ChatMessage'
import { TypingIndicator } from './TypingIndicator'

export function MessageThread() {
  const { t } = useTranslation()
  const messages = useAppStore((state) => state.messages)
  const isProcessing = useAppStore((state) => state.isProcessing)
  const isEnhancing = useAppStore((state) => state.isEnhancing)
  const isBusy = isProcessing || isEnhancing
  const bottomRef = useRef<HTMLDivElement>(null)

  const isEmpty = messages.length === 0
  const lastAssistantId = [...messages].reverse().find((m) => m.role === 'assistant')?.id

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isBusy])

  return (
    <ScrollArea className="min-h-0 flex-1">
      <div className="flex flex-col gap-4 p-4">
        {isEmpty ? (
          <p className="py-8 text-center text-sm text-muted-foreground">{t('chat.emptyHint')}</p>
        ) : (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isLatestAssistant={message.id === lastAssistantId}
            />
          ))
        )}

        {isProcessing ? (
          <div className="space-y-3">
            <TypingIndicator />
            <InsightSkeleton />
          </div>
        ) : null}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
