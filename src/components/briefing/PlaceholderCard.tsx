import type { LucideIcon } from 'lucide-react'

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/utils/cn'

interface PlaceholderCardProps {
  title: string
  description: string
  icon?: LucideIcon
  className?: string
}

export function PlaceholderCard({
  title,
  description,
  icon: Icon,
  className,
}: PlaceholderCardProps) {
  return (
    <Card className={cn('h-full border-border/80 shadow-sm', className)}>
      <CardHeader>
        {Icon ? (
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="size-5" aria-hidden />
          </div>
        ) : null}
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  )
}
