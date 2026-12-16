"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { ExternalLink } from "lucide-react"

import { CloudModelSettings } from "@/components/cloud-model-settings"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import type { StudioSettings } from "@/lib/settings"
import { sameProviderRoot, type ServerProviderStatus } from "@/shared/credentials.mjs"
import { defaultBaseURL } from "@/shared/generate.mjs"
import { ASPECT_LABEL, ASPECT_RATIOS, type AspectRatio, type ProviderId } from "@/lib/types"
import { checkComfyConnection } from "@/shared/comfyui-client.mjs"

const INFISTAR_REGISTER = "https://www.infistar.cc/register?aff=4KBEZWQT&ref_source=link"
const OPENDESIGN_GO_REGISTER = "https://go.open-design.ai/?utm_source=affiliate&utm_medium=creator&utm_campaign=affiliate_evergreen&utm_content=aff_039&ref=58592bed615944d081f9f37904829ae7"

export function SettingsDialog({
  open,
  onOpenChange,
  settings,
  server,
  onChange: patch,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: StudioSettings
  server: ServerProviderStatus | null
  onChange: (edits: Partial<StudioSettings>) => void
}) {
  const apiKeyId = useId()
  const [connection, setConnection] = useState("")
  const [checking, setChecking] = useState(false)
  const checkRef = useRef<AbortController | null>(null)
  useEffect(() => {
    setConnection("")
    setChecking(false)
    checkRef.current?.abort()
    return () => checkRef.current?.abort()
  }, [settings.comfyuiURL, settings.comfyuiToken, settings.engine, open])
  async function checkConnection() {
    checkRef.current?.abort()
    const controller = new AbortController()
    checkRef.current = controller
    setChecking(true)
    setConnection("")
    try {
      const body = await checkComfyConnection({ url: settings.comfyuiURL, token: settings.comfyuiToken, signal: controller.signal })
      if (!controller.signal.aborted) setConnection(`已连接：${body.workflow}。节点和模型将在生成前检查。`)
    } catch (error) {
      if (!controller.signal.aborted) setConnection(error instanceof Error ? error.message : "连接失败")
    } finally { if (!controller.signal.aborted) setChecking(false) }
  }
  function chooseProvider(provider: ProviderId) {
    patch({ provider, engine: "cloud" })
  }

  const local = settings.engine === "comfyui"
  const serverReady = Boolean(server?.keyConfigured && server.provider === settings.provider && sameProviderRoot(settings.provider, settings.baseURL || server.baseURL, server.baseURL))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(85dvh,85%)] max-w-[min(32rem,calc(100%-2rem))] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>生图设置</DialogTitle>
          <DialogDescription>各服务商的地址、密钥和模型分别保存在当前浏览器。ComfyUI 令牌仅保留在当前页面。</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-2">
            <Button variant={!local && settings.provider === "infistar" ? "default" : "outline"} onClick={() => chooseProvider("infistar")}>Infistar</Button>
            <Button variant={!local && settings.provider === "opendesign-go" ? "default" : "outline"} onClick={() => chooseProvider("opendesign-go")}>OpenDesign Go</Button>
            <Button variant={!local && settings.provider === "seedream" ? "default" : "outline"} onClick={() => chooseProvider("seedream")}>Seedream</Button>
            <Button variant={!local && settings.provider === "gemini" ? "default" : "outline"} onClick={() => chooseProvider("gemini")}>Gemini</Button>
            <Button variant={!local && settings.provider === "openai" ? "default" : "outline"} onClick={() => chooseProvider("openai")}>OpenAI</Button>
            <Button variant={local ? "default" : "outline"} onClick={() => patch({ engine: "comfyui" })}>ComfyUI</Button>
          </div>
          {local ? (
            <div className="grid gap-2 rounded-xl bg-muted p-3 text-sm">
              <p>统一换装与姿势工作流：选择服装、姿势或两者，网页自动切换分支。拼图逐格生成后排版，无需生图 API Key。</p>
              <Field label="ComfyUI 地址">
                <Input value={settings.comfyuiURL} onChange={(event) => patch({ comfyuiURL: event.target.value })} placeholder="http://127.0.0.1:8188 或 https://comfy.example.com" autoComplete="off" />
              </Field>
              <Field label="访问令牌（可选）" hint="仅保留在当前页面，刷新后重新填写。远程入口必须实际校验此 Bearer 令牌。">
                <Input type="password" value={settings.comfyuiToken} onChange={(event) => patch({ comfyuiToken: event.target.value })} autoComplete="off" />
              </Field>
              <p className="text-xs leading-5 text-muted-foreground">浏览器直接连接 ComfyUI，无需在电脑启动网站。同机使用回环地址；手机或其他电脑请填远程 HTTPS 地址。需允许当前网站跨域访问，并在浏览器询问时允许本地网络权限。图片会存入你的 ComfyUI input/output。</p>
              <p className="text-xs leading-5 text-muted-foreground">已有本地模式现已改为浏览器直连，请重新测试连接。<a className="underline" href="https://github.com/wzc520pyfm/gen-ai-pose-image/blob/main/docs/comfyui-local.md" target="_blank" rel="noreferrer">连接配置说明</a></p>
              <Button variant="outline" disabled={checking} onClick={() => void checkConnection()}>{checking ? "检查中…" : "测试连接"}</Button>
              {connection ? <p role="status" className="text-xs leading-5">{connection}</p> : null}
            </div>
          ) : (
            <>
          <p className="text-xs leading-5 text-muted-foreground">
            {settings.provider === "infistar" ? (
              <>
                推荐使用
                <a className="underline" href={INFISTAR_REGISTER} target="_blank" rel="noopener noreferrer">无限星河 Infistar</a>
                ，一个 API Key 使用 200+ 模型，100% 官方纯血模型，价格低至官方 0.1 折，延迟更低更稳定。注册直接送 ¥5 额度。
                <a className="underline" href={INFISTAR_REGISTER} target="_blank" rel="noopener noreferrer">立即获取</a>
                。
              </>
            ) : settings.provider === "opendesign-go" ? (
              <>
                <a className="underline" href={OPENDESIGN_GO_REGISTER} target="_blank" rel="noopener noreferrer">OpenDesign Go</a>
                ：一个 OpenAI 兼容 API Key 聚合 100+ 文本与多模态生图模型（默认 seedream-5.0-flash），支持团队共享额度。
                <a className="underline" href={OPENDESIGN_GO_REGISTER} target="_blank" rel="noopener noreferrer">获取 API Key</a>
                。
              </>
            ) : settings.provider === "seedream"
              ? "火山方舟 Seedream。会把模特图和姿势线稿一起提交，默认生图模型 doubao-seedream-5-0-flash-260915。"
              : settings.provider === "gemini"
                ? "默认生图模型 gemini-2.5-flash-image。官方地址留空即可；中转站把根地址填进下面。"
                : "会先把模特图和姿势线稿交给 images/edits。接口不支持编辑时，自动改走文生图，并在结果上标明。"}
          </p>
          <div className="grid gap-1.5 text-sm">
            <div className="flex items-center gap-1">
              <label htmlFor={apiKeyId}>API Key</label>
              {settings.provider === "infistar" || settings.provider === "opendesign-go" || settings.provider === "seedream" ? (
                <a
                  href={settings.provider === "infistar" ? INFISTAR_REGISTER : settings.provider === "opendesign-go" ? OPENDESIGN_GO_REGISTER : "https://exp.volcengine.com/ark/gen_image?model=doubao-seedream-5-0-flash-260915"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="去申请 API Key"
                  title="去申请 API Key"
                  className="inline-flex size-5 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <ExternalLink className="size-3.5" />
                </a>
              ) : null}
            </div>
            <Input id={apiKeyId} type="password" autoComplete="off" value={settings.apiKey} onChange={(event) => patch({ apiKey: event.target.value })} placeholder={settings.provider === "infistar" ? "留空则使用服务端 ANTHROPIC_AUTH_TOKEN" : settings.provider === "seedream" ? "填入火山方舟 API Key" : "填入 API Key"} />
          </div>
          <Field label="接口根地址">
            <Input
              value={settings.baseURL}
              onChange={(event) => patch({ baseURL: event.target.value })}
              placeholder={(server?.provider === settings.provider && server.baseURL) || defaultBaseURL(settings.provider)}
            />
          </Field>
          {open && <CloudModelSettings key={settings.provider} settings={settings} patch={patch} autoList={(settings.provider === "infistar" || settings.provider === "opendesign-go") && (Boolean(settings.apiKey.trim()) || serverReady)} />}
            </>
          )}
          <div className="grid gap-2">
            <Label>比例</Label>
            <div className="flex flex-wrap gap-1.5">
              {ASPECT_RATIOS.map((ratio) => (
                <Button key={ratio} size="sm" variant={settings.aspectRatio === ratio ? "default" : "outline"} onClick={() => patch({ aspectRatio: ratio as AspectRatio })}>
                  {ASPECT_LABEL[ratio]}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant={settings.mode === "each" ? "default" : "outline"} onClick={() => patch({ mode: "each" })}>逐张</Button>
            <Button variant={settings.mode === "sheet" ? "default" : "outline"} onClick={() => patch({ mode: "sheet" })}>拼成一张</Button>
          </div>
          <label className="flex items-center justify-between gap-3 rounded-xl bg-muted px-3 py-3 text-sm">
            <span>
              <span className="block font-medium">违禁词优化</span>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">关闭时直接写不要头、不要腿、不要皮肤。打开后改成委婉说法，避开审核敏感词。</span>
            </span>
            <Switch checked={settings.sensitivePromptOptimize} onCheckedChange={(value) => patch({ sensitivePromptOptimize: value })} aria-label="违禁词优化" />
          </label>
          <label className="flex items-center justify-between gap-3 rounded-xl bg-muted px-3 py-3 text-sm">
            <span>
              <span className="block font-medium">显示成人向姿势</span>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">性感系、双人缠绵，以及上半身里的大胆分类。参考图仍是结构线稿，默认继续保持服装。</span>
            </span>
            <Switch checked={settings.showAdult} onCheckedChange={(value) => patch({ showAdult: value })} aria-label="显示成人向姿势" />
          </label>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span>{label}</span>
      {children}
      {hint ? <span className="text-xs leading-5 text-muted-foreground">{hint}</span> : null}
    </label>
  )
}
