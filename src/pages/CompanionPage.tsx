import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { BottomComposer, MessageList } from '@/components/companion'
import { useAppStore } from '@/store/useAppStore'

export function CompanionPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const pendingQuestion = useAppStore((s) => s.pendingQuestion)
  const sendMessage = useAppStore((s) => s.sendMessage)

  useEffect(() => {
    const fromState = (location.state as { question?: string } | null)?.question?.trim()
    const question = fromState || pendingQuestion
    if (!question) return

    void sendMessage(question)
    navigate(location.pathname, { replace: true, state: null })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once when a queued question arrives
  }, [pendingQuestion, location.state])

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col px-4 sm:px-6">
      <MessageList />
      <BottomComposer />
    </div>
  )
}
