import { Link } from 'react-router-dom'

import { PageContainer } from '@/components/layout'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <PageContainer className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Button asChild variant="outline">
        <Link to="/">Back to home</Link>
      </Button>
    </PageContainer>
  )
}
