import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { PageContainer } from '@/components/layout'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <PageContainer>
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">{t('notFound.title')}</h1>
        <p className="text-sm text-muted-foreground">{t('notFound.description')}</p>
        <Link
          to="/"
          className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
        >
          {t('notFound.cta')}
        </Link>
      </div>
    </PageContainer>
  )
}
