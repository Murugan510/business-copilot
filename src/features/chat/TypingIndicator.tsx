import { useTranslation } from 'react-i18next'

export function TypingIndicator() {
  const { t } = useTranslation()

  return (
    <div className="flex justify-start" aria-live="polite" aria-label={t('chat.typing')}>
      <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
        <span className="text-xs font-medium text-muted-foreground">{t('chat.typing')}</span>
        <span className="flex gap-1">
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:0ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
        </span>
      </div>
    </div>
  )
}
