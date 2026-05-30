const GREETING_PATTERNS = [
  /^hi\b/i,
  /^hello\b/i,
  /^hey\b/i,
  /^good (morning|afternoon|evening|night)\b/i,
  /^howdy\b/i,
  /^greetings\b/i,
  /^namaste\b/i,
  /^vanakkam\b/i,
  /^नमस्ते/i,
  /^नमस्कार/i,
  /^வணக்கம்/i,
  /^காலை வணக்கம்/i,
  /^மாலை வணக்கம்/i,
]

const THANKS_PATTERNS = [/^thanks?\b/i, /^thank you\b/i, /^ty\b/i, /^நன்றி/i, /^धन्यवाद/i]

const HELP_PATTERNS = [
  /^help\b/i,
  /^what can you do\b/i,
  /^who are you\b/i,
  /^what are you\b/i,
  /^(help|உதவி|मदद)/i,
]

export type ConversationKind = 'greeting' | 'thanks' | 'help' | 'general'

export function classifyConversationKind(question: string): ConversationKind {
  const q = question.trim()
  if (GREETING_PATTERNS.some((p) => p.test(q))) return 'greeting'
  if (THANKS_PATTERNS.some((p) => p.test(q))) return 'thanks'
  if (HELP_PATTERNS.some((p) => p.test(q))) return 'help'
  return 'general'
}

/** Short casual messages that should not hit the analytics engine */
export function isLikelySmallTalk(question: string): boolean {
  const q = question.trim()
  if (q.length <= 30 && classifyConversationKind(q) !== 'general') return true
  if (/^(hi|hello|hey|thanks|thank you|help|namaste|नमस्ते|வணக்கம்)[!.?\s]*$/i.test(q)) return true
  return false
}
