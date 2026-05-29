import { useTranslation } from 'react-i18next'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface InsightObservationsCardProps {
  observations: string[]
}

export function InsightObservationsCard({ observations }: InsightObservationsCardProps) {
  const { t } = useTranslation()

  if (observations.length === 0) {
    return null
  }

  return (
    <Card className="border-border/80 shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-foreground">
          {t('insight.observationsTitle')}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
          {observations.map((observation) => (
            <li key={observation} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" aria-hidden />
              <span>{observation}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
