export function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') {
    return null
  }

  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionConstructor() !== null
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function isVoiceInputSupported(): boolean {
  return isSpeechRecognitionSupported()
}

export function isVoiceNarrationSupported(): boolean {
  return isSpeechSynthesisSupported()
}

export function isVoiceSupported(): boolean {
  return isVoiceInputSupported() || isVoiceNarrationSupported()
}
