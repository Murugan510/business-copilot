export function mergeVoiceTranscript(sessionPrefix: string, sessionText: string): string {
  const prefix = sessionPrefix.trim()
  const text = sessionText.trim()
  if (!prefix) return text
  if (!text) return prefix
  return `${prefix} ${text}`
}
