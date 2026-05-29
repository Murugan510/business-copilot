export interface GeminiEnhancement {
  enhancedSummary: string
  observations: string[]
  recommendations: string[]
}

export interface EnhanceInsightInput {
  question: string
  analyticsResult: import('./analytics').AnalyticsResult
  locale: import('./app').Locale
  mockSummary: string
  mockFollowUpQuestions: string[]
}
