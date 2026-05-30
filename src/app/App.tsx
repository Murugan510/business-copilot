import { BrowserRouter } from 'react-router-dom'

import { AppShell } from '@/components/layout'
import { LocaleSync } from '@/features/i18n/LocaleSync'
import { AppRouter } from '@/app/router'

export function App() {
  return (
    <BrowserRouter>
      <LocaleSync />
      <AppShell>
        <AppRouter />
      </AppShell>
    </BrowserRouter>
  )
}
