import { useTranslation } from 'react-i18next'

interface VoiceStatusBannerProps {
  isListening: boolean
}

export function VoiceStatusBanner({ isListening }: VoiceStatusBannerProps) {
  const { t } = useTranslation()

  if (!isListening) {
    return null
  }

  return (
    <p
      className="text-xs font-medium text-primary"
      role="status"
      aria-live="polite"
    >
      {t('voice.listening')}
    </p>
  )
}
