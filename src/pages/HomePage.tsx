import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

import { AskCompanionSection } from '@/components/briefing/AskCompanionSection'
import { AttentionCenterCard } from '@/components/briefing/AttentionCenterCard'
import { DailyCompanionCard } from '@/components/briefing/DailyCompanionCard'
import { DailyBriefingCard } from '@/components/briefing/DailyBriefingCard'

export function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col px-4 sm:px-6">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex flex-col gap-8 py-8 pb-4">
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2 border-b border-border/60 pb-8 text-center"
          >
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{t('app.name')}</h1>
            <p className="text-lg font-medium text-foreground">{t('home.welcomeLine1')}</p>
            <p className="text-base text-muted-foreground">{t('app.tagline')}</p>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex flex-col gap-8"
          >
            <DailyCompanionCard />
            <AttentionCenterCard />
            <DailyBriefingCard />
          </motion.div>
        </div>
      </div>

      <AskCompanionSection />
    </div>
  )
}
