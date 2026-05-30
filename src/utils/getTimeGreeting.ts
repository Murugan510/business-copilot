export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night'

/** Local-time greeting bucket (5–11 morning, 12–16 afternoon, 17–21 evening, else night). */
export function getTimeOfDay(date = new Date()): TimeOfDay {
  const hour = date.getHours()
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 22) return 'evening'
  return 'night'
}

export function getDailyCompanionGreetingKey(
  date = new Date(),
): `dailyCompanion.greeting.${TimeOfDay}` {
  return `dailyCompanion.greeting.${getTimeOfDay(date)}`
}
