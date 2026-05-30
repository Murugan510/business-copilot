import type { InsightLocale } from '@/types/insight'
import { getDailyCompanionGreetingKey } from '@/utils/getTimeGreeting'

import { classifyConversationKind } from '../nlp/classifyConversation'
import i18n from '@/features/i18n/i18n'

export interface ConversationalReply {
  reply: string
  bullets: string[]
  suggestions: string[]
  source: 'gemini' | 'static'
}

function getStarters(locale: InsightLocale): string[] {
  return i18n.t('companion.starterQuestions', {
    returnObjects: true,
    lng: locale,
  }) as string[]
}

export function getStaticConversationalReply(
  question: string,
  locale: InsightLocale,
): ConversationalReply {
  const kind = classifyConversationKind(question)
  const starters = getStarters(locale).slice(0, 3)
  const name = import.meta.env.VITE_USER_NAME?.trim()

  if (kind === 'greeting') {
    const greetingKey = getDailyCompanionGreetingKey()
    const greeting = i18n.t(greetingKey, {
      name: name || i18n.t('dailyCompanion.defaultName', { lng: locale }),
      lng: locale,
    })
    return {
      reply: greeting.replace(/\.$/, '') + '!',
      bullets: i18n.t('conversation.greetingBullets', {
        returnObjects: true,
        lng: locale,
      }) as string[],
      suggestions: starters,
      source: 'static',
    }
  }

  if (kind === 'thanks') {
    return {
      reply: i18n.t('conversation.thanksReply', { lng: locale }),
      bullets: [],
      suggestions: starters,
      source: 'static',
    }
  }

  if (kind === 'help') {
    return {
      reply: i18n.t('conversation.helpReply', { lng: locale }),
      bullets: i18n.t('conversation.helpBullets', { returnObjects: true, lng: locale }) as string[],
      suggestions: starters,
      source: 'static',
    }
  }

  return {
    reply: i18n.t('conversation.defaultReply', { lng: locale }),
    bullets: i18n.t('conversation.defaultBullets', {
      returnObjects: true,
      lng: locale,
    }) as string[],
    suggestions: starters,
    source: 'static',
  }
}
