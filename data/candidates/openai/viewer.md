# openai 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `openai` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-14T11:33:15.008Z |
| 前一候选指纹 | `sha256:0ee96ef5ed0f0532cb5390d4730b5b9beb4f01e048493d42e85982eade6ecf92` |
| 本次候选指纹 | `sha256:ed62ed04ea3a03af9083951044241b2a838a23c3e349cd58c3f59c16c16663c1` |
| 来源快照 | 11 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 70 项，更新 3 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / openai-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 44 项）<details><summary>展开完整差异</summary><ul><li>Images</li><li>&#124; gpt-image-2.6-sunburst &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2 &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2 &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>Cached input rates for GPT Image 2 and GPT-Image-2.5 only apply to images generated with the Responses API. [Learn more](https://developers.openai.com/api/docs/guides/image-generation.md#cached-input-pricing).</li><li>&#124; gpt-image-2.6-sunburst &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2 &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2 &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>For image generation cost estimates, use the [calculator in the image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md#calculating-costs).</li><li>OpenAI bills image generation API usage separately from your ChatGPT subscription. Check [whether you can claim API credits](https://developers.openai.com/api/docs/guides/chatgpt-api-credits.md#eligibility).</li><li>Audio</li><li>GPT-Realtime</li><li>&#124; gpt-realtime-2.1 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2.1 &#124; Text &#124; $4.00 &#124; $24.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2.1 &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li><li>&#124; gpt-realtime-2.1-mini &#124; Audio &#124; $10.00 &#124; $20.00 &#124; $0.30 &#124;</li><li>&#124; gpt-realtime-2.1-mini &#124; Text &#124; $0.60 &#124; $2.40 &#124; $0.06 &#124;</li><li>&#124; gpt-realtime-2.1-mini &#124; Image &#124; $0.80 &#124; - &#124; $0.08 &#124;</li><li>&#124; gpt-realtime-2 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2 &#124; Text &#124; $4.00 &#124; $24.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2 &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li><li>&#124; gpt-realtime-1.5 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-1.5 &#124; Text &#124; $4.00 &#124; $16.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-1.5 &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li><li>&#124; gpt-realtime-mini &#124; Audio &#124; $10.00 &#124; $20.00 &#124; $0.30 &#124;</li><li>&#124; gpt-realtime-mini &#124; Text &#124; $0.60 &#124; $2.40 &#124; $0.06 &#124;</li><li>&#124; gpt-realtime-mini &#124; Image &#124; $0.80 &#124; - &#124; $0.08 &#124;</li><li>&#124; gpt-realtime &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime &#124; Text &#124; $4.00 &#124; $16.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li></ul></details> |
| excerpt | 更新 | 差异片段（删除 57 项）<details><summary>展开完整差异</summary><ul><li>Speech and transcription</li><li>### Grouped Pricing Table data</li><li>&#124; Model &#124; Details &#124; Input &#124; Output &#124; Estimated cost &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; gpt-realtime-translate &#124; Live translation &#124; - &#124; - &#124; $0.034 / minute &#124;</li><li>&#124; gpt-live-transcribe &#124; Live transcription &#124; - &#124; - &#124; $0.017 / minute &#124;</li><li>&#124; gpt-realtime-whisper &#124; Live transcription &#124; - &#124; - &#124; $0.017 / minute &#124;</li><li>&#124; gpt-transcribe &#124; Transcription &#124; - &#124; - &#124; $0.0045 / minute &#124;</li><li>&#124; gpt-4o-transcribe &#124; Transcription &#124; $2.50 &#124; $10.00 &#124; $0.006 / minute &#124;</li><li>&#124; gpt-4o-mini-transcribe &#124; Transcription &#124; $1.25 &#124; $5.00 &#124; $0.003 / minute &#124;</li><li>&#124; gpt-4o-transcribe-diarize &#124; Transcription + diarization &#124; $2.50 &#124; $10.00 &#124; $0.006 / minute &#124;</li><li>&#124; Whisper &#124; Transcription &#124; - &#124; - &#124; $0.006 / minute &#124;</li><li>&#124; gpt-audio-1.5 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; - &#124;</li><li>&#124; gpt-audio-1.5 &#124; Text &#124; $2.50 &#124; $10.00 &#124; - &#124;</li><li>&#124; gpt-audio-mini &#124; Audio &#124; $10.00 &#124; $20.00 &#124; - &#124;</li><li>&#124; gpt-audio-mini &#124; Text &#124; $0.60 &#124; $2.40 &#124; - &#124;</li><li>&#124; gpt-audio &#124; Audio &#124; $32.00 &#124; $64.00 &#124; - &#124;</li><li>&#124; gpt-audio &#124; Text &#124; $2.50 &#124; $10.00 &#124; - &#124;</li><li>&#124; gpt-4o-mini-tts &#124; Audio &#124; - &#124; $12.00 &#124; - &#124;</li><li>&#124; gpt-4o-mini-tts &#124; Text &#124; $0.60 &#124; - &#124; - &#124;</li><li>&#124; tts-1 &#124; Text &#124; $15.00 / 1M characters &#124; - &#124; - &#124;</li><li>&#124; tts-1-hd &#124; Text &#124; $30.00 / 1M characters &#124; - &#124; - &#124;</li><li>Audio understanding</li><li>### Grouped Pricing Table data</li><li>&#124; Model &#124; Modality &#124; Input &#124; Cached input &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; gpt-6.3-astra &#124; Audio &#124; $8.00 &#124; $0.40 &#124;</li><li>[Audio understanding](https://developers.openai.com/api/docs/guides/audio-understanding.md) uses about 600 tokens of context per minute. OpenAI bills 20 input tokens per second, or 1,200 per minute. This count already includes the 2× audio multiplier. Prices are per 1M tokens at the [Standard rate for short context](#text-tokens).</li><li>Specialized models</li><li>Prices per 1M tokens.</li><li>&#124; Category &#124; Model &#124; Input &#124; Output &#124; Cached input &#124; 30m write &#124; 12h write &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-6-cyber (short context) &#124; $20.00 &#124; $100.00 &#124; $2.00 &#124; $25.00 &#124; $50.00 &#124;</li><li>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-6-cyber (long context) &#124; $40.00 &#124; $150.00 &#124; $4.00 &#124; $50.00 &#124; $100.00 &#124;</li><li>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-5.6-cyber (short context) &#124; $12.50 &#124; $75.00 &#124; $1.25 &#124; $15.625 &#124; $31.25 &#124;</li><li>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-5.6-cyber (long context) &#124; - &#124; - &#124; - &#124; - &#124; - &#124;</li><li>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-5.5-cyber-preview (short context) &#124; $12.50 &#124; $75.00 &#124; $1.25 &#124; - &#124; - &#124;</li><li>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-5.5-cyber-preview (long context) &#124; - &#124; - &#124; - &#124; - &#124; - &#124;</li><li>&#124; Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) &#124; gpt-6-rosalind (short context) &#124; $10.00 &#124; $50.00 &#124; $1.00 &#124; $12.50 &#124; $25.00 &#124;</li><li>&#124; Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) &#124; gpt-6-rosalind (long context) &#124; $20.00 &#124; $75.00 &#124; $2.00 &#124; $25.00 &#124; $50.00 &#124;</li><li>&#124; Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) &#124; gpt-rosalind-research (short context) &#124; $5.00 &#124; $25.00 &#124; $0.50 &#124; - &#124; - &#124;</li><li>&#124; Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) &#124; gpt-rosalind-research (long context) &#124; - &#124; - &#124; - &#124; - &#124; - &#124;</li><li>&#124; Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) &#124; gpt-rosalind-discovery (short context) &#124; $5.00 &#124; $25.00 &#124; $0.50 &#124; - &#124; - &#124;</li><li>&#124; Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research) &#124; gpt-rosalind-discovery (long context) &#124; - &#124; - &#124; - &#124; - &#124; - &#124;</li><li>&#124; Legal model configurations &#124; gpt-6.2-astra-law (short context) &#124; $8.00 &#124; $40.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; Legal model configurations &#124; gpt-6.2-astra-law (long context) &#124; $16.00 &#124; $60.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124;</li><li>&#124; Legal model configurations &#124; gpt-6-astra-law (short context) &#124; $10.00 &#124; $50.00 &#124; $1.00 &#124; - &#124; - &#124;</li><li>&#124; Legal model configurations &#124; gpt-6-astra-law (long context) &#124; $20.00 &#124; $75.00 &#124; $2.00 &#124; - &#124; - &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.3-astra-healthcare (short context) &#124; $8.00 &#124; $40.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.3-astra-healthcare (long context) &#124; $16.00 &#124; $60.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.2-astra-healthcare (short context) &#124; $8.00 &#124; $40.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.2-astra-healthcare (long context) &#124; $16.00 &#124; $60.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.2-sol-healthcare (short context) &#124; $2.00 &#124; $10.00 &#124; $0.10 &#124; $2.50 &#124; $5.00 &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.2-sol-healthcare (long context) &#124; $4.00 &#124; $15.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6-astra-healthcare (short context) &#124; $10.00 &#124; $50.00 &#124; $1.00 &#124; - &#124; - &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6-astra-healthcare (long context) &#124; $20.00 &#124; $75.00 &#124; $2.00 &#124; - &#124; - &#124;</li><li>&#124; Healthcare model configurations &#124; gpt-6.1-sol-healthcare (short context) &#124; $2.00 &#124; $10.00 &#124; $0.10 &#124; - &#124; - &#124;</li></ul></details> | 差异片段（新增 57 项）<details><summary>展开完整差异</summary><ul><li>&#124; gpt-5.5 (</li><li>For GPT‑6.3 Astra, GPT‑6.2 Astra, GPT‑6.2 Sol, GPT‑6.1 Terra, and GPT‑6 Luna, model token rates for [eligible background requests](https://developers.openai.com/api/docs/guides/background.md#use-discounted-completion-windows) are 30% below Standard for the 2‑hour completion window and 40% below Standard for the 8‑hour completion window.</li><li>Fast</li><li>### Fast pricing data</li><li>&#124; Model &#124; Short context input &#124; Short context output &#124; Short context cached input &#124; Short context 30m write &#124; Short context 12h write &#124; Long context input &#124; Long context output &#124; Long context cached input &#124; Long context 30m write &#124; Long context 12h write &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; gpt-6.3-astra &#124; $16.00 &#124; $80.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124; $32.00 &#124; $120.00 &#124; $1.60 &#124; $40.00 &#124; $80.00 &#124;</li><li>&#124; gpt-6.2-sol &#124; $4.00 &#124; $20.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $30.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-6.1-terra &#124; $2.00 &#124; $10.00 &#124; $0.10 &#124; $2.50 &#124; $5.00 &#124; $4.00 &#124; $15.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124;</li><li>&#124; gpt-6-luna &#124; $0.20 &#124; $1.00 &#124; $0.02 &#124; $0.25 &#124; $0.50 &#124; $0.40 &#124; $1.50 &#124; $0.04 &#124; $0.50 &#124; $1.00 &#124;</li><li>&#124; gpt-6.2-astra &#124; $16.00 &#124; $80.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124; $32.00 &#124; $120.00 &#124; $1.60 &#124; $40.00 &#124; $80.00 &#124;</li><li>&#124; gpt-6-astra &#124; $20.00 &#124; $100.00 &#124; $2.00 &#124; $25.00 &#124; $50.00 &#124; $40.00 &#124; $150.00 &#124; $4.00 &#124; $50.00 &#124; $100.00 &#124;</li><li>&#124; gpt-6.1-sol &#124; $4.00 &#124; $20.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $30.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-6-sol &#124; $4.00 &#124; $20.00 &#124; $0.40 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $30.00 &#124; $0.80 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-5.6-sol &#124; $10.00 &#124; $60.00 &#124; $1.00 &#124; $12.50 &#124; $25.00 &#124; $20.00 &#124; $90.00 &#124; $2.00 &#124; $25.00 &#124; $50.00 &#124;</li><li>&#124; gpt-5.6-terra &#124; $4.00 &#124; $24.00 &#124; $0.40 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $36.00 &#124; $0.80 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-5.6-luna &#124; $0.40 &#124; $2.40 &#124; $0.04 &#124; $0.50 &#124; $1.00 &#124; $0.80 &#124; $3.60 &#124; $0.08 &#124; $1.00 &#124; $2.00 &#124;</li><li>Multimodal models</li><li>Prices per 1M tokens unless noted.</li><li>Images</li><li>&#124; Model &#124; Modality &#124; Input &#124; Output &#124; Cached input &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2 &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2 &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>Cached input rates for GPT Image 2 and GPT-Image-2.5 only apply to images generated with the Responses API. [Learn more](https://developers.openai.com/api/docs/guides/image-generation.md#cached-input-pricing).</li><li>Batch</li><li>### Grouped Pricing Table data</li><li>&#124; Model &#124; Modality &#124; Input &#124; Output &#124; Cached input &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2 &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2 &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>Cached input rates for GPT Image 2 and GPT-Image-2.5 only apply to images generated with the Responses API. [Learn more](https://developers.openai.com/api/docs/guides/image-generation.md#cached-input-pricing).</li><li>For image generation cost estimates, use the [calculator in the image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md#calculating-costs).</li><li>OpenAI bills image generation API usage separately from your ChatGPT subscription. Check [whether you can claim API credits](https://developers.openai.com/api/docs/guides/chatgpt-api-credits.md#eligibility).</li><li>Audio</li><li>GPT-Live</li><li>### Pricing Table data</li><li>&#124; Model &#124; Active rate &#124; Standby rate &#124;</li><li>&#124; --- &#124; --- &#124; --- &#124;</li><li>&#124; gpt-live-1.1 &#124; $0.05 / minute &#124; $0.02 / minute &#124;</li><li>&#124; gpt-live-1 &#124; $0.05 / minute &#124; $0.02 / minute &#124;</li></ul></details> |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 54 项）<details><summary>展开完整差异</summary><ul><li>&#124; gpt-6.3-astra &#124; $16.00 &#124; $80.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124; $32.00 &#124; $120.00 &#124; $1.60 &#124; $40.00 &#124; $80.00 &#124;</li><li>&#124; gpt-6.2-sol &#124; $4.00 &#124; $20.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $30.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-6.1-terra &#124; $2.00 &#124; $10.00 &#124; $0.10 &#124; $2.50 &#124; $5.00 &#124; $4.00 &#124; $15.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124;</li><li>&#124; gpt-6-luna &#124; $0.20 &#124; $1.00 &#124; $0.02 &#124; $0.25 &#124; $0.50 &#124; $0.40 &#124; $1.50 &#124; $0.04 &#124; $0.50 &#124; $1.00 &#124;</li><li>&#124; gpt-6.2-astra &#124; $16.00 &#124; $80.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124; $32.00 &#124; $120.00 &#124; $1.60 &#124; $40.00 &#124; $80.00 &#124;</li><li>&#124; gpt-6-astra &#124; $20.00 &#124; $100.00 &#124; $2.00 &#124; $25.00 &#124; $50.00 &#124; $40.00 &#124; $150.00 &#124; $4.00 &#124; $50.00 &#124; $100.00 &#124;</li><li>&#124; gpt-6.1-sol &#124; $4.00 &#124; $20.00 &#124; $0.20 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $30.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-6-sol &#124; $4.00 &#124; $20.00 &#124; $0.40 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $30.00 &#124; $0.80 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-5.6-sol &#124; $10.00 &#124; $60.00 &#124; $1.00 &#124; $12.50 &#124; $25.00 &#124; $20.00 &#124; $90.00 &#124; $2.00 &#124; $25.00 &#124; $50.00 &#124;</li><li>&#124; gpt-5.6-terra &#124; $4.00 &#124; $24.00 &#124; $0.40 &#124; $5.00 &#124; $10.00 &#124; $8.00 &#124; $36.00 &#124; $0.80 &#124; $10.00 &#124; $20.00 &#124;</li><li>&#124; gpt-5.6-luna &#124; $0.40 &#124; $2.40 &#124; $0.04 &#124; $0.50 &#124; $1.00 &#124; $0.80 &#124; $3.60 &#124; $0.08 &#124; $1.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>&#124; gpt-image-2 &#124; Image &#124; $8.00 &#124; $30.00 &#124; $2.00 &#124;</li><li>&#124; gpt-image-2 &#124; Text &#124; $5.00 &#124; - &#124; $1.25 &#124;</li><li>Cached input rates for GPT Image 2 and GPT-Image-2.5 only apply to images generated with the Responses API. [Learn more](https://developers.openai.com/api/docs/guides/image-generation.md#cached-input-pricing).</li><li>&#124; gpt-image-2.6-sunburst &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.6-sunburst &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.6-flare &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.5-sunburst &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2.5-flare &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>&#124; gpt-image-2 &#124; Image &#124; $4.00 &#124; $15.00 &#124; $1.00 &#124;</li><li>&#124; gpt-image-2 &#124; Text &#124; $2.50 &#124; - &#124; $0.625 &#124;</li><li>For image generation cost estimates, use the [calculator in the image generation guide](https://developers.openai.com/api/docs/guides/image-generation.md#calculating-costs).</li><li>OpenAI bills image generation API usage separately from your ChatGPT subscription. Check [whether you can claim API credits](https://developers.openai.com/api/docs/guides/chatgpt-api-credits.md#eligibility).</li><li>&#124; gpt-live-1.1 &#124; $0.05 / minute &#124; $0.02 / minute &#124;</li><li>&#124; gpt-live-1 &#124; $0.05 / minute &#124; $0.02 / minute &#124;</li><li>&#124; gpt-realtime-2.1 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2.1 &#124; Text &#124; $4.00 &#124; $24.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2.1 &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li><li>&#124; gpt-realtime-2.1-mini &#124; Audio &#124; $10.00 &#124; $20.00 &#124; $0.30 &#124;</li><li>&#124; gpt-realtime-2.1-mini &#124; Text &#124; $0.60 &#124; $2.40 &#124; $0.06 &#124;</li><li>&#124; gpt-realtime-2.1-mini &#124; Image &#124; $0.80 &#124; - &#124; $0.08 &#124;</li><li>&#124; gpt-realtime-2 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2 &#124; Text &#124; $4.00 &#124; $24.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-2 &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li><li>&#124; gpt-realtime-1.5 &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-1.5 &#124; Text &#124; $4.00 &#124; $16.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime-1.5 &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li><li>&#124; gpt-realtime-mini &#124; Audio &#124; $10.00 &#124; $20.00 &#124; $0.30 &#124;</li><li>&#124; gpt-realtime-mini &#124; Text &#124; $0.60 &#124; $2.40 &#124; $0.06 &#124;</li><li>&#124; gpt-realtime-mini &#124; Image &#124; $0.80 &#124; - &#124; $0.08 &#124;</li><li>&#124; gpt-realtime &#124; Audio &#124; $32.00 &#124; $64.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime &#124; Text &#124; $4.00 &#124; $16.00 &#124; $0.40 &#124;</li><li>&#124; gpt-realtime &#124; Image &#124; $5.00 &#124; - &#124; $0.50 &#124;</li></ul></details> |

### 市场 / global

#### Model / gpt-4.1-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4.1-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4.1-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-4.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4.1 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4.1 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-4o-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4o-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4o-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-4o

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4o › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4o › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.1 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.1 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.2-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.2-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.2-pro › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.2 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.2 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4-nano

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4-nano › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4-nano › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4-pro › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.5-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.5-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.5-pro › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.5 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.5 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.6-luna

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.6-luna › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.6-luna › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.6-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.6-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.6-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.6-terra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.6-terra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.6-terra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6-astra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6-astra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6-astra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6-luna

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6-luna › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6-luna › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.1-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.1-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.1-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.1-terra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.1-terra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.1-terra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.2-astra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.2-astra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.2-astra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.2-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.2-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.2-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.3-astra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.3-astra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.3-astra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.5-flare

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.5-flare › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.5-flare › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.5-sunburst

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.5-sunburst › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.5-sunburst › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.6-flare

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.6-flare › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.6-flare › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.6-sunburst

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.6-sunburst › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.6-sunburst › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-1.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-1.5 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-1.5 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-2.1-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-2.1-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-2.1-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-2.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-2.1 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-2.1 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-2 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-2 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `openai-models` · OpenAI API 模型指南（含产品范围说明） | https://developers.openai.com/api/docs/models.md | 2026-12-14T11:33:14.477Z | 200 | `sha256:73861ae050dafee85bf917ade1f1951088d52eb75d3c85d555575470698f83b8` |
| global | `openai-models-all` · OpenAI 通用完整模型目录与状态标签 | https://developers.openai.com/api/docs/models/all | 2026-12-14T11:33:14.542Z | 200 | `sha256:fa71bb27f91ebcae8fe213fd43d8d192fed61676da39fb1d992d1ab1629fdd72` |
| global | `openai-pricing` · OpenAI API 模型与功能定价 | https://developers.openai.com/api/docs/pricing.md | 2026-12-14T11:33:14.573Z | 200 | `sha256:f088b75447ab3a37000b144bc246f56a79fd034cdd4a3526e2fcabe162d2dfa3` |
| global | `openai-models-list-api` · OpenAI Models API 清单端点说明（调用需账号 API Key） | https://developers.openai.com/api/reference/resources/models/methods/list | 2026-11-19T05:00:29.592Z | 200 | `sha256:b5e088c1c0f01400268144c559f1a985a2fc99b391452e83f6fa0d0899f9c44d` |
| global | `openai-responses-api` · OpenAI Responses API 通用端点文档 | https://developers.openai.com/api/docs/guides/text | 2026-12-12T12:58:25.752Z | 200 | `sha256:476bcdfcdc13f9a3dd35a6ccc22eb6b2c309075534b9cfbcc4a6d9083ad32e2e` |
| global | `openai-web-search` · OpenAI Responses API Web Search 工具文档 | https://developers.openai.com/api/docs/guides/tools-web-search.md?api-mode=responses | 2026-12-13T10:47:27.021Z | 200 | `sha256:04704e2279410615b49c31b33c83494b496e2368a50336d577a7ef7a5758ff38` |
| global | `openai-file-search` · OpenAI Responses API File Search 工具文档 | https://developers.openai.com/api/docs/guides/tools-file-search.md | 2026-12-12T12:58:25.802Z | 200 | `sha256:2bffc7bd22a99d1a59082d64c890ed020d7db75ef9e9d37bec9c55f606f0972f` |
| global | `openai-code-interpreter` · OpenAI Responses API Code Interpreter 输入与输出 | https://developers.openai.com/api/docs/guides/tools-code-interpreter | 2026-12-12T12:58:25.783Z | 200 | `sha256:25ba63521bc81589bad3497a7f42fa27000ce5bce8ca26526f75f3f43a8465fe` |
| global | `openai-image-generation` · OpenAI Responses API Image Generation 工具文档 | https://developers.openai.com/api/docs/guides/image-generation.md?generate-images-api=responses | 2026-12-12T12:58:25.835Z | 200 | `sha256:760a1bec850f5bd4bd181d97f462fd096b1372c2da040f46e5f439c16d12c305` |
| global | `openai-audio-api` · OpenAI Audio API 通用能力与端点文档 | https://developers.openai.com/api/docs/guides/audio | 2026-12-12T12:58:25.849Z | 200 | `sha256:a68b0806cfc1a975f23177f47dffef2e3dd25a2a2a044dd058452facb9ce23ce` |
| global | `openai-chatgpt-pricing` · OpenAI ChatGPT 与 Codex 套餐定价 | https://learn.chatgpt.com/docs/pricing.md?site_locale=en | 2026-12-14T11:33:15.008Z | 200 | `sha256:58ea5b1d090e863cc49632a01676678956647c23b675a8be071d2df29e3f14e8` |

## openai 专属证据与核对说明

### OpenAI 官方通用资料采集候选

- 来源快照：11 份
- 文档观察：11 份；模型 ID 提及：297 条
- 已生成 Offering：109 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- GET /v1/models 返回认证账号可见范围，不调用需 Key 的真实接口。
- 公开模型文档混有 API、ChatGPT、预览/弃用与推荐模型范围；候选只记录文档 ID 提及，不能用它充当可调用全集。
- 模型目录和价格按精确 Provider 模型 ID 记录；规范模型规格由维护者手工维护。
