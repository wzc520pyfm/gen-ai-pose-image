import { NextResponse } from "next/server"
import { beautifyPrompt } from "@/shared/beautify.mjs"
import { applyEnvCredentials } from "@/shared/credentials.mjs"
import { isCloudProvider } from "@/shared/generate.mjs"

export const maxDuration = 60

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json() as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: "请求不是 JSON" }, { status: 400 })
  }
  const kind = body.kind === "costume" ? "costume" : body.kind === "pose" ? "pose" : ""
  if (!kind) return NextResponse.json({ error: "需要说明是姿势还是服装" }, { status: 400 })
  const filled = applyEnvCredentials(body)
  const provider = isCloudProvider(filled.provider) ? filled.provider : null
  if (!provider) return NextResponse.json({ error: "不支持的生图接口" }, { status: 400 })
  const result = await beautifyPrompt({
    provider,
    apiKey: typeof filled.apiKey === "string" ? filled.apiKey : "",
    baseURL: typeof filled.baseURL === "string" ? filled.baseURL : "",
    textModel: typeof body.textModel === "string" ? body.textModel : "",
    kind,
    userPrompt: typeof body.userPrompt === "string" ? body.userPrompt : "",
    adult: body.adult === true,
    sensitivePromptOptimize: body.sensitivePromptOptimize === true,
    signal: request.signal,
  })
  return NextResponse.json(result)
}
