# minimax 自动采集结果

---

# minimax 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `minimax` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-29T05:17:25.042Z |
| 前一候选指纹 | `sha256:c71bcb92c2e8c634f52bd004b9d0d79a99d737b8fb10f664b48d7a9c4218223f` |
| 本次候选指纹 | `sha256:8c3774fc3233943c84eae027c193006b7917ba614af86e39f1ea73f69905c83f` |
| 来源快照 | 28 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 56 项，更新 9 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / minimax-cn-anthropic-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&#124; `tool_choice` &#124; 部分支持 &#124; 工具选择策略，仅支持 `auto` &#124; | 差异片段（新增；相同内容已省略）：&#124; `tool_choice` &#124; 按模型而异 &#124; 工具选择策略，支持 `auto`、`any`、`tool`、`none` 及 `disable_parallel_tool_use`。完整策略仅 `MiniMax-M4` 支持，其他模型仅支持 `auto`，详见下方 [工具选择控制](#tool-choice) &#124; |
| extraction | 新增 | 未记录 | 未记录 |
| tables | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>heading：支持的参数<br>headers：• 参数<br>• 支持状态<br>• 说明<br>rows：列表（17 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• 支持<br>• 模型 ID</li><li>• `messages`<br>• 支持<br>• 支持文本、图片、视频、工具调用、工具结果和 thinking 内容块（`DeepSeek-Flash` 支持文本与图片）</li><li>• `max_tokens`<br>• 支持<br>• 最大生成 token 数。思考 token 也计入此上限，设置过小会导致 `stop_reason` 为 `max_tokens` 且无文本输出</li><li>• `stream`<br>• 支持<br>• 流式响应</li><li>• `system`<br>• 支持<br>• 系统提示词</li><li>• `tool_choice`<br>• 部分支持<br>• 工具选择策略，仅支持 `auto`</li><li>• `tools`<br>• 支持<br>• 工具定义</li><li>• `thinking`<br>• 支持<br>• 控制 thinking 行为（`adaptive` / `enabled` / `disabled`），各模型差异见下方 [Thinking 控制](#thinking-控制)</li><li>• `output_config.effort`<br>• 部分支持<br>• 调节思考深度（`low`、`medium`、`high`、`xhigh`、`max`，`DeepSeek-Flash` 另支持 `none`），详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)</li><li>• `metadata`<br>• 支持<br>• 元信息</li><li>• `temperature`<br>• 按模型而异<br>• MiniMax 系列固定为 `1`；`DeepSeek-Flash` 关思考时支持 `[0, 2]`，详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)</li><li>• `top_p`<br>• 按模型而异<br>• MiniMax 系列固定为 `0.95`；`DeepSeek-Flash` 开思考时支持 `[0.95, 1]`，详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)</li><li>• `top_k`<br>• 忽略<br>• 该参数会被忽略</li><li>• `stop_sequences`<br>• 忽略<br>• 该参数会被忽略</li><li>• `mcp_servers`<br>• 忽略<br>• 该参数会被忽略</li><li>• `context_management`<br>• 忽略<br>• 该参数会被忽略</li><li>• `container`<br>• 忽略<br>• 该参数会被忽略</li></ul></details></li><li>heading：Messages 字段支持<br>headers：• 字段类型<br>• 支持状态<br>• 说明<br>rows：• • `type="text"`<br>• 支持<br>• 文本消息<br>• • `type="image"`<br>• 支持<br>• 通过 URL 或 base64 输入图片，支持 JPEG、PNG、GIF、WEBP<br>• • `type="video"`<br>• 部分支持<br>• 通过 URL、base64 或 `mm_file://{file_id}` 输入视频，支持 MP4、AVI、MOV、MKV（`DeepSeek-Flash` 不支持）<br>• • `type="tool_use"`<br>• 支持<br>• 工具调用<br>• • `type="tool_result"`<br>• 支持<br>• 工具调用结果<br>• • `type="thinking"`<br>• 支持<br>• 推理内容。多轮 thinking 对话中需要原样回带</li><li>heading：输入限制<br>headers：• 维度<br>• 限制<br>rows：• • 格式<br>• 图片支持 JPEG、PNG、GIF、WEBP；视频支持 MP4、AVI、MOV、MKV<br>• • 文件大小<br>• URL 或 base64 输入时，图片最大 10 MB，视频最大 50 MB。更大的视频请通过 Files API 上传后传入 `mm_file://{file_id}`，最大 512 MB<br>• • 请求体<br>• 最大 128 MB<br>• • 数量<br>• 单次请求的 `messages`（含历史轮次）累计最多 200 张图片、20 个视频<br>• • 宽高<br>• 图片和视频的宽、高须大于 0，宽高比不超过 200:1<br>• • 视频轨<br>• 视频必须包含视频轨，纯音频文件不支持<br>• • 视频时长<br>• 大于 0，且不超过 30 分钟<br>• • 抽帧帧数<br>• 抽帧数按 `round(时长 × fps / 2) × 2` 计算，须不少于 2 且不超过视频实际总帧数。`时长 × fps` 小于 1 时一定无法满足；`fps` 高于视频本身的帧率时通常也无法满足<br>• • 视频像素总量<br>• `缩放后单帧宽 × 缩放后单帧高 × 抽帧数 / 2` 不超过 301,056,000。单帧按 `detail` 或 `max_long_side_pixel` 缩放，长边上限：`low` 504、`default` 672、`high` 1288。例如 16:9 视频在 `fps` 为 2 时，`default` 约支持 19 分钟，`high` 约支持 5 分钟</li><li>heading：输入限制<br>headers：• `detail`<br>• 单张图片粗略 token 用量<br>rows：• • `low`<br>• 通常为几百 token，最高约 600<br>• • `default`<br>• 通常约 1k-3k token，最高约 5k<br>• • `high`<br>• 通常为数千 token，最高约 15k+</li></ul></details> | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：支持的参数</li><li>headers：• 参数<br>• 支持状态<br>• 说明</li><li>rows：列表（17 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• 支持<br>• 模型 ID</li><li>• `messages`<br>• 支持<br>• 支持文本、图片、视频、工具调用、工具结果和 thinking 内容块（`DeepSeek-Flash` 支持文本与图片）</li><li>• `max_tokens`<br>• 支持<br>• 最大生成 token 数。思考 token 也计入此上限，设置过小会导致 `stop_reason` 为 `max_tokens` 且无文本输出</li><li>• `stream`<br>• 支持<br>• 流式响应</li><li>• `system`<br>• 支持<br>• 系统提示词</li><li>• `tool_choice`<br>• 按模型而异<br>• 工具选择策略，支持 `auto`、`any`、`tool`、`none` 及 `disable_parallel_tool_use`。完整策略仅 `MiniMax-M4` 支持，其他模型仅支持 `auto`，详见下方 [工具选择控制](#tool-choice)</li><li>• `tools`<br>• 支持<br>• 工具定义</li><li>• `thinking`<br>• 支持<br>• 控制 thinking 行为（`adaptive` / `enabled` / `disabled`），各模型差异见下方 [Thinking 控制](#thinking-控制)</li><li>• `output_config.effort`<br>• 部分支持<br>• 调节思考深度（`low`、`medium`、`high`、`xhigh`、`max`，`DeepSeek-Flash` 另支持 `none`），详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)</li><li>• `metadata`<br>• 支持<br>• 元信息</li><li>• `temperature`<br>• 按模型而异<br>• MiniMax 系列固定为 `1`；`DeepSeek-Flash` 关思考时支持 `[0, 2]`，详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)</li><li>• `top_p`<br>• 按模型而异<br>• MiniMax 系列固定为 `0.95`；`DeepSeek-Flash` 开思考时支持 `[0.95, 1]`，详见[模型对比](https://platform.minimaxi.com/docs/guides/text-models-matrix.md)</li><li>• `top_k`<br>• 忽略<br>• 该参数会被忽略</li><li>• `stop_sequences`<br>• 忽略<br>• 该参数会被忽略</li><li>• `mcp_servers`<br>• 忽略<br>• 该参数会被忽略</li><li>• `context_management`<br>• 忽略<br>• 该参数会被忽略</li><li>• `container`<br>• 忽略<br>• 该参数会被忽略</li></ul></details></li></ul></details></li><li>heading：工具选择控制（tool\_choice）<br>headers：• 取值<br>• 说明<br>rows：• • `{"type": "auto"}`<br>• 由模型自主决定是否调用工具（默认）<br>• • `{"type": "any"}`<br>• 强制模型至少调用一个 `tools` 中声明的工具（仅 `MiniMax-M4` 支持）<br>• • `{"type": "tool", "name": " "}`<br>• 强制模型调用指定名称的工具（仅 `MiniMax-M4` 支持）<br>• • `{"type": "none"}`<br>• 不调用任何工具（仅 `MiniMax-M4` 支持）</li><li>heading：Messages 字段支持<br>headers：• 字段类型<br>• 支持状态<br>• 说明<br>rows：• • `type="text"`<br>• 支持<br>• 文本消息<br>• • `type="image"`<br>• 支持<br>• 通过 URL 或 base64 输入图片，支持 JPEG、PNG、GIF、WEBP<br>• • `type="video"`<br>• 部分支持<br>• 通过 URL、base64 或 `mm_file://{file_id}` 输入视频，支持 MP4、AVI、MOV、MKV（`DeepSeek-Flash` 不支持）<br>• • `type="tool_use"`<br>• 支持<br>• 工具调用<br>• • `type="tool_result"`<br>• 支持<br>• 工具调用结果<br>• • `type="thinking"`<br>• 支持<br>• 推理内容。多轮 thinking 对话中需要原样回带</li><li>heading：输入限制<br>headers：• 维度<br>• 限制<br>rows：• • 格式<br>• 图片支持 JPEG、PNG、GIF、WEBP；视频支持 MP4、AVI、MOV、MKV<br>• • 文件大小<br>• URL 或 base64 输入时，图片最大 10 MB，视频最大 50 MB。更大的视频请通过 Files API 上传后传入 `mm_file://{file_id}`，最大 512 MB<br>• • 请求体<br>• 最大 128 MB<br>• • 数量<br>• 单次请求的 `messages`（含历史轮次）累计最多 200 张图片、20 个视频<br>• • 宽高<br>• 图片和视频的宽、高须大于 0，宽高比不超过 200:1<br>• • 视频轨<br>• 视频必须包含视频轨，纯音频文件不支持<br>• • 视频时长<br>• 大于 0，且不超过 30 分钟<br>• • 抽帧帧数<br>• 抽帧数按 `round(时长 × fps / 2) × 2` 计算，须不少于 2 且不超过视频实际总帧数。`时长 × fps` 小于 1 时一定无法满足；`fps` 高于视频本身的帧率时通常也无法满足<br>• • 视频像素总量<br>• `缩放后单帧宽 × 缩放后单帧高 × 抽帧数 / 2` 不超过 301,056,000。单帧按 `detail` 或 `max_long_side_pixel` 缩放，长边上限：`low` 504、`default` 672、`high` 1288。例如 16:9 视频在 `fps` 为 2 时，`default` 约支持 19 分钟，`high` 约支持 5 分钟</li><li>heading：输入限制<br>headers：• `detail`<br>• 单张图片粗略 token 用量<br>rows：• • `low`<br>• 通常为几百 token，最高约 600<br>• • `default`<br>• 通常约 1k-3k token，最高约 5k<br>• • `high`<br>• 通常为数千 token，最高约 15k+</li></ul></details> |

#### 来源 / minimax-cn-asr-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-audio-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-file-upload-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-function-call-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-image-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-m-plan-intro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-m-plan-page

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-mcp-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-model-catalog

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-model-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 41 项）<details><summary>展开完整差异</summary><ul><li>reasoning_tokens: 10</li><li>流式工具调用:</li><li>是否允许并行工具调用。按请求入参 `parallel_tool_calls` 回显，未传时默认返回 `true`（仅</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartDoneEvent'</li><li>新增输出项事件（`message`、`reasoning` 或 `function_call`，此时 `item.status` 为</li><li>description: 输出项新增内容片段事件（`output_text` 或 `reasoning_text`）。</li><li>ResponseReasoningTextDeltaEvent:</li><li>title: response.reasoning_text.delta</li><li>- response.reasoning_text.delta</li><li>description: 固定为 `response.reasoning_text.delta`。</li><li>ResponseReasoningTextDoneEvent:</li><li>title: response.reasoning_text.done</li><li>- response.reasoning_text.done</li><li>description: 固定为 `response.reasoning_text.done`。</li><li>ResponseReasoningSummaryPartAddedEvent:</li><li>title: response.reasoning_summary_part.added</li><li>- response.reasoning_summary_part.added</li><li>description: 固定为 `response.reasoning_summary_part.added`。</li><li>description: 思考摘要片段在 `reasoning.summary` 数组中的索引。</li><li>$ref: '#/components/schemas/ReasoningSummaryPart'</li><li>ResponseReasoningSummaryTextDeltaEvent:</li><li>title: response.reasoning_summary_text.delta</li><li>- response.reasoning_summary_text.delta</li><li>description: 固定为 `response.reasoning_summary_text.delta`。</li><li>ResponseReasoningSummaryTextDoneEvent:</li><li>title: response.reasoning_summary_text.done</li><li>- response.reasoning_summary_text.done</li><li>description: 固定为 `response.reasoning_summary_text.done`。</li><li>ResponseReasoningSummaryPartDoneEvent:</li><li>title: response.reasoning_summary_part.done</li><li>- response.reasoning_summary_part.done</li><li>description: 固定为 `response.reasoning_summary_part.done`。</li><li>title: reasoning_text</li><li>description: 固定为 `reasoning_text`。</li><li>ReasoningSummaryPart:</li><li>description: 思考摘要片段对象（用于 `response.reasoning_summary_part.*` 事件）。</li></ul></details> |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：$ref: '#/components/schemas/Usage' | 差异项（新增 23 项）<details><summary>展开完整差异</summary><ul><li>$ref: '#/components/schemas/ResponsesStreamEvent'</li><li>- $ref: '#/components/schemas/Usage'</li><li>- $ref: '#/components/schemas/ResponseCreatedEvent'</li><li>- $ref: '#/components/schemas/ResponseInProgressEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputItemAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseContentPartAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseContentPartDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseFunctionCallArgumentsDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseFunctionCallArgumentsDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputItemDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseCompletedEvent'</li><li>- $ref: '#/components/schemas/ResponseIncompleteEvent'</li><li>- $ref: '#/components/schemas/ResponseFailedEvent'</li><li>$ref: '#/components/schemas/StreamContentPart'</li><li>$ref: '#/components/schemas/ReasoningSummaryPart'</li></ul></details> |

#### 来源 / minimax-cn-video-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-cn-video-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-anthropic-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：For `auto`, `any`, and `tool`, `MiniMax-M4` also supports the optional `disable_parallel_tool_use: true` field to limit the model to at most one tool call per turn. |
| extraction | 新增 | 未记录 | 未记录 |
| tables | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Supported Parameters</li><li>headers：• Parameter<br>• Support Status<br>• Description</li><li>rows：列表（17 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• Supported<br>• Model ID</li><li>• `messages`<br>• Supported<br>• Supports text, image, video, tool use, tool result, and thinking blocks (`DeepSeek-Flash` supports text and image)</li><li>• `max_tokens`<br>• Supported<br>• Maximum number of tokens to generate. Thinking tokens count toward it too, so a value that is too small yields `stop_reason: "max_tokens"` with no text output</li><li>• `stream`<br>• Supported<br>• Streaming response</li><li>• `system`<br>• Supported<br>• System prompt</li><li>• `tool_choice`<br>• Partial support<br>• Tool selection strategy; only `auto` is supported</li><li>• `tools`<br>• Supported<br>• Tool definitions</li><li>• `metadata`<br>• Supported<br>• Metadata</li><li>• `thinking`<br>• Supported<br>• Controls thinking behavior (`adaptive` / `enabled` / `disabled`); see [Thinking Control](#thinking-control)</li><li>• `output_config.effort`<br>• Partial support<br>• Tunes thinking depth (`low`, `medium`, `high`, `xhigh`, `max`, plus `none` on `DeepSeek-Flash`); see [Compare Models](https://platform.minimax.io/docs/guides/text-models-matrix.md)</li><li>• `temperature`<br>• Model-dependent<br>• Fixed at `1` on MiniMax models; supported when thinking is off on `DeepSeek-Flash` (`[0, 2]`), see [Compare Models](https://platform.minimax.io/docs/guides/text-models-matrix.md)</li><li>• `top_p`<br>• Model-dependent<br>• Fixed at `0.95` on MiniMax models; supported when thinking is on on `DeepSeek-Flash` (`[0.95, 1]`), see [Compare Models](https://platform.minimax.io/docs/guides/text-models-matrix.md)</li><li>• `top_k`<br>• Ignored<br>• This parameter will be ignored</li><li>• `stop_sequences`<br>• Ignored<br>• This parameter will be ignored</li><li>• `mcp_servers`<br>• Ignored<br>• This parameter will be ignored</li><li>• `context_management`<br>• Ignored<br>• This parameter will be ignored</li><li>• `container`<br>• Ignored<br>• This parameter will be ignored</li></ul></details></li></ul></details></li><li>heading：Messages Field Support<br>headers：• Field Type<br>• Support Status<br>• Description<br>rows：• • `type="text"`<br>• Supported<br>• Text messages<br>• • `type="image"`<br>• Supported<br>• Image input via URL or base64. Supports JPEG, PNG, GIF, WEBP<br>• • `type="video"`<br>• Partial support<br>• Video input via URL, base64, or `mm_file://{file_id}`. Supports MP4, AVI, MOV, MKV (not supported on `DeepSeek-Flash`)<br>• • `type="tool_use"`<br>• Supported<br>• Tool calls<br>• • `type="tool_result"`<br>• Supported<br>• Tool call results<br>• • `type="thinking"`<br>• Supported<br>• Reasoning content. Return the block unchanged in multi-turn thinking conversations</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Input Limits</li><li>headers：• Item<br>• Limit</li><li>rows：列表（9 项）<details><summary>展开完整内容</summary><ul><li>• Format<br>• Images: JPEG, PNG, GIF, WEBP. Videos: MP4, AVI, MOV, MKV</li><li>• File size<br>• With URL or base64 input, images can be up to 10 MB and videos up to 50 MB. For larger videos, upload through the Files API and pass `mm_file://{file_id}`; Files API videos can be up to 512 MB</li><li>• Request body<br>• Up to 128 MB</li><li>• Count<br>• Up to 200 images and 20 videos across all `messages` in one request, including previous turns</li><li>• Dimensions<br>• Image and video width and height must be greater than 0, and the aspect ratio must not exceed 200:1</li><li>• Video stream<br>• Videos must contain a video stream; audio-only files are not supported</li><li>• Video duration<br>• Greater than 0 and no longer than 30 minutes</li><li>• Sampled frames<br>• The number of sampled frames is `round(duration × fps / 2) × 2`. It must be at least 2 and no more than the video's actual total frame count. It always fails when `duration × fps` is less than 1, and usually fails when `fps` exceeds the video's own frame rate</li><li>• Total video pixels<br>• `scaled frame width × scaled frame height × sampled frames / 2` must not exceed 301,056,000. Frames are scaled by `detail` or `max_long_side_pixel`, with a longest-side limit of 504 for `low`, 672 for `default`, and 1288 for `high`. For example, a 16:9 video at `fps` 2 supports about 19 minutes with `default` and about 5 minutes with `high`</li></ul></details></li></ul></details></li><li>heading：Input Limits<br>headers：• `detail`<br>• Rough single-image token usage<br>rows：• • `low`<br>• Usually a few hundred tokens, up to \~600<br>• • `default`<br>• Often \~1k-3k tokens, up to \~5k<br>• • `high`<br>• Often several thousand tokens, up to \~15k+</li></ul></details> | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Supported Parameters</li><li>headers：• Parameter<br>• Support Status<br>• Description</li><li>rows：列表（17 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• Supported<br>• Model ID</li><li>• `messages`<br>• Supported<br>• Supports text, image, video, tool use, tool result, and thinking blocks (`DeepSeek-Flash` supports text and image)</li><li>• `max_tokens`<br>• Supported<br>• Maximum number of tokens to generate. Thinking tokens count toward it too, so a value that is too small yields `stop_reason: "max_tokens"` with no text output</li><li>• `stream`<br>• Supported<br>• Streaming response</li><li>• `system`<br>• Supported<br>• System prompt</li><li>• `tool_choice`<br>• Varies by model<br>• Tool selection strategy (`auto`, `any`, `tool`, `none`, and `disable_parallel_tool_use`). Full strategies are supported only by `MiniMax-M4` (excluding US Hosting `api-us.minimax.io`); other models and US Hosting only support `auto`. See [Tool Choice](#tool-choice)</li><li>• `tools`<br>• Supported<br>• Tool definitions</li><li>• `metadata`<br>• Supported<br>• Metadata</li><li>• `thinking`<br>• Supported<br>• Controls thinking behavior (`adaptive` / `enabled` / `disabled`); see [Thinking Control](#thinking-control)</li><li>• `output_config.effort`<br>• Partial support<br>• Tunes thinking depth (`low`, `medium`, `high`, `xhigh`, `max`, plus `none` on `DeepSeek-Flash`); see [Compare Models](https://platform.minimax.io/docs/guides/text-models-matrix.md)</li><li>• `temperature`<br>• Model-dependent<br>• Fixed at `1` on MiniMax models; supported when thinking is off on `DeepSeek-Flash` (`[0, 2]`), see [Compare Models](https://platform.minimax.io/docs/guides/text-models-matrix.md)</li><li>• `top_p`<br>• Model-dependent<br>• Fixed at `0.95` on MiniMax models; supported when thinking is on on `DeepSeek-Flash` (`[0.95, 1]`), see [Compare Models](https://platform.minimax.io/docs/guides/text-models-matrix.md)</li><li>• `top_k`<br>• Ignored<br>• This parameter will be ignored</li><li>• `stop_sequences`<br>• Ignored<br>• This parameter will be ignored</li><li>• `mcp_servers`<br>• Ignored<br>• This parameter will be ignored</li><li>• `context_management`<br>• Ignored<br>• This parameter will be ignored</li><li>• `container`<br>• Ignored<br>• This parameter will be ignored</li></ul></details></li></ul></details></li><li>heading：Tool Choice (tool\_choice)<br>headers：• Value<br>• Description<br>rows：• • `{"type": "auto"}`<br>• Let the model decide whether to call tools (default)<br>• • `{"type": "any"}`<br>• Force the model to call at least one tool declared in `tools` (supported only by `MiniMax-M4`)<br>• • `{"type": "tool", "name": " "}`<br>• Force the model to call a specific tool (supported only by `MiniMax-M4`)<br>• • `{"type": "none"}`<br>• Do not call any tool (supported only by `MiniMax-M4`)</li><li>heading：Messages Field Support<br>headers：• Field Type<br>• Support Status<br>• Description<br>rows：• • `type="text"`<br>• Supported<br>• Text messages<br>• • `type="image"`<br>• Supported<br>• Image input via URL or base64. Supports JPEG, PNG, GIF, WEBP<br>• • `type="video"`<br>• Partial support<br>• Video input via URL, base64, or `mm_file://{file_id}`. Supports MP4, AVI, MOV, MKV (not supported on `DeepSeek-Flash`)<br>• • `type="tool_use"`<br>• Supported<br>• Tool calls<br>• • `type="tool_result"`<br>• Supported<br>• Tool call results<br>• • `type="thinking"`<br>• Supported<br>• Reasoning content. Return the block unchanged in multi-turn thinking conversations</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Input Limits</li><li>headers：• Item<br>• Limit</li><li>rows：列表（9 项）<details><summary>展开完整内容</summary><ul><li>• Format<br>• Images: JPEG, PNG, GIF, WEBP. Videos: MP4, AVI, MOV, MKV</li><li>• File size<br>• With URL or base64 input, images can be up to 10 MB and videos up to 50 MB. For larger videos, upload through the Files API and pass `mm_file://{file_id}`; Files API videos can be up to 512 MB</li><li>• Request body<br>• Up to 128 MB</li><li>• Count<br>• Up to 200 images and 20 videos across all `messages` in one request, including previous turns</li><li>• Dimensions<br>• Image and video width and height must be greater than 0, and the aspect ratio must not exceed 200:1</li><li>• Video stream<br>• Videos must contain a video stream; audio-only files are not supported</li><li>• Video duration<br>• Greater than 0 and no longer than 30 minutes</li><li>• Sampled frames<br>• The number of sampled frames is `round(duration × fps / 2) × 2`. It must be at least 2 and no more than the video's actual total frame count. It always fails when `duration × fps` is less than 1, and usually fails when `fps` exceeds the video's own frame rate</li><li>• Total video pixels<br>• `scaled frame width × scaled frame height × sampled frames / 2` must not exceed 301,056,000. Frames are scaled by `detail` or `max_long_side_pixel`, with a longest-side limit of 504 for `low`, 672 for `default`, and 1288 for `high`. For example, a 16:9 video at `fps` 2 supports about 19 minutes with `default` and about 5 minutes with `high`</li></ul></details></li></ul></details></li><li>heading：Input Limits<br>headers：• `detail`<br>• Rough single-image token usage<br>rows：• • `low`<br>• Usually a few hundred tokens, up to \~600<br>• • `default`<br>• Often \~1k-3k tokens, up to \~5k<br>• • `high`<br>• Often several thousand tokens, up to \~15k+</li></ul></details> |

#### 来源 / minimax-global-audio-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-file-upload-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-function-call-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-image-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-m-plan-intro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-m-plan-page

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-mcp-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-model-catalog

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-model-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 52 项）<details><summary>展开完整差异</summary><ul><li>For optional US Hosting (`MiniMax-M4` / `MiniMax-M4-Highspeed`, pay-as-you-go API Key only), send requests to `https://api-us.minimax.io/v1/responses`. US Hosting does not support `text.format.type: "json_object"`, full `tool_choice` strategies, or `parallel_tool_calls`. See [Models](https://platform.minimax.io/docs/guides/models-intro.md) for details.</li><li>reasoning_tokens: 17</li><li>reasoning_tokens: 24</li><li>at most one tool call per turn (ignored when `tool_choice` is</li><li>Whether parallel tool calls are enabled. Echoes the request's</li><li>`parallel_tool_calls` value, defaulting to `true` when omitted</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartDoneEvent'</li><li>Emitted when a new output item (`message`, `reasoning`, or</li><li>Emitted when a new content part (`output_text` or `reasoning_text`) is</li><li>ResponseReasoningTextDeltaEvent:</li><li>title: response.reasoning_text.delta</li><li>description: Incremental reasoning text chunk (`delta` is a string fragment).</li><li>- response.reasoning_text.delta</li><li>description: Always `response.reasoning_text.delta`.</li><li>description: Incremental reasoning text fragment.</li><li>ResponseReasoningTextDoneEvent:</li><li>title: response.reasoning_text.done</li><li>description: Emitted when a `reasoning_text` part finishes, carrying the full `text`.</li><li>- response.reasoning_text.done</li><li>description: Always `response.reasoning_text.done`.</li><li>description: Complete reasoning text.</li><li>ResponseReasoningSummaryPartAddedEvent:</li><li>title: response.reasoning_summary_part.added</li><li>Emitted when a reasoning summary part starts (when reasoning</li><li>- response.reasoning_summary_part.added</li><li>description: Always `response.reasoning_summary_part.added`.</li><li>description: Index of the summary part within `reasoning.summary`.</li><li>$ref: '#/components/schemas/ReasoningSummaryPart'</li><li>ResponseReasoningSummaryTextDeltaEvent:</li><li>title: response.reasoning_summary_text.delta</li><li>description: Incremental reasoning summary text chunk (`delta` is a string fragment).</li><li>- response.reasoning_summary_text.delta</li><li>description: Always `response.reasoning_summary_text.delta`.</li><li>description: Incremental reasoning summary text fragment.</li><li>ResponseReasoningSummaryTextDoneEvent:</li><li>title: response.reasoning_summary_text.done</li><li>description: Emitted when reasoning summary text finishes, carrying the full `text`.</li><li>- response.reasoning_summary_text.done</li><li>description: Always `response.reasoning_summary_text.done`.</li><li>description: Complete reasoning summary text.</li><li>ResponseReasoningSummaryPartDoneEvent:</li><li>title: response.reasoning_summary_part.done</li><li>description: Emitted when a reasoning summary part completes.</li><li>- response.reasoning_summary_part.done</li><li>description: Always `response.reasoning_summary_part.done`.</li><li>title: reasoning_text</li><li>description: Always `reasoning_text`.</li></ul></details> |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：For optional US Hosting (`MiniMax-M4` / `MiniMax-M4-Highspeed`, pay-as-you-go API Key only), send requests to `https://api-us.minimax.io/v1/responses`. See [Models](https://platform.minimax.io/docs/guides/models-intro.md) for details. | 差异片段（新增；相同内容已省略）：For optional US Hosting (`MiniMax-M4` / `MiniMax-M4-Highspeed`, pay-as-you-go API Key only), send requests to `https://api-us.minimax.io/v1/responses`. US Hosting does not support `text.format.type: "json_object"`, full `tool_choice` strategies, or `parallel_tool_calls`. See [Models](https://platform.minimax.io/docs/guides/models-intro.md) for details. |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：$ref: '#/components/schemas/Usage' | 差异项（新增 23 项）<details><summary>展开完整差异</summary><ul><li>$ref: '#/components/schemas/ResponsesStreamEvent'</li><li>- $ref: '#/components/schemas/Usage'</li><li>- $ref: '#/components/schemas/ResponseCreatedEvent'</li><li>- $ref: '#/components/schemas/ResponseInProgressEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputItemAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseContentPartAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartAddedEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryTextDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseReasoningSummaryPartDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseContentPartDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseFunctionCallArgumentsDeltaEvent'</li><li>- $ref: '#/components/schemas/ResponseFunctionCallArgumentsDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseOutputItemDoneEvent'</li><li>- $ref: '#/components/schemas/ResponseCompletedEvent'</li><li>- $ref: '#/components/schemas/ResponseIncompleteEvent'</li><li>- $ref: '#/components/schemas/ResponseFailedEvent'</li><li>$ref: '#/components/schemas/StreamContentPart'</li><li>$ref: '#/components/schemas/ReasoningSummaryPart'</li></ul></details> |

#### 来源 / minimax-global-video-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `minimax-cn-model-catalog` · MiniMax 中国站模型列表 | https://platform.minimax.cn/docs/faq/models.md | 2026-12-29T05:17:18.392Z | 200 | `sha256:3b2f92a2be0c9d758acfcd5df2c399d5d1eb3debfbe80a5917a1de0ad2e80f04` |
| cn | `minimax-cn-pricing` · MiniMax 中国站定价概览 | https://platform.minimax.cn/docs/pricing/overview.md | 2026-12-29T05:17:14.862Z | 200 | `sha256:a3c45572fee4accfb7d24a0a919a30a498215c1f97195a6f7bc8a13aa1ef6f71` |
| cn | `minimax-cn-video-api` · MiniMax 中国站视频生成接口规格 | https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md | 2026-12-29T05:17:18.975Z | 200 | `sha256:4e6121264785953b73696264a0409687638328b40ae48638c36c04c8915204ca` |
| cn | `minimax-cn-video-guide` · MiniMax 中国站通用视频模型说明 | https://platform.minimax.cn/docs/guides/video-generation.md | 2026-12-29T05:17:18.973Z | 200 | `sha256:43ef5a0584cf2fddfb12ec1cddb0cb5fe7ad94c56e8e24c90b4ed43be7ce7e3f` |
| cn | `minimax-cn-asr-api` · MiniMax 中国站语音识别接口规格 | https://platform.minimax.cn/docs/api-reference/speech-to-text.md | 2026-12-29T05:17:20.220Z | 200 | `sha256:bf7a4ee6c166980a4a4157b0b3ad43cf85c07133a4b9d96d4f3fa1368adafd9f` |
| cn | `minimax-cn-audio-guide` · MiniMax 中国站语音生成通用指南 | https://platform.minimax.cn/docs/guides/speech-t2a-websocket.md | 2026-12-29T05:17:19.587Z | 200 | `sha256:4130802b033d034b9b16944e01741858b2cf205fcc93bc1fc3549db4dc31c28b` |
| cn | `minimax-cn-image-guide` · MiniMax 中国站图像生成通用指南 | https://platform.minimax.cn/docs/guides/image-generation.md | 2026-12-29T05:17:20.788Z | 200 | `sha256:d8bd60bc07f2bb960a911aca9fe63e9fa9f0e6baf7a91f09f08785e3d3b1d82f` |
| cn | `minimax-cn-model-overview` · MiniMax 中国站模型概览（含音乐型号状态与 API 准入说明） | https://platform.minimax.cn/docs/guides/models-intro.md | 2026-12-29T05:17:20.823Z | 200 | `sha256:63802e4ddbb7d679e57c686284bb60b6d5dbccfea425af74d61a375cf91e160c` |
| cn | `minimax-cn-anthropic-api` · MiniMax 中国站 Anthropic API 兼容与推理参数规格 | https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md | 2026-12-29T05:17:21.417Z | 200 | `sha256:6ef661049c969576b9e88b990243c701d2cc305430ecea972a6456f6cb6e571f` |
| cn | `minimax-cn-function-call-api` · MiniMax 中国站 M3 工具调用与交错思维文档 | https://platform.minimax.cn/docs/guides/text-generation.md | 2026-12-29T05:17:21.414Z | 200 | `sha256:413c03c066a26dfa059c56078516324823e0eb6d5de08c308b653c9b062920e2` |
| cn | `minimax-cn-responses-api` · MiniMax 中国站 Responses API 接口规格 | https://platform.minimax.cn/docs/api-reference/responses-create.md | 2026-12-29T05:17:22.008Z | 200 | `sha256:d22538e7a26eb0a483967f46cb0ddba06acf2e0b6aec2b69c685840bbaad6a7d` |
| cn | `minimax-cn-file-upload-api` · MiniMax 中国站文件管理与上传接口规格 | https://platform.minimax.cn/docs/api-reference/file-management-upload.md | 2026-12-29T05:17:21.996Z | 200 | `sha256:01aa8c3c1c7ab7789fc40cacfb8591957abff667dbd3e21d1c80e3c561981e15` |
| cn | `minimax-cn-mcp-guide` · MiniMax 中国站 M Plan MCP 指南 | https://platform.minimax.cn/docs/guides/token-plan-mcp-guide.md | 2026-12-29T05:17:22.599Z | 200 | `sha256:25976051458dbc108657bedd9e5cbc035172ef9f0828c183b432b02d45b20f50` |
| cn | `minimax-cn-m-plan-page` · MiniMax 中国站 M Plan 档位与价格 | https://www.minimax.cn/m-plan | 2026-12-29T05:17:23.810Z | 200 | `sha256:e906363f4e14eb5c48f414b3190d351f813549a25f10319dfe1a8c876f2a12e4` |
| cn | `minimax-cn-m-plan-intro` · MiniMax 中国站 M Plan 档位使用参考原文 | https://platform.minimax.cn/docs/m-plan/intro.md | 2026-12-29T05:17:24.375Z | 200 | `sha256:bd25accc3180a1e146c12b1a5cfb71c9dd76fc852076604220a8d143537c1bd9` |
| global | `minimax-global-model-catalog` · MiniMax 国际站模型列表 | https://platform.minimax.io/docs/faq/models.md | 2026-12-29T05:17:24.037Z | 200 | `sha256:33cdbdc991e16169aaa92c93f475d8492d7a2a09eaa6d539a0de1542ab1794f6` |
| global | `minimax-global-video-guide` · MiniMax International General Video Model Guide | https://platform.minimax.io/docs/guides/video-generation.md | 2026-12-29T05:17:24.453Z | 200 | `sha256:dd0b55af98f285b85d1cfac7aca151412e4281e397764f98fca9f4fbb6dcdac8` |
| global | `minimax-global-audio-guide` · MiniMax International General Speech Generation Guide | https://platform.minimax.io/docs/guides/speech-t2a-websocket.md | 2026-12-29T05:17:24.445Z | 200 | `sha256:7150559fbdcd0713270285507a8ddc292ffa86cb3644123430d0a1376c2e4f21` |
| global | `minimax-global-image-guide` · MiniMax International General Image Generation Guide | https://platform.minimax.io/docs/guides/image-generation.md | 2026-12-29T05:17:24.516Z | 200 | `sha256:2145b7b41f3a3dd7e5043f6baec07445067fccdd8100b82308feeeb5b6553f56` |
| global | `minimax-global-model-overview` · MiniMax International Models overview (music models and API eligibility) | https://platform.minimax.io/docs/guides/models-intro.md | 2026-12-29T05:17:24.514Z | 200 | `sha256:b38a031a4aba1bc18b9fbd2359ea0bec3b4040e00821dd3083a04647116c7365` |
| global | `minimax-global-pricing` · MiniMax 国际站定价概览 | https://platform.minimax.io/docs/pricing/overview.md | 2026-12-29T05:17:24.632Z | 200 | `sha256:bc7e2160ab1bbe174d5a40cfd5fc83de8c5c14b43fde06a6b1cf64cfa21e32ef` |
| global | `minimax-global-file-upload-api` · MiniMax International File Management and Upload API | https://platform.minimax.io/docs/api-reference/file-management-upload.md | 2026-12-29T05:17:24.574Z | 200 | `sha256:c7946bc8c3312623245c2c1e9a619928de6d981c147efcc13ec47bc23674c500` |
| global | `minimax-global-mcp-guide` · MiniMax International M Plan MCP Guide | https://platform.minimax.io/docs/guides/token-plan-mcp-guide.md | 2026-12-29T05:17:24.704Z | 200 | `sha256:06d5f36cbca0e8823643efbb893cdd8dc9e29153f14af4007ed469fb2b7872ef` |
| global | `minimax-global-anthropic-api` · MiniMax 国际站 Anthropic API compatibility and reasoning parameters | https://platform.minimax.io/docs/api-reference/text-anthropic-api.md | 2026-12-29T05:17:24.704Z | 200 | `sha256:35b1a6acacf3bb0050e29cf93b6013c110288a2d5b9694e0e3a2f1088b88243c` |
| global | `minimax-global-responses-api` · MiniMax International Responses API specification | https://platform.minimax.io/docs/api-reference/responses-create.md | 2026-12-29T05:17:24.773Z | 200 | `sha256:09b8a020b321a1170b2935e38b57aeafa45d4860932e017541bbdcaea021603d` |
| global | `minimax-global-function-call-api` · MiniMax International M3 tool calling and interleaved thinking guide | https://platform.minimax.io/docs/guides/text-generation.md | 2026-12-29T05:17:24.774Z | 200 | `sha256:d2d8a3917f271f5c1422da070b41bec3ff1963c6c22ac7301b7e5e9959929091` |
| global | `minimax-global-m-plan-page` · MiniMax Global M Plan tiers and pricing | https://www.minimax.io/m-plan | 2026-12-29T05:17:25.042Z | 200 | `sha256:962407c8f58a1c8f23599a924afdc72868be35fc4e0973a41ac0d23a7f86b332` |
| global | `minimax-global-m-plan-intro` · MiniMax International M Plan tier usage guide wording | https://platform.minimax.io/docs/m-plan/intro.md | 2026-12-29T05:17:24.830Z | 200 | `sha256:8a6b4e36d05a02d0cb70cee4b4fa6c1ab803504cfa814656caf1958a061cc08d` |

## minimax 专属证据与核对说明

### MiniMax IR 观察候选

- IR 指纹：`sha256:8c3774fc3233943c84eae027c193006b7917ba614af86e39f1ea73f69905c83f`
- 来源快照：28 份
- 当前输出保留 CN/Global 目录、价格和 API 文档观察，不投影领域字段。

#### 待人工核对

- 目录状态、Token 价格、视频/语音 API、协议参数和计划权益仍需按市场映射到 IR 领域字段；当前统一候选只保留来源观察。
- 官方概览未解析到音乐章节；当前和历史目录状态待核对，仍保留定价页记录。
- 官方概览未解析到音乐章节；当前和历史目录状态待核对，仍保留定价页记录。

#### 来源快照

- `minimax-cn-model-catalog`：https://platform.minimax.cn/docs/faq/models.md
- `minimax-cn-pricing`：https://platform.minimax.cn/docs/pricing/overview.md
- `minimax-cn-video-api`：https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md
- `minimax-cn-video-guide`：https://platform.minimax.cn/docs/guides/video-generation.md
- `minimax-cn-asr-api`：https://platform.minimax.cn/docs/api-reference/speech-to-text.md
- `minimax-cn-audio-guide`：https://platform.minimax.cn/docs/guides/speech-t2a-websocket.md
- `minimax-cn-image-guide`：https://platform.minimax.cn/docs/guides/image-generation.md
- `minimax-cn-model-overview`：https://platform.minimax.cn/docs/guides/models-intro.md
- `minimax-cn-anthropic-api`：https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md
- `minimax-cn-function-call-api`：https://platform.minimax.cn/docs/guides/text-generation.md
- `minimax-cn-responses-api`：https://platform.minimax.cn/docs/api-reference/responses-create.md
- `minimax-cn-file-upload-api`：https://platform.minimax.cn/docs/api-reference/file-management-upload.md
- `minimax-cn-mcp-guide`：https://platform.minimax.cn/docs/guides/token-plan-mcp-guide.md
- `minimax-cn-m-plan-page`：https://www.minimax.cn/m-plan
- `minimax-cn-m-plan-intro`：https://platform.minimax.cn/docs/m-plan/intro.md
- `minimax-global-model-catalog`：https://platform.minimax.io/docs/faq/models.md
- `minimax-global-video-guide`：https://platform.minimax.io/docs/guides/video-generation.md
- `minimax-global-audio-guide`：https://platform.minimax.io/docs/guides/speech-t2a-websocket.md
- `minimax-global-image-guide`：https://platform.minimax.io/docs/guides/image-generation.md
- `minimax-global-model-overview`：https://platform.minimax.io/docs/guides/models-intro.md
- `minimax-global-pricing`：https://platform.minimax.io/docs/pricing/overview.md
- `minimax-global-file-upload-api`：https://platform.minimax.io/docs/api-reference/file-management-upload.md
- `minimax-global-mcp-guide`：https://platform.minimax.io/docs/guides/token-plan-mcp-guide.md
- `minimax-global-anthropic-api`：https://platform.minimax.io/docs/api-reference/text-anthropic-api.md
- `minimax-global-responses-api`：https://platform.minimax.io/docs/api-reference/responses-create.md
- `minimax-global-function-call-api`：https://platform.minimax.io/docs/guides/text-generation.md
- `minimax-global-m-plan-page`：https://www.minimax.io/m-plan
- `minimax-global-m-plan-intro`：https://platform.minimax.io/docs/m-plan/intro.md
