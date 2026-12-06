# xiaomi 采集评审

**采集状态：needs_review** — 小米公开 API 目录无法确认 CN、SGP、AMS 各市场与 Token Plan 的供应归属；需人工核实。

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `xiaomi` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | 未分市场 |
| 观察时间（UTC） | 2026-12-06T04:51:22.069Z |
| 前一候选指纹 | `sha256:03ac0bb26dbe55c3dca56e35d2f3b668619e06bd1d025c232397ec1a81bbe8ca` |
| 本次候选指纹 | `sha256:03ac0bb26dbe55c3dca56e35d2f3b668619e06bd1d025c232397ec1a81bbe8ca` |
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
| 未分市场 | `xiaomi-api-models` · 小米 MiMo API 模型目录响应 | https://platform.xiaomimimo.com/api/v1/models | 2026-12-06T04:51:22.069Z | 200 | `sha256:eb111affb536fb21ab5c07445aeb8d23a77f88b83ec801ec4ff022c30503fc48` |
| 未分市场 | `xiaomi-model-list-doc` · 小米 MiMo 官方模型目录说明 | https://mimo.mi.com/docs/zh-CN/api/model/list-models | 2026-12-02T19:10:22.587Z | 200 | `sha256:4fdadd1c26ca8bc8e9a188eec1d4909810142ab5158d33df353a119f0b042edc` |
| 未分市场 | `xiaomi-api-pricing` · 小米 MiMo 官方按量 API 定价（国内与海外） | https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go | 2026-12-02T19:10:23.001Z | 200 | `sha256:733b60e1ef11178abcfc74f4b3fba3c31ec7b3bdf8515e9484b554aea53334ad` |
| 未分市场 | `xiaomi-token-plan` · 小米 MiMo Token Plan 套餐、Credits 与额度规则 | https://mimo.mi.com/docs/zh-CN/price/token-plan | 2026-12-02T19:10:23.432Z | 200 | `sha256:ff88f3c7dbfa1b490a643a7988d8a2f21e9a18b19b49e5215334ae18e7cdcde1` |
| 未分市场 | `xiaomi-deep-thinking` · 小米 MiMo 深度思考能力说明 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/deep-thinking | 2026-12-02T19:10:23.644Z | 200 | `sha256:5b64e880a6391d5593620c97290bbafa307ba59242a15e1a3644a78711b6bd8f` |
| 未分市场 | `xiaomi-structured-output` · 小米 MiMo 结构化输出能力说明 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/structured-output | 2026-12-02T19:10:23.848Z | 200 | `sha256:18ea5c43631cb6ebb37c741aed6d19a16be360ec8179f688b1143166b98064a6` |
| 未分市场 | `xiaomi-batch-api` · 小米 MiMo Batch API 接口与批量计费 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/batch-api | 2026-12-02T19:10:24.053Z | 200 | `sha256:ce91c91c4ca1958ff19463edb8bd596edd7605daa75084e2745b7907b684d9ae` |
| 未分市场 | `xiaomi-openai-chat` · 小米 MiMo OpenAI Chat Completions API | https://mimo.mi.com/docs/zh-CN/api/chat/openai-api | 2026-12-02T19:10:24.208Z | 200 | `sha256:4fdadd1c26ca8bc8e9a188eec1d4909810142ab5158d33df353a119f0b042edc` |
| 未分市场 | `xiaomi-openai-responses` · 小米 MiMo OpenAI Responses API | https://mimo.mi.com/docs/zh-CN/api/chat/responses | 2026-12-02T19:10:24.565Z | 200 | `sha256:4fdadd1c26ca8bc8e9a188eec1d4909810142ab5158d33df353a119f0b042edc` |
| 未分市场 | `xiaomi-anthropic-messages` · 小米 MiMo Anthropic Messages API | https://mimo.mi.com/docs/zh-CN/api/chat/anthropic-api | 2026-12-02T19:10:24.570Z | 200 | `sha256:4fdadd1c26ca8bc8e9a188eec1d4909810142ab5158d33df353a119f0b042edc` |
| 未分市场 | `xiaomi-web-search` · 小米 MiMo 联网搜索能力说明 | https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/text-generation/tool-calling/web-search | 2026-12-02T19:10:24.775Z | 200 | `sha256:470f3703d3e42d19d257e73f6b9deecfb73266cca6e1e80ad324f5b4a4159c22` |
| 未分市场 | `xiaomi-asr-api` · 小米 MiMo ASR API | https://mimo.mi.com/docs/zh-CN/api/audio/Speech-Recognition | 2026-12-02T19:10:24.931Z | 200 | `sha256:4fdadd1c26ca8bc8e9a188eec1d4909810142ab5158d33df353a119f0b042edc` |
| 未分市场 | `xiaomi-tts-api` · 小米 MiMo TTS API | https://mimo.mi.com/docs/zh-CN/api/audio/tts | 2026-12-02T19:10:25.302Z | 200 | `sha256:4fdadd1c26ca8bc8e9a188eec1d4909810142ab5158d33df353a119f0b042edc` |
| 未分市场 | `xiaomi-platform-updates` · 小米 MiMo API 平台功能更新 | https://mimo.mi.com/docs/en-US/updates/feature/platform | 2026-12-02T19:10:25.135Z | 200 | `sha256:26e51454e42e6fa4f8d831c4df0842aa0a933bc467ceb9d120b54e02daf4759d` |

## xiaomi 专属证据与核对说明

### 小米 MiMo 官方资料 IR 观察候选

- IR 指纹：`sha256:03ac0bb26dbe55c3dca56e35d2f3b668619e06bd1d025c232397ec1a81bbe8ca`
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
