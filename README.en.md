[中文](./README.md)

# Lanpose

[![npm version](https://img.shields.io/npm/v/gen-ai-pose-image.svg)](https://www.npmjs.com/package/gen-ai-pose-image)
![star](https://atomgit.com/wzc520pyfm/gen-ai-pose-image/star/badge.svg)
<a href="https://trendshift.io/repositories/327879?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-327879" target="_blank" rel="noopener noreferrer">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://trendshift.io/api/badge/trendshift/repositories/327879/daily?language=JavaScript&amp;theme=dark"/>
    <img src="https://trendshift.io/api/badge/trendshift/repositories/327879/daily?language=JavaScript" alt="wzc520pyfm/gen-ai-pose-image | Trendshift" width="250" height="55"/>
  </picture>
</a>

Optional **direct browser-to-ComfyUI generation** preserves the studio and cloud providers. Enter a loopback or remote HTTPS endpoint in the deployed website; no studio server is needed on the GPU computer. The unified workflow supports outfit edits, poses, combined edits, and sequential contact sheets. See the [connection and workflow guide (Chinese)](docs/comfyui-local.md).

A DeepSeek Harness plugin, and a pose studio you can open on its own. Pick one or more sketches from the 288 groups and 1,439 views in [ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh), then generate images of the same model.

The default model is **Dafeiyu** (大肥鱼): an adult community whale-girl, with long wavy blue hair, whale ears, and a blue whale tail, wearing a navy-and-white maid outfit. The reference is `dafeiyu-mature-character-sheet.png` from [TreapGoGo](https://github.com/TreapGoGo)'s [deepseek-whale-girl](https://github.com/TreapGoGo/deepseek-whale-girl). You can import up to three other model photos to replace the face and clothes. Pose sketches supply body posture only. By default, the blank body in the sketch is not drawn into the result.

The pose sketches are not in this repository. The page fetches them on demand from [ai-pose-gallery.anhao.app](https://ai-pose-gallery.anhao.app). The images and original data are copyrighted by [ギア](https://x.com/giaaibusi). The Chinese names come from [Anhao](https://github.com/anhao)'s gallery.

Costumes come from [ギア](https://x.com/giaaibusi)'s [COSTUME-DB-01](https://ai-costume-gallery.pages.dev/): 1,407 outfits, with no person in the pictures. The page fetches thumbnails on demand. This repository stores only ids and keywords. After you pick one, generation changes the clothes and keeps the face, hair, whale ears, and whale tail. Lingerie, swimwear, and the sexy category share the same switch as adult poses.

Face references also come from [ギア](https://x.com/giaaibusi)'s [AI portrait gallery](https://ai-portrait-gallery.pages.dev/): 1,499 images under CC0, in face close-up and styling sections, with hair-length filters. Chinese section and style labels follow [sleepy-zone/ai-ref-library-cn](https://github.com/sleepy-zone/ai-ref-library-cn). Image authorship stays with ギア. This repository stores ids, labels, and public URLs only. Thumbnails and originals are fetched from the source site on demand. A selected face is a face and expression reference: features, expression, face shape, and hairstyle follow that image, while pose and costume references still apply, and whale ears and tail stay. The face library has no separate adult category.

## Results

The same standing pose, “站立・对立式平衡・手扶腰”. The first image keeps the maid outfit. The second swaps in costume SPR-0001.

<p>
<img src="docs/result-pose.jpg" alt="Maid outfit kept: Dafeiyu generated from the standing pose" width="360">
<img src="docs/result-costume.jpg" alt="Costume change: the same pose in SPR-0001 spring clothes" width="360">
</p>

With “女孩坐・双手抱头后” selected and costume SPR-0045 applied, the result appears on the right.

![Lanpose studio: a pose and a costume selected, with the result on the right](docs/studio-live.jpg)

On a narrow screen the model sits in the top bar, categories become a dropdown, and the generate button stays at the bottom.

![Pose page at phone width](docs/studio-phone.jpg)

Costume categories wrap, and the card text stays on screen.

![Costume page at phone width](docs/studio-costumes.jpg)

Inside Harness, the sidebar item is 「澜姿 / 工作室」. Opening it shows the same studio: model, poses, costumes, generation settings, and the generate flow. A wide panel keeps the three columns; a narrow panel stacks them and leaves the generate button at the bottom.

![Studio inside Harness](docs/harness.jpg)

## ❤️ Sponsors

<table>
<tr>
<td align="center" valign="middle" width="360">
<a href="https://www.infistar.cc/register?aff=4KBEZWQT&ref_source=link"><img src="docs/sponsors/infistar.png" alt="澜姿 × Infistar 无限星河AI" width="340"></a>
<br>
<a href="https://www.infistar.cc/register?aff=4KBEZWQT&ref_source=link">infistar.cc</a>
</td>
<td>
澜姿 × <a href="https://www.infistar.cc/register?aff=4KBEZWQT&ref_source=link">Infistar 无限星河AI</a>｜Claude、GPT、Gemini、Grok、DeepSeek 等全家桶，一个 Key，官方价的零头<br>
💥 低至官方 0.1 折，省 99%：同样的模型，只花官方价的零头<br>
✅ 官方渠道，100% 官方纯血模型：不降智、不掺水，每个模型都能验真<br>
⚡ 上千线路安全冗余自动切换：一条线出问题马上换下一条，不再总是报错<br>
🧩 200+ 个模型、16 个品牌：文本、图片、视频一个 Key 全搞定<br>
🏆 100+ 顶级开源项目都在推荐，最高 10 万+ star<br>
🎯 姿势换装生图与多模态创作一站调用，不再折腾多个平台 Key<br>
🎁 澜姿用户专属：通过专属链接注册直接送 ¥5
</td>
</tr>
<tr>
<td align="center" valign="middle" width="360">
<a href="https://mozhenzhen.com/go/gen-ai-pose-image"><img src="docs/sponsors/mozhenzhen.png" alt="澜姿 × 模真真" width="340"></a>
<br>
<a href="https://mozhenzhen.com/go/gen-ai-pose-image">mozhenzhen.com</a>
</td>
<td>
🐼 <strong>合作推荐：买 AI 别花冤枉钱！怕买贵？怕假模型？怕被坑？花钱前先查【模真真】</strong>
<ul>
<li>🏷️ <strong>怕花冤枉钱买贵了？【比价】</strong> 2000+ 模型 · 35 万+ 渠道，官方订阅、按量 API 与套餐换算同台对比，哪家便宜直接排好。</li>
<li>🛡️ <strong>怕买到掺假、降智模型？【验真】</strong> 5000+ 中转站 · 10 万份报告，看真实用户口碑、查模型真假，查清套壳和降智。</li>
<li>🧭 <strong>怕买号被坑？【买号/充值导航】</strong> 1200+ 号商 · 2 万+ 商品（成品号/代充/团队席位），买前看清价格、发货速度与售后质保。</li>
<li>🎁 <strong>想找免费额度？【羊毛】</strong> 每天更新免费额度和羊毛活动，整理公益站合集，免费额度随时领。</li>
<li>⭐ <strong>全部免费 · 模真真自己不卖任何 AI 服务，排名只看数据</strong> 👉 去查一查：<a href="https://mozhenzhen.com/go/gen-ai-pose-image">mozhenzhen.com</a></li>
</ul>
</td>
</tr>
</table>

## Local studio

Choose either Docker or Node.js to run the same web studio. The service you select in Image settings generates the images.

### Run with Docker Compose

1. Start Docker with Compose installed. In the directory containing `compose.yaml`, run the command below to build the studio and start it in the background. You can skip the `.env` file when using the defaults.

   ```bash
   docker compose up -d --build
   ```

2. On that computer, open [http://127.0.0.1:43123](http://127.0.0.1:43123) in your browser. By default, only this computer can access the studio.
3. To generate an image, open Image settings (生图设置) at the top right. For [OpenDesign Go](https://go.open-design.ai/?utm_source=affiliate&utm_medium=creator&utm_campaign=affiliate_evergreen&utm_content=aff_039&ref=58592bed615944d081f9f37904829ae7), Gemini, OpenAI, or Seedream, select the provider and enter your API key. If you already run ComfyUI, select ComfyUI, enter its address, and click Test connection (测试连接). Your browser connects to ComfyUI directly. [ComfyUI connection guide](docs/comfyui-local.md)

Run `docker compose logs -f web` to view logs. To stop the studio and free its port, run `docker compose down`.

<details>
  <summary>When do I need a .env file?</summary>
  <p>Add the settings you need to a file named <code>.env</code> beside <code>compose.yaml</code>. After each change, run <code>docker compose up -d</code> from that directory to apply it.</p>
  <p><strong>Use a different port.</strong> If the Node.js studio is already using <code>43123</code>, add the line below to open the Docker studio at <a href="http://127.0.0.1:43124">http://127.0.0.1:43124</a>. Your browser stores generation history and custom assets per site, including its port.</p>
  <pre><code class="language-dotenv">POSE_MUSE_PORT=43124</code></pre>
  <p><strong>Keep the image API key on the server.</strong> To use your Gemini key across browsers, for example, add these two lines and replace <code>your-gemini-api-key</code> with your key. When using the default Gemini API in the studio, you can leave the key field empty.</p>
  <pre><code class="language-dotenv">POSE_MUSE_PROVIDER=gemini
POSE_MUSE_API_KEY=your-gemini-api-key</code></pre>
  <p>To specify a model or API base URL, set <code>POSE_MUSE_MODEL</code> or <code>POSE_MUSE_BASE_URL</code>, respectively. You can also pass these variables to Compose through your shell.</p>
  <p><strong>Prefer Infistar.</strong> Add the two lines below. The origin does not need <code>/v1</code>; the studio appends it. If <code>POSE_MUSE_PROVIDER=gemini</code> is already set, remove or replace that line, or the server keeps using Gemini. The model menu comes from that key's <code>GET /v1/models</code>: <code>image-generation</code> entries are image models, and chat endpoints are text models.</p>
  <pre><code class="language-dotenv">ANTHROPIC_BASE_URL=https://infistar.cc
ANTHROPIC_AUTH_TOKEN=your-infistar-api-key</code></pre>
  <p>An empty key field uses the server key only when the selected provider and API root match the server. Infistar reads <code>ANTHROPIC_AUTH_TOKEN</code>. <code>POSE_MUSE_API_KEY</code> reaches Infistar only when <code>POSE_MUSE_PROVIDER=infistar</code> is also set. Anyone who can reach this server can spend either key, so keep the studio on your own computer or a trusted network.</p>
</details>

<details>
  <summary>Where do I enter the address of an OpenAI-compatible image API running on this computer?</summary>
  <table>
    <thead><tr><th>Where to enter it</th><th>Example address</th></tr></thead>
    <tbody>
      <tr><td>Browser address bar</td><td><code>http://127.0.0.1:43123</code> (default studio URL)</td></tr>
      <tr><td>Image settings → OpenAI → API base URL (接口根地址)</td><td><code>http://localhost:8000/v1</code> (use your image API's actual address)</td></tr>
    </tbody>
  </table>
  <p>The studio container routes requests for that local HTTP URL to the computer running Docker. On native Linux, the image API must listen on an address the Docker bridge can reach.</p>
</details>

### Run with Node.js

Node.js 22.19 or newer.

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123) in your browser.

<details>
  <summary>Start Node.js with a server-side key (Seedream example)</summary>
  <pre><code class="language-bash">POSE_MUSE_PROVIDER=seedream \
POSE_MUSE_MODEL=doubao-seedream-5-0-flash-260915 \
POSE_MUSE_BASE_URL=https://ark.cn-beijing.volces.com/api/v3 \
POSE_MUSE_API_KEY=your-key \
npm run dev</code></pre>
</details>

### Use the studio

1. Select poses in the middle. You can select more than one. Standard full-body is the default page. Sexy and couple poses stay hidden until you turn on “成人向”.
2. Switch to Costumes to pick one outfit. Spring, summer, autumn, winter, and party are visible by default. Lingerie, swimwear, and sexy need “成人向”.
3. Switch to 脸部 to pick one face reference. Filter by section and hair length, search ids and style names, or use 随机一张. Leave it empty to keep the character's own face.
4. Import another model on the left, or keep Dafeiyu. After a costume is selected, “保持服装” steps aside for that outfit. After a face is selected, features, expression, and hairstyle follow that reference.
5. Enter a cloud provider key under Image settings at the top right. Infistar is the first choice, with default root `https://infistar.cc/v1` and default image model `gpt-image-2`. “获取模型列表” reads the models that key can call from `GET /v1/models`. Leave the key empty when the server already has `ANTHROPIC_AUTH_TOKEN`, or `POSE_MUSE_API_KEY` together with `POSE_MUSE_PROVIDER` for that same provider, and the selected provider and root match that server configuration. For Infistar, `POSE_MUSE_API_KEY` also needs `POSE_MUSE_PROVIDER=infistar`; otherwise set `ANTHROPIC_AUTH_TOKEN`. The browser stores keys you enter here. Inside DeepSeek Harness, a generation request that includes a key also saves it in the plugin configuration for the agent tools.
6. Without a key, the right side still writes a prompt for each image. Copy it into an installed `dsh-image-gen`. Reference order is character, optional face, optional outfit with no person, then pose sketch.
7. Both the pose and costume pages have a Custom section. Upload a reference, or write a short description and let the current provider expand it into an image prompt before generating a reference. Pose references lean toward line art. Costume references are made by first generating a model wearing the outfit, then removing the person so only the clothes remain. With no key, or when the text API is unavailable, the prompt is expanded locally and can still be copied. Custom items stay in this browser.
8. Successful images show up under History on the right and remain after refresh. Open one to see the parameters. Use again restores the poses, costume, face, and extra prompt so you can generate again. Delete one entry or clear them all. A warning appears when browser storage is nearly full.

Seedream uses Volcengine Ark at `https://ark.cn-beijing.volces.com/api/v3`, default model `doubao-seedream-5-0-flash-260915`. It sends references in one order: the model image, the optional face original, the optional costume image, then the pose sketch. Gemini places that same list in `generateContent` inline data. An OpenAI-compatible API tries `images/edits` first and appends each `image` part in the same order. If the endpoint cannot edit, it falls back to text-to-image and says so on the result. Gemini defaults to `gemini-2.5-flash-image`.

## Install into DeepSeek Harness

On a machine that already has DeepSeek Harness:

```bash
dsh plugin --profile web add gen-ai-pose-image
```

The package name is `gen-ai-pose-image`. Before it is published, or when you are changing the local code, replace the package name with the path to this repository.

After restarting that profile:

- The left sidebar gains 「澜姿 / 工作室」, next to Plugins and Automation tasks. Opening it shows the full studio: poses, costumes, face references, the model, and image generation.
- The agent can call `search_poses`, `search_costumes`, `search_faces`, and `generate_pose_images`. Pass a costume id as `costume_id` to change clothes. Pass a face id as `face_id` to apply a face and expression reference. After the studio has been opened, custom poses and costumes are included in search and marked `source: custom`. `generate_pose_images` accepts those ids. If the reference image is not on this machine, the tool says to upload or generate it in the studio first and does not substitute another catalog item. Face references have no custom items; generation loads the public original.
- With `POSE_MUSE_API_KEY` on the process, or after the Lanpose studio has sent a key in a generation request, the tools generate images and attach them to the session. Without a usable key, they return the written prompts for `generate_image` / `edit_image` in `dsh-image-gen`.

Adult poses and adult costumes stay out of search results. Pass `include_adult: true` to `search_poses` or `search_costumes` only when that is explicitly requested.

## Checks

```bash
npm test
npm run typecheck
```

## License

Lanpose's own program is under the [MIT License](./LICENSE). Sources and their copyrights are written in [`shared/license.mjs`](./shared/license.mjs) and appended to the end of [`LICENSE`](./LICENSE).

This MIT license covers the program only. The authors and works below are marked separately. Images are fetched on demand and are not stored in the repository:

- Pose sketches and the original data are copyrighted by [ギア](https://x.com/giaaibusi). The work is [AI Pose Gallery](https://ai-pose-gallery.pages.dev/). Chinese names are maintained by [Anhao](https://github.com/anhao) in [ai-pose-gallery-zh](https://github.com/anhao/ai-pose-gallery-zh). The image host is [ai-pose-gallery.anhao.app](https://ai-pose-gallery.anhao.app). Upstream says these images are not for commercial use.
- Costume images are also from [ギア](https://x.com/giaaibusi)'s [COSTUME-DB-01](https://ai-costume-gallery.pages.dev/). The repository stores only ids and keywords.
- Face references are from [ギア](https://x.com/giaaibusi)'s [AI portrait gallery](https://ai-portrait-gallery.pages.dev/) under CC0. The repository stores only ids, sections, hair lengths, style labels, and public URLs. Chinese labels follow [sleepy-zone/ai-ref-library-cn](https://github.com/sleepy-zone/ai-ref-library-cn). That catalog does not become the image author.
- The Dafeiyu character design comes from 上善无形's original character and ZipZipPipe's maid whale-girl, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). This sheet is from the community repo [TreapGoGo/deepseek-whale-girl](https://github.com/TreapGoGo/deepseek-whale-girl) and was generated with ChatGPT; that repo's MIT license covers its website code only, not the sheet. It is an unofficial community character and does not represent DeepSeek.
- [DeepSeek](https://www.deepseek.com/) is a trademark of DeepSeek. This license does not grant that trademark.
