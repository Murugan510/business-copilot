import type { ReactNode } from 'react'

import { AppHeader } from './AppHeader'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <AppHeader />
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  )
}
