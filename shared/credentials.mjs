import { assertBaseURL, defaultBaseURL, defaultModel, isCloudProvider, rewriteInfistarBase } from "./generate.mjs"

function trimmed(value) {
  return typeof value === "string" ? value.trim() : ""
}

export function sameProviderRoot(provider, first, second) {
  try {
    const canonical = url => assertBaseURL(rewriteInfistarBase(url)) || defaultBaseURL(provider)
    return canonical(first) === canonical(second)
  } catch {
    return false
  }
}

export function applyEnvCredentials(body, config = {}) {
  const anthropic = {
    baseURL: trimmed(process.env.ANTHROPIC_BASE_URL),
    apiKey: trimmed(process.env.ANTHROPIC_AUTH_TOKEN),
  }
  const infistarEnv = Boolean(anthropic.apiKey || anthropic.baseURL)
  const configProvider = trimmed(config.provider) || "gemini"
  const namedEnv = trimmed(process.env.POSE_MUSE_PROVIDER)
  const envDefaults = config.envDefaults ?? config
  const initialProvider = trimmed(envDefaults.provider) || "gemini"
  // Infistar is preferred when its env is present, unless another provider was named explicitly.
  const preferInfistar = infistarEnv && !namedEnv && (!trimmed(config.provider) || configProvider === "gemini" || configProvider === "infistar")
  const envProvider = namedEnv || (preferInfistar ? "infistar" : initialProvider)
  const provider = trimmed(body.provider) || namedEnv || (preferInfistar ? "infistar" : configProvider)
  const useEnv = envProvider === provider
  const useConfig = configProvider === provider
  const configRoot = useConfig ? trimmed(config.baseURL) : ""
  const poseRoot = useEnv && (namedEnv || !preferInfistar) ? trimmed(process.env.POSE_MUSE_BASE_URL) : ""
  const anthropicRoot = provider === "infistar" ? rewriteInfistarBase(anthropic.baseURL) || (anthropic.apiKey ? defaultBaseURL("infistar") : "") : ""
  const envRoot = poseRoot || anthropicRoot || (useEnv && provider === initialProvider && trimmed(envDefaults.baseURL)) || ""
  const rawBase = trimmed(body.baseURL) || poseRoot || configRoot || envRoot || (provider === "seedream" ? defaultBaseURL(provider) : "")
  const baseURL = rewriteInfistarBase(rawBase) || (provider === "infistar" ? defaultBaseURL(provider) : rawBase)
  const envMatches = useEnv && sameProviderRoot(provider, baseURL, envRoot)
  const configMatches = useConfig && sameProviderRoot(provider, baseURL, configRoot)
  const poseBase = trimmed(process.env.POSE_MUSE_BASE_URL)
  const poseRootMatches = !poseBase || sameProviderRoot(provider, baseURL, poseBase)
  // A key saved for another root stays there. Infistar only receives it when POSE_MUSE_PROVIDER names Infistar.
  const poseEnv = envMatches && poseRootMatches && (provider !== "infistar" || namedEnv === "infistar")
  const model = trimmed(body.model)
  const legacySeedreamModel = provider === "seedream" && model === defaultModel("gemini")
    && baseURL.replace(/\/$/, "") === defaultBaseURL("seedream")
  const infistarKey = provider === "infistar" && anthropic.apiKey && sameProviderRoot("infistar", baseURL, anthropic.baseURL || defaultBaseURL("infistar"))
    ? anthropic.apiKey
    : ""
  return {
    ...body,
    provider,
    apiKey: trimmed(body.apiKey) || infistarKey || (poseEnv && trimmed(process.env.POSE_MUSE_API_KEY)) || (configMatches && trimmed(config.apiKey)) || "",
    model: (!legacySeedreamModel && model) || (poseEnv && trimmed(process.env.POSE_MUSE_MODEL))
      || (configMatches && trimmed(config.model)) || (provider === "seedream" ? defaultModel(provider) : ""),
    baseURL,
  }
}

export function serverProviderStatus(config = {}) {
  const { provider, apiKey, model, baseURL } = applyEnvCredentials({}, config)
  const configured = apiKey || model || baseURL || config.provider || trimmed(process.env.POSE_MUSE_PROVIDER)
  return {
    provider: configured && isCloudProvider(provider) ? provider : "",
    keyConfigured: Boolean(apiKey),
    model,
    baseURL,
  }
}
