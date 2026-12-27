# 蚂蚁百灵 IR 字段投影预览

- 转换状态：待核对；不会写入正式数据
- IR 候选指纹：sha256:d0e3df76cd1101d5af41f49bf23f180fb6300f6d608adc8d56da697540400709
- 不依赖当前 Provider 文件的投影指纹：sha256:10d2ae14cb3844df3e0bb0f4dc674acf1eab09b4ce90c798cdf4ee7edb8f327a
- 观察时间：2026-12-26T11:17:40.482Z
- IR Offering：5
- 精确 ID 自动关联：0
- 唯一斜杠后缀自动关联：0
- 唯一名称自动关联：0
- 保留既有关联：5
- 歧义或未匹配：0

## 语义变更摘要

- 没有检测到价格规则层面的业务变化。

## 字段变更预览

| 变化 | 字段路径 | 旧值 | IR 投影值 | 字段证据定位 |
|---|---|---|---|---|
| 更新 | /data_version | <code>"source"</code> | <code>"2026-12-26T11:17:40.482Z"</code>  | 未关联本轮字段证据 |
| 新增 | /evidence | — | <code>[<br>  {<br>    "id": "ir-evidence-272d92ff995d",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/name",<br>    "locator": "head &gt; meta[name=\"description\"&#124;\"keywords\"]",<br>    "assertion": "蚂蚁百灵官方模型文档的页面描述和关键词明确标识产品名称。"<br>  },<br>  {<br>    "id": "ir-evidence-596af3001c27",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/aliases",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "官方开发者文档导航使用 Ant Ling 品牌标识。"<br>  },<br>  {<br>    "id": "ir-evidence-1d5e16713d74",<br>    "source_ref": "bailing-models",<br>    "field": "/provider/kind",<br>    "locator": "header img[alt=\"Ant Ling\"]",<br>    "assertion": "Provider 官方开发者文档以 Ant Ling 品牌发布模型目录。"<br>  },<br>  {<br>    "id": "ir-evidence-2ede4041f2a4",<br>    "source_ref": "bailing-api-overview",<br>    "field": "/provider/kind",<br>    "locator": "API 文档页",<br>    "assertion": "该官方 API 文档属于同一 Ant Ling 开发者站点。"<br>  },<br>  {<br>    "id": "ir-evidence-a6cee7b9dfc6",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源登记的市场为 cn。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a62342c4e3",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/name",<br>    "locator": "#当前可用模型",<br>    "assertion": "来源明确登记为中国市场；该名称用于展示对应市场线路。"<br>  },<br>  {<br>    "id": "ir-evidence-527bf7a825d8",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/id",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-25c61684b9c0",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/base_url",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-f6a667c6db32",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/api_region",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-78cce73debcd",<br>    "source_ref": "bailing-api-openai",<br>    "field": "/services/cn/endpoints/0/documentation",<br>    "locator": "POST /v1/chat/completions",<br>    "assertion": "官方 API 文档示例明确给出 OpenAI Chat Completions 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-7192583cdf8d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/id",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-a77b3ecb321c",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/base_url",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-cd5bbdfc2564",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/api_region",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "该文档属于蚂蚁百灵中国市场 API。"<br>  },<br>  {<br>    "id": "ir-evidence-483f97606f0d",<br>    "source_ref": "bailing-api-anthropic",<br>    "field": "/services/cn/endpoints/1/documentation",<br>    "locator": "POST /anthropic/v1/messages",<br>    "assertion": "官方 API 文档示例明确给出 Anthropic Messages 请求地址；Base URL 按该地址的协议前缀登记。"<br>  },<br>  {<br>    "id": "ir-evidence-672e977de5e2",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-1fdb87026a1c",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/0/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-b6fbafb630a1",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-9016331d5cd8",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/1/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-e3e886f8f9d6",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/1/pricing/0/pricing/0/currency",<br>    "locator": "#模型定价",<br>    "assertion": "官方价格页声明所有价格均以人民币（RMB）计价。"<br>  },<br>  {<br>    "id": "ir-evidence-83c1779a52bd",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/1/pricing/0/pricing/0/rates",<br>    "locator": "#模型定价/table/1/row/5",<br>    "assertion": "官方人民币价格表列出 Ling-3.1-flash 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-e92bc167fcf4",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/1/pricing/0/pricing/0/evidence/0",<br>    "locator": "#模型定价/table/1/row/5",<br>    "assertion": "官方人民币价格表列出 Ling-3.1-flash 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-c1a901194185",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-76b557efae0e",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/2/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-6c7be433463f",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/2/pricing/0/pricing/0/currency",<br>    "locator": "#模型定价",<br>    "assertion": "官方价格页声明所有价格均以人民币（RMB）计价。"<br>  },<br>  {<br>    "id": "ir-evidence-8c6052413510",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/2/pricing/0/pricing/0/rates",<br>    "locator": "#模型定价/table/1/row/4",<br>    "assertion": "官方人民币价格表列出 Ling-3.2-air 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-ab0d02246058",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/2/pricing/0/pricing/0/evidence/0",<br>    "locator": "#模型定价/table/1/row/4",<br>    "assertion": "官方人民币价格表列出 Ling-3.2-air 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-c0a87825d823",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-2d857955f629",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/3/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-25f48c7ac12e",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/3/pricing/0/pricing/0/currency",<br>    "locator": "#模型定价",<br>    "assertion": "官方价格页声明所有价格均以人民币（RMB）计价。"<br>  },<br>  {<br>    "id": "ir-evidence-15273f0aeaf5",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/3/pricing/0/pricing/0/rates",<br>    "locator": "#模型定价/table/1/row/3",<br>    "assertion": "官方人民币价格表列出 Ling-3.2-flash 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-3c9e4dc74edc",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/3/pricing/0/pricing/0/evidence/0",<br>    "locator": "#模型定价/table/1/row/3",<br>    "assertion": "官方人民币价格表列出 Ling-3.2-flash 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-35298ba1fcda",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/4/id",<br>    "locator": "#当前可用模型",<br>    "assertion": "官方当前可用模型清单明确列出该 API 型号。"<br>  },<br>  {<br>    "id": "ir-evidence-336a102ffceb",<br>    "source_ref": "bailing-current-models",<br>    "field": "/services/cn/offerings/4/service_id",<br>    "locator": "#当前可用模型",<br>    "assertion": "该型号列于中国市场 API 当前可用清单。"<br>  },<br>  {<br>    "id": "ir-evidence-8f1228c9efa2",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/4/pricing/0/pricing/0/currency",<br>    "locator": "#模型定价",<br>    "assertion": "官方价格页声明所有价格均以人民币（RMB）计价。"<br>  },<br>  {<br>    "id": "ir-evidence-ec1e6d65f334",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/4/pricing/0/pricing/0/rates",<br>    "locator": "#模型定价/table/1/row/2",<br>    "assertion": "官方人民币价格表列出 Ling-3.3-flash 的当前报价；删除线原价不作为现行价格。"<br>  },<br>  {<br>    "id": "ir-evidence-7c6abb155f19",<br>    "source_ref": "bailing-pricing",<br>    "field": "/services/cn/offerings/4/pricing/0/pricing/0/evidence/0",<br>    "locator": "#模型定价/table/1/row/2",<br>    "assertion": "官方人民币价格表列出 Ling-3.3-flash 的当前报价；删除线原价不作为现行价格。"<br>  }<br>]</code>  | 未关联本轮字段证据 |
| 更新 | /generated_at | <code>"1970-01-01T00:00:00.000Z"</code> | <code>"2026-12-26T11:17:40.482Z"</code>  | 未关联本轮字段证据 |
| 新增 | /plans | — | <code>[]</code>  | 未关联本轮字段证据 |
| 新增 | /provider/sources | — | <code>[<br>  "bailing-models",<br>  "bailing-api-overview",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic",<br>  "bailing-api-asr",<br>  "bailing-api-tts",<br>  "bailing-current-models",<br>  "bailing-pricing",<br>  "bailing-faq",<br>  "bailing-structured-output",<br>  "bailing-multimodal-api",<br>  "bailing-billing-upgrade"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.0-tiny/evidence_refs | — | <code>[<br>  "ir-evidence-672e977de5e2"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.1-flash/evidence_refs | — | <code>[<br>  "ir-evidence-b6fbafb630a1"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.1-flash/pricing/0/evidence_refs | — | <code>[<br>  "ir-evidence-e92bc167fcf4"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-air/evidence_refs | — | <code>[<br>  "ir-evidence-c1a901194185"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-air/pricing/0/evidence_refs | — | <code>[<br>  "ir-evidence-ab0d02246058"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-flash/evidence_refs | — | <code>[<br>  "ir-evidence-c0a87825d823"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.2-flash/pricing/0/evidence_refs | — | <code>[<br>  "ir-evidence-3c9e4dc74edc"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.3-flash/evidence_refs | — | <code>[<br>  "ir-evidence-35298ba1fcda"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/offerings/Ling-3.3-flash/pricing/0/evidence_refs | — | <code>[<br>  "ir-evidence-7c6abb155f19"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /services/cn/sources | — | <code>[<br>  "bailing-current-models",<br>  "bailing-api-openai",<br>  "bailing-api-anthropic",<br>  "bailing-pricing"<br>]</code>  | 未关联本轮字段证据 |
| 新增 | /sources | — | <code>[<br>  {<br>    "id": "bailing-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/",<br>    "retrieved_at": "2026-12-26T11:17:33.297Z",<br>    "content_hash": "sha256:367215ddb10585ddc85fbca29be398dc0a1eeac8e79d55fb93bbb2d2add18756",<br>    "locator": "蚂蚁百灵 模型家族与选型目录"<br>  },<br>  {<br>    "id": "bailing-api-overview",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/",<br>    "retrieved_at": "2026-12-26T11:17:31.867Z",<br>    "content_hash": "sha256:859049d01010d7467a86da7623f7162cf4edccb9abc620c180ae81b2a76fad2a",<br>    "locator": "蚂蚁百灵 API 概述与 API 模型说明"<br>  },<br>  {<br>    "id": "bailing-api-openai",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai",<br>    "retrieved_at": "2026-12-26T11:17:34.701Z",<br>    "content_hash": "sha256:2bfb0aa98378290c51583f9ed7f6feacec9142419b1b35e9a04ae0211fcdf42e",<br>    "locator": "蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route"<br>  },<br>  {<br>    "id": "bailing-api-anthropic",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/",<br>    "retrieved_at": "2026-12-26T11:17:33.721Z",<br>    "content_hash": "sha256:5bdb7c0c9273d514579d410cb08ab78e8ea2f832d8efde3d4261080a029caaba",<br>    "locator": "蚂蚁百灵 Anthropic 兼容接口与 Messages Route"<br>  },<br>  {<br>    "id": "bailing-api-asr",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr",<br>    "retrieved_at": "2026-12-26T11:17:36.140Z",<br>    "content_hash": "sha256:a9f4d112c66451539c00195d7a6dd52153e3aaf5fec8f1adbb42ae07ba4ac800",<br>    "locator": "蚂蚁百灵 语音识别 API Route"<br>  },<br>  {<br>    "id": "bailing-api-tts",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/",<br>    "retrieved_at": "2026-12-26T11:17:35.942Z",<br>    "content_hash": "sha256:4a63ed31a2fb754efeae7ca0f9735f17d994a679e13f5e4d42c3611f3c8f124f",<br>    "locator": "蚂蚁百灵 语音合成 API Route"<br>  },<br>  {<br>    "id": "bailing-current-models",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/deprecation/",<br>    "retrieved_at": "2026-12-26T11:17:37.668Z",<br>    "content_hash": "sha256:c404180b0371f2c427b99aa1e6cd069855721741cca37a648aa7a7d3ac1531d7",<br>    "locator": "蚂蚁百灵 当前可用模型与下架说明"<br>  },<br>  {<br>    "id": "bailing-pricing",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/models/price/",<br>    "retrieved_at": "2026-12-26T11:17:37.313Z",<br>    "content_hash": "sha256:9a861ab6ceef825147ffaed64faf930c5b2f151b1496ddc1eeeb9984777dc5f4",<br>    "locator": "蚂蚁百灵 官方按量定价"<br>  },<br>  {<br>    "id": "bailing-faq",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/faq/",<br>    "retrieved_at": "2026-12-26T11:17:38.901Z",<br>    "content_hash": "sha256:3791a3b475cd546fca994d416f7bc39c09de6ba10bd859744e5bf6c36f3a66dd",<br>    "locator": "蚂蚁百灵 API 支持模型与计费 FAQ"<br>  },<br>  {<br>    "id": "bailing-structured-output",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/",<br>    "retrieved_at": "2026-12-26T11:17:39.035Z",<br>    "content_hash": "sha256:baeb537cbc4e30380c1ca826d6f09ba2cb5fee2a807a1a1fdf57a3dfa163d7fb",<br>    "locator": "蚂蚁百灵 结构化输出 API 能力"<br>  },<br>  {<br>    "id": "bailing-multimodal-api",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/",<br>    "retrieved_at": "2026-12-26T11:17:40.482Z",<br>    "content_hash": "sha256:8653acef721fab089c6b1ac6f16476ec88666666a78dc80c9bd67cab9e8ea4df",<br>    "locator": "蚂蚁百灵 多模态 API 接入能力"<br>  },<br>  {<br>    "id": "bailing-billing-upgrade",<br>    "kind": "official_doc",<br>    "url": "https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/",<br>    "retrieved_at": "2026-12-26T11:17:39.441Z",<br>    "content_hash": "sha256:7431a0f1541273aac954249fedff95fafaf560d751ec5f4f10d66a66b9f06856",<br>    "locator": "蚂蚁百灵 计量计费服务升级与额度说明"<br>  }<br>]</code>  | 未关联本轮字段证据 |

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
| 蚂蚁百灵 官方按量定价 (bailing-pricing) | pricing | cn | complete | 4 | Offering PriceFact records | 仅解析官方原厂人民币价格表的当前报价，删除线原价和第三方市场表不进入 IR。 |
| 蚂蚁百灵 API 支持模型与计费 FAQ (bailing-faq) | documentation | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 结构化输出 API 能力 (bailing-structured-output) | capability | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 多模态 API 接入能力 (bailing-multimodal-api) | capability | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| 蚂蚁百灵 计量计费服务升级与额度说明 (bailing-billing-upgrade) | pricing | cn | not_parsed | — | — | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |

## 身份关联核对

| Service / Provider Model ID | Model ID | 命中方式 | 说明 |
|---|---|---|---|
| cn/Ling-3.0-tiny | antgroup/ling-3-0-tiny | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-tiny」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.1-flash | antgroup/ling-3-1-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-1-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.2-air | antgroup/ling-3-2-air | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-2-air」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.2-flash | antgroup/ling-3-2-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-2-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |
| cn/Ling-3.3-flash | antgroup/ling-3-3-flash | preserved_existing | 沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-3-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。 |

## 阻止自动写入的项目

- 无。

## 采集评审备注

- cn/Ling-3.0-tiny → antgroup/ling-3-0-tiny（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-0-tiny」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.0-tiny 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.1-flash → antgroup/ling-3-1-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-1-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.1-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.2-air → antgroup/ling-3-2-air（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-2-air」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.2-air 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.2-flash → antgroup/ling-3-2-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-2-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.2-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- cn/Ling-3.3-flash → antgroup/ling-3-3-flash（preserved_existing）：沿用上一版 Provider 数据中已登记的规范 Model 关联「antgroup/ling-3-3-flash」；该 Model 仍存在于当前注册表，因此本次未覆盖既有关联。
- cn/Ling-3.3-flash 供应观察 listed_current，不代表账号资格或实际调用状态。
- 来源 bailing-models 的 model_catalog 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-overview 的 api 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-openai 的 api 覆盖为 partial：已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-anthropic 的 api 覆盖为 partial：已按官方 model 可选值和当前清单的精确交集映射逐模型 Route；参数/输入输出 Schema 仍未完整映射。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-asr 的 api 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
- 来源 bailing-api-tts 的 api 覆盖为 not_parsed：原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。；投影仅用于差异审阅，按 coverage 合并时保留未采集字段。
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
- IR review bailing-coverage-07 (incomplete_coverage)：documentation 来源 bailing-faq 尚未映射为 IR 领域事实。
- IR review bailing-coverage-08 (incomplete_coverage)：capability 来源 bailing-structured-output 尚未映射为 IR 领域事实。
- IR review bailing-coverage-09 (incomplete_coverage)：capability 来源 bailing-multimodal-api 尚未映射为 IR 领域事实。
- IR review bailing-coverage-10 (incomplete_coverage)：pricing 来源 bailing-billing-upgrade 尚未映射为 IR 领域事实。
- IR review bailing-price-catalog-crosscheck (incomplete_coverage)：价格目录与当前 API 型号清单存在差异；逐行核对未映射价格并保留来源证据。
- 来源 bailing-models 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-overview 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-openai 保留原始文档观察：0 个表格、0 条结构化记录、10 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-anthropic 保留原始文档观察：0 个表格、0 条结构化记录、10 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-asr 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-api-tts 保留原始文档观察：0 个表格、0 条结构化记录、9 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-current-models 保留原始文档观察：0 个表格、0 条结构化记录、18 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-pricing 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-faq 保留原始文档观察：0 个表格、0 条结构化记录、8 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-structured-output 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-multimodal-api 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 来源 bailing-billing-upgrade 保留原始文档观察：0 个表格、0 条结构化记录、7 个模型 ID 提及；此观察不自动等同已投影事实。
- 当前供应 IR 映射官方“当前可用模型”清单、原厂人民币 Token 价格、API 文档明确给出的 Service Endpoint，以及 model Schema 可选值和当前目录精确交集内的模型级 Route。参数/输入输出 Schema、能力与额度仍保留在 Review 或并行旧候选。
- ModelScope/第三方市场模型价格已由旧采集器排除，不进入本 Provider IR。

本命令只读取正式数据并写入本报告，不修改 `data/providers/`、`data/collector/` 或采集生命周期文件。
