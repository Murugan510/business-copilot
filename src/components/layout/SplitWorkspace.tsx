import type { ReactNode } from 'react'

import { cn } from '@/utils/cn'

interface SplitWorkspaceProps {
  left: ReactNode
  right: ReactNode
  className?: string
}

export function SplitWorkspace({ left, right, className }: SplitWorkspaceProps) {
  return (
    <div className={cn('grid flex-1 gap-4 lg:grid-cols-2 lg:gap-6', 'min-h-0', className)}>
      <div className="flex min-h-[min(640px,70vh)] min-w-0 flex-col">{left}</div>
      <div className="flex min-h-[min(640px,70vh)] min-w-0 flex-col">{right}</div>
    </div>
  )
}
