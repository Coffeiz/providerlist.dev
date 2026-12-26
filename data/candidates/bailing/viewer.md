# bailing 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `bailing` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-26T03:49:07.856Z |
| 前一候选指纹 | `sha256:809524e30a5a7bd8d763d88cd75f315071b34bf2a329e968b040dd88daeae1f1` |
| 本次候选指纹 | `sha256:a222d1668b2d881f1bd7e56b4e64dc6b4078ef2e9fad79150855ebfdc2eaec3e` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 3 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / bailing-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.2-flash 最新一代原生多模态版 ¥2.00 百万 token ¥6.00 百万 token ¥0.40 百万 token | 差异项（新增；相同内容已省略）：Ling-3.3-flash 最新一代原生多模态版 ¥2.20 百万 token ¥8.80 百万 token ¥0.22 百万 token<br>Ling-3.2-flash 原生多模态版 ¥2.00 百万 token ¥6.00 百万 token ¥0.40 百万 token<br>Ling-3.3-flash $0.35 $1.40 $0.035 |

### 待核对项目

#### 项目 / bailing-price-catalog-crosscheck

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-pricing › assertion | 更新 | 价格页型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash | 价格页型号：Ling-3.3-flash、Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `bailing-models` · 蚂蚁百灵 模型家族与选型目录 | https://developer.ant-ling.com/zh-CN/docs/models/ | 2026-12-26T03:48:59.719Z | 200 | `sha256:827daff16ddb694f1a063c3307f552e887f0257771e1694c3c135d849a362742` |
| cn | `bailing-api-overview` · 蚂蚁百灵 API 概述与 API 模型说明 | https://developer.ant-ling.com/zh-CN/docs/api-reference/ | 2026-12-26T03:48:59.981Z | 200 | `sha256:edc52e4c65e6602f9cd77175f7721ab3b18f92bf8c0cc7e72c9f3e0642ac7ce9` |
| cn | `bailing-api-openai` · 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 2026-12-26T03:49:01.586Z | 200 | `sha256:2fcc3b5464ea2eeb36ca4f3bcb52f3921f7aa58699a65900f6be5b77452de018` |
| cn | `bailing-api-anthropic` · 蚂蚁百灵 Anthropic 兼容接口与 Messages Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 2026-12-26T03:49:02.067Z | 200 | `sha256:8aaf4bee9f0b6473e08a9647d5ee3706b9dd6f910a4c35247d99ba5d9cd5ed42` |
| cn | `bailing-api-asr` · 蚂蚁百灵 语音识别 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr | 2026-12-26T03:49:03.589Z | 200 | `sha256:2b81a2f7b8d5c9c5df00d89e483484437d0071c20ccd16a4820a7a23b7bd64ae` |
| cn | `bailing-api-tts` · 蚂蚁百灵 语音合成 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/ | 2026-12-26T03:49:03.622Z | 200 | `sha256:adf68b11f986b666b63e66465b5ac61009bd7323325b1d4b18467e69e4b1633e` |
| cn | `bailing-current-models` · 蚂蚁百灵 当前可用模型与下架说明 | https://developer.ant-ling.com/zh-CN/docs/models/deprecation/ | 2026-12-26T03:49:04.883Z | 200 | `sha256:76850a132e30ad7071e4f2846f19979eb12d842f5f6afd2504aa63cfe44bad13` |
| cn | `bailing-pricing` · 蚂蚁百灵 官方按量定价 | https://developer.ant-ling.com/zh-CN/docs/models/price/ | 2026-12-26T03:49:04.805Z | 200 | `sha256:4e68040ec22785770700a2283b84e5c3b9665621e76d8150b5be5787069e95fd` |
| cn | `bailing-faq` · 蚂蚁百灵 API 支持模型与计费 FAQ | https://developer.ant-ling.com/zh-CN/docs/faq/ | 2026-12-26T03:49:06.459Z | 200 | `sha256:b0438e839e14f27741117ba78391f41c938deab55885f6b41d44013cebfab543` |
| cn | `bailing-structured-output` · 蚂蚁百灵 结构化输出 API 能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/ | 2026-12-26T03:49:06.620Z | 200 | `sha256:e7941484cb1985368a352b38b23e4618516a06fab11d236be94b1ffe55ef2dd0` |
| cn | `bailing-multimodal-api` · 蚂蚁百灵 多模态 API 接入能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/ | 2026-12-26T03:49:07.392Z | 200 | `sha256:84b4bd803e80f0f87c9c4ccf0f96fc4c70739d049aec7f20fe4d4d1e43ede816` |
| cn | `bailing-billing-upgrade` · 蚂蚁百灵 计量计费服务升级与额度说明 | https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/ | 2026-12-26T03:49:07.856Z | 200 | `sha256:de24f6c7b010ceb2a2792b7c2b90ca2c1bc50123af74db46e4066e190db2eb43` |

## bailing 专属证据与核对说明

### 蚂蚁百灵 Provider 采集 IR 候选

- 当前供应 Offering：4 个
- Token PriceFact：0 个
- 模型级 Route：8 条
- 文档观察：12 份
- 待核对：12 项

当前 IR 已映射官方当前可用清单、原厂人民币 Token 价格，以及 OpenAI Chat Completions / Anthropic Messages 的模型级 Route。Route 仅来自文档 model 枚举与当前清单的精确交集；请求参数、输入输出 Schema、音频 Route、能力和套餐仍未映射，不得把未完成覆盖解释为不支持。

#### 当前 API 型号

- `Ling-3.0-tiny`
- `Ling-3.1-flash`
- `Ling-3.2-air`
- `Ling-3.2-flash`

#### 已映射 Route

- `POST /chat/completions` (chat-completions) · `Ling-3.0-tiny`
- `POST /v1/messages` (messages) · `Ling-3.0-tiny`
- `POST /chat/completions` (chat-completions) · `Ling-3.1-flash`
- `POST /v1/messages` (messages) · `Ling-3.1-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-air`
- `POST /v1/messages` (messages) · `Ling-3.2-air`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-flash`
- `POST /v1/messages` (messages) · `Ling-3.2-flash`

#### 覆盖缺口

- `bailing-models`（model_catalog）：not_parsed
- `bailing-api-overview`（api）：not_parsed
- `bailing-api-openai`（api）：partial
- `bailing-api-anthropic`（api）：partial
- `bailing-api-asr`（api）：not_parsed
- `bailing-api-tts`（api）：not_parsed
- `bailing-pricing`（pricing）：not_parsed
- `bailing-faq`（documentation）：not_parsed
- `bailing-structured-output`（capability）：not_parsed
- `bailing-multimodal-api`（capability）：not_parsed
- `bailing-billing-upgrade`（pricing）：not_parsed
