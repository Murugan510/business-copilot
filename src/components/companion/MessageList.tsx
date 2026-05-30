import { useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { StarterQuestionChips } from '@/components/chat/ChatPrimitives'
import { useAppStore } from '@/store/useAppStore'

import { LoadingMessage } from './LoadingMessage'
import { MessageBubble } from './MessageBubble'
import { MitraCoachPanel } from './MitraCoachPanel'

const scrollTargetClass = 'scroll-mt-20'

export function MessageList() {
  const { t } = useTranslation()
  const messages = useAppStore((s) => s.messages)
  const isProcessing = useAppStore((s) => s.isProcessing)
  const sendMessage = useAppStore((s) => s.sendMessage)
  const latestMessageRef = useRef<HTMLDivElement>(null)
  const loadingRef = useRef<HTMLDivElement>(null)

  const starters = useMemo(
    () => t('companion.starterQuestions', { returnObjects: true }) as string[],
    [t],
  )

  useEffect(() => {
    const target = isProcessing ? loadingRef.current : latestMessageRef.current
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [messages.length, isProcessing])

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="flex flex-col gap-5 px-1 py-4 pb-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center gap-5 px-2 py-12 text-center sm:py-16">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold tracking-tight">{t('companion.emptyTitle')}</h2>
              <p className="max-w-md text-sm text-muted-foreground">
                {t('companion.emptyDescription')}
              </p>
            </div>
            <div className="w-full max-w-lg space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t('companion.suggestedQuestions')}
              </p>
              <StarterQuestionChips
                questions={starters}
                onSelect={(q) => void sendMessage(q)}
                disabled={isProcessing}
              />
            </div>
            <MitraCoachPanel />
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={message.id}
              ref={index === messages.length - 1 ? latestMessageRef : undefined}
              className={index === messages.length - 1 ? scrollTargetClass : undefined}
            >
              <MessageBubble message={message} />
            </div>
          ))
        )}
        {isProcessing ? (
          <div ref={loadingRef} className={scrollTargetClass}>
            <LoadingMessage />
          </div>
        ) : null}
      </div>
    </div>
  )
}
