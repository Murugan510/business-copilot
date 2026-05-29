import { Square, Volume2 } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useSpeechNarration } from '@/hooks/useSpeechNarration'
import { buildNarrationScript, isVoiceNarrationSupported } from '@/services/voice'
import type { InsightResponse } from '@/types/insight'

interface InsightListenButtonProps {
  insight: InsightResponse
}

export function InsightListenButton({ insight }: InsightListenButtonProps) {
  const { t } = useTranslation()
  const { isSpeaking, toggle, stop } = useSpeechNarration({ locale: insight.locale })

  useEffect(() => {
    stop()
  }, [insight.generatedAt, stop])

  if (!isVoiceNarrationSupported()) {
    return null
  }

  const script = buildNarrationScript(insight)
  if (!script.trim()) {
    return null
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="gap-1.5"
      onClick={() => toggle(script)}
      aria-pressed={isSpeaking}
      aria-label={isSpeaking ? t('voice.stopNarration') : t('voice.listen')}
    >
      {isSpeaking ? (
        <>
          <Square className="size-3.5 fill-current" aria-hidden />
          {t('voice.stop')}
        </>
      ) : (
        <>
          <Volume2 className="size-3.5" aria-hidden />
          {t('voice.listen')}
        </>
      )}
    </Button>
  )
}
