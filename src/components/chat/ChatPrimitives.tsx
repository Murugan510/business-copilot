import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'

interface StarterQuestionChipsProps {
  questions: readonly string[]
  onSelect: (q: string) => void
  disabled?: boolean
  compact?: boolean
}

export function StarterQuestionChips({
  questions,
  onSelect,
  disabled,
  compact = false,
}: StarterQuestionChipsProps) {
  return (
    <div
      className={cn(
        'flex gap-2',
        compact ? 'scrollbar-none flex-nowrap overflow-x-auto pb-0.5' : 'flex-wrap',
      )}
    >
      {questions.map((q) => (
        <button
          key={q}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(q)}
          className={cn(
            'rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50',
            compact && 'shrink-0',
          )}
        >
          <Badge
            variant="secondary"
            className={cn(
              'cursor-pointer font-normal hover:bg-secondary/80',
              compact ? 'whitespace-nowrap px-2.5 py-1 text-xs' : 'px-3 py-1.5',
            )}
          >
            {q}
          </Badge>
        </button>
      ))}
    </div>
  )
}

interface ChatMessageProps {
  role: 'user' | 'assistant'
  content: string
  bullets?: string[]
  isError?: boolean
}

export function ChatMessageBubble({ role, content, bullets, isError }: ChatMessageProps) {
  const isUser = role === 'user'
  return (
    <div className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm',
          isUser && 'bg-primary text-primary-foreground',
          !isUser && !isError && 'border border-border bg-card',
          !isUser && isError && 'border border-destructive/30 bg-destructive/5',
        )}
      >
        <p className="font-medium">{content}</p>
        {bullets && bullets.length > 0 ? (
          <ul className="mt-2 space-y-1.5 text-muted-foreground">
            {bullets.map((bullet) => (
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

export function TypingIndicator() {
  const { t } = useTranslation()
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="flex gap-1">
        <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:0ms]" />
        <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:150ms]" />
        <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:300ms]" />
      </span>
      {t('companion.typing')}
    </div>
  )
}
