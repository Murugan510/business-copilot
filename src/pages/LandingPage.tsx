import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { PageContainer } from '@/components/layout'

export function LandingPage() {
  const { t } = useTranslation()

  return (
    <PageContainer>
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
      >
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {t('landing.eyebrow')}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {t('landing.title')}
          </h1>
          <p className="text-lg text-muted-foreground">{t('landing.subtitle')}</p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{t('landing.body')}</p>
        <Link
          to="/ask"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t('landing.cta')}
        </Link>
      </motion.section>
    </PageContainer>
  )
}
