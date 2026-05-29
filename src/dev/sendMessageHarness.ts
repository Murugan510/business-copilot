import { resetAppStore, useAppStore } from '@/store/useAppStore'

export interface SendMessageHarnessResult {
  locale: string
  draft: string
  isProcessing: boolean
  messages: ReturnType<typeof useAppStore.getState>['messages']
  currentInsight: ReturnType<typeof useAppStore.getState>['currentInsight']
}

/**
 * Developer-only harness to verify Step 4 orchestration without UI.
 * Example: runSendMessageHarness('How are sales this month?')
 */
export async function runSendMessageHarness(
  question: string,
  options?: { reset?: boolean; locale?: 'en' | 'ta' },
): Promise<SendMessageHarnessResult> {
  if (options?.reset !== false) {
    resetAppStore()
  }

  if (options?.locale) {
    useAppStore.getState().setLocale(options.locale)
  }

  await useAppStore.getState().sendMessage(question)

  const state = useAppStore.getState()

  return {
    locale: state.locale,
    draft: state.draft,
    isProcessing: state.isProcessing,
    messages: state.messages,
    currentInsight: state.currentInsight,
  }
}
