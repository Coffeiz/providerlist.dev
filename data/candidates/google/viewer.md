# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-03T07:49:15.461Z |
| 前一候选指纹 | `sha256:da3facee31fe2173f0f96bc90e44944f24c44031ac8eb7a578d449efeb9af674` |
| 本次候选指纹 | `sha256:dc755803d80a3d0ff9d0a961839b2285855b1c7a24ccaa238efe38d6dc862716` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 10 项，缺席待核实 7 项。

## 字段变化

### 文档观察

#### 来源 / google-files-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-2.5-pro | 差异项（新增；相同内容已省略）：无 |
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 [Gemini 2.5 Pro](/docs/models/gemini-2.5-pro) | 缺席待核实 | • [Gemini 2.5 Pro](/docs/models/gemini-2.5-pro)<br>• ✔️ | 未记录 |

#### 来源 / google-google-maps

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-2.5-flash<br>gemini-2.5-pro | 差异项（新增；相同内容已省略）：无 |
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 [Gemini 2.5 Flash](/docs/models/gemini-2.5-flash) | 缺席待核实 | • [Gemini 2.5 Flash](/docs/models/gemini-2.5-flash)<br>• ✔️ | 未记录 |
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 [Gemini 2.5 Pro](/docs/models/gemini-2.5-pro) | 缺席待核实 | • [Gemini 2.5 Pro](/docs/models/gemini-2.5-pro)<br>• ✔️ | 未记录 |

#### 来源 / google-google-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 Gemini 2.5 Flash | 缺席待核实 | • Gemini 2.5 Flash<br>• ✔️ | 未记录 |
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 Gemini 2.5 Pro | 缺席待核实 | • Gemini 2.5 Pro<br>• ✔️ | 未记录 |

#### 来源 / google-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-4-live<br>gemini-4-live-translate |

#### 来源 / google-openai-compatibility

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：2.5 models. Reasoning cannot be turned off for Gemini 2.5 Pro, Gemini 3, or Gemini 4 models. | 差异项（新增；相同内容已省略）：2.5 models. Reasoning cannot be turned off for Gemini 3 or Gemini 4 models. |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：2.5 models. Reasoning cannot be turned off for Gemini 2.5 Pro, Gemini 3, or Gemini 4 models. | 差异片段（新增；相同内容已省略）：2.5 models. Reasoning cannot be turned off for Gemini 3 or Gemini 4 models. |

#### 来源 / google-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Our efficient Gemini 4 frontier reasoning model. It delivers Gemini 4<br>Equivalent to $0.0081 per 10s audio{% sup /%} starting January 1, 2027.<br>{% sup %}*{% /sup %} Audio tokens correspond to 25 tokens per second of audio.<br>Our 3.8 Flash-Lite Text-to-Speech audio model optimized for high-throughput, low-latency, and cost-efficient conversational speech. | 差异项（新增；相同内容已省略）：Real-time multimodal audio model with fast default responses, optional<br>configurable thinking levels, over 2,000 preset voices, and Proactive Video.<br>Real-time speech-to-speech translation across more than 70 languages with faster<br>Gemini 4 Argon is a deprecated Gemini 4 frontier reasoning model. Starting |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：* $2.00 through November 30, 2026.<br>$4.00 starting December 1, 2026.<br>* $10.00 through November 30, 2026.<br>$20.00 starting December 1, 2026.<br>* $0.10 through November 30, 2026.<br>$0.20 starting December 1, 2026. | 差异片段（新增；相同内容已省略）：* $4.00<br>* $20.00<br>* $0.20<br>* Not available<br>* 5,000 free search requests per month (shared across all Gemini 3 and newer models),<br>then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day). |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-2.5-flash<br>gemini-2.5-flash-models<br>gemini-2.5-pro<br>gemini-2.5-pro-models | 差异项（新增；相同内容已省略）：gemini-4-live<br>gemini-4-live-translate<br>gemini-4-models |
| plan or price mentions | 更新 | 差异项（删除 20 项）<details><summary>展开完整差异</summary><ul><li>* $2.00 through November 30, 2026.</li><li>$4.00 starting December 1, 2026.</li><li>* $10.00 through November 30, 2026.</li><li>$20.00 starting December 1, 2026.</li><li>* $0.10 through November 30, 2026.</li><li>$0.20 starting December 1, 2026.</li><li>* $1.00 through November 30, 2026.</li><li>$2.00 starting December 1, 2026.</li><li>* $5.00 through November 30, 2026.</li><li>$10.00 starting December 1, 2026.</li><li>* $0.05 through November 30, 2026.</li><li>$0.10 starting December 1, 2026.</li><li>* $3.60 through November 30, 2026.</li><li>$7.20 starting December 1, 2026.</li><li>* $18.00 through November 30, 2026.</li><li>$36.00 starting December 1, 2026.</li><li>* $0.18 through November 30, 2026.</li><li>$0.36 starting December 1, 2026.</li><li>* $1.00</li><li>* $5.00</li></ul></details> | 差异项（新增 20 项）<details><summary>展开完整差异</summary><ul><li>* $4.00</li><li>* $20.00</li><li>* $0.20</li><li>* $2.00</li><li>* $10.00</li><li>* $0.10</li><li>* $7.20</li><li>* $36.00</li><li>* $0.36</li><li>images at 1K (1024x1024px) consume 1120 tokens and are equivalent to $0.0336 per</li><li>* $0.50 (text) through December 31, 2026.</li><li>$1.00 (text) starting January 1, 2027.</li><li>* $9.00 (audio) through December 31, 2026.</li><li>$18.00 (audio) starting January 1, 2027.</li><li>Equivalent to $0.00225 per 10s audio{% sup /%} through December 31, 2026.</li><li>Equivalent to $0.0045 per 10s audio{% sup /%} starting January 1, 2027.</li><li>* $0.25 (text) through December 31, 2026.</li><li>$0.50 (text) starting January 1, 2027.</li><li>* $4.50 (audio) through December 31, 2026.</li><li>$9.00 (audio) starting January 1, 2027.</li></ul></details> |

#### 来源 / google-url-context

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gemini-2.5-flash<br>gemini-2.5-pro | 差异项（新增；相同内容已省略）：无 |
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 [Gemini 2.5 Flash](/docs/models/gemini-2.5-flash) | 缺席待核实 | • [Gemini 2.5 Flash](/docs/models/gemini-2.5-flash)<br>• ✔️ | 未记录 |
| tables › 记录 Supported models  {% id="supported-models" %} › rows › 记录 [Gemini 2.5 Pro](/docs/models/gemini-2.5-pro) | 缺席待核实 | • [Gemini 2.5 Pro](/docs/models/gemini-2.5-pro)<br>• ✔️ | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-03T07:49:10.411Z | 200 | `sha256:3c4d66ec57ffb4a938bf68340fff924a619258533be711d5cf1e185407048d54` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-03T07:49:11.635Z | 200 | `sha256:7b94a677b643ebbbf7a6ffcb31dfe7b4da5561034e3bb54c4fead6e1c8a8037a` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-03T07:49:11.812Z | 200 | `sha256:5b73d2f248d6277f4878c3f1de9911075626131da7f330bf326af7126b92f604` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-03T07:49:11.759Z | 200 | `sha256:b65d9b80b0314e01a1bff53fd64e8fd037a08cc0fc42bd16d720d504e5aeae27` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-03T07:49:11.951Z | 200 | `sha256:829dabb8cb4b90bcbff71c53197ba8d834fc5dfb136294eaa9a1364a1b39a215` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-03T07:49:11.890Z | 200 | `sha256:eb44b7b33dd07def08e7c6063bc4edbf53681dc394a5386982990dfd2e8db473` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-03T07:49:13.381Z | 200 | `sha256:22fe8141b85f08a8487987bcd2ee4f65834d5f201046860eddf30f0656c109a7` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-03T07:49:12.048Z | 200 | `sha256:5efd5e7118223af91f946598f650bd825859087f301b761d074d2aec93578d70` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-03T07:49:13.468Z | 200 | `sha256:030ae6a1da68d6001fb5fd49f9da231670058f67f8ee3d3c683cdbf946b77834` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-03T07:49:14.695Z | 200 | `sha256:8ad3515c2b9fd7fe2c0eb92f544f02df3c28bb41d56d90b5ad41a63136e9a6f4` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-03T07:49:14.760Z | 200 | `sha256:099d790188ea55644848a0a1bd055dff69d9b29dc2e61dc4067fae631d7d911b` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-03T07:49:14.776Z | 200 | `sha256:d7cfb3f3ab0d6cc144aaf4f9315bb0b30a5e7b0a4aaf464da2a2ad41d3166777` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-03T07:49:14.844Z | 200 | `sha256:ff0664dc91ec99050fa59d210282143b6d18bbfd7629da6ac437fc7dfd7e996f` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-03T07:49:15.132Z | 200 | `sha256:9064b020b88a8aca0e435761ece7ab740bc9a12191570a8033949e62bcce7689` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-03T07:49:15.210Z | 200 | `sha256:c94522208758856e25e62e5d09c2f8ec4c730b58cd07bf2ce0e17a3eaaa61a47` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-03T07:49:15.391Z | 200 | `sha256:b5d098ac0edfbeb9578fb9f6693bc4d8c99f6bff0290a7d7c6ef482f3f901981` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-03T07:49:15.461Z | 200 | `sha256:2a122770d11fbd29132d4b6a92b41aa562183de29acc800e3fdc8d686246b808` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：207 条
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
