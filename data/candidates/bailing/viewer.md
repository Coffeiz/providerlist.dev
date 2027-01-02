# bailing 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `bailing` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-30T04:08:21.469Z |
| 前一候选指纹 | `sha256:d0e3df76cd1101d5af41f49bf23f180fb6300f6d608adc8d56da697540400709` |
| 本次候选指纹 | `sha256:408a3bd23a646a495e7f426d46da8523c524b73128b6917cb267a93b1fbb518c` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 8 项，更新 2 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / bailing-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：活动期内，OpenRouter 与 ZenMux 上的同款模型同步优惠中，具体折扣以各平台官方价格为准，活动结束后恢复原价。<br>以下价格均以人民币（RMB）计价。<br>模型 定位 输入价格 单位 输出价格 单位 缓存读取 单位 | 差异片段（新增；相同内容已省略）：蚂蚁数科大模型服务平台（国内站）<br>Computrix（蚂蚁数科国际站）<br>活动期内，蚂蚁数科大模型服务平台（国内站 / 国际站 Computrix）、OpenRouter 与 ZenMux 等第三方平台上的相关模型同步优惠中，具体折扣及活动结束时间以各平台官方价格为准，活动结束后恢复原价。 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash ¥2.20 ¥8.80 ¥0.22<br>Ling-3.2-flash ¥2.00 ¥6.00 ¥0.40<br>Ling-3.2-air ¥0.50 ¥0.14 ¥1.50 ¥0.42 ¥0.10 ¥0.028<br>Ling-3.1-flash ¥2.00 ¥0.50 ¥6.00 ¥1.50 ¥0.40 ¥0.10 |

### 市场 / cn

#### Model / Ling-3.1-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 Ling-3.1-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.1-flash › operation ref | 新增 | 未记录 | 未记录 |

#### Model / Ling-3.2-air

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 Ling-3.2-air › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.2-air › operation ref | 新增 | 未记录 | 未记录 |

#### Model / Ling-3.2-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 Ling-3.2-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.2-flash › operation ref | 新增 | 未记录 | 未记录 |

#### Model / Ling-3.3-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 Ling-3.3-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.3-flash › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `bailing-models` · 蚂蚁百灵 模型家族与选型目录 | https://developer.ant-ling.com/zh-CN/docs/models/ | 2026-12-30T04:08:13.358Z | 200 | `sha256:ae70f425f731f7c62f03ca0664263a2e22f9cd75acd1cc0df166a058ceab53e6` |
| cn | `bailing-api-overview` · 蚂蚁百灵 API 概述与 API 模型说明 | https://developer.ant-ling.com/zh-CN/docs/api-reference/ | 2026-12-30T04:08:13.349Z | 200 | `sha256:cc25b5c235df2b1e358a6ee7a20ccee8efc9121e99e5d209abc4534522e2d8ba` |
| cn | `bailing-api-openai` · 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 2026-12-30T04:08:15.108Z | 200 | `sha256:375806b93cb7c053f836900411b266f3fc355e68448ef0773e1feaf2525dac7c` |
| cn | `bailing-api-anthropic` · 蚂蚁百灵 Anthropic 兼容接口与 Messages Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 2026-12-30T04:08:15.015Z | 200 | `sha256:6fba36266c2d1d7eaacb59c41e326c29bb92ad750dcbbee8bc9e97e6de712808` |
| cn | `bailing-api-asr` · 蚂蚁百灵 语音识别 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr | 2026-12-30T04:08:16.757Z | 200 | `sha256:8d266ccc8644e6de715d49ce4b41d37d830e1ab8aa407452334394e081397e20` |
| cn | `bailing-api-tts` · 蚂蚁百灵 语音合成 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/ | 2026-12-30T04:08:16.731Z | 200 | `sha256:9bde84035dccaeae3874cdf6c1b265f4980bee15eda1c7302fc3412b83f5d551` |
| cn | `bailing-current-models` · 蚂蚁百灵 当前可用模型与下架说明 | https://developer.ant-ling.com/zh-CN/docs/models/deprecation/ | 2026-12-30T04:08:18.084Z | 200 | `sha256:6508bd89db1faa615ddd14d2b11f8c5ec9b071029fd4521baef636285b92ca62` |
| cn | `bailing-pricing` · 蚂蚁百灵 官方按量定价 | https://developer.ant-ling.com/zh-CN/docs/models/price/ | 2026-12-30T04:08:18.006Z | 200 | `sha256:e4f637fa0b35a798009b6c87337876926d3fcb37cd4aac9cafdbfe17503d3aec` |
| cn | `bailing-faq` · 蚂蚁百灵 API 支持模型与计费 FAQ | https://developer.ant-ling.com/zh-CN/docs/faq/ | 2026-12-30T04:08:19.680Z | 200 | `sha256:ab0d42f1a4a18255623c67f4babd85cfbc03d586eb233c1c80a4a845c2fe2449` |
| cn | `bailing-structured-output` · 蚂蚁百灵 结构化输出 API 能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/ | 2026-12-30T04:08:19.872Z | 200 | `sha256:be1cd8a3398718b3cbdca078baf9c01252aa4a9e02f31c2cd1a23697faa1d38a` |
| cn | `bailing-multimodal-api` · 蚂蚁百灵 多模态 API 接入能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/ | 2026-12-30T04:08:21.099Z | 200 | `sha256:8ba163792253e6f73e04f95a128f51bad04664a0653e369dac4491b97d138796` |
| cn | `bailing-billing-upgrade` · 蚂蚁百灵 计量计费服务升级与额度说明 | https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/ | 2026-12-30T04:08:21.469Z | 200 | `sha256:a80cf4b5e88c165fc79426a4337dc365b32117bf47bee8199836b2472c7ae071` |

## bailing 专属证据与核对说明

### 蚂蚁百灵 Provider 采集 IR 候选

- 当前供应 Offering：5 个
- Token PriceFact：4 个
- 模型级 Route：10 条
- 文档观察：12 份
- 待核对：11 项

当前 IR 已映射官方当前可用清单、原厂人民币 Token 价格，以及 OpenAI Chat Completions / Anthropic Messages 的模型级 Route。Route 仅来自文档 model 枚举与当前清单的精确交集；请求参数、输入输出 Schema、音频 Route、能力和套餐仍未映射，不得把未完成覆盖解释为不支持。

#### 当前 API 型号

- `Ling-3.0-tiny`
- `Ling-3.1-flash`
- `Ling-3.2-air`
- `Ling-3.2-flash`
- `Ling-3.3-flash`

#### 已映射 Route

- `POST /chat/completions` (chat-completions) · `Ling-3.0-tiny`
- `POST /v1/messages` (messages) · `Ling-3.0-tiny`
- `POST /chat/completions` (chat-completions) · `Ling-3.1-flash`
- `POST /v1/messages` (messages) · `Ling-3.1-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-air`
- `POST /v1/messages` (messages) · `Ling-3.2-air`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-flash`
- `POST /v1/messages` (messages) · `Ling-3.2-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.3-flash`
- `POST /v1/messages` (messages) · `Ling-3.3-flash`

#### 覆盖缺口

- `bailing-models`（model_catalog）：not_parsed
- `bailing-api-overview`（api）：not_parsed
- `bailing-api-openai`（api）：partial
- `bailing-api-anthropic`（api）：partial
- `bailing-api-asr`（api）：not_parsed
- `bailing-api-tts`（api）：not_parsed
- `bailing-faq`（documentation）：not_parsed
- `bailing-structured-output`（capability）：not_parsed
- `bailing-multimodal-api`（capability）：not_parsed
- `bailing-billing-upgrade`（pricing）：not_parsed
