import { useTranslation } from 'react-i18next'

import { PageContainer } from '@/components/layout'
import { ChatPanel } from '@/features/chat/ChatPanel'

export function AskWorkspacePage() {
  const { t } = useTranslation()

  return (
    <PageContainer className="flex flex-1 flex-col gap-4 py-6 lg:max-w-3xl">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t('ask.title')}</h1>
        <p className="text-sm text-muted-foreground">{t('ask.subtitle')}</p>
      </header>
      <ChatPanel />
    </PageContainer>
  )
}
