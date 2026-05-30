import type { ChatMessage } from '@/types/app'
import { cn } from '@/utils/cn'

import { ChartRenderer } from './ChartRenderer'
import { CoachLayer } from './CoachLayer'
import { ExploreFurther } from './ExploreFurther'
import { InsightSummary } from './InsightSummary'
import { KpiGrid } from './KpiGrid'
import { RecommendedActions } from './RecommendedActions'

interface MessageBubbleProps {
  message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex w-full justify-end">
        <div className="max-w-[85%] rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm">
          {message.content}
        </div>
      </div>
    )
  }

  if (message.isError) {
    return (
      <div className="flex w-full justify-start">
        <div className="max-w-full rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {message.content}
        </div>
      </div>
    )
  }

  if (message.insight) {
    const isConversation = message.insight.mode === 'conversation'
    const isAnalytics = message.insight.mode === 'analytics'

    return (
      <div className="flex w-full justify-start">
        <article className="w-full max-w-full space-y-5 rounded-2xl border border-border/80 bg-card p-4 shadow-sm sm:p-5">
          <InsightSummary insight={message.insight} />
          {!isConversation ? (
            <>
              <KpiGrid insight={message.insight} />
              {isAnalytics ? <ChartRenderer insight={message.insight} /> : null}
              <RecommendedActions insight={message.insight} />
              <CoachLayer insight={message.insight} />
              <ExploreFurther insight={message.insight} />
            </>
          ) : (
            <ExploreFurther insight={message.insight} />
          )}
        </article>
      </div>
    )
  }

  return (
    <div className="flex w-full justify-start">
      <div
        className={cn(
          'max-w-[85%] rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-sm',
        )}
      >
        <p className="font-medium">{message.content}</p>
        {message.bullets && message.bullets.length > 0 ? (
          <ul className="mt-2 space-y-1.5 text-muted-foreground">
            {message.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )
}
