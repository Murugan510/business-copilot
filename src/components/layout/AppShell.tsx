import { Outlet } from 'react-router-dom'

import { AppHeader } from './AppHeader'

export function AppShell() {
  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <Outlet />
    </div>
  )
}
