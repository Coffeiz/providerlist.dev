# deepseek 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `deepseek` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global / cn |
| 观察时间（UTC） | 2026-12-26T11:18:04.119Z |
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
| global | `deepseek-pricing` · DeepSeek 模型能力与价格 | https://api-docs.deepseek.com/quick_start/pricing/ | 2026-12-26T11:17:38.948Z | 200 | `sha256:8cdf5407047494abfb3405e1cad6a4f5675b836e171a11a1271bdc0335802d00` |
| global | `deepseek-models-api` · DeepSeek 当前模型列表 API | https://api-docs.deepseek.com/api/list-models/ | 2026-12-26T11:17:38.156Z | 200 | `sha256:1364c3050f1b0b52657e445f8b97fb49d056181953fe39d633cb02e1980e1648` |
| global | `deepseek-chat-api` · DeepSeek Chat Completions API | https://api-docs.deepseek.com/api/create-chat-completion/ | 2026-12-26T11:17:49.756Z | 200 | `sha256:139f317788e4c9e75d9be57e540f5372f18c779f6b8c9d736c23a4548260c056` |
| global | `deepseek-responses-api` · DeepSeek Responses API | https://api-docs.deepseek.com/api/create-response/ | 2026-12-26T11:17:40.609Z | 200 | `sha256:1b67e6b2f1cc40202da68caed7b9d67acc7c5b0fca29f1c1642f68eb23624e07` |
| global | `deepseek-anthropic-api` · DeepSeek Anthropic API | https://api-docs.deepseek.com/guides/anthropic_api/ | 2026-12-26T11:17:50.578Z | 200 | `sha256:872039378be3b89abee54ef13340390e12ba6aac0961570e86145eb3101f8738` |
| global | `deepseek-search-pricing` · DeepSeek Search 与 Fetch 价格及接口 | https://api-docs.deepseek.com/guides/search/ | 2026-12-26T11:17:50.848Z | 200 | `sha256:e7c275db330a72c0841905ecea60497c960efc5ce7bfbed027bdbe31d21ac634` |
| cn | `deepseek-cn-pricing` · DeepSeek 国内模型能力与人民币价格 | https://api-docs.deepseek.com/zh-cn/quick_start/pricing/ | 2026-12-26T11:17:52.211Z | 200 | `sha256:ee96605e4f544e39919083e282456a783cc99786a68b505fb8c3442bc7892b39` |
| cn | `deepseek-cn-models-api` · DeepSeek 国内当前模型列表 API | https://api-docs.deepseek.com/zh-cn/api/list-models/ | 2026-12-26T11:17:52.194Z | 200 | `sha256:a30df5ff1718b0dc217e605b5d5478569da8bc60b505f5c2efca3c57172673fc` |
| cn | `deepseek-cn-chat-api` · DeepSeek 国内 Chat Completions API | https://api-docs.deepseek.com/zh-cn/api/create-chat-completion/ | 2026-12-26T11:17:53.148Z | 200 | `sha256:82ae4fbd361a9c21039fb08d29ebc931dfed90e6865755e2ee624a74611a43b9` |
| cn | `deepseek-cn-responses-api` · DeepSeek 国内 Responses API | https://api-docs.deepseek.com/zh-cn/api/create-response/ | 2026-12-26T11:18:03.031Z | 200 | `sha256:41db1421f71f938dcafb3d33866e6bf7aced3bc4caa7f595f065f2c6ef8f93cb` |
| cn | `deepseek-cn-anthropic-api` · DeepSeek 国内 Anthropic API | https://api-docs.deepseek.com/zh-cn/guides/anthropic_api/ | 2026-12-26T11:18:04.119Z | 200 | `sha256:13e378df61e6f8c5cf9faa063bc7ebf021c0f68f14a28530a60ca8a28a80d27c` |
| cn | `deepseek-cn-search-guide` · DeepSeek 国内 Search 与 Fetch 接口 | https://api-docs.deepseek.com/zh-cn/guides/search/ | 2026-12-26T11:18:03.832Z | 200 | `sha256:ca08c0d1e5c70f55435cfaa4da02a65ffb878d17b4e7f61f7fc4b106da560553` |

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
