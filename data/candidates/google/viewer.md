# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-11T12:48:11.329Z |
| 前一候选指纹 | `sha256:d758d340a05f10f4f1f5fb853c0f92e6bedc82ec2d9481400c440d8f92e2275a` |
| 本次候选指纹 | `sha256:5c3a2765ccbd8bbe7617bec157985d6c75ef5ce5db8d8beb1688bba28f2e5483` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 7 项，更新 11 项，缺席待核实 1 项。

## 字段变化

### 文档观察

#### 来源 / google-batch-api-schema

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：- `IMAGE_OTHER`: Image generation stopped because of other miscellaneous issue.<br>- `NO_IMAGE`: The model was expected to generate an image, but none was generated. | 差异项（新增；相同内容已省略）：Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this audio segment (e.g. "en", "es"). Populated automatically in `VERBATIM` transcription mode.<br>Optional. Config for real-time speech-to-speech translation. Supported only by the Live API (`BidiGenerateContent` / `BidiGenerateContentConstrained` over WebSockets) with Live Translate models such as `gemini-4-live-translate`. Not supported by unary `generateContent`, `streamGenerateContent`, or the Batch API. |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-4-live-translate |

#### 来源 / google-generate-content-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：- `URI`: Image data is returned as a URI. | 差异项（新增；相同内容已省略）：Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this audio segment (e.g. "en", "es"). Populated automatically in `VERBATIM` transcription mode. |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-4-live-translate |

#### 来源 / google-live-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Optional. The required duration of detected speech before start-of-speech is committed. The lower this value, the more sensitive the start-of-speech detection is and shorter speech can be recognized. However, this also increases the probability of false positives. | 差异项（新增；相同内容已省略）：Optional. The duration of audio in milliseconds to include before speech is detected. This look-back ensures the model captures the full onset of speech, including the first syllable, which may start before voice activity detection triggers. A smaller value may cause the beginning of words to be clipped.<br>Config for real-time speech-to-speech translation.<br>&#124; `1007` &#124; Invalid Frame Payload Data &#124; `400 INVALID_ARGUMENT`, `400 FAILED_PRECONDITION` &#124; Malformed JSON, unsupported setup parameter, invalid BCP-47 language code, unsupported voice ID, or text input on an audio-only model such as `gemini-4-live-translate`. &#124; |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Optional. The required duration of detected speech before start-of-speech is committed. The lower this value, the more sensitive the start-of-speech detection is and shorter speech can be recognized. However, this also increases the probability of false positives. | 差异片段（新增；相同内容已省略）：Optional. The duration of audio in milliseconds to include before speech is detected. This look-back ensures the model captures the full onset of speech, including the first syllable, which may start before voice activity detection triggers. A smaller value may cause the beginning of words to be clipped. |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-3.1-flash-live-preview<br>gemini-4-live<br>gemini-4-live-translate |
| tables | 缺席待核实 | 空列表 | 未记录 |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › headers | 新增 | 未记录 | • Close Code<br>• Name<br>• Mapped HTTP / gRPC Statuses<br>• Common Causes |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › heading | 新增 | 未记录 | WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › rows › 记录 `1000` | 新增 | 未记录 | • `1000`<br>• Normal Closure<br>• `200 OK`, `499 CANCELLED`<br>• Normal client close (`session.close()`, `websocket.close(1000)`) or clean server finish. |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › rows › 记录 `1006` | 新增 | 未记录 | • `1006`<br>• Abnormal Closure<br>• Transport disconnect (no close frame)<br>• Network interruption, proxy timeout, or abrupt TCP close without a close handshake. |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › rows › 记录 `1007` | 新增 | 未记录 | • `1007`<br>• Invalid Frame Payload Data<br>• `400 INVALID_ARGUMENT`, `400 FAILED_PRECONDITION`<br>• Malformed JSON, unsupported setup parameter, invalid BCP-47 language code, unsupported voice ID, or text input on an audio-only model such as `gemini-4-live-translate`. |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › rows › 记录 `1008` | 新增 | 未记录 | • `1008`<br>• Policy Violation<br>• `401`, `403`, `404`, `409 ABORTED`, `409 ALREADY_EXISTS`, `412 Precondition Failed`, `501`<br>• **120-second client inactivity timeout** (`"Session closed due to client inactivity."`, `409 ABORTED`, no [`GoAway`](/api-reference/live#GoAway)), unheeded `GoAway` past drain deadline on models such as `gemini-4-live-translate` and `gemini-3.1-flash-live-preview` (`409 ABORTED`), invalid/expired credentials, unsupported model/region, or duplicate session on the same resumption handle (`409 ALREADY_EXISTS`). |
| tables › 记录 WebSocket close codes and inactivity timeout  {% id="websocket-close-codes" %} › rows › 记录 `1011` | 新增 | 未记录 | • `1011`<br>• Internal Error<br>• `429 RESOURCE_EXHAUSTED`, `500 INTERNAL`, `503 UNAVAILABLE`, `504 DEADLINE_EXCEEDED`<br>• Session exceeded maximum duration or unheeded `GoAway` past drain deadline on models such as `gemini-4-live` (`504 DEADLINE_EXCEEDED`), rate/quota limit exceeded, or transient server error. |

#### 来源 / google-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-omni-1.1-flash | 差异项（新增；相同内容已省略）：gemini-transcribe-1<br>gemini-transcribe-live-1 |

#### 来源 / google-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除 18 项）<details><summary>展开完整差异</summary><ul><li>Our low-latency, real-time speech-to-text model for bidirectional streaming</li><li>audio transcription over WebSockets.</li><li>Our speech-to-text model with automatic language detection, speaker diarization,</li><li>Previous generation video generation and editing model.</li><li>$17.50 (video){% sup %}*{% /sup %}</li><li>*[`gemini-3.1-flash-lite-image`](/docs/models/gemini-3.1-flash-lite-image)*</li><li>{% button href="https://aistudio.google.com/prompts/new_chat?model=gemini-3.1-flash-lite-image" variant="ais" %}</li><li>Designed as the efficiency specialist of the image generation family, the Gemini</li><li>3.1 Flash Lite Image model is designed for ultra-low latency and cost-effective</li><li>image generation and editing.</li><li>* $0.25 (text/image/video)</li><li>Equivalent to $0.0336 per 1K resolution image{% sup %}*{% /sup %}</li><li>* $0.125 (text/image/video)</li><li>Equivalent to $0.0168 per 1K resolution image{% sup %}*{% /sup %}</li><li>{% sup %}*{% /sup %} Image output is priced at $30 per 1,000,000 tokens. Output</li><li>images at 1K (1024x1024px) consume 1120 tokens and are equivalent to $0.0336 per</li><li>image.</li><li>Our 3.8 Flash Text-to-Speech audio model engineered for studio-grade voice fidelity, expressive acting, and long-form stability.</li></ul></details> | 差异项（新增 18 项）<details><summary>展开完整差异</summary><ul><li>## Gemini Transcribe 1 {% id="gemini-transcribe-1" %}</li><li>*[`gemini-transcribe-1`](/docs/models/gemini-transcribe-1)*</li><li>{% button href="https://aistudio.google.com/prompts/new_chat?model=gemini-transcribe-1" variant="ais" %}</li><li>Speech-to-text model for pre-recorded audio up to 8 hours with word-level</li><li>transcription across up to 93 languages.</li><li>* $1.25 or $0.0019/min{% sup %}*{% /sup %} (audio)</li><li>rate of approximately $0.0032 per min ($0.19 per hour) for Gemini Transcribe 1.</li><li>## Gemini Transcribe Live 1 {% id="gemini-transcribe-live-1" %}</li><li>*[`gemini-transcribe-live-1`](/docs/models/gemini-transcribe-live-1)*</li><li>{% button href="https://aistudio.google.com/live?model=gemini-transcribe-live-1" variant="ais" %}</li><li>Low-latency streaming speech-to-text model on the Live API supporting 8 kHz and</li><li>16 kHz PCM audio, 1,000-term custom vocabulary, and Smart transcription across</li><li>* $2.50 or $0.0038/min{% sup %}*{% /sup %} (audio)</li><li>rate of approximately $0.0064 per min ($0.38 per hour) for Gemini Transcribe Live 1.</li><li>Previous-generation speech-to-text model. We recommend upgrading to</li><li>[Gemini Transcribe 1](/docs/pricing#gemini-transcribe-1).</li><li>Previous-generation streaming speech-to-text model. We recommend upgrading to</li><li>[Gemini Transcribe Live 1](/docs/pricing#gemini-transcribe-live-1).</li></ul></details> |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-omni-1.1-flash | 差异项（新增；相同内容已省略）：gemini-transcribe-1<br>gemini-transcribe-live-1 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：$17.50 (video){% sup %}*{% /sup %}<br>pricing, this equates to an effective price of approximately $0.10 per second.<br>Equivalent to $0.0336 per 1K resolution image{% sup %}*{% /sup %}<br>* $0.125 (text/image/video)<br>* $0.75 (text and thinking)<br>Equivalent to $0.0168 per 1K resolution image{% sup %}*{% /sup %} | 差异项（新增；相同内容已省略）：* $1.25 or $0.0019/min{% sup %}*{% /sup %} (audio)<br>* $7.50 or $0.0013/min{% sup %}*{% /sup %} (text)<br>rate of approximately $0.0032 per min ($0.19 per hour) for Gemini Transcribe 1.<br>* $2.50 or $0.0038/min{% sup %}*{% /sup %} (audio)<br>* $15.00 or $0.0026/min{% sup %}*{% /sup %} (text)<br>rate of approximately $0.0064 per min ($0.38 per hour) for Gemini Transcribe Live 1. |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-11T12:48:09.462Z | 200 | `sha256:907479aca8acf021c71f33e13e35f320f8d0f063137be778f293aefda9eb059e` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-11T12:48:09.467Z | 200 | `sha256:c54ad4788baf8ec13902f523e74c0edc20cf502f6972789828ad26a48c707a0d` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-11T12:48:09.802Z | 200 | `sha256:9efb7213f63a02378f58945817a2e283cc785e3cd0eeaf8af2ad39f7b8e7c570` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-11T12:48:09.619Z | 200 | `sha256:5cdb333d464a5471100e01f322d49161e3175f6cd08ed28f923146bc89ae014d` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-11T12:48:09.970Z | 200 | `sha256:9e562c385c25f981c4c7250c2ad6da0b59e4f66f8137bd85a7694e7a52075033` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-11T12:48:09.904Z | 200 | `sha256:695b76c63a185fca90eabbdfb80f5f3013b864b0d9b148d94ddd09820cd377f3` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-11T12:48:10.173Z | 200 | `sha256:c052556d20e3100f5fc339bcac92c5e0c0ecc54886e48bc0653b8125caf166a4` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-11T12:48:10.056Z | 200 | `sha256:e6044a8466e8d3ec140acb104c78dc41846fea15006246f7ce6229edde142cca` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-11T12:48:10.527Z | 200 | `sha256:798b04b7ea2c52ccdcdd7332e00a74eee9d68a8b02078fece5d3f2b8478e35c0` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-11T12:48:10.317Z | 200 | `sha256:59b19a5ba2045c701bbdbe5cbbdc8c5aee8519deca80e581e92104377626ea09` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-11T12:48:10.630Z | 200 | `sha256:9b6f6e3fa65b40a54448910d35dfed1d4f402e38616fc403b19820538fcc099a` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-11T12:48:10.652Z | 200 | `sha256:ca3d84719ecaeb5e5b48b225f010b579774c821c1e7ad9b6485d13ec1c07b697` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-11T12:48:10.776Z | 200 | `sha256:962c950c19ad7771b42571e884f6fb0d9f11922dd9ee5413fc9afca2a3ea4142` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-11T12:48:10.747Z | 200 | `sha256:ad338af871d92cc4bbedd1484eb86434fb4d25fabd5109a93d210fcf157cc972` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-11T12:48:11.230Z | 200 | `sha256:54c2cd87f4193aace4401b0d0c19d216047fc5fe09e9f63bb7018f94b7c85d4f` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-11T12:48:11.096Z | 200 | `sha256:c34d7c98fd4f55ebedf31dc546087eff099b31a644fbd7ca7a1038eac89f0cff` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-11T12:48:11.329Z | 200 | `sha256:0117b1b5e8259533fbdb544dea65e222db1485016958bd9505bc4832150b5ad0` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：218 条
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
