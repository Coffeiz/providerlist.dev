# volcengine 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `volcengine` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-28T03:54:41.912Z |
| 前一候选指纹 | `sha256:ee47166fcf75fe7596c39051ffbe32a9aa0a0f366421e07cbacef3d11e56ba5a` |
| 本次候选指纹 | `sha256:5e3fb607c50d80f50c9bc431e20fe560bc231b315235d32842de521d14b23547` |
| 来源快照 | 13 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 18 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / volcengine-agent-plan-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt; * `minimax-m4`、`glm-5.4`、`glm-5.3` `即将下线`、`glm-5.3-flash`、`deepseek-v4.1-flash`、`deepseek-v4.1-flash-1214`、`deepseek-v4.1-flash-economy`、`deepseek-v4-flash`、`deepseek-v4-pro`、`kimi-k3.1-pro`、`kimi-k2.8-preview` 支持 1M 级上下文窗口用于包含大型代码库的长会话。在工具中开启 1M 级上下文的方案可参见 [Claude Code](/docs/agent-plan-personal-claude-code#extended-context)、[OpenCode](/docs/agent-plan-personal-opencode#method-2-manual)、[OpenClaw](/docs/agent-plan-personal-openclaw#method-2-manual)。 | 差异片段（新增；相同内容已省略）：&gt; * `minimax-m4`、`glm-5.4`、`glm-5.3` `即将下线`、`glm-5.3-flash`、`deepseek-v4.1-flash`、`deepseek-v4.1-flash-1214`、`deepseek-v4.1-flash-economy`、`deepseek-v4-flash`、`deepseek-v4-pro`、`kimi-k3.1-pro`、`kimi-k2.8-preview` 支持 1M 级上下文窗口用于包含大型代码库的长会话。在工具中开启 1M 级上下文的方案可参见 [Claude Code](/docs/agent-plan-personal-claude-code#extended-context)、[OpenCode](/docs/agent-plan-personal-opencode#manual-configuration)、[OpenClaw](/docs/agent-plan-personal-openclaw#manual-configuration)。 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：&gt; * `minimax-m4`、`glm-5.4`、`glm-5.3` `即将下线`、`glm-5.3-flash`、`deepseek-v4.1-flash`、`deepseek-v4.1-flash-1214`、`deepseek-v4.1-flash-economy`、`deepseek-v4-flash`、`deepseek-v4-pro`、`kimi-k3.1-pro`、`kimi-k2.8-preview` 支持 1M 级上下文窗口用于包含大型代码库的长会话。在工具中开启 1M 级上下文的方案可参见 [Claude Code](/docs/agent-plan-personal-claude-code#extended-context)、[OpenCode](/docs/agent-plan-personal-opencode#method-2-manual)、[OpenClaw](/docs/agent-plan-personal-openclaw#method-2-manual)。<br>**[Roo Code](https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-other-tools#e60a76e3)** | 差异项（新增；相同内容已省略）：&gt; * `minimax-m4`、`glm-5.4`、`glm-5.3` `即将下线`、`glm-5.3-flash`、`deepseek-v4.1-flash`、`deepseek-v4.1-flash-1214`、`deepseek-v4.1-flash-economy`、`deepseek-v4-flash`、`deepseek-v4-pro`、`kimi-k3.1-pro`、`kimi-k2.8-preview` 支持 1M 级上下文窗口用于包含大型代码库的长会话。在工具中开启 1M 级上下文的方案可参见 [Claude Code](/docs/agent-plan-personal-claude-code#extended-context)、[OpenCode](/docs/agent-plan-personal-opencode#manual-configuration)、[OpenClaw](/docs/agent-plan-personal-openclaw#manual-configuration)。<br>**[Roo Code](https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-other-tools#roo-code)** |

#### 来源 / volcengine-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。可选值：`low`、`high`、`xhigh`。<br>音频文件格式，例如 `mp3`。通过 `input_audio.data` 传入 Base64 编码的音频时必填。支持的格式及对应的 MIME 类型见 [音频格式说明](/docs/audio-understanding#f1499f0b)。<br>&gt; * 支持该参数的模型请参见 [文档](/docs/structured-output-beta#3aae5325)。<br>&gt; 注意：当前只有 [视觉理解模型](/docs/image-understanding#f8d6cc48)支持返回该字段，且只有在方舟控制台 [接入点配置页面](https://ark.volcengine.com/region:cn-beijing/endpoint/create?customModelId=) 或者 CreateEndpoint 接口中，将内容护栏方案（ModerationStrategy）设置为基础方案（Basic）时，才会返回风险分类标签。 | 差异项（新增；相同内容已省略）：理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#precision-control-of-image-understanding)。可选值：`low`、`high`、`xhigh`。<br>音频文件格式，例如 `mp3`。通过 `input_audio.data` 传入 Base64 编码的音频时必填。支持的格式及对应的 MIME 类型见 [音频格式说明](/docs/audio-understanding#supported-audio-formats)。<br>&gt; * 支持该参数的模型请参见 [文档](/docs/structured-output-beta#supported-models)。<br>&gt; 注意：当前只有 [视觉理解模型](/docs/image-understanding#supported-models)支持返回该字段，且只有在方舟控制台 [接入点配置页面](https://ark.volcengine.com/region:cn-beijing/endpoint/create?customModelId=) 或者 CreateEndpoint 接口中，将内容护栏方案（ModerationStrategy）设置为基础方案（Basic）时，才会返回风险分类标签。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。可选值：`low`、`high`、`xhigh`。 | 差异片段（新增；相同内容已省略）：理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#precision-control-of-image-understanding)。可选值：`low`、`high`、`xhigh`。 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。可选值：`low`、`high`、`xhigh`。<br>&gt; 注意：当前只有 [视觉理解模型](/docs/image-understanding#f8d6cc48)支持返回该字段，且只有在方舟控制台 [接入点配置页面](https://ark.volcengine.com/region:cn-beijing/endpoint/create?customModelId=) 或者 CreateEndpoint 接口中，将内容护栏方案（ModerationStrategy）设置为基础方案（Basic）时，才会返回风险分类标签。 | 差异项（新增；相同内容已省略）：理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#precision-control-of-image-understanding)。可选值：`low`、`high`、`xhigh`。<br>&gt; 注意：当前只有 [视觉理解模型](/docs/image-understanding#supported-models)支持返回该字段，且只有在方舟控制台 [接入点配置页面](https://ark.volcengine.com/region:cn-beijing/endpoint/create?customModelId=) 或者 CreateEndpoint 接口中，将内容护栏方案（ModerationStrategy）设置为基础方案（Basic）时，才会返回风险分类标签。 |

#### 来源 / volcengine-create-model-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。 | 差异项（新增；相同内容已省略）：&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#precision-control-of-image-understanding)。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt; - SDK 设置 header 的示例参见 [开启数据上报](/docs/sdk-common-examples#d5f5495b)。<br>&gt; - 支持统计分析的数据范围参见 [分析统计](/docs/manage-inference-endpoints#db0a7d46)。<br>&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。 | 差异片段（新增；相同内容已省略）：&gt; - SDK 设置 header 的示例参见 [开启数据上报](/docs/sdk-common-examples#data)。<br>&gt; - 支持统计分析的数据范围参见 [分析统计](/docs/manage-inference-endpoints#analytics-statistics)。<br>&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#precision-control-of-image-understanding)。 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。 | 差异项（新增；相同内容已省略）：&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#precision-control-of-image-understanding)。 |

#### 来源 / volcengine-model-billing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：[模型推理请求报错或者中断会计费么？](/docs/modelark-faq#9ed23b1e) | 差异项（新增；相同内容已省略）：无 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&#124;**对比项** &#124;[按 token 后付费](/docs/model-service-pricing#9be44658) &#124;**[模型单元（邀测）](/docs/model-unit-overview)** &#124; \ | 差异片段（新增；相同内容已省略）：&#124;**对比项** &#124;[按 token 后付费](/docs/model-service-pricing#token-postpaid-billing) &#124;**[模型单元（邀测）](/docs/model-unit-overview)** &#124; \ |
| tables › 记录 欠费说明 › rows | 更新 | • • 欠费时长 ≤ 1 分钟<br>• 您可以正常使用火山方舟模型服务，火山方舟按照您的具体使用量出具账单。<br>• \<br>• • 空字符串<br>• 空字符串<br>• \<br>• • 空字符串<br>• 空字符串<br>• \<br>• • 空字符串<br>• 如需延长免停时长，可参考 [延期免停权益说明](https://docs.volcengine.com/docs/6269/202201?lang=zh)。<br>• \<br>• • 空字符串<br>• 如果希望严格控制费用预期，避免推账、关停延迟带来的额外花销，可为模型设置用量上限。当调用量达到模型用量上限后，平台会为您自动关停对应的模型服务。详情可参考 [用量上限设置](/docs/activation-management#405e7d60)。<br>• \<br>• • 空字符串<br>• 空字符串<br>• • 欠费时长 ＞ 1 分钟<br>• 平台会给您发送相关通知，并关停服务。账号下的所有火山方舟相关模型服务将无法正常使用。<br>• \<br>• • 空字符串<br>• 特殊地：<br>• \<br>• • 空字符串<br>• 空字符串<br>• \<br>• • 空字符串<br>• 如果账号下有可用资源包，且该资源包覆盖了某模型的所有计费项，则在资源包有余额的情况下，该模型可继续使用。[费用中心 &gt; 资源包管理](https://console.volcengine.com/finance/resource-package) 查看可用资源包。<br>• \<br>• • 空字符串<br>• 如果账号下有可用节省计划，且该节省计划覆盖了某模型的所有计费项，则在节省计划有余额的情况下，该模型可继续使用。[费用中心 &gt; 节省计划](https://console.volcengine.com/finance/saving-plan) 查看可用节省计划。 | • • 欠费时长 ≤ 1 分钟<br>• 您可以正常使用火山方舟模型服务，火山方舟按照您的具体使用量出具账单。<br>• \<br>• • 空字符串<br>• 空字符串<br>• \<br>• • 空字符串<br>• 空字符串<br>• \<br>• • 空字符串<br>• 如需延长免停时长，可参考 [延期免停权益说明](https://docs.volcengine.com/docs/6269/202201?lang=zh)。<br>• \<br>• • 空字符串<br>• 如果希望严格控制费用预期，避免推账、关停延迟带来的额外花销，可为模型设置用量上限。当调用量达到模型用量上限后，平台会为您自动关停对应的模型服务。详情可参考 [用量上限设置](/docs/activation-management#usage-limit-settings)。<br>• \<br>• • 空字符串<br>• 空字符串<br>• • 欠费时长 ＞ 1 分钟<br>• 平台会给您发送相关通知，并关停服务。账号下的所有火山方舟相关模型服务将无法正常使用。<br>• \<br>• • 空字符串<br>• 特殊地：<br>• \<br>• • 空字符串<br>• 空字符串<br>• \<br>• • 空字符串<br>• 如果账号下有可用资源包，且该资源包覆盖了某模型的所有计费项，则在资源包有余额的情况下，该模型可继续使用。[费用中心 &gt; 资源包管理](https://console.volcengine.com/finance/resource-package) 查看可用资源包。<br>• \<br>• • 空字符串<br>• 如果账号下有可用节省计划，且该节省计划覆盖了某模型的所有计费项，则在节省计划有余额的情况下，该模型可继续使用。[费用中心 &gt; 节省计划](https://console.volcengine.com/finance/saving-plan) 查看可用节省计划。 |

#### 来源 / volcengine-model-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：&lt;span id="audio_price"&gt;&lt;/span&gt; | 差异项（新增；相同内容已省略）：&lt;span id="audio-price"&gt;&lt;/span&gt; |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：* 常见问题： [如何查看历史调用的输入输出长度的区间分布？](/docs/modelark-faq#fba666f2) | 差异片段（新增；相同内容已省略）：* 常见问题： [如何查看历史调用的输入输出长度的区间分布？](/docs/modelark-faq#historical-call-length-distribution) |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&lt;span id="coding-plan"&gt;&lt;/span&gt;<br>&lt;span id="agent-plan-individual"&gt;&lt;/span&gt; |

#### 来源 / volcengine-responses-api-migration

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&lt;span id="update-structured-output-definitions"&gt;&lt;/span&gt;<br>&lt;span id="use-tool-calls"&gt;&lt;/span&gt; |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&lt;span id="24944445"&gt;&lt;/span&gt;<br>&lt;span id="28dfc4e3"&gt;&lt;/span&gt;<br>&lt;span id="fd5fe98e"&gt;&lt;/span&gt;<br>* 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](/docs/responses-api-text-generation#6855e23d)。 | 差异片段（新增；相同内容已省略）：&lt;span id="core-advantages-of-the-responses-api"&gt;&lt;/span&gt;<br>&lt;span id="supported-models"&gt;&lt;/span&gt;<br>&lt;span id="basic-differences"&gt;&lt;/span&gt;<br>* 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](/docs/responses-api-text-generation#supplement-system-prompts)。 |
| structured records | 更新 | 列表（37 项）<details><summary>展开完整内容</summary><ul><li>api evidence：# 迁移至 Responses API</li><li>api evidence：Responses API 原生支持高效的上下文管理，提供更简洁的输入输出格式和更便捷的工具调用方式，适用于构建智能助手和自动化工具。本文介绍如何从 Chat API 迁移至 Responses API，包括调整请求参数、解析响应，以及使用上下文缓存和工具调用。</li><li>api evidence：## Responses API 核心优势</li><li>api evidence：与 Chat API 相比，Responses API 在能力上具备多方面优势。</li><li>api evidence：&#124; 能力 &#124;&#124; Chat API &#124; Responses API &#124;</li><li>api evidence：&gt; Responses API 不支持的场景如下：</li><li>api evidence：Chat API (`/chat/completions`) 与 Responses API (`/responses`) 输入和输出格式略有不同。</li><li>api evidence：* 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](/docs/responses-api-text-generation#6855e23d)。</li><li>api evidence：* 输出：Chat API 返回 message，而 Responses API 返回一个包含自身 ID 的 response 对象。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：在多轮对话场景中，使用 Responses API 能够更高效的管理上下文，避免了手动维护上下文的繁琐过程。</li><li>api evidence：* Responses API 默认开启存储功能，方便进行上下文管理，通过 **previous_response_id** 引入对应请求的输入和回复，实现智能交互体验。具体使用参见 [上下文管理](/docs/responses-api-text-generation#6d3df616)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：* Responses API：**text.format**，具体使用参见 [结构化输出(beta)](/docs/responses-api-structured-output)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：* Responses API：通过参数 **max_output_tokens** 控制模型最大输出长度，具体教程参见 [设置最大输出长度](/docs/responses-api-deep-thinking#1460ba95)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：Chat API 和 Responses API 均支持隐式缓存，无需额外配置。迁移后，如需查看缓存命中的 Token 数，请将读取的响应字段从 `usage.prompt_tokens_details.cached_tokens` 改为 `usage.input_tokens_details.cached_tokens`。</li><li>api evidence：如需在多轮对话中续接缓存，或在多个请求中复用固定前缀，可使用 Responses API 的显式缓存。配置方法和调用示例请参见 [上下文缓存](/docs/context-cache)。</li><li>api evidence：Responses API 和 Chat API 在定义 function 函数方面有细微区别，具体使用教程参见 [Function Calling（函数调用）](/docs/function-calling)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：可通过 Responses API 使用上述工具，具体教程参见 [联网搜索工具](/docs/web-search)、[图像处理 Image Process](/docs/image-process)、[Knowledge Search（私域知识库搜索工具）](/docs/knowledge-search)、[云部署 MCP / Remote MCP](/docs/mcp-remote-mcp) 和 [代码补丁工具](/docs/apply-patch)。</li><li>api evidence：curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \</li><li>api evidence："type": "web_search",</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence："type": "web_search",</li><li>api evidence：Image Process 图像处理工具支持通过 Responses API 调用对输入图片执行画点、画线、旋转、缩放、框选/裁剪关键区域等基础操作，适用于需模型通过视觉处理提升图片理解的场景（如图文内容分析、物体定位标注、多轮视觉推理等）。工具通过模型自动判断图像处理逻辑，支持与自定义 Function 混合使用，且可处理多轮视觉输入（上一轮输出图片作为下一轮输入）。</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence：私域知识库搜索工具 Knowledge Search 支持通过 Responses API 调用直接获取企业私域知识库中的信息（如内部文档、产品手册、行业资料等），适用于需基于企业专属数据解答问题的场景（如内部培训问答、产品功能咨询、行业方案查询等）。工具通过模型自动判断是否需要调用私域知识库，支持与自定义 Function、MCP 等工具混合使用，目前仅支持旗舰版知识库。</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence：base_url="https://ark.cn-beijing.volces.com/api/v3",</li><li>api evidence：当前新模型会在 Chat API 和 Responses API 上同步适配，无需担心后续的维护问题。建议根据需求逐步采用 Responses API，可以先在工具调用及缓存等部分业务场景中使用，待使用稳定后再全面替换 Chat API，以实现平滑过渡。</li></ul></details> | 列表（37 项）<details><summary>展开完整内容</summary><ul><li>api evidence：# 迁移至 Responses API</li><li>api evidence：Responses API 原生支持高效的上下文管理，提供更简洁的输入输出格式和更便捷的工具调用方式，适用于构建智能助手和自动化工具。本文介绍如何从 Chat API 迁移至 Responses API，包括调整请求参数、解析响应，以及使用上下文缓存和工具调用。</li><li>api evidence：## Responses API 核心优势</li><li>api evidence：与 Chat API 相比，Responses API 在能力上具备多方面优势。</li><li>api evidence：&#124; 能力 &#124;&#124; Chat API &#124; Responses API &#124;</li><li>api evidence：&gt; Responses API 不支持的场景如下：</li><li>api evidence：Chat API (`/chat/completions`) 与 Responses API (`/responses`) 输入和输出格式略有不同。</li><li>api evidence：* 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](/docs/responses-api-text-generation#supplement-system-prompts)。</li><li>api evidence：* 输出：Chat API 返回 message，而 Responses API 返回一个包含自身 ID 的 response 对象。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：在多轮对话场景中，使用 Responses API 能够更高效的管理上下文，避免了手动维护上下文的繁琐过程。</li><li>api evidence：* Responses API 默认开启存储功能，方便进行上下文管理，通过 **previous_response_id** 引入对应请求的输入和回复，实现智能交互体验。具体使用参见 [上下文管理](/docs/responses-api-text-generation#context-management)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：* Responses API：**text.format**，具体使用参见 [结构化输出(beta)](/docs/responses-api-structured-output)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：* Responses API：通过参数 **max_output_tokens** 控制模型最大输出长度，具体教程参见 [设置最大输出长度](/docs/responses-api-deep-thinking#set-maximum-output-length)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：&#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \</li><li>api evidence：Chat API 和 Responses API 均支持隐式缓存，无需额外配置。迁移后，如需查看缓存命中的 Token 数，请将读取的响应字段从 `usage.prompt_tokens_details.cached_tokens` 改为 `usage.input_tokens_details.cached_tokens`。</li><li>api evidence：如需在多轮对话中续接缓存，或在多个请求中复用固定前缀，可使用 Responses API 的显式缓存。配置方法和调用示例请参见 [上下文缓存](/docs/context-cache)。</li><li>api evidence：Responses API 和 Chat API 在定义 function 函数方面有细微区别，具体使用教程参见 [Function Calling（函数调用）](/docs/function-calling)。</li><li>api evidence：&#124;Chat API &#124;Responses API &#124;</li><li>api evidence：可通过 Responses API 使用上述工具，具体教程参见 [联网搜索工具](/docs/web-search)、[图像处理 Image Process](/docs/image-process)、[Knowledge Search（私域知识库搜索工具）](/docs/knowledge-search)、[云部署 MCP / Remote MCP](/docs/mcp-remote-mcp) 和 [代码补丁工具](/docs/apply-patch)。</li><li>api evidence：curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \</li><li>api evidence："type": "web_search",</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence："type": "web_search",</li><li>api evidence：Image Process 图像处理工具支持通过 Responses API 调用对输入图片执行画点、画线、旋转、缩放、框选/裁剪关键区域等基础操作，适用于需模型通过视觉处理提升图片理解的场景（如图文内容分析、物体定位标注、多轮视觉推理等）。工具通过模型自动判断图像处理逻辑，支持与自定义 Function 混合使用，且可处理多轮视觉输入（上一轮输出图片作为下一轮输入）。</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence：私域知识库搜索工具 Knowledge Search 支持通过 Responses API 调用直接获取企业私域知识库中的信息（如内部文档、产品手册、行业资料等），适用于需基于企业专属数据解答问题的场景（如内部培训问答、产品功能咨询、行业方案查询等）。工具通过模型自动判断是否需要调用私域知识库，支持与自定义 Function、MCP 等工具混合使用，目前仅支持旗舰版知识库。</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence：base_url='https://ark.cn-beijing.volces.com/api/v3',</li><li>api evidence：base_url="https://ark.cn-beijing.volces.com/api/v3",</li><li>api evidence：当前新模型会在 Chat API 和 Responses API 上同步适配，无需担心后续的维护问题。建议根据需求逐步采用 Responses API，可以先在工具调用及缓存等部分业务场景中使用，待使用稳定后再全面替换 Chat API，以实现平滑过渡。</li></ul></details> |

### 市场 / cn

#### Model / doubao-seed-evolving

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 记录 0 › evidence | 更新 | • source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 | • source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。<br>• source ref：volcengine-model-list<br>locator：#model-list<br>assertion：火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `volcengine-model-list` · 火山方舟 模型列表与能力/长度规格 | https://ark.volcengine.com/region:cn-beijing/docs/model-list.md | 2026-12-28T03:54:34.622Z | 200 | `sha256:00f954559dc6dcd01acbbcbe0fa16af7bbb5d7118f4e87c8e0383205621d1417` |
| cn | `volcengine-model-pricing` · 火山方舟 模型服务价格 | https://ark.volcengine.com/region:cn-beijing/docs/model-pricing.md | 2026-12-28T03:54:35.693Z | 200 | `sha256:03f2726f34f33ad0b45690e2b30e14342186d0253b7bc3ea5e6201c6cd258587` |
| cn | `volcengine-model-billing` · 火山方舟 模型服务计费说明 | https://ark.volcengine.com/region:cn-beijing/docs/model-service-pricing.md | 2026-12-28T03:54:36.528Z | 200 | `sha256:a5d994aedb202e1cfcdbe5b2ac9f107731ea28ac74e516316e37e51174ae1af9` |
| cn | `volcengine-chat-api` · 火山方舟 Chat API | https://ark.volcengine.com/region:cn-beijing/docs/chat-api.md | 2026-12-28T03:54:36.903Z | 200 | `sha256:ca687f384ce33007fe13fdb2442fb732b10cca4620592c5bbc4eaad892b30db3` |
| cn | `volcengine-create-model-responses-api` · 火山方舟 创建 Response API | https://ark.volcengine.com/region:cn-beijing/docs/create-model-responses-api.md | 2026-12-28T03:54:38.119Z | 200 | `sha256:6aca90b3d7f2446f28617632d59ce326866a9858375c4574cce0ae5237c732ba` |
| cn | `volcengine-messages-api` · 火山方舟 Messages API | https://ark.volcengine.com/region:cn-beijing/docs/messages-api.md | 2026-12-28T03:54:37.784Z | 200 | `sha256:0c913335ed050d4477476f634232a1f092a55567e7098b064f4098e3ce24d641` |
| cn | `volcengine-web-search` · 火山方舟 联网搜索工具 | https://ark.volcengine.com/region:cn-beijing/docs/web-search.md | 2026-12-28T03:54:38.955Z | 200 | `sha256:64fe4435af9bc859b4da61416be1c0f857ba6822c5ff55df733cdd4de1c49846` |
| cn | `volcengine-responses-api-migration` · 火山方舟 Responses API 支持范围与兼容说明 | https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md | 2026-12-28T03:54:38.961Z | 200 | `sha256:7624305d9c07e0c4521caa8895e3a4f9cdc1f5f18e622e419a18391c946620be` |
| cn | `volcengine-integrate-third-party-tools` · 火山方舟 OpenAI / Anthropic 兼容接入 | https://docs.volcengine.com/docs/ark/ai-tools-other-tools?lang=zh | 2026-12-28T03:54:40.493Z | 200 | `sha256:977770508e65350b78ea5f71a2b8c7a76715b4d9971aa88ac902c25dff7d0de7` |
| cn | `volcengine-coding-plan-overview` · 火山方舟 Coding Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-plan-overview.md | 2026-12-28T03:54:39.554Z | 200 | `sha256:e7fd266945cc150c3e3c6abf03eea2095959df28897f8e746579d48b456c6a84` |
| cn | `volcengine-coding-plan-faq` · 火山方舟 Coding Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-faq.md | 2026-12-28T03:54:41.271Z | 200 | `sha256:19687a574969782db7dc995fb332842cba50b76d729440508d8cbf10d4048a92` |
| cn | `volcengine-agent-plan-overview` · 火山方舟 Agent Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-plan-overview.md | 2026-12-28T03:54:41.327Z | 200 | `sha256:45df49ec51219052d23ebe67aeecee50720d13098ce6907d950e5549367c5911` |
| cn | `volcengine-agent-plan-faq` · 火山方舟 Agent Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-faq.md | 2026-12-28T03:54:41.912Z | 200 | `sha256:052eb9e30682adf28e9ccef703f25b88cbb04b771b7e58eed9f76f18c30704f7` |

## volcengine 专属证据与核对说明

### 火山方舟 IR 观察候选

- IR 指纹：`sha256:5e3fb607c50d80f50c9bc431e20fe560bc231b315235d32842de521d14b23547`
- 文档观察：13 份；目录 Model ID 提及：42 个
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
