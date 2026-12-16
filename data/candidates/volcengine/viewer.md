# volcengine 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `volcengine` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-16T10:35:52.717Z |
| 前一候选指纹 | `sha256:2961dc07dc45509bdac319d6174d1c5bceabc1f0ef352fb7d152f322f31b7dd9` |
| 本次候选指纹 | `sha256:192f42c4e7a475e9dacfcbfcfea172421c73963fb737e7c4e2bb2a6f3a93a7db` |
| 来源快照 | 13 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 27 项，更新 3 项，缺席待核实 26 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 完整记录 | 更新 | 列表（14 项）<details><summary>展开完整内容</summary><ul><li>source ref：volcengine-model-list<br>scope：model_catalog<br>市场（market）：cn<br>状态（status）：complete<br>note：官方模型目录明确列出的模型 ID 已映射为中国区 listed_current Offering；这不表示账号已开通或 API 调用成功。<br>record count：40<br>record unit：unique current model IDs</li><li>source ref：volcengine-model-pricing<br>scope：pricing<br>市场（market）：cn<br>状态（status）：partial<br>note：Token 在线常规、低优先级与批量价格已按官方价格表行映射，并保留峰谷时段、服务档位和计费模式；其他价格章节仍需映射或 Review。<br>record count：0<br>record unit：mapped PriceFact records</li><li>source ref：volcengine-model-billing<br>scope：pricing<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-chat-api<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-create-model-responses-api<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-messages-api<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-web-search<br>scope：documentation<br>市场（market）：cn<br>状态（status）：partial<br>note：官方联网搜索文档已解析并映射输入、输出；该来源仍按文档范围记录。</li><li>source ref：volcengine-web-search<br>scope：capability<br>市场（market）：cn<br>状态（status）：partial<br>note：联网搜索请求输入项和响应字段从官方示例解析；保留同一市场其他未覆盖能力。<br>record count：1<br>record unit：independent Capability records</li><li>source ref：volcengine-responses-api-migration<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-integrate-third-party-tools<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-coding-plan-overview<br>scope：plan<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-coding-plan-faq<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-agent-plan-overview<br>scope：plan<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-agent-plan-faq<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li></ul></details> | 列表（14 项）<details><summary>展开完整内容</summary><ul><li>source ref：volcengine-model-list<br>scope：model_catalog<br>市场（market）：cn<br>状态（status）：complete<br>note：官方模型目录明确列出的模型 ID 已映射为中国区 listed_current Offering；这不表示账号已开通或 API 调用成功。<br>record count：39<br>record unit：unique current model IDs</li><li>source ref：volcengine-model-pricing<br>scope：pricing<br>市场（market）：cn<br>状态（status）：partial<br>note：Token 在线常规、低优先级与批量价格已按官方价格表行映射，并保留峰谷时段、服务档位和计费模式；其他价格章节仍需映射或 Review。<br>record count：0<br>record unit：mapped PriceFact records</li><li>source ref：volcengine-model-billing<br>scope：pricing<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-chat-api<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-create-model-responses-api<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-messages-api<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-web-search<br>scope：documentation<br>市场（market）：cn<br>状态（status）：partial<br>note：官方联网搜索文档已解析并映射输入、输出；该来源仍按文档范围记录。</li><li>source ref：volcengine-web-search<br>scope：capability<br>市场（market）：cn<br>状态（status）：partial<br>note：联网搜索请求输入项和响应字段从官方示例解析；保留同一市场其他未覆盖能力。<br>record count：1<br>record unit：independent Capability records</li><li>source ref：volcengine-responses-api-migration<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-integrate-third-party-tools<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-coding-plan-overview<br>scope：plan<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-coding-plan-faq<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-agent-plan-overview<br>scope：plan<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li><li>source ref：volcengine-agent-plan-faq<br>scope：documentation<br>市场（market）：cn<br>状态（status）：not_parsed<br>note：来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。</li></ul></details> |

### 文档观察

#### 来源 / volcengine-model-list

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：deepseek-v4-1-flash-1214-261214<br>deepseek-v4-1-flash-1214-economy-261214 | 差异项（新增；相同内容已省略）：deepseek-v4-1-flash-261214 |

### 待核对项目

#### 项目 / ark-domain-mapping-incomplete

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 volcengine-model-list › assertion | 更新 | 40 个精确模型 ID 已映射到中国市场 Service。 | 39 个精确模型 ID 已映射到中国市场 Service。 |

### 市场 / cn

#### Model / deepseek-v4-1-flash-1214-261214

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 缺席待核实 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 缺席待核实 | volcengine-model-list | 未记录 |
| 展示名称（display_name） | 缺席待核实 | deepseek-v4-1-flash-1214-261214 | 未记录 |
| operations | 缺席待核实 | 空列表 | 未记录 |
| prices | 缺席待核实 | 空列表 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 缺席待核实 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 缺席待核实 | volcengine-model-list | 未记录 |
| 服务商模型 ID（provider_model_id） | 缺席待核实 | deepseek-v4-1-flash-1214-261214 | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 缺席待核实 | 该模型来自中国区火山方舟目录。 | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 缺席待核实 | volcengine-model-list | 未记录 |
| 服务线 ID（service_id） | 缺席待核实 | cn | 未记录 |
| supply observations › 记录 0 › evidence | 缺席待核实 | • source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-261214。 | 未记录 |
| supply observations › 记录 0 › 类别（kind） | 缺席待核实 | listed_current | 未记录 |

#### Model / deepseek-v4-1-flash-1214-economy-261214

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 缺席待核实 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 缺席待核实 | volcengine-model-list | 未记录 |
| 展示名称（display_name） | 缺席待核实 | deepseek-v4-1-flash-1214-economy-261214 | 未记录 |
| operations | 缺席待核实 | 空列表 | 未记录 |
| prices | 缺席待核实 | 空列表 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 缺席待核实 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 缺席待核实 | volcengine-model-list | 未记录 |
| 服务商模型 ID（provider_model_id） | 缺席待核实 | deepseek-v4-1-flash-1214-economy-261214 | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 缺席待核实 | 该模型来自中国区火山方舟目录。 | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 缺席待核实 | volcengine-model-list | 未记录 |
| 服务线 ID（service_id） | 缺席待核实 | cn | 未记录 |
| supply observations › 记录 0 › evidence | 缺席待核实 | • source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-1214-economy-261214。 | 未记录 |
| supply observations › 记录 0 › 类别（kind） | 缺席待核实 | listed_current | 未记录 |

#### Model / deepseek-v4-1-flash-261214

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4-1-flash-261214 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4-1-flash-261214 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261214。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `volcengine-model-list` · 火山方舟 模型列表与能力/长度规格 | https://ark.volcengine.com/region:cn-beijing/docs/model-list.md | 2026-12-16T10:35:37.897Z | 200 | `sha256:bba33b0194addafc3497777120e6839f7c0a490dd72a5301ad9f694755691870` |
| cn | `volcengine-model-pricing` · 火山方舟 模型服务价格 | https://ark.volcengine.com/region:cn-beijing/docs/model-pricing.md | 2026-12-16T10:35:37.867Z | 200 | `sha256:53ff0a6daff4df851e1ff3ba7b59826ac10c07e6fc0cbb60e82ea679deac0bf3` |
| cn | `volcengine-model-billing` · 火山方舟 模型服务计费说明 | https://ark.volcengine.com/region:cn-beijing/docs/model-service-pricing.md | 2026-12-16T10:35:38.307Z | 200 | `sha256:d626bd05c86bdfbe9a7dee1a295d148149764848d76b1d48c6dfc9f6a73e1455` |
| cn | `volcengine-chat-api` · 火山方舟 Chat API | https://ark.volcengine.com/region:cn-beijing/docs/chat-api.md | 2026-12-16T10:35:38.738Z | 200 | `sha256:9e49521b94c0cd04b69a3cc7d20a1c0e37a3f45e305499825b2438b6d872969d` |
| cn | `volcengine-create-model-responses-api` · 火山方舟 创建 Response API | https://ark.volcengine.com/region:cn-beijing/docs/create-model-responses-api.md | 2026-12-16T10:35:39.444Z | 200 | `sha256:5f064bd26db13f14d8e0e03a539911b9fdd8c72fe9a38e0064afc629c538f047` |
| cn | `volcengine-messages-api` · 火山方舟 Messages API | https://ark.volcengine.com/region:cn-beijing/docs/messages-api.md | 2026-12-16T10:35:39.300Z | 200 | `sha256:be9f793c14fb0696c91cdca6edb45539b079a4c43cb16e041aad3ed7ca66913c` |
| cn | `volcengine-web-search` · 火山方舟 联网搜索工具 | https://ark.volcengine.com/region:cn-beijing/docs/web-search.md | 2026-12-16T10:35:39.824Z | 200 | `sha256:261a6c80490e36b7a7a16bd55df90e69076ae527b40c7a641c13fa4db51be267` |
| cn | `volcengine-responses-api-migration` · 火山方舟 Responses API 支持范围与兼容说明 | https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md | 2026-12-16T10:35:39.850Z | 200 | `sha256:39e84387e33915e22467a05719a72e22ff7f4909ce60175ea67cbd00305a3560` |
| cn | `volcengine-integrate-third-party-tools` · 火山方舟 OpenAI / Anthropic 兼容接入 | https://docs.volcengine.com/docs/ark/ai-tools-other-tools?lang=zh | 2026-12-16T10:35:51.772Z | 200 | `sha256:977770508e65350b78ea5f71a2b8c7a76715b4d9971aa88ac902c25dff7d0de7` |
| cn | `volcengine-coding-plan-overview` · 火山方舟 Coding Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-plan-overview.md | 2026-12-16T10:35:40.283Z | 200 | `sha256:e4f3fd87be5a1484424db69d8d4bf9412446867f1033a122fc5f437ebdc43a87` |
| cn | `volcengine-coding-plan-faq` · 火山方舟 Coding Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-faq.md | 2026-12-16T10:35:52.305Z | 200 | `sha256:ca2167e31ad39f2902e026ef6838b3bb163c766797273b7eb7db41cd8753f5a2` |
| cn | `volcengine-agent-plan-overview` · 火山方舟 Agent Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-plan-overview.md | 2026-12-16T10:35:52.310Z | 200 | `sha256:c9b4157dd4d44e3a52221f7f1394489a5eec8b2693061dbfca2bb8239b133d99` |
| cn | `volcengine-agent-plan-faq` · 火山方舟 Agent Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-faq.md | 2026-12-16T10:35:52.717Z | 200 | `sha256:8a82ad1d998bf1aa96089b36b94df0439e5e0a04fb7093f30a99a2c5872f000e` |

## volcengine 专属证据与核对说明

### 火山方舟 IR 观察候选

- IR 指纹：`sha256:192f42c4e7a475e9dacfcbfcfea172421c73963fb737e7c4e2bb2a6f3a93a7db`
- 文档观察：13 份；目录 Model ID 提及：39 个
- 中国区目录供应、Token 在线常规/低优先级/批量价格（含峰谷时段）、3D PriceFact 和联网搜索请求输入/响应字段已映射；图片/向量价格、API Route、其他独立能力和 PlanFact 尚有待映射事实。

#### 待人工核对

- 中国区目录、Token 在线与批量价格、3D 价格及联网搜索输入输出已映射；其他价格、API Route、其余能力与套餐仍有待领域映射。
- Coding Plan 与 Agent Plan 套餐和按量价格属于不同计费事实；当前仅保留套餐来源原文，不合并或折算为按量价格。

#### 来源快照

- `volcengine-model-list`：https://ark.volcengine.com/region:cn-beijing/docs/model-list.md
- `volcengine-model-pricing`：https://ark.volcengine.com/region:cn-beijing/docs/model-pricing.md
- `volcengine-model-billing`：https://ark.volcengine.com/region:cn-beijing/docs/model-service-pricing.md
- `volcengine-chat-api`：https://ark.volcengine.com/region:cn-beijing/docs/chat-api.md
- `volcengine-create-model-responses-api`：https://ark.volcengine.com/region:cn-beijing/docs/create-model-responses-api.md
- `volcengine-messages-api`：https://ark.volcengine.com/region:cn-beijing/docs/messages-api.md
- `volcengine-web-search`：https://ark.volcengine.com/region:cn-beijing/docs/web-search.md
- `volcengine-responses-api-migration`：https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md
- `volcengine-integrate-third-party-tools`：https://docs.volcengine.com/docs/ark/ai-tools-other-tools?lang=zh
- `volcengine-coding-plan-overview`：https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-plan-overview.md
- `volcengine-coding-plan-faq`：https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-faq.md
- `volcengine-agent-plan-overview`：https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-plan-overview.md
- `volcengine-agent-plan-faq`：https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-faq.md
