# 蚂蚁百灵 IR 字段投影预览

- 转换状态：待核对；不会写入正式数据
- IR 候选指纹：sha256:809524e30a5a7bd8d763d88cd75f315071b34bf2a329e968b040dd88daeae1f1
- 不依赖当前 Provider 文件的投影指纹：sha256:ab99ff10dd1192441a5615289b4e688969606cf9efe9449e5fef3cff8767b9ea
- 观察时间：2026-12-23T03:59:58.865Z
- IR Offering：4
- 精确 ID 自动关联：0
- 唯一斜杠后缀自动关联：0
- 唯一名称自动关联：0
- 保留既有关联：3
- 歧义或未匹配：1

## 语义变更摘要

- 没有检测到价格规则层面的业务变化。

## 字段变更预览

| 变化 | 字段路径 | 旧值 | IR 投影值 | 字段证据定位 |
|---|---|---|---|---|
| 更新 | /data_version | <code>"source"</code> | <code>"2026-12-23T03:59:58.865Z"</code>  | 未关联本轮字段证据 |
| 新增 | /evidence | — | <code>[<br>  {<br>    "id": "ir-evidence-272d92ff995d",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/name",<br>    "locator": "head &gt; meta[name=\"description\"&#124;\"keywords\"]",<br>    "assertion": "蚂蚁百灵官方模型文档的页面描述和关键词明确标识产品名称。"<br>  },<br>  {<br>    "id": "ir-evidence-596af3001c27",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/aliases",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "官方开发者文档导航使用 Ant Ling 品牌标识。"<br>  },<br>  {<br>    "id": "ir-evidence-1d5e16713d74",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/kind",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "Provider 官方开发者文档以 Ant Ling 品牌发布模型目录。"<br>  },<br>  {<br>    "id": "ir-evidence-2ede4041f2a4",<br>    "source_ref": "bailing-api-overview",<br>    "field": "/provider/kind",<br>    "locator": "API 文档页",<br>    "assertion": "该官方 API 文档属于同一 Ant Ling 开发者站点。"<br>  },<br>  {<br>    "id": "ir-evidence-a6cee7b9dfc6",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源登记的市场为 cn。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a62342c4e3",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/name",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源明确登记为中国市场；该名称用于展示对应市场线路。"<br>  },<br>  {<br>    "id": "ir-evidence-527bf7a825d8",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/id",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-25c61684b9c0",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/base_url",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a667c6db32",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/api_region",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-78cce73debcd",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/documentation",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-7192583cdf8d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/id",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-a77b3ecb321c",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/base_url",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-cd5bbdfc2564",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/api_region",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-483f97606f0d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/documentation",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-672e977de5e2",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-1fdb87026a1c",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-b6fbafb630a1",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-9016331d5cd8",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-c1a901194185",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-76b557efae0e",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-c0a87825d823",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-2d857955f629",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  }<br>]</code>  | 未关联本轮字段证据 |
| 更新 | /generated_at | <code>"1970-01-01T00:00:00.000Z"</code> | <code>"2026-12-23T03:59:58.865Z"</code>  | 未关联本轮字段证据 |
| 新增 | /plans | — | <code>[]</code>  | 未关联本轮字段证据 |
| 新增 | /provider/sources | — | <code>[<br>  "bailing-models",<br>  "bailing-api-overview",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic",<br>  "bailing-api-asr",<br>  "bailing-api-tts",<br>  "bailing-current-models",<br>  "bailing-pricing",<br>  "bailing-faq",<br>  "bailing-structured-output",<br>  "bailing-multimodal-api",<br>  "bailing-billing-upgrade"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.0-tiny/evidence_refs | — | <code>[<br>  "ir-evidence-672e977de5e2"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.1-flash/evidence_refs | — | <code>[<br>  "ir-evidence-b6fbafb630a1"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-air/evidence_refs | — | <code>[<br>  "ir-evidence-c1a901194185"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-flash/evidence_refs | — | <code>[<br>  "ir-evidence-c0a87825d823"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/sources | — | <code>[<br>  "bailing-current-models",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /sources | — | <code>[<br>  {<br>    "id": "bailing-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/",<br>    "retrieved_at": "2026-12-23T03:59:50.361Z",<br>    "content_hash": "sha256:d566d2f7f8a9588a13b5ee8fd7b6edd6654b9307b35090a23a1c8cd8a06e06d0",<br>    "locator": "蚂蚁百灵 模型家族与选型目录"<br>  },<br>  {<br>    "id": "bailing-api-overview",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/",<br>    "retrieved_at": "2026-12-23T03:59:50.348Z",<br>    "content_hash": "sha256:b0faf6da89d4bd1e5fddf4d3ddd71da2a6b27e2e33e652b1d343979371dbaa0b",<br>    "locator": "蚂蚁百灵 API 概述与 API 模型说明"<br>  },<br>  {<br>    "id": "bailing-api-openai",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai",<br>    "retrieved_at": "2026-12-23T03:59:51.987Z",<br>    "content_hash": "sha256:b88af436b08b49a2accdfd31abaaf18633cee5c006a75d5e8491cc2829cb7a56",<br>    "locator": "蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route"<br>  },<br>  {<br>    "id": "bailing-api-anthropic",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/",<br>    "retrieved_at": "2026-12-23T03:59:52.047Z",<br>    "content_hash": "sha256:7d39aaf00ae725d65a334fbd37c3b7a8f29680a2636bd66fec5a705bae6ef3ac",<br>    "locator": "蚂蚁百灵 Anthropic 兼容接口与 Messages Route"<br>  },<br>  {<br>    "id": "bailing-api-asr",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr",<br>    "retrieved_at": "2026-12-23T03:59:53.749Z",<br>    "content_hash": "sha256:cfa7d88bdfb1c19808cd834c5b796230dac973e6aa121189bbb5f9294b9a954a",<br>    "locator": "蚂蚁百灵 语音识别 API Route"<br>  },<br>  {<br>    "id": "bailing-api-tts",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/",<br>    "retrieved_at": "2026-12-23T03:59:53.732Z",<br>    "content_hash": "sha256:b5dfd943d0808b8ec8c608b5e1bb36268b56f45e3fe51d40517d47f8cac3ad84",<br>    "locator": "蚂蚁百灵 语音合成 API Route"<br>  },<br>  {<br>    "id": "bailing-current-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/deprecation/",<br>    "retrieved_at": "2026-12-23T03:59:54.978Z",<br>    "content_hash": "sha256:782065f887b7c913df9be9fb84025ac86a4b33e5f8f298d5c5d66f98c8b4440b",<br>    "locator": "蚂蚁百灵 当前可用模型与下架说明"<br>  },<br>  {<br>    "id": "bailing-pricing",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/price/",<br>    "retrieved_at": "2026-12-23T03:59:55.412Z",<br>    "content_hash": "sha256:9677fca7603a955e6d3e35d3d8166332a773054b902890a9ae96d813d74dd11b",<br>    "locator": "蚂蚁百灵 官方按量定价"<br>  },<br>  {<br>    "id": "bailing-faq",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/faq/",<br>    "retrieved_at": "2026-12-23T03:59:56.696Z",<br>    "content_hash": "sha256:fb8277bf4866dd068883ae0bbc0d8f7299e5c36ab3f77470e5f6020e62f776fc",<br>    "locator": "蚂蚁百灵 API 支持模型与计费 FAQ"<br>  },<br>  {<br>    "id": "bailing-structured-output",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/",<br>    "retrieved_at": "2026-12-23T03:59:57.327Z",<br>    "content_hash": "sha256:230efd19058487850da97d239eebaeb225166df8188c2d3d3bd51536f579f042",<br>    "locator": "蚂蚁百灵 结构化输出 API 能力"<br>  },<br>  {<br>    "id": "bailing-multimodal-api",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/",<br>    "retrieved_at": "2026-12-23T03:59:58.865Z",<br>    "content_hash": "sha256:2b15f9b97acdc442910ea1b81a2f9feb3f540f535ac1b19aac5067076e86621f",<br>    "locator": "蚂蚁百灵 多模态 API 接入能力"<br>  },<br>  {<br>    "id": "bailing-billing-upgrade",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",<br>    "retrieved_at": "2026-12-23T03:59:57.803Z",<br>    "content_hash": "sha256:90fed3a6f524177a9d76a4cf4f10084ca168685b3c6e4797166d1c53f104618c",<br>    "locator": "蚂蚁百灵 计量计费服务升级与额度说明"<br>  }<br>]</code>  | 未关联本轮字段证据 |

## 来源覆盖

| 来源 | 数据域 | 市场 | 覆盖状态 | 记录数 | 说明 |
|---|---|---|---|---:|---|
| 蚂蚁百灵 模型家族与选型目录 (bailing-models) | model_catalog | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 API 概述与 API 模型说明 (bailing-api-overview) | api | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route (bailing-api-openai) | api | cn | partial | 4 | Route records | 已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。 |
| 蚂蚁百灵 Anthropic 兼容接口与 Messages Route (bailing-api-anthropic) | api | cn | partial | 4 | Route records | 已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。 |
| 蚂蚁百灵 语音识别 API Route (bailing-api-asr) | api | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 语音合成 API Route (bailing-api-tts) | api | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 当前可用模型与下架说明 (bailing-current-models) | model_catalog | cn | complete | 4 | unique current model IDs | 已解析官方“当前可用模型”清单；仅该来源范围可据以形成当前供应观察。 |
| 蚂蚁百灵 官方按量定价 (bailing-pricing) | pricing | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 API 支持模型与计费 FAQ (bailing-faq) | documentation | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 结构化输出 API 能力 (bailing-structured-output) | capability | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 多模态 API 接入能力 (bailing-multimodal-api) | capability | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 计量计费服务升级与额度说明 (bailing-billing-upgrade) | pricing | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |

## 身份关联核对

| Service / Provider Model ID | Model ID | 命中方式 | 说明 |
|---|---|---|---|
| cn/Ling-3.0-tiny | antgroup/ling-3-0-tiny | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-tiny」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.1-flash | antgroup/ling-3-1-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-1-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.2-air | — | unmatched | 未自动关联：Provider 调用 ID「Ling-3.2-air」没有匹配的规范 Model，保持 model_ref 为 null。 |
| cn/Ling-3.2-flash | antgroup/ling-3-2-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-2-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |

## 阻止自动写入的项目

- /services/cn/offerings/2/model_ref 需要人工核对：未自动关联：Provider 调用 ID「Ling-3.2-air」没有匹配的规范 Model，保持 model_ref 为 null。

## 采集评审备注

- cn/Ling-3.0-tiny → antgroup/ling-3-0-tiny（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-tiny」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.0-tiny 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.1-flash → antgroup/ling-3-1-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-1-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.1-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.2-air → 未关联（unmatched）：未自动关联：Provider 调用 ID「Ling-3.2-air」没有匹配的规范 Model，保持 model_ref 为 null。
- cn/Ling-3.2-air 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.2-flash → antgroup/ling-3-2-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-2-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.2-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- 来源 bailing-models 的 model_catalog 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-overview 的 api 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-openai 的 api 覆盖为 partial：已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-anthropic 的 api 覆盖为 partial：已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-asr 的 api 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-tts 的 api 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-pricing 的 pricing 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-faq 的 documentation 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-structured-output 的 capability 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-multimodal-api 的 capability 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-billing-upgrade 的 pricing 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- IR review bailing-coverage-01 (incomplete_coverage)：model_catalog 来源 bailing-models 尚未映射为 IR 领域事实。
- IR review bailing-coverage-02 (incomplete_coverage)：api 来源 bailing-api-overview 尚未映射为 IR 领域事实。
- IR review bailing-coverage-03 (incomplete_coverage)：api 来源 bailing-api-openai 尚未映射为 IR 领域事实。
- IR review bailing-coverage-04 (incomplete_coverage)：api 来源 bailing-api-anthropic 尚未映射为 IR 领域事实。
- IR review bailing-coverage-05 (incomplete_coverage)：api 来源 bailing-api-asr 尚未映射为 IR 领域事实。
- IR review bailing-coverage-06 (incomplete_coverage)：api 来源 bailing-api-tts 尚未映射为 IR 领域事实。
- IR review bailing-coverage-07 (incomplete_coverage)：pricing 来源 bailing-pricing 尚未映射为 IR 领域事实。
- IR review bailing-coverage-08 (incomplete_coverage)：documentation 来源 bailing-faq 尚未映射为 IR 领域事实。
- IR review bailing-coverage-09 (incomplete_coverage)：capability 来源 bailing-structured-output 尚未映射为 IR 领域事实。
- IR review bailing-coverage-10 (incomplete_coverage)：capability 来源 bailing-multimodal-api 尚未映射为 IR 领域事实。
- IR review bailing-coverage-11 (incomplete_coverage)：pricing 来源 bailing-billing-upgrade 尚未映射为 IR 领域事实。
- IR review bailing-price-catalog-crosscheck (incomplete_coverage)：价格目录与当前 API 型号清单存在差异；逐行核对未映射价格并保留来源证据。
- 来源 bailing-models 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-overview 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-openai 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-anthropic 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-asr 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-tts 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-current-models 保留原始文档观察：0 个表格、0 条结构化记录、17 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-pricing 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-faq 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-structured-output 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-multimodal-api 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-billing-upgrade 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 当前供应 IR 映射官方“当前可用模型”清单、原厂人民币 Token 价格、API 文档明确给出的 Service Endpoint，以及 model Schema 可选值和当前目录精确交集内的模型级 Route。参数/输入输出 Schema、能力与额度仍保留在 Review 或并行旧候选。
- ModelScope/第三方市场模型价格已由旧采集器排除，不进入本 Provider IR。

本命令只读取正式数据并写入本报告，不修改 `data/providers/`、`data/collector/` 或采集生命周期文件。
