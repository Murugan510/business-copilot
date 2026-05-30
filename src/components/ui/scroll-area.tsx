import * as React from 'react'

import { cn } from '@/utils/cn'

function ScrollArea({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn('overflow-y-auto', className)} {...props}>
      {children}
    </div>
  )
}

export { ScrollArea }
