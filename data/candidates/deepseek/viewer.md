# deepseek 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `deepseek` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global / cn |
| 观察时间（UTC） | 2026-12-30T04:08:41.549Z |
| 前一候选指纹 | `sha256:e96934afd648f5ecfec04a9c4a34098c2fadfb8392aa03d13ff2dc91a5ec6be6` |
| 本次候选指纹 | `sha256:e96934afd648f5ecfec04a9c4a34098c2fadfb8392aa03d13ff2dc91a5ec6be6` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 8 项，更新 0 项，缺席待核实 0 项。

## 字段变化

### 市场 / cn

#### Model / deepseek-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 deepseek-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 deepseek-flash › operation ref | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 deepseek-v4-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 deepseek-v4-pro › operation ref | 新增 | 未记录 | 未记录 |

### 市场 / global

#### Model / deepseek-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 deepseek-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 deepseek-flash › operation ref | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 deepseek-v4-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 deepseek-v4-pro › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `deepseek-pricing` · DeepSeek 模型能力与价格 | https://api-docs.deepseek.com/quick_start/pricing/ | 2026-12-30T04:08:01.832Z | 200 | `sha256:20c38197a8c024bffbe2a4cfde7c6b1109b996226ae3a2c0044debba3aa11d8a` |
| global | `deepseek-models-api` · DeepSeek 当前模型列表 API | https://api-docs.deepseek.com/api/list-models/ | 2026-12-30T04:08:11.834Z | 200 | `sha256:b8492200602128b10dccf1289ea04621c66323606584ef68107940435abab1ba` |
| global | `deepseek-chat-api` · DeepSeek Chat Completions API | https://api-docs.deepseek.com/api/create-chat-completion/ | 2026-12-30T04:08:14.490Z | 200 | `sha256:c5ecdc7856dab96306643c6d848a5b461604b4559a834b82fc062c9bc500bf93` |
| global | `deepseek-responses-api` · DeepSeek Responses API | https://api-docs.deepseek.com/api/create-response/ | 2026-12-30T04:08:17.875Z | 200 | `sha256:198d5e008228c2825e48c61f7bc39c62646751580f93cc0da0a3c8cb43c4229e` |
| global | `deepseek-anthropic-api` · DeepSeek Anthropic API | https://api-docs.deepseek.com/guides/anthropic_api/ | 2026-12-30T04:08:28.561Z | 200 | `sha256:3576fbc533569e87d76389eef2a1b01423fe7a6020c9183522ddc2b1111968d5` |
| global | `deepseek-search-pricing` · DeepSeek Search 与 Fetch 价格及接口 | https://api-docs.deepseek.com/guides/search/ | 2026-12-30T04:08:18.689Z | 200 | `sha256:df9031e9db643b82c7f8818e28951595d35351dac27569fe7eda0b8f0791cab6` |
| cn | `deepseek-cn-pricing` · DeepSeek 国内模型能力与人民币价格 | https://api-docs.deepseek.com/zh-cn/quick_start/pricing/ | 2026-12-30T04:08:39.726Z | 200 | `sha256:8324189b141d1faba155435088b26783d25444486ca672acdbf68ac8edd2b9a5` |
| cn | `deepseek-cn-models-api` · DeepSeek 国内当前模型列表 API | https://api-docs.deepseek.com/zh-cn/api/list-models/ | 2026-12-30T04:08:39.373Z | 200 | `sha256:aabaa323613dc6f54a82266cfe465f945e0ad3091dd68f85d158b947fe361390` |
| cn | `deepseek-cn-chat-api` · DeepSeek 国内 Chat Completions API | https://api-docs.deepseek.com/zh-cn/api/create-chat-completion/ | 2026-12-30T04:08:40.699Z | 200 | `sha256:d788f3f4104a9e21bd84ca89ae844f1e83f95a8bd26a436a38889211435c6a68` |
| cn | `deepseek-cn-responses-api` · DeepSeek 国内 Responses API | https://api-docs.deepseek.com/zh-cn/api/create-response/ | 2026-12-30T04:08:40.554Z | 200 | `sha256:edb41fa30a6071a160357576591ad5521ac3eddb6fb54ba462e7a52b6f9c1813` |
| cn | `deepseek-cn-anthropic-api` · DeepSeek 国内 Anthropic API | https://api-docs.deepseek.com/zh-cn/guides/anthropic_api/ | 2026-12-30T04:08:41.549Z | 200 | `sha256:112281615361f1469140c99ac2397d3ebdc85af5137a0a0edb9468550d4d5239` |
| cn | `deepseek-cn-search-guide` · DeepSeek 国内 Search 与 Fetch 接口 | https://api-docs.deepseek.com/zh-cn/guides/search/ | 2026-12-30T04:08:41.479Z | 200 | `sha256:9eadf6a331eb4936dae38f45fcc7b41209b3410bf40e84dfde9a73e47b3e6100` |

## deepseek 专属证据与核对说明

### DeepSeek Provider 采集 IR 候选

- IR 版本：1.0.0
- 市场：global、cn
- Offering：4 项
- 来源价格规则：0 条

#### 字段覆盖

| 来源 | 市场 | 数据域 | 状态 | 数量/说明 |
|---|---|---|---|---|
| deepseek-pricing | global | model_catalog | complete | 2 unique model IDs |
| deepseek-pricing | global | pricing | complete | 2 models with mapped price facts |
| deepseek-search-pricing | global | pricing | partial | 0 independent tool price facts 独立 Search/Fetch 按成功请求计价。|
| deepseek-models-api | global | api | partial | 0 recognized API source records 仅将 API 模型清单中的 ID/名称用于身份匹配；逐模型规格由维护者手工维护。|
| deepseek-search-pricing | global | api | partial | 2 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-chat-api | global | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-responses-api | global | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-anthropic-api | global | api | partial | 1 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-search-pricing | global | capability | partial | 1 independent Capability records Search / Fetch 能力及 Route 已映射；参数 Schema 与限流字段仍未完整迁移。|
| deepseek-cn-pricing | cn | model_catalog | complete | 2 unique model IDs |
| deepseek-cn-pricing | cn | pricing | complete | 2 models with mapped price facts |
| deepseek-cn-search-guide | cn | pricing | partial | 0 independent tool price facts 独立 Search/Fetch 按成功请求计价。|
| deepseek-cn-models-api | cn | api | partial | 0 recognized API source records 仅将 API 模型清单中的 ID/名称用于身份匹配；逐模型规格由维护者手工维护。|
| deepseek-cn-search-guide | cn | api | partial | 2 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-chat-api | cn | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-responses-api | cn | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-anthropic-api | cn | api | partial | 1 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-search-guide | cn | capability | partial | 1 independent Capability records Search / Fetch 能力及 Route 已映射；参数 Schema 与限流字段仍未完整迁移。|

#### 未迁移数据域

- IR 映射模型目录、模型级 API 限额/能力、文本生成 Route、Search/Fetch 独立能力与按成功请求计价；Operation 参数 Schema、限流细节及 Anthropic Route 仍待迁移。

价格规则保留来源市场、原币种、百万 Token 单位和高峰/空闲时段；此 IR 仍是候选，不会写入正式 Provider 数据。
