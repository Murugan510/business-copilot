import { createBrowserRouter } from 'react-router-dom'

import { AppShell } from '@/components/layout'
import { AskWorkspacePage, LandingPage, NotFoundPage } from '@/pages'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },
      {
        path: '/ask',
        element: <AskWorkspacePage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
