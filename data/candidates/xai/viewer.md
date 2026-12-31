# xai 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `xai` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-31T04:20:02.976Z |
| 前一候选指纹 | `sha256:a5f3ac363e9ea9189fce0894625b14fe15c32f4f6c608c2f6fb585176fa3d820` |
| 本次候选指纹 | `sha256:42910d6636e4125b16224beb0e3a16d8ed08a5907d60113d266e091974fb0f29` |
| 来源快照 | 26 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 23 项，更新 2 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / xai-chat-completions

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：* `min_p` (number &#124; null) — Min-p sampling: tokens whose probability is below \`min\_p\` times the probability of the most likely token are excluded from sampling. Disabled when unset. | 差异片段（新增；相同内容已省略）：* `min_p` (number &#124; null) — Min-p sampling: tokens whose probability is below \`min\_p\` times the probability of the most likely token are excluded from sampling. When a model has a default min\_p, requests that omit it or send a lower value are sampled at that default. Otherwise it is disabled when unset. |

#### 来源 / xai-responses

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：* `min_p` (number &#124; null) — Min-p sampling: tokens whose probability is below \`min\_p\` times the probability of the most likely token are excluded from sampling. Disabled when unset. | 差异片段（新增；相同内容已省略）：* `min_p` (number &#124; null) — Min-p sampling: tokens whose probability is below \`min\_p\` times the probability of the most likely token are excluded from sampling. When a model has a default min\_p, requests that omit it or send a lower value are sampled at that default. Otherwise it is disabled when unset. |

### 市场 / global

#### Capability / collection-management

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Capability / file-storage

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Capability / text-to-speech

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / grok-4.20-0309-non-reasoning

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.20-0309-non-reasoning › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.20-0309-non-reasoning › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.20-0309-reasoning

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.20-0309-reasoning › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.20-0309-reasoning › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.20-multi-agent-0309

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.20-multi-agent-0309 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.20-multi-agent-0309 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.3 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.3 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.5 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.5 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.6

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.6 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.6 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-4.7

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-4.7 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-4.7 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-voice-3.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-voice-3.0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 grok-voice-3.0 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / grok-voice-transcribe-2.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 grok-voice-transcribe-2.0 › capability ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `xai-subscription-pricing` · xAI X Subscription 套餐周期、价格与用量倍率 | https://docs.grok.com/x-subscription/pricing | 2026-12-31T04:20:01.360Z | 200 | `sha256:0377d3da92794580ae6c7744f9373c1d5a39a991993d3ea45f914e1dc4b204fe` |
| global | `xai-quickstart` · xAI Grok API Quickstart | https://docs.grok.com/developers/quickstart | 2026-12-31T04:20:01.356Z | 200 | `sha256:37dd9a23bc3ae7f851edd7a6f1dc09035d77b7b6cb8e44b2d3bc0d9410559fdb` |
| global | `xai-models` · xAI Grok 与多模态模型目录 | https://docs.grok.com/developers/models | 2026-12-31T04:20:01.572Z | 200 | `sha256:257db3a3d0de497652903de835b580a1c2edfdb8cac09001761b0a656a92db6c` |
| global | `xai-pricing` · xAI xAI API 模型与功能定价 | https://docs.grok.com/developers/pricing | 2026-12-31T04:20:01.572Z | 200 | `sha256:dcdf37168ff5381858f1dab431c92afe900b702e445460e3ab1d45ff2cfb352c` |
| global | `xai-models-api` · xAI Inference API 模型清单端点（调用需账号 API Key） | https://docs.grok.com/developers/rest-api-reference/inference/models | 2026-12-31T04:20:01.676Z | 200 | `sha256:74f3df09d4df7ff541a0efd5cd32b0de6a1080f1a054895223beedfd710bd4bc` |
| global | `xai-chat-completions` · xAI Chat Completions API 参考 | https://docs.grok.com/developers/rest-api-reference/inference/chat-completions | 2026-12-31T04:20:01.658Z | 200 | `sha256:b888aff1c1e89a499c1e30f1790595a8da2609f76684396faab5d3467e166b3b` |
| global | `xai-responses` · xAI Responses API 参考 | https://docs.grok.com/developers/rest-api-reference/inference/responses | 2026-12-31T04:20:01.737Z | 200 | `sha256:5f990883c17dbf5101e542b77913f25a64220100843ef26a28e98a78364ec813` |
| global | `xai-images-api` · xAI Images API 参考 | https://docs.grok.com/developers/rest-api-reference/inference/images | 2026-12-31T04:20:01.739Z | 200 | `sha256:75d315f737df982f6635897266d1126e52f8ae6634b6378d61a007eda2851a1d` |
| global | `xai-videos-api` · xAI Videos API 参考 | https://docs.grok.com/developers/rest-api-reference/inference/videos | 2026-12-31T04:20:01.799Z | 200 | `sha256:0412937efda96d53d7605addd1db24d6da5b2caa49737dc07f3564e71943c5c6` |
| global | `xai-batch-api` · xAI Batch API 文档 | https://docs.grok.com/developers/advanced-api-usage/batch-api | 2026-12-31T04:20:02.012Z | 200 | `sha256:be6c673825dfa146e5d30b73f7bd0685a9260fd2c2d01278a7ac1bd9feb2022b` |
| global | `xai-batches-api-reference` · xAI Batches REST API Schema | https://docs.grok.com/developers/rest-api-reference/inference/batches | 2026-12-31T04:20:02.109Z | 200 | `sha256:181bba257cfa8d363296fd8bcaa7dc1d6dc7686d243e827021f4c85dd95c4dfe` |
| global | `xai-files-api` · xAI Files API 管理文档 | https://docs.grok.com/developers/files/managing-files | 2026-12-31T04:20:02.129Z | 200 | `sha256:cf94e02f4c34bf576af41ca2c5aea67ff0be4a966c49355aa9039d7f599fd977` |
| global | `xai-collections-api` · xAI Collections 管理 API 参考 | https://docs.grok.com/developers/rest-api-reference/collections/collection | 2026-12-31T04:20:02.227Z | 200 | `sha256:a576ef893ed441cdc6ad53b661ea07df8725a9a8fda695a768fc903ddc174d66` |
| global | `xai-tools-overview` · xAI 服务端工具总览 | https://docs.grok.com/developers/tools/overview | 2026-12-31T04:20:02.193Z | 200 | `sha256:c0fa0d375e1bd2c50ed420f0540217b032f548d7392e026b735de6384d0df754` |
| global | `xai-web-search` · xAI Web Search 工具文档 | https://docs.grok.com/developers/tools/web-search | 2026-12-31T04:20:02.326Z | 200 | `sha256:5e7a98dd2613a01bfdaaa1a1723fe0fa78a1085820531afbafab6758a6652f67` |
| global | `xai-x-search` · xAI X Search 工具文档 | https://docs.grok.com/developers/tools/x-search | 2026-12-31T04:20:02.329Z | 200 | `sha256:d8a21160008391cd4a4e0bec9f9ea09c56e961b8caaf4ac63fdd5c57447f9e6c` |
| global | `xai-collections-search` · xAI Collections Search 工具与 Responses API 文件搜索 | https://docs.grok.com/developers/tools/collections-search | 2026-12-31T04:20:02.437Z | 200 | `sha256:b0ec1276432663e4e5bcc2977f040a96eab9ab2ba61b0d5b3719692b6877bed9` |
| global | `xai-code-execution` · xAI Code Execution 工具输入与处理说明 | https://docs.grok.com/developers/tools/code-execution | 2026-12-31T04:20:02.441Z | 200 | `sha256:dbd5e007c71146fce7aa32f51c2a38c2439a7003a939722c201839e37e3d5845` |
| global | `xai-tool-streaming-sync` · xAI 服务端工具调用输入与结果输出方式 | https://docs.grok.com/developers/tools/streaming-and-sync | 2026-12-31T04:20:02.529Z | 200 | `sha256:5799622d4bb385c439694a8ce16fabf75066c31da88ca036d5960ed0676d9229` |
| global | `xai-voice` · xAI Voice API 通用能力与价格说明 | https://docs.grok.com/developers/model-capabilities/audio/voice | 2026-12-31T04:20:02.508Z | 200 | `sha256:b1bf55036c3689fde54bdf31971fe41a0e9793d32361c6f0c09d382f60232801` |
| global | `xai-speech-to-speech` · xAI Speech-to-Speech WebSocket 协议与参数 | https://docs.grok.com/developers/model-capabilities/audio/speech-to-speech | 2026-12-31T04:20:02.693Z | 200 | `sha256:b30f9279d53633e603ca4b57d261fa234799392f990fdde1185a4f4f17c11ce4` |
| global | `xai-speech-to-text` · xAI Speech-to-Text 默认模型与接口 | https://docs.grok.com/developers/models/speech-to-text | 2026-12-31T04:20:02.590Z | 200 | `sha256:f9ce9aeb194f5d4d06e28c5fe891e2f9b1f0179222ab7285fd2ea5db8ef95fdc` |
| global | `xai-speech-to-text-guide` · xAI Speech-to-Text 请求、响应与参数 | https://docs.grok.com/developers/model-capabilities/audio/speech-to-text | 2026-12-31T04:20:02.761Z | 200 | `sha256:f04b2f2f7575b05d416c8a252ec496152d8bd0adf88496f51334b6bb40784e0c` |
| global | `xai-text-to-speech` · xAI Text-to-Speech 请求、响应与参数 | https://docs.grok.com/developers/model-capabilities/audio/text-to-speech | 2026-12-31T04:20:02.838Z | 200 | `sha256:f6bab0189ef24ffe7958f7ce9ed6f1818d83a4c30b9aaf13150ca8078121b01c` |
| global | `xai-regions` · xAI 区域端点与模型可用范围 | https://docs.grok.com/developers/advanced-api-usage/regions | 2026-12-31T04:20:02.976Z | 200 | `sha256:7617682590491b2fc0e758f96aa63da0cc3ac63fbda5c92a201af56131b1be8d` |
| global | `xai-imagine` · xAI Imagine API 图像与视频能力说明 | https://docs.grok.com/developers/model-capabilities/imagine | 2026-12-31T04:20:02.911Z | 200 | `sha256:a655272f51ee82a429ef54876c0728e3094d60c0443fef4d340c5712f4de1289` |

## xai 专属证据与核对说明

### xAI 官方通用资料采集候选

- 来源快照：26 份
- 文档观察：26 份；模型 ID 提及：100 条
- 已生成 Offering：9 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- Inference API `/v1/models` 返回认证 API Key 可见型号；本适配器不携带凭证请求该接口。
- 当前供应仅由官方当前定价表中的精确模型价格行证明；目录中的别名、旧型号和文案提及不自动等同于可计价供应。
- US regional endpoint 仅适用于官方明确列出的 grok-4.7 / grok-4.6；global 和 US 区域不合并费率。
- X Subscription 产品订阅与按量 API 费率分开；付费订阅中的 API access 不等于包含 API 调用额度。
- X Subscription 是账号产品订阅，并非 API 按量费率；不能把订阅用量倍率当成 API 价格倍率。
- 本轮未检出固定 Enterprise 价格；官方公开文档只列自助订阅及 Teams 席位价格。
- 本候选未请求需 API Key 的 Models API。
