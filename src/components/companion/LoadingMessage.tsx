import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'

import { KpiGridSkeleton } from './KpiGrid'

export function LoadingMessage() {
  const { t } = useTranslation()

  return (
    <div className="flex w-full justify-start">
      <article className="w-full space-y-4 rounded-2xl border border-border/70 bg-card p-4 shadow-sm sm:p-5">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span className="flex gap-1">
            <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:0ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:150ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:300ms]" />
          </span>
          {t('companion.analyzing')}
        </div>
        <Skeleton className="h-5 w-3/4" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-4/6" />
        </div>
        <Skeleton className="h-28 w-full rounded-xl" />
        <KpiGridSkeleton />
        <Skeleton className="h-48 w-full rounded-xl" />
      </article>
    </div>
  )
}
