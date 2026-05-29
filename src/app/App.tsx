import { RouterProvider } from 'react-router-dom'

import { LocaleSync } from '@/features/i18n/LocaleSync'

import { router } from './router'

export function App() {
  return (
    <>
      <LocaleSync />
      <RouterProvider router={router} />
    </>
  )
}
