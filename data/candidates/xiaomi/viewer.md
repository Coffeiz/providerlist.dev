# xiaomi 采集评审

**采集状态：needs_review** — 小米公开 API 目录无法确认 CN、SGP、AMS 各市场与 Token Plan 的供应归属；需人工核实。

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `xiaomi` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | 未分市场 |
| 观察时间（UTC） | 2026-12-21T03:08:03.957Z |
| 前一候选指纹 | `sha256:e79ed122f0bc4f1740dc3f0223183d0d4b5867dc9d7abe559fef61c9f057b2a1` |
| 本次候选指纹 | `sha256:e79ed122f0bc4f1740dc3f0223183d0d4b5867dc9d7abe559fef61c9f057b2a1` |
| 来源快照 | 14 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 12 项，更新 0 项，缺席待核实 0 项。

## 字段变化

### 市场 / cn

#### Model / mimo-v2.6-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 mimo-v2.6-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 mimo-v2.6-flash › operation ref | 新增 | 未记录 | 未记录 |

#### Model / mimo-v2.6-pro-ultraspeed

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 mimo-v2.6-pro-ultraspeed › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 mimo-v2.6-pro-ultraspeed › operation ref | 新增 | 未记录 | 未记录 |

#### Model / mimo-v2.6-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 mimo-v2.6-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 mimo-v2.6-pro › operation ref | 新增 | 未记录 | 未记录 |

### 市场 / global

#### Model / mimo-v2.6-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 mimo-v2.6-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 mimo-v2.6-flash › operation ref | 新增 | 未记录 | 未记录 |

#### Model / mimo-v2.6-pro-ultraspeed

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 mimo-v2.6-pro-ultraspeed › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 mimo-v2.6-pro-ultraspeed › operation ref | 新增 | 未记录 | 未记录 |

#### Model / mimo-v2.6-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 mimo-v2.6-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 mimo-v2.6-pro › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| 未分市场 | `xiaomi-api-models` · 小米 MiMo API 模型目录响应 | https://platform.xiaomimimo.com/api/v1/models | 2026-12-21T03:08:03.957Z | 200 | `sha256:eb111affb536fb21ab5c07445aeb8d23a77f88b83ec801ec4ff022c30503fc48` |
| 未分市场 | `xiaomi-model-list-doc` · 小米 MiMo 官方模型目录说明 | https://mimo.mi.com/docs/zh-CN/api/model/list-models | 2026-12-18T12:10:02.694Z | 200 | `sha256:a60f9634387fa9a4db0711a63f21de2d0ce62d9844fb459f9aa364538ae9da27` |
| 未分市场 | `xiaomi-api-pricing` · 小米 MiMo 官方按量 API 定价（国内与海外） | https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go | 2026-12-18T12:10:03.156Z | 200 | `sha256:2a0667772140828a04c505983f6c65e8b696ccb64b3a7e35a4b78df7700c5684` |
| 未分市场 | `xiaomi-token-plan` · 小米 MiMo Token Plan 套餐、Credits 与额度规则 | https://mimo.mi.com/docs/zh-CN/price/token-plan | 2026-12-18T12:10:03.624Z | 200 | `sha256:6b0c634a3a903a5fd68d94fa92664464668127a1b23cf1730b58fbda05da01b0` |
| 未分市场 | `xiaomi-deep-thinking` · 小米 MiMo 深度思考能力说明 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/deep-thinking | 2026-12-18T12:10:04.084Z | 200 | `sha256:2642d08687c007f9a92da92f19525b3c81488292f7517320fd98ad0791e89ca0` |
| 未分市场 | `xiaomi-structured-output` · 小米 MiMo 结构化输出能力说明 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/structured-output | 2026-12-18T12:10:04.085Z | 200 | `sha256:fc8d5e216937a35c6f2961aac0be10ffce5b564017f3443614215651c91fb80e` |
| 未分市场 | `xiaomi-batch-api` · 小米 MiMo Batch API 接口与批量计费 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/batch-api | 2026-12-18T12:10:04.318Z | 200 | `sha256:2844ac2e3a5f65bf0be9e64ddacaa5f93e76e7c8c1b366ef3efa67c7a9b04f06` |
| 未分市场 | `xiaomi-openai-chat` · 小米 MiMo OpenAI Chat Completions API | https://mimo.mi.com/docs/zh-CN/api/chat/openai-api | 2026-12-18T12:10:04.462Z | 200 | `sha256:a60f9634387fa9a4db0711a63f21de2d0ce62d9844fb459f9aa364538ae9da27` |
| 未分市场 | `xiaomi-openai-responses` · 小米 MiMo OpenAI Responses API | https://mimo.mi.com/docs/zh-CN/api/chat/responses | 2026-12-18T12:10:04.841Z | 200 | `sha256:a60f9634387fa9a4db0711a63f21de2d0ce62d9844fb459f9aa364538ae9da27` |
| 未分市场 | `xiaomi-anthropic-messages` · 小米 MiMo Anthropic Messages API | https://mimo.mi.com/docs/zh-CN/api/chat/anthropic-api | 2026-12-18T12:10:04.839Z | 200 | `sha256:a60f9634387fa9a4db0711a63f21de2d0ce62d9844fb459f9aa364538ae9da27` |
| 未分市场 | `xiaomi-web-search` · 小米 MiMo 联网搜索能力说明 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/tool-calling/web-search | 2026-12-18T12:10:05.073Z | 200 | `sha256:32705879fae6c742cbce0a26067ae509b385ff83ff8d92ef0c2147b134a71886` |
| 未分市场 | `xiaomi-asr-api` · 小米 MiMo ASR API | https://mimo.mi.com/docs/zh-CN/api/audio/Speech-Recognition | 2026-12-18T12:10:05.214Z | 200 | `sha256:a60f9634387fa9a4db0711a63f21de2d0ce62d9844fb459f9aa364538ae9da27` |
| 未分市场 | `xiaomi-tts-api` · 小米 MiMo TTS API | https://mimo.mi.com/docs/zh-CN/api/audio/tts | 2026-12-18T12:10:05.590Z | 200 | `sha256:a60f9634387fa9a4db0711a63f21de2d0ce62d9844fb459f9aa364538ae9da27` |
| 未分市场 | `xiaomi-platform-updates` · 小米 MiMo API 平台功能更新 | https://mimo.mi.com/docs/en-US/updates/feature/platform | 2026-12-18T12:10:05.448Z | 200 | `sha256:7adabb39e7dcecb03d72a300650fa08819e939c03a5b44fd2812711998987f4c` |

## xiaomi 专属证据与核对说明

### 小米 MiMo 官方资料 IR 观察候选

- IR 指纹：`sha256:e79ed122f0bc4f1740dc3f0223183d0d4b5867dc9d7abe559fef61c9f057b2a1`
- API 目录模型 ID 观察：8 项；正式 Offering：6 项
- API 市场、供应状态、价格单位与 Token Plan 关系未被目录响应证明。

#### 覆盖缺口与冲突

- API 目录没有说明账号市场或 Token Plan 归属；仅将按量价格文档精确列出的模型映射至 CN/GLOBAL，目录中其他 ID 继续保留观察。
- Token Plan 的 CN、SGP、AMS 账号归属、额度及 API 使用资格尚未映射；套餐事实保留在来源观察中。
- 官方價格表列出 mimo-v2.5-asr，但 API 目录未包含该精确 ID；保留观察，不创建 Offering。
- 官方價格表列出 mimo-v2.5-asr，但 API 目录未包含该精确 ID；保留观察，不创建 Offering。
- 官方定价页列出三个 TTS 型号限时免费，但没有给出结束时间；保留为价格观察，不将其转换为长期零价。
- 联网服务按千次计价，说明包含网页搜索和解析；调用计量与独立能力 API 的准确边界尚未形成 IR 事实。
- Batch 文档的 Base URL 含 ${region} 变量，尚无证据将该变量映射到具体市场和地域；批量能力与接口线索保留观察，不生成 Endpoint/Route。

#### 来源快照

- `xiaomi-api-models`：https://platform.xiaomimimo.com/api/v1/models
- `xiaomi-model-list-doc`：https://mimo.mi.com/docs/zh-CN/api/model/list-models
- `xiaomi-api-pricing`：https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go
- `xiaomi-token-plan`：https://mimo.mi.com/docs/zh-CN/price/token-plan
- `xiaomi-deep-thinking`：https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/deep-thinking
- `xiaomi-structured-output`：https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/structured-output
- `xiaomi-batch-api`：https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/batch-api
- `xiaomi-openai-chat`：https://mimo.mi.com/docs/zh-CN/api/chat/openai-api
- `xiaomi-openai-responses`：https://mimo.mi.com/docs/zh-CN/api/chat/responses
- `xiaomi-anthropic-messages`：https://mimo.mi.com/docs/zh-CN/api/chat/anthropic-api
- `xiaomi-web-search`：https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/tool-calling/web-search
- `xiaomi-asr-api`：https://mimo.mi.com/docs/zh-CN/api/audio/Speech-Recognition
- `xiaomi-tts-api`：https://mimo.mi.com/docs/zh-CN/api/audio/tts
- `xiaomi-platform-updates`：https://mimo.mi.com/docs/en-US/updates/feature/platform
