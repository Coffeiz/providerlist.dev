# volcengine 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `volcengine` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-26T03:50:12.083Z |
| 前一候选指纹 | `sha256:9aeacc4c020755613f83482146e0bea3cdca916ce92d514a079b7f26ae387fbe` |
| 本次候选指纹 | `sha256:c84c6bc7ff9c3dcec91420e5eb69cac25e00ceee0a91f8a6fc4716a9ca79cffc` |
| 来源快照 | 13 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 1 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / volcengine-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：音频格式。当使用 **data** 时，该参数必填。支持的音频格式 `MIME` 类型如下： 纯音频格式：<br>* mp3：`audio/mpeg`<br>* wav：`audio/wav`<br>* aac：`audio/aac`<br>* m4a：`audio/mp4`<br>视频内嵌音频格式：<br>* pcm：`audio/L16`<br>* ac3：`audio/ac3`<br>* alac：`audio/mp4` | 差异项（新增；相同内容已省略）：音频文件格式，例如 `mp3`。通过 `input_audio.data` 传入 Base64 编码的音频时必填。支持的格式及对应的 MIME 类型见 [音频格式说明](/docs/audio-understanding#f1499f0b)。<br>`choices.delta.tool_calls.index`<br>工具调用在数组中的索引位置<br>`choices.delta.tool_calls.function`<br>`choices.delta.tool_calls.function.arguments`<br>`choices.delta.tool_calls.function.name`<br>`choices.delta.tool_calls.id`<br>`choices.delta.tool_calls.type`<br>"reasoning_tokens": 0 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `volcengine-model-list` · 火山方舟 模型列表与能力/长度规格 | https://ark.volcengine.com/region:cn-beijing/docs/model-list.md | 2026-12-26T03:50:08.364Z | 200 | `sha256:96141cfcd7d230dc20703cbebc40a3dd7c9772218115dcf7725f2d32423a993c` |
| cn | `volcengine-model-pricing` · 火山方舟 模型服务价格 | https://ark.volcengine.com/region:cn-beijing/docs/model-pricing.md | 2026-12-26T03:50:08.278Z | 200 | `sha256:2629aceaa3e3abd6cc71bccf067686163f72894b3762d0e5c9d4df3c7d3b2c5f` |
| cn | `volcengine-model-billing` · 火山方舟 模型服务计费说明 | https://ark.volcengine.com/region:cn-beijing/docs/model-service-pricing.md | 2026-12-26T03:50:08.669Z | 200 | `sha256:3c8c03951ab042e7bd3af941a37fa2232801738ff029b55cef58ee47bde566cf` |
| cn | `volcengine-chat-api` · 火山方舟 Chat API | https://ark.volcengine.com/region:cn-beijing/docs/chat-api.md | 2026-12-26T03:50:08.817Z | 200 | `sha256:5b93d941e2667e1b9dafd4e0141062a80b8b1003a179cb4c8df9a4d1c2fe2a00` |
| cn | `volcengine-create-model-responses-api` · 火山方舟 创建 Response API | https://ark.volcengine.com/region:cn-beijing/docs/create-model-responses-api.md | 2026-12-26T03:50:09.219Z | 200 | `sha256:23652acd41340d267c36c02e74cc3294fd1a034fe32bb35ce57da9b5829b2964` |
| cn | `volcengine-messages-api` · 火山方舟 Messages API | https://ark.volcengine.com/region:cn-beijing/docs/messages-api.md | 2026-12-26T03:50:09.197Z | 200 | `sha256:9e85147e625e67805f70f0b11c5c033e4ea5fd8473238b89133be0eded278c1b` |
| cn | `volcengine-web-search` · 火山方舟 联网搜索工具 | https://ark.volcengine.com/region:cn-beijing/docs/web-search.md | 2026-12-26T03:50:09.535Z | 200 | `sha256:33b0e8ef2bcc4470c1c06afe621a7dc71fdca08f29182c8d395b5ce027315e10` |
| cn | `volcengine-responses-api-migration` · 火山方舟 Responses API 支持范围与兼容说明 | https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md | 2026-12-26T03:50:09.503Z | 200 | `sha256:1e4f55f46588cfb98537fe817d517b2fb31bbacf4605b2b4bc4d94228597156c` |
| cn | `volcengine-integrate-third-party-tools` · 火山方舟 OpenAI / Anthropic 兼容接入 | https://docs.volcengine.com/docs/ark/ai-tools-other-tools?lang=zh | 2026-12-26T03:50:11.454Z | 200 | `sha256:977770508e65350b78ea5f71a2b8c7a76715b4d9971aa88ac902c25dff7d0de7` |
| cn | `volcengine-coding-plan-overview` · 火山方舟 Coding Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-plan-overview.md | 2026-12-26T03:50:09.842Z | 200 | `sha256:ecdca6f005711303819b5e2cd73bd1202e3c9f9ea9372dd71e2bd7f1914f97e8` |
| cn | `volcengine-coding-plan-faq` · 火山方舟 Coding Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-faq.md | 2026-12-26T03:50:11.804Z | 200 | `sha256:cded262ce603bc62a94e531422d3d0a47db97ec66e36681e474d56765f3dce98` |
| cn | `volcengine-agent-plan-overview` · 火山方舟 Agent Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-plan-overview.md | 2026-12-26T03:50:11.805Z | 200 | `sha256:3d7d86ddaf31ad80173e812f030d775a227da220f4b593f81f9fdc8df75b3576` |
| cn | `volcengine-agent-plan-faq` · 火山方舟 Agent Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-faq.md | 2026-12-26T03:50:12.083Z | 200 | `sha256:8a82ad1d998bf1aa96089b36b94df0439e5e0a04fb7093f30a99a2c5872f000e` |

## volcengine 专属证据与核对说明

### 火山方舟 IR 观察候选

- IR 指纹：`sha256:c84c6bc7ff9c3dcec91420e5eb69cac25e00ceee0a91f8a6fc4716a9ca79cffc`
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
