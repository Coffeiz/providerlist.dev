# xai 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `xai` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-11-29T04:36:35.106Z |
| 前一候选指纹 | `sha256:69717b162ea85ce2dd8aa76fc36fe4b17a6ec4aa02442124c0886ebb7c77f7b3` |
| 本次候选指纹 | `sha256:761342d014f607512caa83123288b065ac7468a16a808424532aa30d54b08646` |
| 来源快照 | 25 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 23 项，更新 5 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / xai-models-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| api mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 24 项）<details><summary>展开完整差异</summary><ul><li>curl -s https://api.x.ai/v1/models \</li><li>const response = await fetch('https://api.x.ai/v1/models', {</li><li>"https://api.x.ai/v1/models",</li><li>curl -s https://api.x.ai/v1/models/grok-4.7 \</li><li>const response = await fetch(`https://api.x.ai/v1/models/${modelId}`, {</li><li>f"https://api.x.ai/v1/models/{model_id}",</li><li>curl -s https://api.x.ai/v1/language-models \</li><li>const response = await fetch('https://api.x.ai/v1/language-models', {</li><li>"https://api.x.ai/v1/language-models",</li><li>curl -s https://api.x.ai/v1/language-models/grok-4.7 \</li><li>const response = await fetch(`https://api.x.ai/v1/language-models/${modelId}`, {</li><li>f"https://api.x.ai/v1/language-models/{model_id}",</li><li>curl -s https://api.x.ai/v1/image-generation-models \</li><li>const response = await fetch('https://api.x.ai/v1/image-generation-models', {</li><li>"https://api.x.ai/v1/image-generation-models",</li><li>curl -s https://api.x.ai/v1/image-generation-models/grok-imagine-image-2.0 \</li><li>const response = await fetch(`https://api.x.ai/v1/image-generation-models/${modelId}`, {</li><li>f"https://api.x.ai/v1/image-generation-models/{model_id}",</li><li>curl -s https://api.x.ai/v1/video-generation-models \</li><li>const response = await fetch('https://api.x.ai/v1/video-generation-models', {</li><li>"https://api.x.ai/v1/video-generation-models",</li><li>curl -s https://api.x.ai/v1/video-generation-models/grok-imagine-video-1.5 \</li><li>const response = await fetch(`https://api.x.ai/v1/video-generation-models/${modelId}`, {</li><li>f"https://api.x.ai/v1/video-generation-models/{model_id}",</li></ul></details> |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 16 项）<details><summary>展开完整差异</summary><ul><li>curl -s https://api.x.ai/v1/image-generation-models \</li><li>const response = await fetch('https://api.x.ai/v1/image-generation-models', {</li><li>"https://api.x.ai/v1/image-generation-models",</li><li>curl -s https://api.x.ai/v1/image-generation-models/grok-imagine-image-2.0 \</li><li>const modelId = 'grok-imagine-image-2.0';</li><li>const response = await fetch(`https://api.x.ai/v1/image-generation-models/${modelId}`, {</li><li>model_id = "grok-imagine-image-2.0"</li><li>f"https://api.x.ai/v1/image-generation-models/{model_id}",</li><li>curl -s https://api.x.ai/v1/video-generation-models \</li><li>const response = await fetch('https://api.x.ai/v1/video-generation-models', {</li><li>"https://api.x.ai/v1/video-generation-models",</li><li>curl -s https://api.x.ai/v1/video-generation-models/grok-imagine-video-1.5 \</li><li>const modelId = 'grok-imagine-video-1.5';</li><li>const response = await fetch(`https://api.x.ai/v1/video-generation-models/${modelId}`, {</li><li>model_id = "grok-imagine-video-1.5"</li><li>f"https://api.x.ai/v1/video-generation-models/{model_id}",</li></ul></details> |
| excerpt | 更新 | 差异片段（删除 26 项）<details><summary>展开完整差异</summary><ul><li>}</li><li>},</li><li>{</li><li>"id": "grok-imagine-image",</li><li>"aliases": [],</li><li>"context_length": 1024,</li><li>"created": 1769472000,</li><li>"object": "model",</li><li>"owned_by": "xai",</li><li>"image_price": 200000000</li><li>}</li><li>],</li><li>"object": "list"</li><li>}</li><li>```</li><li>***</li><li>## GET /v1/models/\{model\_id}</li><li>Get information about a model with its model\_id, including pricing.</li><li>### Path Parameters</li><li>* `model_id` (string, required) — ID of the model to get.</li><li>### Response Body</li><li>* `aliases` (array\ , required) — Alias ID(s) of the model that user can use in a request's model field.</li><li>* `cached_prompt_text_token_price` (integer &#124; null) — Price of a prompt text token (in USD cents per 100 million tokens) that was cached previously.</li><li>* `cached_prompt_text_token_price_long_context` (integer &#124; null) — Price of the cached prompt text token for long context requests (USD cents per 100 million tokens).</li><li>* `capabilities` (object)</li><li>* `default_reasoning_effort` (string &#124; null) — Model-wide default when effort is omitted; aliases may have their own defaults.</li></ul></details> | 差异片段（新增 26 项）<details><summary>展开完整差异</summary><ul><li>### Code Examples</li><li>```bash</li><li>curl -s https://api.x.ai/v1/models \</li><li>-H "Authorization: Bearer $XAI_API_KEY"</li><li>```</li><li>```javascriptWithoutSDK</li><li>const response = await fetch('https://api.x.ai/v1/models', {</li><li>headers: {</li><li>Authorization: `Bearer ${process.env.XAI_API_KEY}`,</li><li>},</li><li>});</li><li>const data = await response.json();</li><li>console.log(JSON.stringify(data, null, 2));</li><li>```</li><li>```pythonWithoutSDK</li><li>import json</li><li>import os</li><li>import requests</li><li>response = requests.get(</li><li>"https://api.x.ai/v1/models",</li><li>headers={</li><li>"Authorization": f"Bearer {os.environ['XAI_API_KEY']}",</li><li>},</li><li>)</li><li>print(json.dumps(response.json(), indent=2))</li><li>```</li></ul></details> |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：grok-4.7<br>grok-imagine-image-2.0<br>grok-imagine-video-1.5 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：-H "Authorization: Bearer $XAI_API_KEY"<br>Authorization: `Bearer ${process.env.XAI_API_KEY}`,<br>const response = await fetch(`https://api.x.ai/v1/models/${modelId}`, {<br>const response = await fetch(`https://api.x.ai/v1/language-models/${modelId}`, {<br>curl -s https://api.x.ai/v1/image-generation-models \<br>const response = await fetch('https://api.x.ai/v1/image-generation-models', {<br>"https://api.x.ai/v1/image-generation-models",<br>curl -s https://api.x.ai/v1/image-generation-models/grok-imagine-image-2.0 \<br>const response = await fetch(`https://api.x.ai/v1/image-generation-models/${modelId}`, {<br>f"https://api.x.ai/v1/image-generation-models/{model_id}",<br>const response = await fetch(`https://api.x.ai/v1/video-generation-models/${modelId}`, { |

### 市场 / global

#### Capability / collection-management

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Capability / file-storage

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Capability / text-to-speech

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / grok-4.20-0309-non-reasoning

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.20-0309-non-reasoning › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.20-0309-non-reasoning › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.20-0309-reasoning

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.20-0309-reasoning › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.20-0309-reasoning › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.20-multi-agent-0309

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.20-multi-agent-0309 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.20-multi-agent-0309 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.3 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.3 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.5 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.5 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.6

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.6 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.6 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.7

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.7 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.7 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-voice-3.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-voice-3.0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-voice-3.0 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-voice-transcribe-2.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-voice-transcribe-2.0 › capability ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `xai-subscription-pricing` · xAI X Subscription 套餐周期、价格与用量倍率 | https://docs.x.ai/x-subscription/pricing | 2026-11-29T04:36:33.823Z | 200 | `sha256:1c317f26e6820635b393c4ff3bf4da97d066d441dfaeb26c2ad2f4a0f00763d5` |
| global | `xai-models` · xAI Grok 与多模态模型目录 | https://docs.x.ai/developers/models | 2026-11-29T04:36:33.824Z | 200 | `sha256:9daf6f775aec001252736f8243a7f6d33c04fe66639b2b539ba1ddee81d6421d` |
| global | `xai-pricing` · xAI xAI API 模型与功能定价 | https://docs.x.ai/developers/pricing | 2026-11-29T04:36:33.863Z | 200 | `sha256:280b255e46f960af5780ff6f508c9a80af996715e677da61a38744f8f63794ce` |
| global | `xai-models-api` · xAI Inference API 模型清单端点（调用需账号 API Key） | https://docs.x.ai/developers/rest-api-reference/inference/models | 2026-11-29T04:36:33.865Z | 200 | `sha256:2a342018e708f80dcd82a7167a68541e0169a7699f244ee3f487ad9c1c02509b` |
| global | `xai-chat-completions` · xAI Chat Completions API 参考 | https://docs.x.ai/developers/rest-api-reference/inference/chat-completions | 2026-11-29T04:36:33.923Z | 200 | `sha256:6e0fc6cee129b0511520035eb31b756b94898a3cef46e2fe9873463c5484b4a5` |
| global | `xai-responses` · xAI Responses API 参考 | https://docs.x.ai/developers/rest-api-reference/inference/responses | 2026-11-29T04:36:33.921Z | 200 | `sha256:c3df54cc89e58d274ce0d5bedd348994d96e415654388898b1e1f7765e35087a` |
| global | `xai-images-api` · xAI Images API 参考 | https://docs.x.ai/developers/rest-api-reference/inference/images | 2026-11-29T04:36:33.980Z | 200 | `sha256:e8ff958abc419b52ffc75f6c7b852976f27994ecf099fbc95b79ce2a56bcff2a` |
| global | `xai-videos-api` · xAI Videos API 参考 | https://docs.x.ai/developers/rest-api-reference/inference/videos | 2026-11-29T04:36:33.955Z | 200 | `sha256:43b8c3d4bc01ab3aa4927c2c17b18d85687371364d8d0436437b9dd8d5494587` |
| global | `xai-batch-api` · xAI Batch API 文档 | https://docs.x.ai/developers/advanced-api-usage/batch-api | 2026-11-29T04:36:34.068Z | 200 | `sha256:dc3fdc731795f0aedc55f277f847461501ac7f06f574b696cb39cc7580b4fb41` |
| global | `xai-batches-api-reference` · xAI Batches REST API Schema | https://docs.x.ai/developers/rest-api-reference/inference/batches | 2026-11-29T04:36:34.032Z | 200 | `sha256:061f8d496e68551d144d10ef50d07bdfe32f115ef6917da31d6de0154d63bc94` |
| global | `xai-files-api` · xAI Files API 管理文档 | https://docs.x.ai/developers/files/managing-files | 2026-11-29T04:36:34.183Z | 200 | `sha256:c86d7cc39c29cc19a920faa5121ad2fd0fb52b6f3ed489beb12edf4e7f285f5e` |
| global | `xai-collections-api` · xAI Collections 管理 API 参考 | https://docs.x.ai/developers/rest-api-reference/collections/collection | 2026-11-29T04:36:34.178Z | 200 | `sha256:f69cd4a1c6083248f482da1f402c0015cf4da0840c1fa03211daee777e8cef5c` |
| global | `xai-tools-overview` · xAI 服务端工具总览 | https://docs.x.ai/developers/tools/overview | 2026-11-29T04:36:34.330Z | 200 | `sha256:4454ac7fb13009472a45550f4cd29bf7800dcf146b6ae85c65645077d13a2da8` |
| global | `xai-web-search` · xAI Web Search 工具文档 | https://docs.x.ai/developers/tools/web-search | 2026-11-29T04:36:34.217Z | 200 | `sha256:cb55a676213b9151df53401dab5dab2e028919b4776dc1696f5ac789bd14fdd4` |
| global | `xai-x-search` · xAI X Search 工具文档 | https://docs.x.ai/developers/tools/x-search | 2026-11-29T04:36:34.583Z | 200 | `sha256:4ab4e97ac3a1f1bf1922d6423e573743193b866c4d82b9b98f35e77dfd70ef27` |
| global | `xai-collections-search` · xAI Collections Search 工具与 Responses API 文件搜索 | https://docs.x.ai/developers/tools/collections-search | 2026-11-29T04:36:34.468Z | 200 | `sha256:ed4a166dab07239999ad6837bbfada3463373d1014e4a022901b1441a74ad0b5` |
| global | `xai-code-execution` · xAI Code Execution 工具输入与处理说明 | https://docs.x.ai/developers/tools/code-execution | 2026-11-29T04:36:34.615Z | 200 | `sha256:b87363c93b4b16d69eed591fec7739f4272b33a9a8c338b7a5bc427675017c0d` |
| global | `xai-tool-streaming-sync` · xAI 服务端工具调用输入与结果输出方式 | https://docs.x.ai/developers/tools/streaming-and-sync | 2026-11-29T04:36:34.732Z | 200 | `sha256:c4e07ed336af6c9cff2974a3a5fe1813b435432adffce63bfa4c09d3e8c26c9d` |
| global | `xai-voice` · xAI Voice API 通用能力与价格说明 | https://docs.x.ai/developers/model-capabilities/audio/voice | 2026-11-29T04:36:34.804Z | 200 | `sha256:119aa6307beda51e7737c8d448929424befe561acda3af7f28a9bf1f67fd745b` |
| global | `xai-speech-to-speech` · xAI Speech-to-Speech WebSocket 协议与参数 | https://docs.x.ai/developers/model-capabilities/audio/speech-to-speech | 2026-11-29T04:36:34.937Z | 200 | `sha256:718ad06e566f442345daed3a6da163e0b5dc518f1f331f1de6dd4cec50279690` |
| global | `xai-speech-to-text` · xAI Speech-to-Text 默认模型与接口 | https://docs.x.ai/developers/models/speech-to-text | 2026-11-29T04:36:34.972Z | 200 | `sha256:4ac70847490171af8298df5dc681984ebee2c1f8c8fd684ed44de4ac21fbaf6c` |
| global | `xai-speech-to-text-guide` · xAI Speech-to-Text 请求、响应与参数 | https://docs.x.ai/developers/model-capabilities/audio/speech-to-text | 2026-11-29T04:36:34.973Z | 200 | `sha256:0bfa698d0c9c2cb236ce00d1f0a51463605d33b745c2c01c1950933e9812be83` |
| global | `xai-text-to-speech` · xAI Text-to-Speech 请求、响应与参数 | https://docs.x.ai/developers/model-capabilities/audio/text-to-speech | 2026-11-29T04:36:35.071Z | 200 | `sha256:c524ce270c69eace531ebeeb3f32347b714ee00a65eabf5f975ece9f7c1d0410` |
| global | `xai-regions` · xAI 区域端点与模型可用范围 | https://docs.x.ai/developers/advanced-api-usage/regions | 2026-11-29T04:36:35.040Z | 200 | `sha256:bda56ec61a32bdb00620898f0e23eafb48f391bb70646331a367ca8fd5cf06f5` |
| global | `xai-imagine` · xAI Imagine API 图像与视频能力说明 | https://docs.x.ai/developers/model-capabilities/imagine | 2026-11-29T04:36:35.106Z | 200 | `sha256:11f0ab3edcbd12cede027388a296aab92016f7705e4cc50e7ea40cd066d617e9` |

## xai 专属证据与核对说明

### xAI 官方通用资料采集候选

- 来源快照：25 份
- 文档观察：25 份；模型 ID 提及：97 条
- 已生成 Offering：9 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- Inference API `/v1/models` 返回认证 API Key 可见型号；本适配器不携带凭证请求该接口。
- 当前供应仅由官方当前定价表中的精确模型价格行证明；目录中的别名、旧型号和文案提及不自动等同于可计价供应。
- US regional endpoint 仅适用于官方明确列出的 grok-4.7 / grok-4.6；global 和 US 区域不合并费率。
- X Subscription 产品订阅与按量 API 费率分开；付费订阅中的 API access 不等于包含 API 调用额度。
- X Subscription 是账号产品订阅，并非 API 按量费率；不能把订阅用量倍率当成 API 价格倍率。
- 本轮未检出固定 Enterprise 价格；官方公开文档只列自助订阅及 Teams 席位价格。
- 本候选未请求需 API Key 的 Models API。
