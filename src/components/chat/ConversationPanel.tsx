import { useTranslation } from 'react-i18next'

import { ChatComposer } from '@/components/chat/ChatComposer'
import { MessageThread } from '@/components/chat/MessageThread'
import { Card } from '@/components/ui/card'

export function ConversationPanel() {
  const { t } = useTranslation()

  return (
    <Card className="flex h-full min-h-[min(640px,calc(100svh-10rem))] flex-col overflow-hidden border-border/80 shadow-sm">
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">{t('companion.conversation')}</h2>
        <p className="text-xs text-muted-foreground">{t('companion.conversationHint')}</p>
      </div>
      <MessageThread />
      <ChatComposer />
    </Card>
  )
}
