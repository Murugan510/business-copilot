import type { ChatMessage } from '@/types/app'

export function createChatMessage(
  role: ChatMessage['role'],
  content: string,
  timestamp = Date.now(),
): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp,
  }
}
