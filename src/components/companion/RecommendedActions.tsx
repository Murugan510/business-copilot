import { ChevronRight, Lightbulb, Target, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { InsightResponse } from '@/types/insight'

const actionIcons = [Target, TrendingUp, Lightbulb]

interface RecommendedActionsProps {
  insight: InsightResponse
}

export function RecommendedActions({ insight }: RecommendedActionsProps) {
  const { t } = useTranslation()

  if (insight.recommendedActions.length === 0) return null

  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-200">
        <span aria-hidden>🚨</span>
        {t('insight.recommendedActions')}
      </h3>
      <div className="overflow-hidden rounded-xl border-2 border-amber-500/40 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/80 shadow-md dark:from-amber-950/50 dark:via-orange-950/40 dark:to-amber-900/30">
        <ul className="divide-y divide-amber-500/25">
          {insight.recommendedActions.map((action, index) => {
            const Icon = actionIcons[index % actionIcons.length]
            return (
              <li key={action.title} className="flex items-start gap-3 p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 font-semibold text-amber-800 dark:text-amber-200">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-start gap-2">
                    <Icon className="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-300" />
                    <p className="text-sm font-semibold leading-snug text-amber-950 dark:text-amber-50">
                      {action.title}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-amber-900/80 dark:text-amber-100/80">
                    {action.reason}
                  </p>
                  <p className="text-xs font-medium text-amber-800 dark:text-amber-200">
                    → {action.nextStep}
                  </p>
                </div>
                <ChevronRight
                  className="mt-1 size-4 shrink-0 text-amber-600/60 dark:text-amber-400/60"
                  aria-hidden
                />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
