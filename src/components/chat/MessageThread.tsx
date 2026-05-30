import { useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import {
  ChatMessageBubble,
  StarterQuestionChips,
  TypingIndicator,
} from '@/components/chat/ChatPrimitives'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAppStore } from '@/store/useAppStore'

export function MessageThread() {
  const { t } = useTranslation()
  const messages = useAppStore((s) => s.messages)
  const isProcessing = useAppStore((s) => s.isProcessing)
  const sendMessage = useAppStore((s) => s.sendMessage)
  const bottomRef = useRef<HTMLDivElement>(null)

  const starters = useMemo(
    () => t('companion.starterQuestions', { returnObjects: true }) as string[],
    [t],
  )

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isProcessing])

  return (
    <ScrollArea className="min-h-0 flex-1">
      <div className="flex flex-col gap-4 p-4">
        {messages.length === 0 ? (
          <div className="space-y-4 py-8 text-center">
            <h2 className="text-lg font-semibold">{t('companion.emptyTitle')}</h2>
            <p className="text-sm text-muted-foreground">{t('companion.emptyDescription')}</p>
            <StarterQuestionChips
              questions={starters}
              onSelect={(q) => void sendMessage(q)}
              disabled={isProcessing}
            />
          </div>
        ) : (
          messages.map((m) => (
            <ChatMessageBubble
              key={m.id}
              role={m.role}
              content={m.content}
              bullets={m.bullets}
              isError={m.role === 'assistant' && m.content === t('errors.unsupported')}
            />
          ))
        )}
        {isProcessing ? <TypingIndicator /> : null}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
