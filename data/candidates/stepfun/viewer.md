# stepfun 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `stepfun` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-29T05:18:17.557Z |
| 前一候选指纹 | `sha256:24fe25670f86e567d9c1d2a4aa3780a423e1ca7e561880bc6c99d3f0c0c24af2` |
| 本次候选指纹 | `sha256:559f146929b15613b2bb6511a0e77ab2f55df3674acac01db5f6b0a89f47a5ee` |
| 来源快照 | 50 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 8 项，更新 12 项，缺席待核实 1 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 stepfun-global-voice-preview-api › record count | 更新 | 2 | 1 |

### 文档观察

#### 来源 / stepfun-global-asr-sse-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）："disable_vad": true | 差异片段（新增；相同内容已省略）："disable_vad": false |

#### 来源 / stepfun-global-documentation-index

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：- [Audio Model Integration](https://platform.stepfun.ai/docs/en/step-plan/integrations/audio-api.md)<br>- [StepAudio 3 is now available on Step Plan](https://platform.stepfun.ai/docs/en/announcements/step-plan-stepaudio-3.md) |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：- [Chat Completions API](https://platform.stepfun.ai/docs/en/api-reference/chat/chat-completion-create.md) | 差异片段（新增；相同内容已省略）：- [Audio Model Integration](https://platform.stepfun.ai/docs/en/step-plan/integrations/audio-api.md) |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：- [Audio Model Integration](https://platform.stepfun.ai/docs/en/step-plan/integrations/audio-api.md)<br>- [StepAudio 3 is now available on Step Plan](https://platform.stepfun.ai/docs/en/announcements/step-plan-stepaudio-3.md) |

#### 来源 / stepfun-global-step-plan-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：* [`stepaudio-2.5-tts`](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-tts): next-generation contextual TTS model<br>* [`stepaudio-2.5-asr`](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-asr): next-generation automatic speech recognition model | 差异项（新增；相同内容已省略）：* [StepAudio 3 Realtime](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-realtime.md): two-way voice conversations<br>* [StepAudio 3 Chat](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-realtime.md#stepaudio-3-chat): audio input and text replies<br>* [StepAudio 3 TTS](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-tts.md): speech synthesis<br>* [StepAudio 3 Gen](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-gen.md): dialogue, sound effects, and background music<br>* [StepAudio 3 Music](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-music.md): songs and instrumental tracks<br>* [StepAudio 3 ASR Max](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-asr.md): speech recognition and file transcription<br>* [StepAudio 2.5 TTS](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-tts): contextual speech synthesis<br>* [StepAudio 2.5 ASR](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-asr): speech recognition<br>See [Audio Model Integration](https://platform.stepfun.ai/docs/en/step-plan/integrations/audio-api.md) for StepAudio 3 model IDs, endpoint URLs, and transcription examples. |
| excerpt | 更新 | 差异片段（删除 10 项）<details><summary>展开完整差异</summary><ul><li>Step Plan is a subscription service from the StepFun API Platform that lets you use StepFun models at a subscription price in mainstream coding tools and agent platforms such as OpenClaw, Claude Code, Trae, and Cursor. After subscribing, you connect with a valid Step API Key and receive a unified model usage allowance every month.</li><li>* [`stepaudio-2.5-tts`](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-tts): next-generation contextual TTS model</li><li>* [`stepaudio-2.5-asr`](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-asr): next-generation automatic speech recognition model</li><li>More StepFun flagship models will be added over time.</li><li>&gt;</li><li>&gt; Yes, at any time. Fees already paid are not refunded, and service continues until the end of the current billing cycle.</li><li>&gt; [accordion] Which Base URL does Step Plan use?</li><li>&gt;</li><li>&gt; Choose by tool: Claude Code / Anthropic SDK uses `https://api.stepfun.ai/step_plan`; OpenAI SDK Chat Completions calls use `https://api.stepfun.ai/step_plan/v1`. In Claude Code, do not paste the full `/v1/messages` request URL into the Base URL. See the [Claude Code integration guide](https://platform.stepfun.ai/docs/en/guides/developer/integrations/claude-code.md) and the [Messages API](https://platform.stepfun.ai/docs/en/api-reference/chat/messages-create.md).</li><li>&gt; [accordion] What should I do if a third-party tool throws errors?</li></ul></details> | 差异片段（新增 10 项）<details><summary>展开完整差异</summary><ul><li>Step Plan gives you a monthly Credit allowance for model calls from Step Code, third-party tools, and your own applications. Use the Step Plan endpoints to draw from this allowance.</li><li>* [StepAudio 3 Realtime](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-realtime.md): two-way voice conversations</li><li>* [StepAudio 3 Chat](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-realtime.md#stepaudio-3-chat): audio input and text replies</li><li>* [StepAudio 3 TTS](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-tts.md): speech synthesis</li><li>* [StepAudio 3 Gen](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-gen.md): dialogue, sound effects, and background music</li><li>* [StepAudio 3 Music](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-music.md): songs and instrumental tracks</li><li>* [StepAudio 3 ASR Max](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-3-asr.md): speech recognition and file transcription</li><li>* [StepAudio 2.5 TTS](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-tts): contextual speech synthesis</li><li>* [StepAudio 2.5 ASR](https://platform.stepfun.ai/docs/en/guides/models/stepaudio-2.5-asr): speech recognition</li><li>See [Audio Model Integration](https://platform.stepfun.ai/docs/en/step-plan/integrations/audio-api.md) for StepAudio 3 model IDs, endpoint URLs, and transcription examples.</li></ul></details> |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：Step Plan is a subscription service from the StepFun API Platform that lets you use StepFun models at a subscription price in mainstream coding tools and agent platforms such as OpenClaw, Claude Code, Trae, and Cursor. After subscribing, you connect with a valid Step API Key and receive a unified model usage allowance every month. | 差异项（新增；相同内容已省略）：Step Plan gives you a monthly Credit allowance for model calls from Step Code, third-party tools, and your own applications. Use the Step Plan endpoints to draw from this allowance.<br>See [Audio Model Integration](https://platform.stepfun.ai/docs/en/step-plan/integrations/audio-api.md) for StepAudio 3 model IDs, endpoint URLs, and transcription examples. |

#### 来源 / stepfun-global-voice-preview-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| api mentions | 更新 | 差异项（删除；相同内容已省略）：&gt; For Step Plan, use `POST https://api.stepfun.ai/step_plan/v1/audio/voices/preview` | 差异项（新增；相同内容已省略）：无 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：&gt; For Step Plan, use `POST https://api.stepfun.ai/step_plan/v1/audio/voices/preview` | 差异项（新增；相同内容已省略）：无 |
| excerpt | 更新 | ---<br>agent:<br>instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.<br>endpoint: https://platform.stepfun.ai/docs/.well-known/search?q={query}<br>method: GET<br>documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/<br>---<br>&gt; ## Documentation Index<br>&gt; Fetch the complete documentation index at: https://platform.stepfun.ai/docs/llms.txt<br>&gt; Use this file to discover all available pages before exploring further.<br># Preview cloned voice<br>Preview a voice from a WAV or MP3 recording before you [create a cloned voice](https://platform.stepfun.ai/docs/en/api-reference/audio/create-voice.md). The preview returns audio without adding a voice to your library.<br>### Endpoint<br>`POST https://api.stepfun.ai/v1/audio/voices/preview`<br>&gt; [!NOTE]<br>&gt;<br>&gt; For Step Plan, use `POST https://api.stepfun.ai/step_plan/v1/audio/voices/preview`<br>### Request parameters<br>* `model` `string` ***required*** \<br>&amp;#x20;For pay-as-you-go requests, use `stepaudio-3-tts` to preview a voice for StepAudio 3 TTS. For StepAudio 2.5 TTS, use `stepaudio-2.5-tts`.<br>* `file_id` `string` ***required*** \<br>&amp;#x20;Reference audio file ID. Obtain via file upload; set `purpose` to `storage`.<br>* `text` `string` ***optional*** \<br>&amp;#x20;Transcript of the reference audio. If omitted, automatic speech recognition is used. For best results, we recommend providing the transcript.<br>* `sample_text` `string` ***required*** \<br>&amp;#x20;Text to synthesize for the preview. Recommended length: under 50 characters.<br>* `response_format` `string` ***optional*** \<br>&amp;#x20;Audio format for the response. Options: `wav`, `mp3`, `flac`, `opus`, `pcm`. Default: `mp3`.<br>* `speed` `float` ***optional*** \<br>&amp;#x20;Speaking rate. Range: 0.5–2.0. Default: 1.0.<br>* `volume` `float` ***optional*** \<br>&amp;#x20;Volume level. Range: 0.1–2.0. Default: 1.0.<br>* `instruction` `string` ***optional*** \<br>&amp;#x20;Describe the tone and delivery for the whole clip. For `stepaudio-2.5-tts`, the limit is 200 characters.<br>* `sample_rate` `integer` ***optional*** \<br>&amp;#x20;Sample rate in Hz. Options: 8000, 16000, 22050, 24000, 48000. Default: 24000. Higher values produce better quality but larger files.<br>* `pronunciation_map` `object array` ***optional*** \<br>&amp;#x20;Custom pronunciation rules for specific characters or symbols.<br>* `tone` `string` ***required*** \<br>&amp;#x20;Pronunciation mapping separated by `/`. Example: `["word/wɜːrd"]`.<br>* `markdown_filter` `bool` ***optional*** \<br>&amp;#x20;Whether to enable Markdown filtering for the input text.<br>### Response<br>* `sample_text` `string` \<br>&amp;#x20;The text used for the preview audio.<br>* `sample_audio` `string` \<br>&amp;#x20;Preview audio in base64 format (WAV). Convert to a file for playback.<br>* `request_id` `string` \<br>&amp;#x20;Unique identifier for this request.<br>### Example<br>&gt; [tab] curl<br>&gt;<br>&gt; ```bash theme={"theme":{"light":"light-plus","dark":"dark-plus"}}<br>&gt; curl -L 'https://api.stepfun.ai/v1/audio/voices/preview' \<br>&gt; -H 'Content-Type: application/json' \<br>&gt; -H "Authorization: Bearer $STEP_API_KEY" \<br>&gt; -d '{<br>&gt;     "file_id": "file-Ckyl3cV09A",<br>&gt;     "model": "stepaudio-3-tts",<br>&gt;     "text": "StepFun intelligence, amplifying every possibility tenfold",<br>&gt;     "sample_text": "Nice weather today",<br>&gt;     "instruction": "Gentle tone, slightly slow pace"<br>&gt; }'<br>&gt; ```<br>This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform. | ---<br>agent:<br>instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.<br>endpoint: https://platform.stepfun.ai/docs/.well-known/search?q={query}<br>method: GET<br>documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/<br>---<br>&gt; ## Documentation Index<br>&gt; Fetch the complete documentation index at: https://platform.stepfun.ai/docs/llms.txt<br>&gt; Use this file to discover all available pages before exploring further.<br># Preview cloned voice<br>Preview a voice from a WAV or MP3 recording before you [create a cloned voice](https://platform.stepfun.ai/docs/en/api-reference/audio/create-voice.md). The preview returns audio without adding a voice to your library.<br>### Endpoint<br>`POST https://api.stepfun.ai/v1/audio/voices/preview`<br>### Request parameters<br>* `model` `string` ***required*** \<br>&amp;#x20;For pay-as-you-go requests, use `stepaudio-3-tts` to preview a voice for StepAudio 3 TTS. For StepAudio 2.5 TTS, use `stepaudio-2.5-tts`.<br>* `file_id` `string` ***required*** \<br>&amp;#x20;Reference audio file ID. Obtain via file upload; set `purpose` to `storage`.<br>* `text` `string` ***optional*** \<br>&amp;#x20;Transcript of the reference audio. If omitted, automatic speech recognition is used. For best results, we recommend providing the transcript.<br>* `sample_text` `string` ***required*** \<br>&amp;#x20;Text to synthesize for the preview. Recommended length: under 50 characters.<br>* `response_format` `string` ***optional*** \<br>&amp;#x20;Audio format for the response. Options: `wav`, `mp3`, `flac`, `opus`, `pcm`. Default: `mp3`.<br>* `speed` `float` ***optional*** \<br>&amp;#x20;Speaking rate. Range: 0.5–2.0. Default: 1.0.<br>* `volume` `float` ***optional*** \<br>&amp;#x20;Volume level. Range: 0.1–2.0. Default: 1.0.<br>* `instruction` `string` ***optional*** \<br>&amp;#x20;Describe the tone and delivery for the whole clip. For `stepaudio-2.5-tts`, the limit is 200 characters.<br>* `sample_rate` `integer` ***optional*** \<br>&amp;#x20;Sample rate in Hz. Options: 8000, 16000, 22050, 24000, 48000. Default: 24000. Higher values produce better quality but larger files.<br>* `pronunciation_map` `object array` ***optional*** \<br>&amp;#x20;Custom pronunciation rules for specific characters or symbols.<br>* `tone` `string` ***required*** \<br>&amp;#x20;Pronunciation mapping separated by `/`. Example: `["word/wɜːrd"]`.<br>* `markdown_filter` `bool` ***optional*** \<br>&amp;#x20;Whether to enable Markdown filtering for the input text.<br>### Response<br>* `sample_text` `string` \<br>&amp;#x20;The text used for the preview audio.<br>* `sample_audio` `string` \<br>&amp;#x20;Preview audio in base64 format (WAV). Convert to a file for playback.<br>* `request_id` `string` \<br>&amp;#x20;Unique identifier for this request.<br>### Example<br>&gt; [tab] curl<br>&gt;<br>&gt; ```bash theme={"theme":{"light":"light-plus","dark":"dark-plus"}}<br>&gt; curl -L 'https://api.stepfun.ai/v1/audio/voices/preview' \<br>&gt; -H 'Content-Type: application/json' \<br>&gt; -H "Authorization: Bearer $STEP_API_KEY" \<br>&gt; -d '{<br>&gt;     "file_id": "file-Ckyl3cV09A",<br>&gt;     "model": "stepaudio-3-tts",<br>&gt;     "text": "StepFun intelligence, amplifying every possibility tenfold",<br>&gt;     "sample_text": "Nice weather today",<br>&gt;     "instruction": "Gentle tone, slightly slow pace"<br>&gt; }'<br>&gt; ```<br>This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform. |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：&gt; For Step Plan, use `POST https://api.stepfun.ai/step_plan/v1/audio/voices/preview` | 差异项（新增；相同内容已省略）：无 |
| structured records | 缺席待核实 | • 来源 ID（source_id）：stepfun-global-voice-preview-api<br>HTTP 方法（method）：POST<br>路径（path）：/v1/audio/voices/preview<br>transport：https<br>• 来源 ID（source_id）：stepfun-global-voice-preview-api<br>HTTP 方法（method）：POST<br>路径（path）：/step_plan/v1/audio/voices/preview<br>transport：https | 未记录 |
| structured records › 记录 stepfun-global-voice-preview-api › HTTP 方法（method） | 新增 | 未记录 | POST |
| structured records › 记录 stepfun-global-voice-preview-api › 路径（path） | 新增 | 未记录 | /v1/audio/voices/preview |
| structured records › 记录 stepfun-global-voice-preview-api › 来源 ID（source_id） | 新增 | 未记录 | stepfun-global-voice-preview-api |
| structured records › 记录 stepfun-global-voice-preview-api › transport | 新增 | 未记录 | https |

### 市场 / cn

#### Model / step-1o-audio

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 step-1o-audio › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 step-1o-audio › operation ref | 新增 | 未记录 | 未记录 |

#### Model / stepaudio-2.5-chat

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 stepaudio-2.5-chat › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 stepaudio-2.5-chat › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `stepfun-model-catalog` · 阶跃星辰开放平台全部公开模型目录 | https://platform.stepfun.com/docs/zh/guides/models/list.md | 2026-12-29T05:18:10.039Z | 200 | `sha256:fb4709712f0a73a4ce7612e38bb8552ae4000b3927d70c7786ba2ff8b1b9db32` |
| cn | `stepfun-web-search` · 阶跃星辰开放平台网页搜索能力与 API | https://platform.stepfun.com/docs/zh/guides/developer/web-search.md | 2026-12-29T05:18:10.033Z | 200 | `sha256:8e7395bd7c6b89c609286475ca0e635f0da6e8a33684213e772762060b281d0c` |
| cn | `stepfun-api-pricing` · 阶跃星辰开放平台API 定价 | https://platform.stepfun.com/docs/zh/guides/pricing/details.md | 2026-12-29T05:18:10.742Z | 200 | `sha256:ae76711c801613a2135f1d67d8237e7d4fc7818c72793c26a62cae572ca3f575` |
| cn | `stepfun-step-plan-pricing` · 阶跃星辰开放平台Step Plan 套餐与计费 | https://platform.stepfun.com/docs/zh/step-plan/pricing.md | 2026-12-29T05:18:10.754Z | 200 | `sha256:99671a1d530005b5f5b9413c6c3763acb29798e6e0279815146429b6200353bb` |
| cn | `stepfun-models-api` · 阶跃星辰开放平台查询 Model 列表 API 文档 | https://platform.stepfun.com/docs/zh/api-reference/models/list.md | 2026-12-29T05:18:11.438Z | 200 | `sha256:3959150b11d48b0c4dc9cb9695bf4ae7d35f9f23c029f55a3f1992cee0ca44b8` |
| cn | `stepfun-chat-api` · 阶跃星辰开放平台Chat Completion API 文档 | https://platform.stepfun.com/docs/zh/api-reference/chat/chat-completion-create.md | 2026-12-29T05:18:11.621Z | 200 | `sha256:ecb3e1a979c3cd0ed34437eb19ae7b06e83f3b24b638bd3fb11fbb74a080a124` |
| cn | `stepfun-messages-api` · 阶跃星辰开放平台Anthropic Messages API 文档 | https://platform.stepfun.com/docs/zh/api-reference/chat/messages-create.md | 2026-12-29T05:18:12.366Z | 200 | `sha256:0d4c3f2183929d058e6cbc110afba700bf0a9f9ba1345c37fb64517c7e27b385` |
| cn | `stepfun-responses-api` · 阶跃星辰开放平台OpenAI Responses API 文档 | https://platform.stepfun.com/docs/zh/api-reference/responses/responses-create.md | 2026-12-29T05:18:12.324Z | 200 | `sha256:f1754a5fdcbcd800f0283805b1d1a57c819848c408ed6c4a629123b6a373582f` |
| cn | `stepfun-realtime-api` · 阶跃星辰开放平台双向实时语音 API 文档 | https://platform.stepfun.com/docs/zh/api-reference/realtime/chat.md | 2026-12-29T05:18:13.067Z | 200 | `sha256:4784f1ba59b5dc35ff287f3a4a2256d95422ce70f4a71ad93356d9db1345e42e` |
| cn | `stepfun-quickstart` · 阶跃星辰开放平台API 快速开始 | https://platform.stepfun.com/docs/zh/quickstart/overview.md | 2026-12-29T05:18:13.055Z | 200 | `sha256:d83b438b6be93a0c47d9c42c37802988ce7dd2f98c218547ee07fa3a1f56b2ac` |
| global | `stepfun-global-documentation-index` · StepFun International Documentation Index | https://platform.stepfun.ai/docs/llms.txt | 2026-12-29T05:18:13.639Z | 200 | `sha256:67e9e55070aa4a6e44ec810780c2452b91befe0582184849e253598c15f66eae` |
| global | `stepfun-global-model-catalog` · StepFun International Model Overview | https://platform.stepfun.ai/docs/en/guides/models/overview.md | 2026-12-29T05:18:13.653Z | 200 | `sha256:466c561abc10bb165fe05c77920e14a32ac7f737cca670ebe64faacfa5879a4a` |
| global | `stepfun-global-quickstart` · StepFun International API Quickstart | https://platform.stepfun.ai/docs/en/quickstart/overview.md | 2026-12-29T05:18:13.830Z | 200 | `sha256:03b7408f49e0272261c936d08b3c3b091abada0f44c5c5f1da861640cf96639f` |
| global | `stepfun-global-core-concepts` · StepFun International API Core Concepts | https://platform.stepfun.ai/docs/en/guides/basic-concepts.md | 2026-12-29T05:18:13.840Z | 200 | `sha256:623a0f664e0ba11d1ee84a79e200f7563929007afc8459c254dde0c75c681f94` |
| global | `stepfun-global-pricing-overview` · StepFun International Pricing Overview | https://platform.stepfun.ai/docs/en/guides/pricing/intro.md | 2026-12-29T05:18:13.994Z | 200 | `sha256:184c94d5b60329bfbc106a0169a53c9dfb6ce5feac77c2444f28e65eb2335d30` |
| global | `stepfun-global-api-pricing` · StepFun International API Pricing and Rate Limits | https://platform.stepfun.ai/docs/en/guides/pricing/details.md | 2026-12-29T05:18:14.042Z | 200 | `sha256:09dcba607d8d8e9d1136dcc3a911446321ac2ff783fc16fae08b9daf65884c44` |
| global | `stepfun-global-reasoning-guide` · StepFun International Reasoning Model Guide | https://platform.stepfun.ai/docs/en/guides/developer/reasoning.md | 2026-12-29T05:18:14.285Z | 200 | `sha256:40cd7f64874e4cfeb9fc384ddcf27941260f35b52bfd2bebd840cd988f6debbc` |
| global | `stepfun-global-multi-turn-guide` · StepFun International Multi-turn Conversation Guide | https://platform.stepfun.ai/docs/en/guides/developer/multiple-round.md | 2026-12-29T05:18:14.231Z | 200 | `sha256:5e24d9c7847e93446da081d650bdb9486560bc90df087eb40f2d2900b237459c` |
| global | `stepfun-global-json-mode-guide` · StepFun International JSON Mode and Structured Output | https://platform.stepfun.ai/docs/en/guides/developer/json-mode.md | 2026-12-29T05:18:14.484Z | 200 | `sha256:b2bb864b55d5bd14fd7d7c80917dbc1d02b8e73d20ce2065c9afa2c373944eb5` |
| global | `stepfun-global-streaming-guide` · StepFun International Streaming Guide | https://platform.stepfun.ai/docs/en/guides/developer/stream.md | 2026-12-29T05:18:14.493Z | 200 | `sha256:00ba35767edc5d1caa12bcf89721215928030052aad5ecc8e86bc411409fa560` |
| global | `stepfun-global-prompt-cache-guide` · StepFun International Prompt Cache Guide | https://platform.stepfun.ai/docs/en/guides/developer/prompt-cache.md | 2026-12-29T05:18:14.687Z | 200 | `sha256:63270692763b07f868c3ae4e8e122ec01ae77734636e5186cb4218f7b460f7ec` |
| global | `stepfun-global-prompt-guide` · StepFun International Prompt Optimization Guide | https://platform.stepfun.ai/docs/en/guides/developer/prompt.md | 2026-12-29T05:18:14.688Z | 200 | `sha256:612bbd4024188cb93603de912fe4202267e2c3b5882894ad2de963b04d63fd4a` |
| global | `stepfun-global-tool-call-guide` · StepFun International Tool Call Guide | https://platform.stepfun.ai/docs/en/guides/developer/tool-call.md | 2026-12-29T05:18:14.887Z | 200 | `sha256:8b29b554717096b3f2f0a57316980ee382d90a6fd2aa484a348a02a3e89190a1` |
| global | `stepfun-global-image-guide` · StepFun International Image Understanding Guide | https://platform.stepfun.ai/docs/en/guides/developer/image-chat.md | 2026-12-29T05:18:14.859Z | 200 | `sha256:61a8391a6e2dc38e6f07ab894c676091f13dcffa34d372903847026cef027dc4` |
| global | `stepfun-global-video-guide` · StepFun International Video Understanding Guide | https://platform.stepfun.ai/docs/en/guides/developer/video-chat.md | 2026-12-29T05:18:15.059Z | 200 | `sha256:23762c73f417768f9ffb162c2b4125aff5ad57e9afb56691175e35e4fef36b09` |
| global | `stepfun-global-voice-guide` · StepFun International Voice Interaction Guide | https://platform.stepfun.ai/docs/en/guides/developer/tts.md | 2026-12-29T05:18:15.062Z | 200 | `sha256:05079e07cc24a5908d92030014899a756818ebd8ef44190737e1a6102e69274f` |
| global | `stepfun-global-step-plan-overview` · StepFun International Step Plan Overview | https://platform.stepfun.ai/docs/en/step-plan/overview.md | 2026-12-29T05:18:15.270Z | 200 | `sha256:fca9a3570e57334cd43a9bbd2574d19ffcf717ba01e896233f2d5ce42b7f68f3` |
| global | `stepfun-global-step-plan-upgrade` · StepFun International Step Plan Upgrade Notice | https://platform.stepfun.ai/docs/en/announcements/step-plan-upgrade.md | 2026-12-29T05:18:15.242Z | 200 | `sha256:d1ba547361c78093d06380e02c20bb8403d52fb1a78a5f8a381af1b1142eaef6` |
| global | `stepfun-global-step-plan-quickstart` · StepFun International Step Plan Quickstart | https://platform.stepfun.ai/docs/en/step-plan/quick-start.md | 2026-12-29T05:18:15.432Z | 200 | `sha256:229968ecbc46a97728f9274667d466c4467e5260cc0a67715ee0ed871df945b1` |
| global | `stepfun-global-step-plan-reasoning` · StepFun International Step Plan Reasoning API | https://platform.stepfun.ai/docs/en/step-plan/integrations/reasoning-api.md | 2026-12-29T05:18:15.458Z | 200 | `sha256:950bb8ebbed3b9ca63d6b46baef3c2366143e32eb148c8dfc4ded8e092359f02` |
| global | `stepfun-global-step-plan-tools` · StepFun International Step Plan Tool Integrations | https://platform.stepfun.ai/docs/en/step-plan/tool-integrations.md | 2026-12-29T05:18:15.621Z | 200 | `sha256:2e3b5c2352726db17067ba5dc44a82e31327580e892cea19d57e330ca9f82cb0` |
| global | `stepfun-global-chat-api` · StepFun International Chat Completions API | https://platform.stepfun.ai/docs/en/api-reference/chat/chat-completion-create.md | 2026-12-29T05:18:15.653Z | 200 | `sha256:aab32704346905de8e8babc69dd538f9764e19775baac967865bb20ee49de91d` |
| global | `stepfun-global-messages-api` · StepFun International Anthropic Messages API | https://platform.stepfun.ai/docs/en/api-reference/chat/messages-create.md | 2026-12-29T05:18:15.818Z | 200 | `sha256:c9887293287ca1fa70c68cbd45bc9a0a8cf58e7685393bba86c56878f3d76ef9` |
| global | `stepfun-global-responses-api` · StepFun International OpenAI Responses API | https://platform.stepfun.ai/docs/en/api-reference/responses/responses-create.md | 2026-12-29T05:18:15.842Z | 200 | `sha256:50792e30131098822fb263f3ab66b3c3c4cd1da5acbcdc57e09a56e9f6bd0a09` |
| global | `stepfun-global-realtime-api` · StepFun International Bidirectional Realtime Voice API | https://platform.stepfun.ai/docs/en/api-reference/realtime/chat.md | 2026-12-29T05:18:16.034Z | 200 | `sha256:c2aa3ccc8e688933dbd3443433737f2a7fcee26dd7832243bc8fed41b1303c0b` |
| global | `stepfun-global-tts-api` · StepFun International Text-to-Speech API | https://platform.stepfun.ai/docs/en/api-reference/audio/create-audio.md | 2026-12-29T05:18:16.011Z | 200 | `sha256:7276ec97774d28deedbab491583e0484214b27c09abd757d1f54ecdb03eae205` |
| global | `stepfun-global-streaming-tts-api` · StepFun International Streaming Text-to-Speech API | https://platform.stepfun.ai/docs/en/api-reference/audio/ws-audio.md | 2026-12-29T05:18:16.203Z | 200 | `sha256:7ce523f8f7df735ce8ae410293fae704c69402330e1f8a54accc8b7e7f6df309` |
| global | `stepfun-global-system-voices-api` · StepFun International System Voices API | https://platform.stepfun.ai/docs/en/api-reference/audio/system-voices.md | 2026-12-29T05:18:16.214Z | 200 | `sha256:4360ccfa406ea490a79b430df6d1ba03355ae1bf0abea718426e852190dea4bc` |
| global | `stepfun-global-cloned-voices-api` · StepFun International List Cloned Voices API | https://platform.stepfun.ai/docs/en/api-reference/audio/list-voice.md | 2026-12-29T05:18:16.392Z | 200 | `sha256:dd2bf91f28e61111639b7d045fcaf9e4f6ee58b9a85d76cb0a3ea0b0f44c507f` |
| global | `stepfun-global-audio-generation-api` · StepFun International Audio Generation API | https://platform.stepfun.ai/docs/en/api-reference/audio/generate.md | 2026-12-29T05:18:16.396Z | 200 | `sha256:4e950fddbb7a52a316ded7c5e02fa994f0c7ab6d33004eeb1ac258567fd7903c` |
| global | `stepfun-global-music-generation-api` · StepFun International Music Generation API | https://platform.stepfun.ai/docs/en/api-reference/audio/music.md | 2026-12-29T05:18:16.558Z | 200 | `sha256:55618f67b6882df73ea5a2af737dc94a051716db6c9675f1e7504b01fd57a4ba` |
| global | `stepfun-global-voice-preview-api` · StepFun International Preview Cloned Voice API | https://platform.stepfun.ai/docs/en/api-reference/audio/voices-preview.md | 2026-12-29T05:18:16.571Z | 200 | `sha256:9d15e0ccd96c4bb9f9ae7d20c9c3b8bbb5e063275967d5e1f32aa57d5beadbeb` |
| global | `stepfun-global-voice-clone-api` · StepFun International Create Cloned Voice API | https://platform.stepfun.ai/docs/en/api-reference/audio/create-voice.md | 2026-12-29T05:18:16.744Z | 200 | `sha256:4c5dcfa8c2556eae5ee705478f8559fbcefa4289fa1c15de4505388bc274ebef` |
| global | `stepfun-global-asr-sse-api` · StepFun International Streaming Speech Recognition API | https://platform.stepfun.ai/docs/en/api-reference/audio/asr-sse.md | 2026-12-29T05:18:16.781Z | 200 | `sha256:1a22ec45cad6d3bca43da3f929a8d811b5d6dfe744972cc8789d41374edfd31f` |
| global | `stepfun-global-asr-stream-api` · StepFun International Bidirectional Streaming Speech Recognition API | https://platform.stepfun.ai/docs/en/api-reference/audio/asr-stream.md | 2026-12-29T05:18:16.978Z | 200 | `sha256:828ad525a9f5544a35a819a94af80075f843c046a61f86ae564445ea195e5a9a` |
| global | `stepfun-global-models-list-api` · StepFun International List Models API | https://platform.stepfun.ai/docs/en/api-reference/models/list.md | 2026-12-29T05:18:16.957Z | 200 | `sha256:8343969698775772ab9bb7b80b83e648b0e9743da5acbe58bfbd0d853a7fd697` |
| global | `stepfun-global-account-api` · StepFun International Account Details API | https://platform.stepfun.ai/docs/en/api-reference/accounts/get.md | 2026-12-29T05:18:17.166Z | 200 | `sha256:c5a1c866e553b8a7148af9efab75072ecd43bdd7b23298132b92c20e70562f0b` |
| global | `stepfun-global-tool-call-api` · StepFun International Tool Call API | https://platform.stepfun.ai/docs/en/api-reference/tool-call.md | 2026-12-29T05:18:17.166Z | 200 | `sha256:1b0d8a3d9b7d85b526fe7bc31112876e811a2df5651c7501a29f0cbd22eb1001` |
| global | `stepfun-global-token-count-api` · StepFun International Token Count API | https://platform.stepfun.ai/docs/en/api-reference/token-count.md | 2026-12-29T05:18:17.557Z | 200 | `sha256:8e78cb86827cc92cf4eabd8bf3f6bcdc5d10f2cce430354ba866f5010b76618d` |
| global | `stepfun-global-error-codes` · StepFun International API Error Codes | https://platform.stepfun.ai/docs/en/api-reference/error-codes.md | 2026-12-29T05:18:17.341Z | 200 | `sha256:30b4aba6577e551403a12a91cdacfb20133257e5b7c0bd17b4d22b5a77a8ac77` |

## stepfun 专属证据与核对说明

### StepFun ProviderCollectionIR 候选

- IR 指纹：`sha256:559f146929b15613b2bb6511a0e77ab2f55df3674acac01db5f6b0a89f47a5ee`
- 来源数：50
- 文档观察：50
- 尚未归一的领域线索：1 项

#### 来源覆盖

| 来源 | 市场 | 数据域 | 状态 | 数量 | 说明 |
|---|---|---|---|---:|---|
| stepfun-model-catalog | cn | model_catalog | partial | 9 current Offering records | 可确认 API ID 的当前型号已映射为 Offering；其余展示名和历史型号保留在目录观察中。 |
| stepfun-web-search | cn | capability | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-api-pricing | cn | pricing | partial | 2 PriceFact records | 仅映射完整 Token 费率行；字符、时长、音色、工具、文件和 Step Plan 计费仍保留观察。 |
| stepfun-step-plan-pricing | cn | plan | partial | 7 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-models-api | cn | model_catalog | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-chat-api | cn | api | partial | 2 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-messages-api | cn | api | partial | 2 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-responses-api | cn | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-realtime-api | cn | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-quickstart | cn | api | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-documentation-index | global | documentation | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-model-catalog | global | model_catalog | partial | 1 current Offering records | 可确认 API ID 的当前型号已映射为 Offering；其余展示名和历史型号保留在目录观察中。 |
| stepfun-global-quickstart | global | api | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-core-concepts | global | documentation | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-pricing-overview | global | pricing | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-api-pricing | global | pricing | partial | 0 PriceFact records | 仅映射完整 Token 费率行；字符、时长、音色、工具、文件和 Step Plan 计费仍保留观察。 |
| stepfun-global-reasoning-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-multi-turn-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-json-mode-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-streaming-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-prompt-cache-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-prompt-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-tool-call-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-image-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-video-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-voice-guide | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-step-plan-overview | global | plan | partial | 7 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-step-plan-upgrade | global | plan | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-step-plan-quickstart | global | plan | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-step-plan-reasoning | global | api | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-step-plan-tools | global | capability | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-chat-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-messages-api | global | api | partial | 2 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-responses-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-realtime-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-tts-api | global | api | partial | 2 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-streaming-tts-api | global | api | partial | 2 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-system-voices-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-cloned-voices-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-audio-generation-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-music-generation-api | global | api | partial | 3 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-voice-preview-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-voice-clone-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-asr-sse-api | global | api | partial | 2 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-asr-stream-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-models-list-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-account-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-tool-call-api | global | api | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |
| stepfun-global-token-count-api | global | api | partial | 1 structured document records | 来源记录已提取，领域映射仍不完整。 |
| stepfun-global-error-codes | global | documentation | not_parsed | — | 来源正文保留为观察，当前未生成结构化记录。 |

IR 按市场映射当前目录 Offering 和可精确匹配的 Token PriceFact；尚未映射的 API、能力、套餐及其他计量价格仍保留观察。
