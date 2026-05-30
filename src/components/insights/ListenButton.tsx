import { Square, Volume2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useSpeechNarration } from '@/hooks/useSpeechNarration'
import type { InsightResponse } from '@/types/insight'

export function ListenButton({ insight }: { insight: InsightResponse }) {
  const { t } = useTranslation()
  const { isSpeaking, toggle, supported } = useSpeechNarration(insight.locale)

  if (!supported) return null

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="gap-1.5"
      onClick={() => toggle(insight)}
    >
      {isSpeaking ? (
        <>
          <Square className="size-3.5 fill-current" /> {t('voice.stop')}
        </>
      ) : (
        <>
          <Volume2 className="size-3.5" /> {t('voice.listen')}
        </>
      )}
    </Button>
  )
}
