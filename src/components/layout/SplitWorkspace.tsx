import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

interface SplitWorkspaceProps {
  left: ReactNode
  right: ReactNode
  className?: string
}

export function SplitWorkspace({ left, right, className }: SplitWorkspaceProps) {
  return (
    <div
      className={cn(
        'grid min-h-[min(640px,calc(100svh-10rem))] gap-4 lg:grid-cols-2 lg:gap-6',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col">{left}</div>
      <div className="flex min-w-0 flex-col">{right}</div>
    </div>
  )
}
