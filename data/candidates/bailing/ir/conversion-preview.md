# 蚂蚁百灵 IR 字段投影预览

- 转换状态：待核对；不会写入正式数据
- IR 候选指纹：sha256:3490d95cb1cbf46d24ee6d7263f1aa64f16dbcf9b0396299b5714ce9ba7de0b2
- 不依赖当前 Provider 文件的投影指纹：sha256:9ee0af4e3ea1455384f7b54ce7153a0c5e43971c4d65355f6b882719b6a68342
- 观察时间：2026-12-16T10:34:45.855Z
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
| 更新 | /data_version | <code>"source"</code> | <code>"2026-12-16T10:34:45.855Z"</code>  | 未关联本轮字段证据 |
| 新增 | /evidence | — | <code>[<br>  {<br>    "id": "ir-evidence-272d92ff995d",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/name",<br>    "locator": "head &gt; meta[name=\"description\"&#124;\"keywords\"]",<br>    "assertion": "蚂蚁百灵官方模型文档的页面描述和关键词明确标识产品名称。"<br>  },<br>  {<br>    "id": "ir-evidence-596af3001c27",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/aliases",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "官方开发者文档导航使用 Ant Ling 品牌标识。"<br>  },<br>  {<br>    "id": "ir-evidence-1d5e16713d74",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/kind",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "Provider 官方开发者文档以 Ant Ling 品牌发布模型目录。"<br>  },<br>  {<br>    "id": "ir-evidence-2ede4041f2a4",<br>    "source_ref": "bailing-api-overview",<br>    "field": "/provider/kind",<br>    "locator": "API 文档页",<br>    "assertion": "该官方 API 文档属于同一 Ant Ling 开发者站点。"<br>  },<br>  {<br>    "id": "ir-evidence-a6cee7b9dfc6",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源登记的市场为 cn。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a62342c4e3",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/name",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源明确登记为中国市场；该名称用于展示对应市场线路。"<br>  },<br>  {<br>    "id": "ir-evidence-527bf7a825d8",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/id",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-25c61684b9c0",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/base_url",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a667c6db32",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/api_region",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-78cce73debcd",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/documentation",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-7192583cdf8d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/id",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-a77b3ecb321c",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/base_url",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-cd5bbdfc2564",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/api_region",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-483f97606f0d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/documentation",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-672e977de5e2",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-1fdb87026a1c",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-b6fbafb630a1",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-9016331d5cd8",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-c1a901194185",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-76b557efae0e",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-c0a87825d823",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-2d857955f629",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  }<br>]</code>  | 未关联本轮字段证据 |
| 更新 | /generated_at | <code>"1970-01-01T00:00:00.000Z"</code> | <code>"2026-12-16T10:34:45.855Z"</code>  | 未关联本轮字段证据 |
| 新增 | /plans | — | <code>[]</code>  | 未关联本轮字段证据 |
| 新增 | /provider/sources | — | <code>[<br>  "bailing-models",<br>  "bailing-api-overview",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic",<br>  "bailing-api-asr",<br>  "bailing-api-tts",<br>  "bailing-current-models",<br>  "bailing-pricing",<br>  "bailing-faq",<br>  "bailing-structured-output",<br>  "bailing-multimodal-api",<br>  "bailing-billing-upgrade"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.0-tiny/evidence_refs | — | <code>[<br>  "ir-evidence-672e977de5e2"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.1-flash/evidence_refs | — | <code>[<br>  "ir-evidence-b6fbafb630a1"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-air/evidence_refs | — | <code>[<br>  "ir-evidence-c1a901194185"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-flash/evidence_refs | — | <code>[<br>  "ir-evidence-c0a87825d823"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/sources | — | <code>[<br>  "bailing-current-models",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /sources | — | <code>[<br>  {<br>    "id": "bailing-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/",<br>    "retrieved_at": "2026-12-16T10:34:37.709Z",<br>    "content_hash": "sha256:2ab39ad500a20b11c123656111459730de337f76c1e71edfd3e56f15ff316a31",<br>    "locator": "蚂蚁百灵 模型家族与选型目录"<br>  },<br>  {<br>    "id": "bailing-api-overview",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/",<br>    "retrieved_at": "2026-12-16T10:34:37.864Z",<br>    "content_hash": "sha256:2ed06b45595e18b62ec998a3e9aaf4f1d5ad248b0450d1a8aab97656758f9c4f",<br>    "locator": "蚂蚁百灵 API 概述与 API 模型说明"<br>  },<br>  {<br>    "id": "bailing-api-openai",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai",<br>    "retrieved_at": "2026-12-16T10:34:39.390Z",<br>    "content_hash": "sha256:66f0235a5458a7b2a8777bb4ab514b3f791cb17fa24816a4b87e47c90cd00a9f",<br>    "locator": "蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route"<br>  },<br>  {<br>    "id": "bailing-api-anthropic",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/",<br>    "retrieved_at": "2026-12-16T10:34:39.375Z",<br>    "content_hash": "sha256:90f8b78e2a4e49a2ebbcd7b3a835a34a7e32aa5c23dbb70788a733f635f8e331",<br>    "locator": "蚂蚁百灵 Anthropic 兼容接口与 Messages Route"<br>  },<br>  {<br>    "id": "bailing-api-asr",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr",<br>    "retrieved_at": "2026-12-16T10:34:40.979Z",<br>    "content_hash": "sha256:3203067a33071d07e370485f66455f167e8e18a9420c88dd84e1e02fe7e8442a",<br>    "locator": "蚂蚁百灵 语音识别 API Route"<br>  },<br>  {<br>    "id": "bailing-api-tts",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/",<br>    "retrieved_at": "2026-12-16T10:34:40.984Z",<br>    "content_hash": "sha256:2385365db1ebe9f009b2d69805f359d9ad30d26b204621ebead6744e661eda04",<br>    "locator": "蚂蚁百灵 语音合成 API Route"<br>  },<br>  {<br>    "id": "bailing-current-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/deprecation/",<br>    "retrieved_at": "2026-12-16T10:34:42.562Z",<br>    "content_hash": "sha256:d8bf026fc58a1716e1acb7c784f6a047cb998a6efa0ee613612ec12da381272f",<br>    "locator": "蚂蚁百灵 当前可用模型与下架说明"<br>  },<br>  {<br>    "id": "bailing-pricing",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/price/",<br>    "retrieved_at": "2026-12-16T10:34:42.473Z",<br>    "content_hash": "sha256:3024d16e19b4469c320d811712d422246f7d00bcd1ff81e6a6f4c302f6c95757",<br>    "locator": "蚂蚁百灵 官方按量定价"<br>  },<br>  {<br>    "id": "bailing-faq",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/faq/",<br>    "retrieved_at": "2026-12-16T10:34:44.120Z",<br>    "content_hash": "sha256:998cfd1a40624b1dda31edf5962e76e41af459c925a7f66cc121346b51bf6546",<br>    "locator": "蚂蚁百灵 API 支持模型与计费 FAQ"<br>  },<br>  {<br>    "id": "bailing-structured-output",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/",<br>    "retrieved_at": "2026-12-16T10:34:44.334Z",<br>    "content_hash": "sha256:47f4e93d0cb85eceef312de795ae846ebce74cdd58a0d4248dd15bec0da496ee",<br>    "locator": "蚂蚁百灵 结构化输出 API 能力"<br>  },<br>  {<br>    "id": "bailing-multimodal-api",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/",<br>    "retrieved_at": "2026-12-16T10:34:45.855Z",<br>    "content_hash": "sha256:335cd494398b05f896871b1cb71a66446ace954979e66f6ba2bb10f5b8ff526f",<br>    "locator": "蚂蚁百灵 多模态 API 接入能力"<br>  },<br>  {<br>    "id": "bailing-billing-upgrade",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",<br>    "retrieved_at": "2026-12-16T10:34:45.022Z",<br>    "content_hash": "sha256:c4e53ea7698851e2d246e78019e59b8213c99ec7b75a6d75f66c31ed86cf678f",<br>    "locator": "蚂蚁百灵 计量计费服务升级与额度说明"<br>  }<br>]</code>  | 未关联本轮字段证据 |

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
- 来源 bailing-api-overview 保留原始文档观察：0 个表格、0 条结构化记录、10 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-openai 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-anthropic 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-asr 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-tts 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-current-models 保留原始文档观察：0 个表格、0 条结构化记录、16 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-pricing 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-faq 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-structured-output 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-multimodal-api 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-billing-upgrade 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 当前供应 IR 映射官方“当前可用模型”清单、原厂人民币 Token 价格、API 文档明确给出的 Service Endpoint，以及 model Schema 可选值和当前目录精确交集内的模型级 Route。参数/输入输出 Schema、能力与额度仍保留在 Review 或并行旧候选。
- ModelScope/第三方市场模型价格已由旧采集器排除，不进入本 Provider IR。

本命令只读取正式数据并写入本报告，不修改 `data/providers/`、`data/collector/` 或采集生命周期文件。
