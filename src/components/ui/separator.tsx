import { cn } from '@/utils/cn'

function Separator({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('shrink-0 bg-border h-px w-full', className)} {...props} />
}

export { Separator }
