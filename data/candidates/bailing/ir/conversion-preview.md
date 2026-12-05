# 蚂蚁百灵 IR 字段投影预览

- 转换状态：待核对；不会写入正式数据
- IR 候选指纹：sha256:463f978008184cc7e2f2a421a5dd6f2b8c0bc1fcdd5ceac9666c6379ff904503
- 不依赖当前 Provider 文件的投影指纹：sha256:cd2bf72e82b8a3c4b6e46bb437016b075d5626c42a29f3716fb10736b9c82607
- 观察时间：2026-12-01T13:01:19.153Z
- IR Offering：5
- 精确 ID 自动关联：0
- 唯一斜杠后缀自动关联：0
- 唯一名称自动关联：0
- 保留既有关联：4
- 歧义或未匹配：1

## 语义变更摘要

- 没有检测到价格规则层面的业务变化。

## 字段变更预览

| 变化 | 字段路径 | 旧值 | IR 投影值 | 字段证据定位 |
|---|---|---|---|---|
| 更新 | /data_version | <code>"source"</code> | <code>"2026-12-01T13:01:19.153Z"</code>  | 未关联本轮字段证据 |
| 新增 | /evidence | — | <code>[<br>  {<br>    "id": "ir-evidence-272d92ff995d",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/name",<br>    "locator": "head &gt; meta[name=\"description\"&#124;\"keywords\"]",<br>    "assertion": "蚂蚁百灵官方模型文档的页面描述和关键词明确标识产品名称。"<br>  },<br>  {<br>    "id": "ir-evidence-596af3001c27",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/aliases",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "官方开发者文档导航使用 Ant Ling 品牌标识。"<br>  },<br>  {<br>    "id": "ir-evidence-1d5e16713d74",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/kind",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "Provider 官方开发者文档以 Ant Ling 品牌发布模型目录。"<br>  },<br>  {<br>    "id": "ir-evidence-2ede4041f2a4",<br>    "source_ref": "bailing-api-overview",<br>    "field": "/provider/kind",<br>    "locator": "API 文档页",<br>    "assertion": "该官方 API 文档属于同一 Ant Ling 开发者站点。"<br>  },<br>  {<br>    "id": "ir-evidence-a6cee7b9dfc6",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源登记的市场为 cn。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a62342c4e3",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/name",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源明确登记为中国市场；该名称用于展示对应市场线路。"<br>  },<br>  {<br>    "id": "ir-evidence-527bf7a825d8",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/id",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-25c61684b9c0",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/base_url",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a667c6db32",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/api_region",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-78cce73debcd",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/documentation",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-7192583cdf8d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/id",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-a77b3ecb321c",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/base_url",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-cd5bbdfc2564",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/api_region",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-483f97606f0d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/documentation",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-672e977de5e2",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-1fdb87026a1c",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-b6fbafb630a1",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-9016331d5cd8",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-c1a901194185",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-76b557efae0e",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-c0a87825d823",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-2d857955f629",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-35298ba1fcda",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/4/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-336a102ffceb",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/4/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  }<br>]</code>  | 未关联本轮字段证据 |
| 更新 | /generated_at | <code>"1970-01-01T00:00:00.000Z"</code> | <code>"2026-12-01T13:01:19.153Z"</code>  | 未关联本轮字段证据 |
| 新增 | /plans | — | <code>[]</code>  | 未关联本轮字段证据 |
| 新增 | /provider/sources | — | <code>[<br>  "bailing-models",<br>  "bailing-api-overview",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic",<br>  "bailing-api-asr",<br>  "bailing-api-tts",<br>  "bailing-current-models",<br>  "bailing-pricing",<br>  "bailing-faq",<br>  "bailing-structured-output",<br>  "bailing-multimodal-api",<br>  "bailing-billing-upgrade"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.0-flash/evidence_refs | — | <code>[<br>  "ir-evidence-672e977de5e2"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.0-flash-VL/evidence_refs | — | <code>[<br>  "ir-evidence-b6fbafb630a1"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.0-tiny/evidence_refs | — | <code>[<br>  "ir-evidence-c1a901194185"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.1-flash/evidence_refs | — | <code>[<br>  "ir-evidence-c0a87825d823"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-flash | — | <code>{<br>  "id": "Ling-3.2-flash",<br>  "service_id": "cn",<br>  "model_ref": null,<br>  "status": "active",<br>  "evidence_refs": [<br>    "ir-evidence-35298ba1fcda"<br>  ]<br>}</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/sources | — | <code>[<br>  "bailing-current-models",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /sources | — | <code>[<br>  {<br>    "id": "bailing-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/",<br>    "retrieved_at": "2026-12-01T13:01:10.197Z",<br>    "content_hash": "sha256:0185cf757a27aefd7cd1e75dc2d190bbb88f7411c171762590b197d8de016dc4",<br>    "locator": "蚂蚁百灵 模型家族与选型目录"<br>  },<br>  {<br>    "id": "bailing-api-overview",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/",<br>    "retrieved_at": "2026-12-01T13:01:10.357Z",<br>    "content_hash": "sha256:5a6a89dc8b5b9c2b9d525acd9fd89e0dea6d82c50288ecb2c956199ad83d97a1",<br>    "locator": "蚂蚁百灵 API 概述与 API 模型说明"<br>  },<br>  {<br>    "id": "bailing-api-openai",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai",<br>    "retrieved_at": "2026-12-01T13:01:11.754Z",<br>    "content_hash": "sha256:756913fd46938832d62ddfe58072417210e4c7283353ae53d15f53bfbb8194ec",<br>    "locator": "蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route"<br>  },<br>  {<br>    "id": "bailing-api-anthropic",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/",<br>    "retrieved_at": "2026-12-01T13:01:12.102Z",<br>    "content_hash": "sha256:4a7245e04321da7502c893458e573d148c11424cd1efbd7ce7540bbd30140c83",<br>    "locator": "蚂蚁百灵 Anthropic 兼容接口与 Messages Route"<br>  },<br>  {<br>    "id": "bailing-api-asr",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr",<br>    "retrieved_at": "2026-12-01T13:01:13.765Z",<br>    "content_hash": "sha256:04309fcf49ba261193787e58b8067685bfcafce4be3186017a584ed0c5abe171",<br>    "locator": "蚂蚁百灵 语音识别 API Route"<br>  },<br>  {<br>    "id": "bailing-api-tts",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/",<br>    "retrieved_at": "2026-12-01T13:01:13.961Z",<br>    "content_hash": "sha256:bb5689d1c432ee239ad6ff5f58785933e9204db74b75ad0254ed92e24649f7f9",<br>    "locator": "蚂蚁百灵 语音合成 API Route"<br>  },<br>  {<br>    "id": "bailing-current-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/deprecation/",<br>    "retrieved_at": "2026-12-01T13:01:15.588Z",<br>    "content_hash": "sha256:eff38713ce2aea3150596a9f9c391516d034b596ad6e72ea73574f603ded201b",<br>    "locator": "蚂蚁百灵 当前可用模型与下架说明"<br>  },<br>  {<br>    "id": "bailing-pricing",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/price/",<br>    "retrieved_at": "2026-12-01T13:01:15.210Z",<br>    "content_hash": "sha256:0dc41ddb0febc0e20c162807ce0acdc6998a6bc1cdaf60574033a98f1e6dba34",<br>    "locator": "蚂蚁百灵 官方按量定价"<br>  },<br>  {<br>    "id": "bailing-faq",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/faq/",<br>    "retrieved_at": "2026-12-01T13:01:17.127Z",<br>    "content_hash": "sha256:0bbabfc55a3c8a431b8c2fd886c4eb6e23fdeb1814f8215772e65a5d469ac5c6",<br>    "locator": "蚂蚁百灵 API 支持模型与计费 FAQ"<br>  },<br>  {<br>    "id": "bailing-structured-output",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/",<br>    "retrieved_at": "2026-12-01T13:01:17.551Z",<br>    "content_hash": "sha256:924e39c57b17b97f2e2ae19d6b232f51d34b70c0ccf1ee15d8a79cb372ebad02",<br>    "locator": "蚂蚁百灵 结构化输出 API 能力"<br>  },<br>  {<br>    "id": "bailing-multimodal-api",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/",<br>    "retrieved_at": "2026-12-01T13:01:19.153Z",<br>    "content_hash": "sha256:b4b3cb6e0e1a07c40fa3bc828ec88d020daa32eeca2359890074cc0c10c87264",<br>    "locator": "蚂蚁百灵 多模态 API 接入能力"<br>  },<br>  {<br>    "id": "bailing-billing-upgrade",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",<br>    "retrieved_at": "2026-12-01T13:01:17.991Z",<br>    "content_hash": "sha256:09404b1e44889f19a545fdad01d512cbee77099893ccf472a59825d6ef240422",<br>    "locator": "蚂蚁百灵 计量计费服务升级与额度说明"<br>  }<br>]</code>  | 未关联本轮字段证据 |

## 来源覆盖

| 来源 | 数据域 | 市场 | 覆盖状态 | 记录数 | 说明 |
|---|---|---|---|---:|---|
| 蚂蚁百灵 模型家族与选型目录 (bailing-models) | model_catalog | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 API 概述与 API 模型说明 (bailing-api-overview) | api | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route (bailing-api-openai) | api | cn | partial | 5 | Route records | 已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。 |
| 蚂蚁百灵 Anthropic 兼容接口与 Messages Route (bailing-api-anthropic) | api | cn | partial | 5 | Route records | 已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。 |
| 蚂蚁百灵 语音识别 API Route (bailing-api-asr) | api | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 语音合成 API Route (bailing-api-tts) | api | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 当前可用模型与下架说明 (bailing-current-models) | model_catalog | cn | complete | 5 | unique current model IDs | 已解析官方“当前可用模型”清单；仅该来源范围可据以形成当前供应观察。 |
| 蚂蚁百灵 官方按量定价 (bailing-pricing) | pricing | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 API 支持模型与计费 FAQ (bailing-faq) | documentation | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 结构化输出 API 能力 (bailing-structured-output) | capability | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 多模态 API 接入能力 (bailing-multimodal-api) | capability | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 计量计费服务升级与额度说明 (bailing-billing-upgrade) | pricing | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |

## 身份关联核对

| Service / Provider Model ID | Model ID | 命中方式 | 说明 |
|---|---|---|---|
| cn/Ling-3.0-flash | antgroup/ling-3-0-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.0-flash-VL | antgroup/ling-3-0-flash-vl | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-flash-vl」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.0-tiny | antgroup/ling-3-0-tiny | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-tiny」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.1-flash | antgroup/ling-3-1-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-1-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.2-flash | — | unmatched | 未自动关联：Provider 调用 ID「Ling-3.2-flash」没有匹配的规范 Model，保持 model_ref 为 null。 |

## 阻止自动写入的项目

- /services/cn/offerings/4/model_ref 需要人工核对：未自动关联：Provider 调用 ID「Ling-3.2-flash」没有匹配的规范 Model，保持 model_ref 为 null。

## 采集评审备注

- cn/Ling-3.0-flash → antgroup/ling-3-0-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.0-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.0-flash-VL → antgroup/ling-3-0-flash-vl（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-flash-vl」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.0-flash-VL 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.0-tiny → antgroup/ling-3-0-tiny（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-tiny」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.0-tiny 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.1-flash → antgroup/ling-3-1-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-1-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.1-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.2-flash → 未关联（unmatched）：未自动关联：Provider 调用 ID「Ling-3.2-flash」没有匹配的规范 Model，保持 model_ref 为 null。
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
- 来源 bailing-models 保留原始文档观察：0 个表格、0 条结构化记录、4 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-overview 保留原始文档观察：0 个表格、0 条结构化记录、10 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-openai 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-anthropic 保留原始文档观察：0 个表格、0 条结构化记录、10 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-asr 保留原始文档观察：0 个表格、0 条结构化记录、5 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-tts 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-current-models 保留原始文档观察：0 个表格、0 条结构化记录、14 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-pricing 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-faq 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-structured-output 保留原始文档观察：0 个表格、0 条结构化记录、6 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-multimodal-api 保留原始文档观察：0 个表格、0 条结构化记录、5 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-billing-upgrade 保留原始文档观察：0 个表格、0 条结构化记录、4 个模型 ID 提及；此观察不自动等同已投影事实。
- 当前供应 IR 映射官方“当前可用模型”清单、原厂人民币 Token 价格、API 文档明确给出的 Service Endpoint，以及 model Schema 可选值和当前目录精确交集内的模型级 Route。参数/输入输出 Schema、能力与额度仍保留在 Review 或并行旧候选。
- ModelScope/第三方市场模型价格已由旧采集器排除，不进入本 Provider IR。

本命令只读取正式数据并写入本报告，不修改 `data/providers/`、`data/collector/` 或采集生命周期文件。
