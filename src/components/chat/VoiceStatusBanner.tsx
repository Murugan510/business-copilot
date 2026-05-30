import { useTranslation } from 'react-i18next'

export function VoiceStatusBanner({ isListening }: { isListening: boolean }) {
  const { t } = useTranslation()
  if (!isListening) return null
  return (
    <p className="text-xs font-medium text-primary" role="status">
      {t('voice.listening')}
    </p>
  )
}
