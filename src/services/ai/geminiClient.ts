const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta'
const DEFAULT_MODEL = 'gemini-flash-latest'
const REQUEST_TIMEOUT_MS = 20_000

export function getGeminiApiKey(): string | undefined {
  const key = import.meta.env.VITE_GEMINI_API_KEY
  if (typeof key !== 'string') {
    return undefined
  }
  const trimmed = key.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

export function isGeminiConfigured(): boolean {
  return Boolean(getGeminiApiKey())
}

interface GeminiGenerateRequest {
  contents: Array<{ role: string; parts: Array<{ text: string }> }>
  generationConfig: {
    temperature: number
    responseMimeType: string
  }
}

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>
    }
  }>
}

export async function generateGeminiJson<T>(
  prompt: string,
  options?: { model?: string; signal?: AbortSignal },
): Promise<T> {
  const apiKey = getGeminiApiKey()
  if (!apiKey) {
    throw new Error('Gemini API key is not configured')
  }

  const model = options?.model ?? DEFAULT_MODEL
  const url = `${GEMINI_API_BASE}/models/${model}:generateContent`

  const body: GeminiGenerateRequest = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.4,
      responseMimeType: 'application/json',
    },
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': apiKey,
      },
      body: JSON.stringify(body),
      signal: options?.signal ?? controller.signal,
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Gemini API error ${response.status}: ${errorText.slice(0, 200)}`)
    }

    const data = (await response.json()) as GeminiGenerateResponse
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!text) {
      throw new Error('Gemini returned an empty response')
    }

    return parseJsonResponse<T>(text)
  } finally {
    clearTimeout(timeoutId)
  }
}

function parseJsonResponse<T>(text: string): T {
  const trimmed = text.trim()
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const jsonText = fenced?.[1]?.trim() ?? trimmed

  return JSON.parse(jsonText) as T
}
