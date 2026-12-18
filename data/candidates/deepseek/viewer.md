# deepseek 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `deepseek` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global / cn |
| 观察时间（UTC） | 2026-12-18T03:11:15.919Z |
| 前一候选指纹 | `sha256:8c87ff97f3381d105a35dbb5fd952ca8e688833dc40d0cbe26aee99e3b4dc599` |
| 本次候选指纹 | `sha256:b5bfb953804574aaa69644836fe7c94e05841c4d7da3b122a50784715bc19657` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 8 项，更新 4 项，缺席待核实 0 项。

## 字段变化

### 市场 / cn

#### Capability / cn-web-search › Operation / search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 参数（parameters） › 记录 ori_question › 说明（description） | 更新 | 触发搜索的用户原始问题，1～128 个字符，有助于更好地理解搜索意图，传 null 视为未提供。 | 触发搜索的用户原始问题，1～10000 个字符，有助于更好地理解搜索意图，传 null 视为未提供。 |
| 参数（parameters） › 记录 ori_question › 最大值（max） | 更新 | 128 | 10,000 |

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

#### Capability / global-web-search › Operation / search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 参数（parameters） › 记录 ori_question › 说明（description） | 更新 | The user's original question that triggered the search, between 1 and 128 characters, to improve query understanding, with null treated as not provided. | The user's original question that triggered the search, between 1 and 10000 characters, to improve query understanding, with null treated as not provided. |
| 参数（parameters） › 记录 ori_question › 最大值（max） | 更新 | 128 | 10,000 |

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
| global | `deepseek-pricing` · DeepSeek 模型能力与价格 | https://api-docs.deepseek.com/quick_start/pricing/ | 2026-12-18T03:11:15.854Z | 200 | `sha256:6e125bc1b2492bb43c6b0457339500964e2023c845b162962ebf1f3cd6b201f3` |
| global | `deepseek-models-api` · DeepSeek 当前模型列表 API | https://api-docs.deepseek.com/api/list-models/ | 2026-12-18T03:11:15.854Z | 200 | `sha256:0e2b41e6a2492e42101aa922e85b10cee436de8e3eff35b15de515cc4d9aa2a9` |
| global | `deepseek-chat-api` · DeepSeek Chat Completions API | https://api-docs.deepseek.com/api/create-chat-completion/ | 2026-12-18T03:11:15.870Z | 200 | `sha256:95a350259f6e6375c63d2214304f2ebe0643abefc4ef9ee4c8a2575bc14b7070` |
| global | `deepseek-responses-api` · DeepSeek Responses API | https://api-docs.deepseek.com/api/create-response/ | 2026-12-18T03:11:15.869Z | 200 | `sha256:0c1d9673607a0a2ff3aad779ab893641f0248671af02b230822169f9522490f7` |
| global | `deepseek-anthropic-api` · DeepSeek Anthropic API | https://api-docs.deepseek.com/guides/anthropic_api/ | 2026-12-18T03:11:15.882Z | 200 | `sha256:414a67e40eebc8a310853d174280da9c660cd457395f1170f0ca9642a0031ef8` |
| global | `deepseek-search-pricing` · DeepSeek Search 与 Fetch 价格及接口 | https://api-docs.deepseek.com/guides/search/ | 2026-12-18T03:11:15.882Z | 200 | `sha256:1a47fe7630f459b3e76bde29f627a99cde665a7d0a2e27a7b0a90fa37ccba1f0` |
| cn | `deepseek-cn-pricing` · DeepSeek 国内模型能力与人民币价格 | https://api-docs.deepseek.com/zh-cn/quick_start/pricing/ | 2026-12-18T03:11:15.893Z | 200 | `sha256:c6d16c2e547d00dd07afa29ec566e606829c0b89e0667f587529324d36bb9b7b` |
| cn | `deepseek-cn-models-api` · DeepSeek 国内当前模型列表 API | https://api-docs.deepseek.com/zh-cn/api/list-models/ | 2026-12-18T03:11:15.892Z | 200 | `sha256:6e4d97716b6faef9d2fe176850d6fc112bc818e718b101450ba5bda5ddeecfd0` |
| cn | `deepseek-cn-chat-api` · DeepSeek 国内 Chat Completions API | https://api-docs.deepseek.com/zh-cn/api/create-chat-completion/ | 2026-12-18T03:11:15.907Z | 200 | `sha256:85cd9bbc2e80eefc0b109927aadea4a5cb474b3407655add8c29115d23a600a7` |
| cn | `deepseek-cn-responses-api` · DeepSeek 国内 Responses API | https://api-docs.deepseek.com/zh-cn/api/create-response/ | 2026-12-18T03:11:15.907Z | 200 | `sha256:c8a7f571e072f170906db1637cfc14852bd585ae7fad7a851c0c721d95c29da5` |
| cn | `deepseek-cn-anthropic-api` · DeepSeek 国内 Anthropic API | https://api-docs.deepseek.com/zh-cn/guides/anthropic_api/ | 2026-12-18T03:11:15.919Z | 200 | `sha256:084042453f74d0ce2add53ad468fa3cdd86f39c60ef9f6ff30677450a453f5a8` |
| cn | `deepseek-cn-search-guide` · DeepSeek 国内 Search 与 Fetch 接口 | https://api-docs.deepseek.com/zh-cn/guides/search/ | 2026-12-18T03:11:15.917Z | 200 | `sha256:b370c22af7e65ae056429ab87f2866589ca574afa0ad8c159c1e976f7830bf79` |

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
| deepseek-search-pricing | global | api | partial | 3 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-chat-api | global | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-responses-api | global | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-anthropic-api | global | api | partial | 1 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-search-pricing | global | capability | partial | 2 independent Capability records Search / Fetch 能力及 Route 已映射；参数 Schema 与限流字段仍未完整迁移。|
| deepseek-cn-pricing | cn | model_catalog | complete | 2 unique model IDs |
| deepseek-cn-pricing | cn | pricing | complete | 2 models with mapped price facts |
| deepseek-cn-search-guide | cn | pricing | partial | 0 independent tool price facts 独立 Search/Fetch 按成功请求计价。|
| deepseek-cn-models-api | cn | api | partial | 0 recognized API source records 仅将 API 模型清单中的 ID/名称用于身份匹配；逐模型规格由维护者手工维护。|
| deepseek-cn-search-guide | cn | api | partial | 3 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-chat-api | cn | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-responses-api | cn | api | partial | 0 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-anthropic-api | cn | api | partial | 1 recognized API source records 只记录 Provider API 地址、Route 与独立服务；逐模型规格由维护者手工维护。|
| deepseek-cn-search-guide | cn | capability | partial | 2 independent Capability records Search / Fetch 能力及 Route 已映射；参数 Schema 与限流字段仍未完整迁移。|

#### 未迁移数据域

- IR 映射模型目录、模型级 API 限额/能力、文本生成 Route、Search/Fetch 独立能力与按成功请求计价；Operation 参数 Schema、限流细节及 Anthropic Route 仍待迁移。

价格规则保留来源市场、原币种、百万 Token 单位和高峰/空闲时段；此 IR 仍是候选，不会写入正式 Provider 数据。
