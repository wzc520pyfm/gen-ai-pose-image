export type CloudProvider = "infistar" | "gemini" | "openai" | "seedream"
export function isCloudProvider(provider: unknown): provider is CloudProvider
export function defaultModel(provider: CloudProvider | string): string
export function defaultBaseURL(provider: CloudProvider | string): string
export function rewriteInfistarBase(baseURL: string): string
export function providerRoot(provider: string, baseURL?: string): string
export function providerFetch(baseURL?: string): typeof fetch
export function geminiRoot(baseURL?: string): string
export function openAISize(aspectRatio: string): string
export function seedreamSize(aspectRatio: string): string
export function assertBaseURL(baseURL: string): string
export function redact(text: unknown, secret?: string): string
export function extractGeminiImage(payload: unknown): { mediaType: string; base64: string }
export function extractOpenAIImage(payload: unknown): { mediaType: string; base64?: string; url?: string }
export function generateImage(input: {
  provider: CloudProvider
  apiKey: string
  baseURL?: string
  model?: string
  prompt: string
  images: Array<{ mediaType: string; buffer: Buffer; role?: string }>
  aspectRatio: string
  signal?: AbortSignal
  fetchImpl?: typeof fetch
  allowReferenceFallback?: boolean
  watermark?: boolean
  timeoutMs?: number
}): Promise<{ mediaType: string; buffer: Buffer; referencesSent: boolean; warning?: string; model: string }>

export function parseSeedreamLayers(payload: unknown): {
  base: { zIndex: number; name: string; description: string; absolute: number[] | null; normalized: number[] | null; url: string; base64: string; mediaType: string }
  layers: Array<{ zIndex: number; name: string; description: string; absolute: number[] | null; normalized: number[] | null; url: string; base64: string; mediaType: string }>
}

export function decomposeSeedreamImage(input: {
  apiKey: string
  baseURL?: string
  model?: string
  prompt?: string
  image: { mediaType?: string; buffer: Buffer }
  signal?: AbortSignal
  fetchImpl?: typeof fetch
  timeoutMs?: number
}): Promise<{
  base: { buffer: Buffer; mediaType: string }
  layers: Array<{ zIndex: number; name: string; description: string; absolute: number[] | null; normalized: number[] | null; buffer: Buffer; mediaType: string }>
}>
