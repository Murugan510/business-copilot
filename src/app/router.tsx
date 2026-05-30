import { Route, Routes } from 'react-router-dom'

import { CompanionPage, HomePage, NotFoundPage } from '@/pages'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/companion" element={<CompanionPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
