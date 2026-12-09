# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-09T08:33:15.059Z |
| 前一候选指纹 | `sha256:ac653e5e163e230e91426f1cfee10b5b6d81bccb4cb8f6e207c143a5c423baf1` |
| 本次候选指纹 | `sha256:d758d340a05f10f4f1f5fb853c0f92e6bedc82ec2d9481400c440d8f92e2275a` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 12 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / google-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：{% card description="Low-latency WebSocket sessions for real-time voice, video, and interactive Lyria music." href="/api-reference/live" icon="graphic_eq" subtitle="WSS BidiGenerate*" title="Live and Live Music" variant="stacked-icon" /%} | 差异项（新增；相同内容已省略）：{% card description="Low-latency WebSocket sessions for real-time voice and video. Live Music shuts down on December 15, 2026." href="/api-reference/live" icon="graphic_eq" subtitle="WSS BidiGenerate*" title="Live and Live Music" variant="stacked-icon" /%}<br>* Deprecated WebSocket session for real-time instrumental music with Lyria RealTime. The Live Music API shuts down on December 15, 2026, with no automatic rerouting. See [Deprecations](/docs/deprecations#lyria-preview-models). |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：{% card description="Low-latency WebSocket sessions for real-time voice, video, and interactive Lyria music." href="/api-reference/live" icon="graphic_eq" subtitle="WSS BidiGenerate*" title="Live and Live Music" variant="stacked-icon" /%} | 差异片段（新增；相同内容已省略）：{% card description="Low-latency WebSocket sessions for real-time voice and video. Live Music shuts down on December 15, 2026." href="/api-reference/live" icon="graphic_eq" subtitle="WSS BidiGenerate*" title="Live and Live Music" variant="stacked-icon" /%} |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：lyria-preview-models |

#### 来源 / google-batch-api-schema

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除 15 项）<details><summary>展开完整差异</summary><ul><li>- `IMAGE_RECITATION`: Image generation stopped due to recitation.</li><li>- `UNEXPECTED_TOOL_CALL`: Model generated a tool call but no tools were enabled in the request.</li><li>- `TOO_MANY_TOOL_CALLS`: Model called too many tools consecutively, thus the system exited execution.</li><li>**image**: `Image`</li><li>Optional. Grounding chunk from image search.</li><li>**imageUri**: `string`</li><li>The image asset URL.</li><li>The title of the web page that the image is from.</li><li>The root domain of the web page that the image is from, e.g. "example.com".</li><li>**imageSearchQueries**: `string array`</li><li>Image search queries used for grounding.</li><li>- `IMAGE_SAFETY`: Candidates blocked due to unsafe image generation content.</li><li>- `IMAGE`: Image.</li><li>- `VIDEO`: Video.</li><li>- `AUDIO`: Audio.</li></ul></details> | 差异项（新增 17 项）<details><summary>展开完整差异</summary><ul><li>**imageMetadata**: `ImageMetadata`</li><li>Optional. Metadata describing how the model uses an input image. Only valid on parts that contain an image.</li><li>Optional. How the model uses this image.</li><li>- `REFERENCE_TYPE_UNSPECIFIED`: Default value. No masked-editing role is assigned to the image.</li><li>- `BASE_IMAGE`: The image to edit; the mask is applied to it. At most one per turn. If no image is marked, the model selects the image to edit.</li><li>- `MASK`: A mask over the base image. White pixels mark the area to edit. Exactly one per masked edit; must match the base image's size.</li><li>Optional. Controls text normalization before speech synthesis.</li><li>- `AUTO`: Automatically determines whether to apply text normalization based on the model and speech mode.</li><li>Optional. Background transparency mode for generated images.</li><li>- `AUTO`: The model automatically decides whether the background is transparent or opaque based on the prompt. Supported when the output MIME type is `image/png`, `image/jpeg`, or unset (when unset, transparent images are returned as `image/png` and opaque images as `image/jpeg`).</li><li>- `TRANSPARENT`: Generates an image with a transparent background. Supported when the output MIME type is `image/png` or unset (unset returns `image/png`); fails with `INVALID_ARGUMENT` when the output MIME type is `image/jpeg`.</li><li>- `OPAQUE`: Generates an image with an opaque background.</li><li>Optional. Optional image task. If not set, the model decides what to do from the prompt and input images.</li><li>- `TASK_UNSPECIFIED`: The model decides what to do from the prompt and input images.</li><li>- `UPSCALE`: Upscales the input images to `image_size` without changing their content. Returns one image per input image, in input order.</li><li>- `SVG_LAYERING`: Generates an image as separate SVG layers.</li><li>- `IMAGE_PNG`: PNG image format.</li></ul></details> |

#### 来源 / google-batch

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：model="gemini-3-pro-image-preview",<br>model: 'gemini-3-pro-image-preview',<br>"gemini-3-pro-image-preview",<br>curl https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image-preview:batchGenerateContent \ | 差异项（新增；相同内容已省略）：无 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-3-pro-image-preview | 差异项（新增；相同内容已省略）：gemini-nano-banana-3 |

#### 来源 / google-generate-content-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除 17 项）<details><summary>展开完整差异</summary><ul><li>Optional. The aspect ratio for the image output.</li><li>**imageSize**: `string enum`</li><li>Optional. The size of the image output.</li><li>- `IMAGE_SIZE_UNSPECIFIED`: Default value. This value is unused.</li><li>- `IMAGE_SIZE_FIVE_TWELVE`: 512px image size.</li><li>- `IMAGE_SIZE_ONE_K`: 1K image size.</li><li>- `IMAGE_SIZE_TWO_K`: 2K image size.</li><li>- `IMAGE_SIZE_FOUR_K`: 4K image size.</li><li>Optional. If true, the model will generate audio when the target language is spoken, essentially it will parrot the input. If false, we will not produce audio for the target language.</li><li>**audioTranscriptionConfig**: `AudioTranscriptionConfig`</li><li>Optional. Config for audio transcription (speech recognition).</li><li>Optional. BCP-47 language codes providing hints about the languages present in the audio. If omitted or empty, defaults to automatic language detection.</li><li>Optional. A list of custom vocabulary phrases to bias the speech recognition model toward recognizing specific terms (product names, proper nouns, jargon).</li><li>Optional. The source text to be edited or rewritten via voice instructions. When provided in `SMART` mode, the model evaluates the audio input against this text and emits the complete replacement text in the candidate response rather than appending to it.</li><li>Optional. Configures transcription mode. Supported values: `VERBATIM`, `SMART`. If unspecified, defaults to `VERBATIM` transcription. In `SMART` mode, the model performs disfluency removal (eliminating filler words, repetitions, and false starts), light grammatical cleanup, automatic formatting (paragraphs, bullet points, numbered lists), and minor user edits (inline self-corrections). Timestamps and diarization are incompatible with mode `SMART`.</li><li>- `MODE_UNSPECIFIED`: Unspecified transcription mode.</li><li>- `VERBATIM`: Verbatim transcription mode.</li></ul></details> | 差异项（新增 17 项）<details><summary>展开完整差异</summary><ul><li>**imageMetadata**: `ImageMetadata`</li><li>Optional. Metadata describing how the model uses an input image. Only valid on parts that contain an image.</li><li>Optional. How the model uses this image.</li><li>- `REFERENCE_TYPE_UNSPECIFIED`: Default value. No masked-editing role is assigned to the image.</li><li>- `BASE_IMAGE`: The image to edit; the mask is applied to it. At most one per turn. If no image is marked, the model selects the image to edit.</li><li>- `MASK`: A mask over the base image. White pixels mark the area to edit. Exactly one per masked edit; must match the base image's size.</li><li>Optional. Controls text normalization before speech synthesis.</li><li>- `AUTO`: Automatically determines whether to apply text normalization based on the model and speech mode.</li><li>Optional. Background transparency mode for generated images.</li><li>- `AUTO`: The model automatically decides whether the background is transparent or opaque based on the prompt. Supported when the output MIME type is `image/png`, `image/jpeg`, or unset (when unset, transparent images are returned as `image/png` and opaque images as `image/jpeg`).</li><li>- `TRANSPARENT`: Generates an image with a transparent background. Supported when the output MIME type is `image/png` or unset (unset returns `image/png`); fails with `INVALID_ARGUMENT` when the output MIME type is `image/jpeg`.</li><li>- `OPAQUE`: Generates an image with an opaque background.</li><li>Optional. Optional image task. If not set, the model decides what to do from the prompt and input images.</li><li>- `TASK_UNSPECIFIED`: The model decides what to do from the prompt and input images.</li><li>- `UPSCALE`: Upscales the input images to `image_size` without changing their content. Returns one image per input image, in input order.</li><li>- `SVG_LAYERING`: Generates an image as separate SVG layers.</li><li>- `IMAGE_PNG`: PNG image format.</li></ul></details> |

#### 来源 / google-live-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：The Live API is a stateful API<br>that uses [WebSockets](https://en.wikipedia.org/wiki/WebSocket).<br>In this section, you'll find additional details regarding the WebSockets API. | 差异片段（新增；相同内容已省略）：The Live API is a stateful API that uses<br>[WebSockets](https://en.wikipedia.org/wiki/WebSocket). In this section,<br>you'll find additional details regarding the WebSockets API. |

#### 来源 / google-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-nano-banana-3<br>lyria-preview-models |

#### 来源 / google-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：* $9.00 (audio) through December 31, 2026.<br>$18.00 (audio) starting January 1, 2027.<br>Equivalent to $0.00225 per 10s audio{% sup /%} through December 31, 2026.<br>Equivalent to $0.0045 per 10s audio{% sup /%} starting January 1, 2027.<br>* $4.50 (audio) through December 31, 2026.<br>$9.00 (audio) starting January 1, 2027.<br>Equivalent to $0.001125 per 10s audio{% sup /%} through December 31, 2026.<br>Equivalent to $0.00225 per 10s audio{% sup /%} starting January 1, 2027.<br>* $16.20 (audio) through December 31, 2026.<br>$32.40 (audio) starting January 1, 2027.<br>Equivalent to $0.00405 per 10s audio{% sup /%} through December 31, 2026. | 差异项（新增；相同内容已省略）：An image generation and conversational editing model featuring native alpha<br>$0.113 per 4K image{% sup /%},<br>and $0.3402 per 8K image{% sup /%}.<br>$0.0567 per 4K image{% sup /%},<br>and $0.1701 per 8K image{% sup /%}.<br>(1024x1024px) consume 1,120 tokens ($0.0336 per image for Standard, $0.0168 for<br>Batch). Output images at 2K (2048x2048px) consume 1,680 tokens ($0.0504 per<br>image for Standard, $0.0252 for Batch). Output images at 4K (4096x4096px)<br>consume 3,780 tokens ($0.113 per image for Standard, $0.0567 for Batch). Output<br>images at 8K (8192x8192px) consume 11,340 tokens ($0.3402 per image for<br>and image ($30.00 / 1M Standard, $15.00 / 1M Batch) output token rates rather |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-nano-banana-3 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：{% sup %}*{% /sup %} Image output is priced at $30 per 1,000,000 tokens. Output<br>images at 1K (1024x1024px) consume 1120 tokens and are equivalent to $0.0336 per<br>* $0.50 (text) through December 31, 2026.<br>$1.00 (text) starting January 1, 2027.<br>* $9.00 (audio) through December 31, 2026.<br>$18.00 (audio) starting January 1, 2027.<br>Equivalent to $0.00225 per 10s audio{% sup /%} through December 31, 2026.<br>Equivalent to $0.0045 per 10s audio{% sup /%} starting January 1, 2027.<br>* $0.25 (text) through December 31, 2026.<br>$0.50 (text) starting January 1, 2027.<br>* $4.50 (audio) through December 31, 2026.<br>$9.00 (audio) starting January 1, 2027. | 差异项（新增；相同内容已省略）：$0.113 per 4K image{% sup /%},<br>and $0.3402 per 8K image{% sup /%}.<br>$0.0567 per 4K image{% sup /%},<br>and $0.1701 per 8K image{% sup /%}.<br>(1024x1024px) consume 1,120 tokens ($0.0336 per image for Standard, $0.0168 for<br>Batch). Output images at 2K (2048x2048px) consume 1,680 tokens ($0.0504 per<br>image for Standard, $0.0252 for Batch). Output images at 4K (4096x4096px)<br>consume 3,780 tokens ($0.113 per image for Standard, $0.0567 for Batch). Output<br>images at 8K (8192x8192px) consume 11,340 tokens ($0.3402 per image for<br>Standard, $0.1701 for Batch). Layered SVG outputs (`svg_layering` /<br>`SVG_LAYERING`) share the standard text ($7.50 / 1M Standard, $3.75 / 1M Batch)<br>and image ($30.00 / 1M Standard, $15.00 / 1M Batch) output token rates rather |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-09T08:33:13.551Z | 200 | `sha256:e3129f2e9a81ccf09d45b3199cede0ef49840318b54b08a7cec7777f0daf80e9` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-09T08:33:13.494Z | 200 | `sha256:605dc03e461f46188a0fe534397826a9435663159dbdffffbec4c2767d0b7347` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-09T08:33:13.617Z | 200 | `sha256:9efb7213f63a02378f58945817a2e283cc785e3cd0eeaf8af2ad39f7b8e7c570` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-09T08:33:13.745Z | 200 | `sha256:5cdb333d464a5471100e01f322d49161e3175f6cd08ed28f923146bc89ae014d` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-09T08:33:13.952Z | 200 | `sha256:078219ab4fc20695f5d348448c453c240e679cf2fa779b4c7506e296e665914e` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-09T08:33:13.900Z | 200 | `sha256:695b76c63a185fca90eabbdfb80f5f3013b864b0d9b148d94ddd09820cd377f3` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-09T08:33:14.104Z | 200 | `sha256:6cad309eb5fe66abff8c3b419e7e5612117a04609a441d34029ce17f867ca908` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-09T08:33:14.084Z | 200 | `sha256:e6044a8466e8d3ec140acb104c78dc41846fea15006246f7ce6229edde142cca` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-09T08:33:14.156Z | 200 | `sha256:798b04b7ea2c52ccdcdd7332e00a74eee9d68a8b02078fece5d3f2b8478e35c0` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-09T08:33:14.311Z | 200 | `sha256:59b19a5ba2045c701bbdbe5cbbdc8c5aee8519deca80e581e92104377626ea09` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-09T08:33:14.436Z | 200 | `sha256:9b6f6e3fa65b40a54448910d35dfed1d4f402e38616fc403b19820538fcc099a` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-09T08:33:14.433Z | 200 | `sha256:ca3d84719ecaeb5e5b48b225f010b579774c821c1e7ad9b6485d13ec1c07b697` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-09T08:33:14.589Z | 200 | `sha256:962c950c19ad7771b42571e884f6fb0d9f11922dd9ee5413fc9afca2a3ea4142` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-09T08:33:14.495Z | 200 | `sha256:4e03b47c3c99aeb3f17626cb48e764a7de74dde6e61bb6aa11e3236e4873d1a4` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-09T08:33:14.710Z | 200 | `sha256:54c2cd87f4193aace4401b0d0c19d216047fc5fe09e9f63bb7018f94b7c85d4f` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-09T08:33:14.822Z | 200 | `sha256:506bf4ad063432522ce0b7fc1efbb42c8822a8d2d62168da2eee01529189ce03` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-09T08:33:15.059Z | 200 | `sha256:0117b1b5e8259533fbdb544dea65e222db1485016958bd9505bc4832150b5ad0` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：211 条
- 已生成 Offering：0 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- models.list 需要 API Key 且按项目/API 权限列出账号可见模型；不使用凭证调用。
- Gemini Developer API 与 Vertex AI Model Garden 是不同服务与授权面；只采集已登记的 Gemini Developer API 来源。
- 模型指南、定价页与模型清单接口覆盖范围不同；价格页提及不能证明当前供应，API 行为示例不能证明逐模型能力。
- Batch 是请求处理模式与折扣，不是订阅 Plan，也不单独构成模型 Offering。
