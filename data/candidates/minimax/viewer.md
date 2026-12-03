# minimax 自动采集结果

**采集状态：invalid_data** — 候选报告存在变化，但没有生成完整的候选 JSON 和评审 Markdown

---

# minimax 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `minimax` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-03T07:49:33.609Z |
| 前一候选指纹 | `sha256:f243374f285a3bfe213d3195032c2afa1b54cb2c7e24485cb2f8fcd99ff48b32` |
| 本次候选指纹 | `sha256:d0851ed163e52b395592b412143a1bfda119cb8f8a017beb823dea9260473135` |
| 来源快照 | 28 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 56 项，更新 13 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / minimax-cn-anthropic-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |
| tables | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>heading：支持的模型<br>headers：• 模型名称<br>• 上下文窗口<br>• 模型介绍<br>rows：• • MiniMax-M3.1-Flash<br>• 1,000,000<br>• **原生多模态、1M 上下文的 Frontier Coding 模型，思考深度可调**<br>• • MiniMax-M3<br>• 1,000,000<br>• **原生多模态、1M 上下文的 Frontier Coding 模型**</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：支持的参数</li><li>headers：• 参数<br>• 支持状态<br>• 说明</li><li>rows：列表（18 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• 完全支持<br>• 支持 `MiniMax-M3.1-Flash` `MiniMax-M3` 模型</li><li>• `messages`<br>• 部分支持<br>• `MiniMax-M3.1-Flash` 和 `MiniMax-M3` 支持文本、图片、视频、工具调用、工具结果和 thinking 内容块</li><li>• `max_tokens`<br>• 完全支持<br>• 最大生成 token 数。思考 token 也计入此上限，设置过小会导致 `stop_reason` 为 `max_tokens` 且无文本输出</li><li>• `stream`<br>• 完全支持<br>• 流式响应</li><li>• `system`<br>• 完全支持<br>• 系统提示词</li><li>• `tool_choice`<br>• 部分支持<br>• 工具选择策略，仅支持 `auto`</li><li>• `tools`<br>• 完全支持<br>• 工具定义</li><li>• `thinking`<br>• 完全支持<br>• `MiniMax-M3.1-Flash` 强制开启 thinking，传入 `disabled` 会返回 `400`。`MiniMax-M3` 默认关闭 thinking，可通过 `adaptive` 开启。</li><li>• `output_config.effort`<br>• 完全支持<br>• 调节 `MiniMax-M3.1-Flash` 的思考深度，可取 `low`、`medium`、`high`、`xhigh`、`max`；省略时默认为 `max`。</li><li>• `metadata`<br>• 完全支持<br>• 元信息</li><li>• `service_tier`<br>• 完全支持<br>• 请求准入服务层级。支持的取值为 `standard` 和 `priority`；省略时默认使用 `standard`。`priority` 的[价格](https://platform.minimaxi.com/docs/pricing/overview.md#models/text)为 `standard` 的 1.5 倍，并会确保请求获得优先准入，使其排在其他请求之前处理，从而带来更快响应并减少失败。`MiniMax-M3.1-Flash` 不支持该字段。</li><li>• `temperature`<br>• 忽略<br>• 暂不支持指定，传入的值不会生效。`MiniMax-M3.1-Flash` 和 `MiniMax-M3` 固定使用 1</li><li>• `top_p`<br>• 忽略<br>• 暂不支持指定，传入的值不会生效。`MiniMax-M3.1-Flash` 和 `MiniMax-M3` 固定使用 0.95。若传入，取值需在 (0, 1] 范围内</li><li>• `top_k`<br>• 忽略<br>• 该参数会被忽略</li><li>• `stop_sequences`<br>• 忽略<br>• 该参数会被忽略</li><li>• `mcp_servers`<br>• 忽略<br>• 该参数会被忽略</li><li>• `context_management`<br>• 忽略<br>• 该参数会被忽略</li><li>• `container`<br>• 忽略<br>• 该参数会被忽略</li></ul></details></li></ul></details></li><li>heading：Thinking 控制<br>headers：• 模型<br>• 省略 `thinking`<br>• `{"type": "adaptive"}`<br>• `{"type": "disabled"}`<br>rows：• • `MiniMax-M3.1-Flash`<br>• 开启 thinking<br>• 开启 thinking<br>• **返回 `400`**，thinking 无法关闭<br>• • `MiniMax-M3`<br>• 关闭 thinking<br>• 开启 thinking<br>• 保持 thinking 关闭</li><li>heading：Messages 字段支持<br>headers：• 字段类型<br>• 支持状态<br>• 说明<br>rows：• • `type="text"`<br>• 完全支持<br>• 文本消息<br>• • `type="image"`<br>• 仅 M3.1-Flash / M3<br>• 通过 URL 或 base64 输入图片，支持 JPEG、PNG、GIF、WEBP<br>• • `type="video"`<br>• 仅 M3.1-Flash / M3<br>• 通过 URL、base64 或 `mm_file://{file_id}` 输入视频，支持 MP4、AVI、MOV、MKV<br>• • `type="tool_use"`<br>• 完全支持<br>• 工具调用<br>• • `type="tool_result"`<br>• 完全支持<br>• 工具调用结果<br>• • `type="thinking"`<br>• 完全支持<br>• 推理内容。多轮 thinking 对话中需要原样回带</li><li>heading：输入限制<br>headers：• 维度<br>• 限制<br>rows：• • 格式<br>• 图片支持 JPEG、PNG、GIF、WEBP；视频支持 MP4、AVI、MOV、MKV<br>• • 文件大小<br>• URL 或 base64 输入时，图片最大 10 MB，视频最大 50 MB。更大的视频请通过 Files API 上传后传入 `mm_file://{file_id}`，最大 512 MB<br>• • 请求体<br>• 最大 64 MB<br>• • 数量<br>• 单次请求的 `messages`（含历史轮次）累计最多 200 张图片、20 个视频<br>• • 宽高<br>• 图片和视频的宽、高须大于 0，宽高比不超过 200:1<br>• • 视频轨<br>• 视频必须包含视频轨，纯音频文件不支持<br>• • 视频时长<br>• 大于 0，且不超过 30 分钟<br>• • 抽帧帧数<br>• 抽帧数按 `round(时长 × fps / 2) × 2` 计算，须不少于 2 且不超过视频实际总帧数。`时长 × fps` 小于 1 时一定无法满足；`fps` 高于视频本身的帧率时通常也无法满足<br>• • 视频像素总量<br>• `缩放后单帧宽 × 缩放后单帧高 × 抽帧数 / 2` 不超过 301,056,000。单帧按 `detail` 或 `max_long_side_pixel` 缩放，长边上限：`low` 504、`default` 672、`high` 1288。例如 16:9 视频在 `fps` 为 2 时，`default` 约支持 19 分钟，`high` 约支持 5 分钟</li><li>heading：输入限制<br>headers：• `detail`<br>• 单张图片粗略 token 用量<br>rows：• • `low`<br>• 通常为几百 token，最高约 600<br>• • `default`<br>• 通常约 1k-3k token，最高约 5k<br>• • `high`<br>• 通常为数千 token，最高约 15k+</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>heading：支持的模型<br>headers：• 模型名称<br>• 上下文窗口<br>• 模型介绍<br>rows：• • MiniMax-M3.1-Flash<br>• 1,000,000<br>• **原生多模态、1M 上下文的 Frontier Coding 模型，思考深度可调**<br>• • MiniMax-M3<br>• 1,000,000<br>• **原生多模态、1M 上下文的 Frontier Coding 模型**</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：支持的参数</li><li>headers：• 参数<br>• 支持状态<br>• 说明</li><li>rows：列表（18 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• 完全支持<br>• 支持 `MiniMax-M3.1-Flash` `MiniMax-M3` 模型</li><li>• `messages`<br>• 部分支持<br>• `MiniMax-M3.1-Flash` 和 `MiniMax-M3` 支持文本、图片、视频、工具调用、工具结果和 thinking 内容块</li><li>• `max_tokens`<br>• 完全支持<br>• 最大生成 token 数。思考 token 也计入此上限，设置过小会导致 `stop_reason` 为 `max_tokens` 且无文本输出</li><li>• `stream`<br>• 完全支持<br>• 流式响应</li><li>• `system`<br>• 完全支持<br>• 系统提示词</li><li>• `tool_choice`<br>• 部分支持<br>• 工具选择策略，仅支持 `auto`</li><li>• `tools`<br>• 完全支持<br>• 工具定义</li><li>• `thinking`<br>• 完全支持<br>• `MiniMax-M3.1-Flash` 强制开启 thinking，传入 `disabled` 会返回 `400`。`MiniMax-M3` 默认关闭 thinking，可通过 `adaptive` 开启。</li><li>• `output_config.effort`<br>• 完全支持<br>• 调节 `MiniMax-M3.1-Flash` 的思考深度，可取 `low`、`medium`、`high`、`xhigh`、`max`；省略时默认为 `max`。</li><li>• `metadata`<br>• 完全支持<br>• 元信息</li><li>• `service_tier`<br>• 完全支持<br>• 请求准入服务层级。支持的取值为 `standard` 和 `priority`；省略时默认使用 `standard`。`priority` 的[价格](https://platform.minimaxi.com/docs/pricing/overview.md#models/text)为 `standard` 的 1.5 倍，并会确保请求获得优先准入，使其排在其他请求之前处理，从而带来更快响应并减少失败。`MiniMax-M3.1-Flash` 不支持该字段。</li><li>• `temperature`<br>• 忽略<br>• 暂不支持指定，传入的值不会生效。`MiniMax-M3.1-Flash` 和 `MiniMax-M3` 固定使用 1</li><li>• `top_p`<br>• 忽略<br>• 暂不支持指定，传入的值不会生效。`MiniMax-M3.1-Flash` 和 `MiniMax-M3` 固定使用 0.95。若传入，取值需在 (0, 1] 范围内</li><li>• `top_k`<br>• 忽略<br>• 该参数会被忽略</li><li>• `stop_sequences`<br>• 忽略<br>• 该参数会被忽略</li><li>• `mcp_servers`<br>• 忽略<br>• 该参数会被忽略</li><li>• `context_management`<br>• 忽略<br>• 该参数会被忽略</li><li>• `container`<br>• 忽略<br>• 该参数会被忽略</li></ul></details></li></ul></details></li><li>heading：Thinking 控制<br>headers：• 模型<br>• 省略 `thinking`<br>• `{"type": "adaptive"}`<br>• `{"type": "disabled"}`<br>rows：• • `MiniMax-M3.1-Flash`<br>• 开启 thinking<br>• 开启 thinking<br>• **返回 `400`**，thinking 无法关闭<br>• • `MiniMax-M3`<br>• 关闭 thinking<br>• 开启 thinking<br>• 保持 thinking 关闭</li><li>heading：Messages 字段支持<br>headers：• 字段类型<br>• 支持状态<br>• 说明<br>rows：• • `type="text"`<br>• 完全支持<br>• 文本消息<br>• • `type="image"`<br>• 仅 M3.1-Flash / M3<br>• 通过 URL 或 base64 输入图片，支持 JPEG、PNG、GIF、WEBP<br>• • `type="video"`<br>• 仅 M3.1-Flash / M3<br>• 通过 URL、base64 或 `mm_file://{file_id}` 输入视频，支持 MP4、AVI、MOV、MKV<br>• • `type="tool_use"`<br>• 完全支持<br>• 工具调用<br>• • `type="tool_result"`<br>• 完全支持<br>• 工具调用结果<br>• • `type="thinking"`<br>• 完全支持<br>• 推理内容。多轮 thinking 对话中需要原样回带</li><li>heading：输入限制<br>headers：• 维度<br>• 限制<br>rows：• • 格式<br>• 图片支持 JPEG、PNG、GIF、WEBP；视频支持 MP4、AVI、MOV、MKV<br>• • 文件大小<br>• URL 或 base64 输入时，图片最大 10 MB，视频最大 50 MB。更大的视频请通过 Files API 上传后传入 `mm_file://{file_id}`，最大 512 MB<br>• • 请求体<br>• 最大 128 MB<br>• • 数量<br>• 单次请求的 `messages`（含历史轮次）累计最多 200 张图片、20 个视频<br>• • 宽高<br>• 图片和视频的宽、高须大于 0，宽高比不超过 200:1<br>• • 视频轨<br>• 视频必须包含视频轨，纯音频文件不支持<br>• • 视频时长<br>• 大于 0，且不超过 30 分钟<br>• • 抽帧帧数<br>• 抽帧数按 `round(时长 × fps / 2) × 2` 计算，须不少于 2 且不超过视频实际总帧数。`时长 × fps` 小于 1 时一定无法满足；`fps` 高于视频本身的帧率时通常也无法满足<br>• • 视频像素总量<br>• `缩放后单帧宽 × 缩放后单帧高 × 抽帧数 / 2` 不超过 301,056,000。单帧按 `detail` 或 `max_long_side_pixel` 缩放，长边上限：`low` 504、`default` 672、`high` 1288。例如 16:9 视频在 `fps` 为 2 时，`default` 约支持 19 分钟，`high` 约支持 5 分钟</li><li>heading：输入限制<br>headers：• `detail`<br>• 单张图片粗略 token 用量<br>rows：• • `low`<br>• 通常为几百 token，最高约 600<br>• • `default`<br>• 通常约 1k-3k token，最高约 5k<br>• • `high`<br>• 通常为数千 token，最高约 15k+</li></ul></details> |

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
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：`video_understanding` 支持格式与单文件大小上限：<br>&#124; 视频 &#124; mp4 / avi / mov / mkv &#124; 512 MB &#124; |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：components:<br>schemas:<br>UploadFileResp:<br>type: object | 差异片段（新增；相同内容已省略）：`video_understanding` 支持格式与单文件大小上限：<br>&#124; 类型 &#124; 扩展名 &#124; 单文件上限 &#124;<br>&#124; --- &#124; --- &#124; --- &#124;<br>&#124; 视频 &#124; mp4 / avi / mov / mkv &#124; 512 MB &#124; |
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
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：视频&amp;图片<br>MiniMax H3 MiniMax H3 Image<br>语音&amp;音乐<br>MiniMax Speech 2.8 MiniMax Music 3.0<br>MiniMax H3 Image NEW<br>MiniMax Speech 2.8 NEW | 差异项（新增；相同内容已省略）：MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8 探索 H3 Family |
| excerpt | 更新 | 差异片段（删除 20 项）<details><summary>展开完整差异</summary><ul><li>M Plan - MiniMax API 平台 模型</li><li>视频&amp;图片</li><li>MiniMax H3 MiniMax H3 Image</li><li>语音&amp;音乐</li><li>MiniMax Speech 2.8 MiniMax Music 3.0</li><li>API M Plan MiniMax Code 研究 关于我们</li><li>模型</li><li>MiniMax M3.1 Flash NEW</li><li>MiniMax M3 NEW</li><li>视频&amp;图片</li><li>MiniMax H3 NEW</li><li>MiniMax H3 Image NEW</li><li>语音&amp;音乐</li><li>MiniMax Speech 2.8 NEW</li><li>MiniMax Music 3.0 NEW</li><li>研究</li><li>公司介绍</li><li>新闻</li><li>投资者关系</li><li>加入我们</li></ul></details> | 差异片段（新增 15 项）<details><summary>展开完整差异</summary><ul><li>M Plan - MiniMax API 平台 研究</li><li>多模态模型</li><li>MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8 探索 H3 Family</li><li>近期研究</li><li>全部 Blog</li><li>API M Plan MiniMax Code 关于我们</li><li>了解 MiniMax</li><li>研究</li><li>MiniMax M3.1 Flash MiniMax M3</li><li>多模态模型</li><li>MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8 探索 H3 Family</li><li>近期研究</li><li>全部 Blog</li><li>了解 MiniMax</li><li>公司介绍 新闻 投资者关系 加入我们</li></ul></details> |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：M Plan - MiniMax API 平台 模型<br>API M Plan MiniMax Code 研究 关于我们 | 差异项（新增；相同内容已省略）：M Plan - MiniMax API 平台 研究<br>API M Plan MiniMax Code 关于我们 |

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
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：- URL / Base64 方式传入：视频文件 ≤ 50 MB，图片文件 ≤ 10 MB，请求体 ≤ 64 MB。 | 差异项（新增；相同内容已省略）：- URL / Base64 方式传入：视频文件 ≤ 50 MB，图片文件 ≤ 10 MB，请求体 ≤ 128 MB。 |
| extraction | 新增 | 未记录 | 未记录 |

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
| extraction | 新增 | 未记录 | 未记录 |
| tables | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>heading：Supported Models<br>headers：• Model Name<br>• Context Window<br>• Description<br>rows：• • MiniMax-M3.1-Flash<br>• 1,000,000<br>• **Frontier multimodal coding model with 1M context window and tunable thinking depth**<br>• • MiniMax-M3<br>• 1,000,000<br>• **Frontier multimodal coding model with 1M context window**</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Supported Parameters</li><li>headers：• Parameter<br>• Support Status<br>• Description</li><li>rows：列表（18 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• Fully supported<br>• supports `MiniMax-M3.1-Flash` `MiniMax-M3` models</li><li>• `messages`<br>• Partial support<br>• `MiniMax-M3.1-Flash` and `MiniMax-M3` support text, image, video, tool use, tool result, and thinking blocks</li><li>• `max_tokens`<br>• Fully supported<br>• Maximum number of tokens to generate. Thinking tokens count toward it too, so a value that is too small yields `stop_reason: "max_tokens"` with no text output</li><li>• `stream`<br>• Fully supported<br>• Streaming response</li><li>• `system`<br>• Fully supported<br>• System prompt</li><li>• `tool_choice`<br>• Partial support<br>• Tool selection strategy; only `auto` is supported</li><li>• `tools`<br>• Fully supported<br>• Tool definitions</li><li>• `metadata`<br>• Fully Supported<br>• Metadata</li><li>• `thinking`<br>• Fully Supported<br>• `MiniMax-M3.1-Flash` always thinks and returns `400` if `disabled` is sent. Thinking is off by default for `MiniMax-M3` and can be enabled with `adaptive`.</li><li>• `output_config.effort`<br>• Fully Supported<br>• Tunes thinking depth for `MiniMax-M3.1-Flash`. Accepts `low`, `medium`, `high`, `xhigh`, and `max`; defaults to `max` when omitted.</li><li>• `service_tier`<br>• Fully Supported<br>• Request admission tier. Supported values are `standard` and `priority`; if omitted, requests use `standard`. The `priority` [price](https://platform.minimax.io/docs/pricing/overview.md#models/text) is 1.5 times the `standard` price and ensures priority admission so the request is processed ahead of other requests, leading to faster responses and fewer failures. `MiniMax-M3.1-Flash` does not support this field.</li><li>• `temperature`<br>• Ignored<br>• Not supported yet; any value passed has no effect. `MiniMax-M3.1-Flash` and `MiniMax-M3` always use 1</li><li>• `top_p`<br>• Ignored<br>• Not supported yet; any value passed has no effect. `MiniMax-M3.1-Flash` and `MiniMax-M3` always use 0.95. If passed, the value must be within (0, 1]</li><li>• `top_k`<br>• Ignored<br>• This parameter will be ignored</li><li>• `stop_sequences`<br>• Ignored<br>• This parameter will be ignored</li><li>• `mcp_servers`<br>• Ignored<br>• This parameter will be ignored</li><li>• `context_management`<br>• Ignored<br>• This parameter will be ignored</li><li>• `container`<br>• Ignored<br>• This parameter will be ignored</li></ul></details></li></ul></details></li><li>heading：Thinking Control<br>headers：• Model<br>• `thinking` omitted<br>• `{"type": "adaptive"}`<br>• `{"type": "disabled"}`<br>rows：• • `MiniMax-M3.1-Flash`<br>• Thinking on<br>• Thinking on<br>• **Returns `400`** — thinking cannot be disabled<br>• • `MiniMax-M3`<br>• Thinking off<br>• Thinking on<br>• Thinking stays off</li><li>heading：Messages Field Support<br>headers：• Field Type<br>• Support Status<br>• Description<br>rows：• • `type="text"`<br>• Fully supported<br>• Text messages<br>• • `type="image"`<br>• M3.1-Flash / M3 only<br>• Image input via URL or base64. Supports JPEG, PNG, GIF, WEBP<br>• • `type="video"`<br>• M3.1-Flash / M3 only<br>• Video input via URL, base64, or `mm_file://{file_id}`. Supports MP4, AVI, MOV, MKV<br>• • `type="tool_use"`<br>• Fully supported<br>• Tool calls<br>• • `type="tool_result"`<br>• Fully supported<br>• Tool call results<br>• • `type="thinking"`<br>• Fully supported<br>• Reasoning content. Return the block unchanged in multi-turn thinking conversations</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Input Limits</li><li>headers：• Item<br>• Limit</li><li>rows：列表（9 项）<details><summary>展开完整内容</summary><ul><li>• Format<br>• Images: JPEG, PNG, GIF, WEBP. Videos: MP4, AVI, MOV, MKV</li><li>• File size<br>• With URL or base64 input, images can be up to 10 MB and videos up to 50 MB. For larger videos, upload through the Files API and pass `mm_file://{file_id}`; Files API videos can be up to 512 MB</li><li>• Request body<br>• Up to 64 MB</li><li>• Count<br>• Up to 200 images and 20 videos across all `messages` in one request, including previous turns</li><li>• Dimensions<br>• Image and video width and height must be greater than 0, and the aspect ratio must not exceed 200:1</li><li>• Video stream<br>• Videos must contain a video stream; audio-only files are not supported</li><li>• Video duration<br>• Greater than 0 and no longer than 30 minutes</li><li>• Sampled frames<br>• The number of sampled frames is `round(duration × fps / 2) × 2`. It must be at least 2 and no more than the video's actual total frame count. It always fails when `duration × fps` is less than 1, and usually fails when `fps` exceeds the video's own frame rate</li><li>• Total video pixels<br>• `scaled frame width × scaled frame height × sampled frames / 2` must not exceed 301,056,000. Frames are scaled by `detail` or `max_long_side_pixel`, with a longest-side limit of 504 for `low`, 672 for `default`, and 1288 for `high`. For example, a 16:9 video at `fps` 2 supports about 19 minutes with `default` and about 5 minutes with `high`</li></ul></details></li></ul></details></li><li>heading：Input Limits<br>headers：• `detail`<br>• Rough single-image token usage<br>rows：• • `low`<br>• Usually a few hundred tokens, up to \~600<br>• • `default`<br>• Often \~1k-3k tokens, up to \~5k<br>• • `high`<br>• Often several thousand tokens, up to \~15k+</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>heading：Supported Models<br>headers：• Model Name<br>• Context Window<br>• Description<br>rows：• • MiniMax-M3.1-Flash<br>• 1,000,000<br>• **Frontier multimodal coding model with 1M context window and tunable thinking depth**<br>• • MiniMax-M3<br>• 1,000,000<br>• **Frontier multimodal coding model with 1M context window**</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Supported Parameters</li><li>headers：• Parameter<br>• Support Status<br>• Description</li><li>rows：列表（18 项）<details><summary>展开完整内容</summary><ul><li>• `model`<br>• Fully supported<br>• supports `MiniMax-M3.1-Flash` `MiniMax-M3` models</li><li>• `messages`<br>• Partial support<br>• `MiniMax-M3.1-Flash` and `MiniMax-M3` support text, image, video, tool use, tool result, and thinking blocks</li><li>• `max_tokens`<br>• Fully supported<br>• Maximum number of tokens to generate. Thinking tokens count toward it too, so a value that is too small yields `stop_reason: "max_tokens"` with no text output</li><li>• `stream`<br>• Fully supported<br>• Streaming response</li><li>• `system`<br>• Fully supported<br>• System prompt</li><li>• `tool_choice`<br>• Partial support<br>• Tool selection strategy; only `auto` is supported</li><li>• `tools`<br>• Fully supported<br>• Tool definitions</li><li>• `metadata`<br>• Fully Supported<br>• Metadata</li><li>• `thinking`<br>• Fully Supported<br>• `MiniMax-M3.1-Flash` always thinks and returns `400` if `disabled` is sent. Thinking is off by default for `MiniMax-M3` and can be enabled with `adaptive`.</li><li>• `output_config.effort`<br>• Fully Supported<br>• Tunes thinking depth for `MiniMax-M3.1-Flash`. Accepts `low`, `medium`, `high`, `xhigh`, and `max`; defaults to `max` when omitted.</li><li>• `service_tier`<br>• Fully Supported<br>• Request admission tier. Supported values are `standard` and `priority`; if omitted, requests use `standard`. The `priority` [price](https://platform.minimax.io/docs/pricing/overview.md#models/text) is 1.5 times the `standard` price and ensures priority admission so the request is processed ahead of other requests, leading to faster responses and fewer failures. `MiniMax-M3.1-Flash` does not support this field.</li><li>• `temperature`<br>• Ignored<br>• Not supported yet; any value passed has no effect. `MiniMax-M3.1-Flash` and `MiniMax-M3` always use 1</li><li>• `top_p`<br>• Ignored<br>• Not supported yet; any value passed has no effect. `MiniMax-M3.1-Flash` and `MiniMax-M3` always use 0.95. If passed, the value must be within (0, 1]</li><li>• `top_k`<br>• Ignored<br>• This parameter will be ignored</li><li>• `stop_sequences`<br>• Ignored<br>• This parameter will be ignored</li><li>• `mcp_servers`<br>• Ignored<br>• This parameter will be ignored</li><li>• `context_management`<br>• Ignored<br>• This parameter will be ignored</li><li>• `container`<br>• Ignored<br>• This parameter will be ignored</li></ul></details></li></ul></details></li><li>heading：Thinking Control<br>headers：• Model<br>• `thinking` omitted<br>• `{"type": "adaptive"}`<br>• `{"type": "disabled"}`<br>rows：• • `MiniMax-M3.1-Flash`<br>• Thinking on<br>• Thinking on<br>• **Returns `400`** — thinking cannot be disabled<br>• • `MiniMax-M3`<br>• Thinking off<br>• Thinking on<br>• Thinking stays off</li><li>heading：Messages Field Support<br>headers：• Field Type<br>• Support Status<br>• Description<br>rows：• • `type="text"`<br>• Fully supported<br>• Text messages<br>• • `type="image"`<br>• M3.1-Flash / M3 only<br>• Image input via URL or base64. Supports JPEG, PNG, GIF, WEBP<br>• • `type="video"`<br>• M3.1-Flash / M3 only<br>• Video input via URL, base64, or `mm_file://{file_id}`. Supports MP4, AVI, MOV, MKV<br>• • `type="tool_use"`<br>• Fully supported<br>• Tool calls<br>• • `type="tool_result"`<br>• Fully supported<br>• Tool call results<br>• • `type="thinking"`<br>• Fully supported<br>• Reasoning content. Return the block unchanged in multi-turn thinking conversations</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Input Limits</li><li>headers：• Item<br>• Limit</li><li>rows：列表（9 项）<details><summary>展开完整内容</summary><ul><li>• Format<br>• Images: JPEG, PNG, GIF, WEBP. Videos: MP4, AVI, MOV, MKV</li><li>• File size<br>• With URL or base64 input, images can be up to 10 MB and videos up to 50 MB. For larger videos, upload through the Files API and pass `mm_file://{file_id}`; Files API videos can be up to 512 MB</li><li>• Request body<br>• Up to 128 MB</li><li>• Count<br>• Up to 200 images and 20 videos across all `messages` in one request, including previous turns</li><li>• Dimensions<br>• Image and video width and height must be greater than 0, and the aspect ratio must not exceed 200:1</li><li>• Video stream<br>• Videos must contain a video stream; audio-only files are not supported</li><li>• Video duration<br>• Greater than 0 and no longer than 30 minutes</li><li>• Sampled frames<br>• The number of sampled frames is `round(duration × fps / 2) × 2`. It must be at least 2 and no more than the video's actual total frame count. It always fails when `duration × fps` is less than 1, and usually fails when `fps` exceeds the video's own frame rate</li><li>• Total video pixels<br>• `scaled frame width × scaled frame height × sampled frames / 2` must not exceed 301,056,000. Frames are scaled by `detail` or `max_long_side_pixel`, with a longest-side limit of 504 for `low`, 672 for `default`, and 1288 for `high`. For example, a 16:9 video at `fps` 2 supports about 19 minutes with `default` and about 5 minutes with `high`</li></ul></details></li></ul></details></li><li>heading：Input Limits<br>headers：• `detail`<br>• Rough single-image token usage<br>rows：• • `low`<br>• Usually a few hundred tokens, up to \~600<br>• • `default`<br>• Often \~1k-3k tokens, up to \~5k<br>• • `high`<br>• Often several thousand tokens, up to \~15k+</li></ul></details> |

#### 来源 / minimax-global-audio-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-file-upload-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：`video_understanding`:<br>&#124; Video &#124; mp4 / avi / mov / mkv &#124; 512 MB &#124; |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：- t2a_async_input<br>- video_understanding<br>- video_generation_input<br>- image_generation_input<br>example: t2a_async_input | 差异片段（新增；相同内容已省略）：`video_understanding`:<br>&#124; Type &#124; Extensions &#124; Per-file limit &#124;<br>&#124; --- &#124; --- &#124; --- &#124;<br>&#124; Video &#124; mp4 / avi / mov / mkv &#124; 512 MB &#124;<br>Supported formats and per-file size limits for |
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
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Video &amp; Image<br>MiniMax H3 MiniMax H3 Image<br>SPEECH &amp; MUSIC<br>MiniMax Speech 2.8 MiniMax Music 3.0<br>MiniMax H3 Image NEW<br>MiniMax Speech 2.8 NEW | 差异项（新增；相同内容已省略）：MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8 Explore H3 Family |
| excerpt | 更新 | 差异片段（删除 19 项）<details><summary>展开完整差异</summary><ul><li>M Plan - MiniMax API Platform Models</li><li>Video &amp; Image</li><li>MiniMax H3 MiniMax H3 Image</li><li>SPEECH &amp; MUSIC</li><li>MiniMax Speech 2.8 MiniMax Music 3.0</li><li>API M Plan MiniMax Code Research Company</li><li>Models</li><li>MiniMax M3.1 Flash NEW</li><li>MiniMax M3 NEW</li><li>Video &amp; Image</li><li>MiniMax H3 NEW</li><li>MiniMax H3 Image NEW</li><li>SPEECH &amp; MUSIC</li><li>MiniMax Speech 2.8 NEW</li><li>MiniMax Music 3.0 NEW</li><li>Research</li><li>About</li><li>News</li><li>Investor Relations</li></ul></details> | 差异片段（新增 15 项）<details><summary>展开完整差异</summary><ul><li>M Plan - MiniMax API Platform Research</li><li>Multimodal</li><li>MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8 Explore H3 Family</li><li>Latest Research</li><li>All Blog</li><li>API M Plan MiniMax Code Company</li><li>Discover MiniMax</li><li>Research</li><li>MiniMax M3.1 Flash MiniMax M3</li><li>Multimodal</li><li>MiniMax H3 MiniMax H3 Image MiniMax Speech 2.8 Explore H3 Family</li><li>Latest Research</li><li>All Blog</li><li>Discover MiniMax</li><li>About News Investor Relations</li></ul></details> |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：M Plan - MiniMax API Platform Models<br>API M Plan MiniMax Code Research Company | 差异项（新增；相同内容已省略）：M Plan - MiniMax API Platform Research<br>API M Plan MiniMax Code Company |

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
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / minimax-global-video-guide

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `minimax-cn-model-catalog` · MiniMax 中国站模型列表 | https://platform.minimax.cn/docs/faq/models.md | 2026-12-03T07:49:30.603Z | 200 | `sha256:ad27a06064bd5ea1130bc38ed6c95383a363e1e9485174c96310dde2c664d3dc` |
| cn | `minimax-cn-pricing` · MiniMax 中国站定价概览 | https://platform.minimax.cn/docs/pricing/overview.md | 2026-12-03T07:49:30.573Z | 200 | `sha256:27173a027ea69cf5b1e73a2bf530be892ed269282a8d5e7f80436406572d2b6c` |
| cn | `minimax-cn-video-api` · MiniMax 中国站视频生成接口规格 | https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md | 2026-12-03T07:49:31.099Z | 200 | `sha256:685b347f6fbf1fdda56c350275fe52c68de05e78e9d2d63d0a8d54cf8c2ed8ac` |
| cn | `minimax-cn-video-guide` · MiniMax 中国站通用视频模型说明 | https://platform.minimax.cn/docs/guides/video-generation.md | 2026-12-03T07:49:31.158Z | 200 | `sha256:1d928087e3c926cf6e747608c3819c693d69705656ecaa6936cc3c42238b4615` |
| cn | `minimax-cn-asr-api` · MiniMax 中国站语音识别接口规格 | https://platform.minimax.cn/docs/api-reference/speech-to-text.md | 2026-12-03T07:49:31.528Z | 200 | `sha256:8666563dd1915daaf85bef063f9200da9e4740b528ddea2905eefb0c05c2d3c6` |
| cn | `minimax-cn-audio-guide` · MiniMax 中国站语音生成通用指南 | https://platform.minimax.cn/docs/guides/speech-t2a-websocket.md | 2026-12-03T07:49:31.492Z | 200 | `sha256:556a0083477067958feebb3148401ad72c0a928a2af3e2affc5238782a39f289` |
| cn | `minimax-cn-image-guide` · MiniMax 中国站图像生成通用指南 | https://platform.minimax.cn/docs/guides/image-generation.md | 2026-12-03T07:49:33.310Z | 200 | `sha256:538777042aff36e24ed741aad44684a8915b4717b62fbe216ccbdc33093d4c89` |
| cn | `minimax-cn-model-overview` · MiniMax 中国站模型概览（含音乐型号状态与 API 准入说明） | https://platform.minimax.cn/docs/guides/models-intro.md | 2026-12-03T07:49:33.120Z | 200 | `sha256:d581cf3bc0db9f4eb5db70d3f1658634f35b41153ed6908d619a1b44b7231730` |
| cn | `minimax-cn-anthropic-api` · MiniMax 中国站 Anthropic API 兼容与推理参数规格 | https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md | 2026-12-03T07:49:31.800Z | 200 | `sha256:d8fd1306dac8610cd9f3264a9787cdb513bb2feb498d5e3b836a7cc6bc304794` |
| cn | `minimax-cn-function-call-api` · MiniMax 中国站 M3 工具调用与交错思维文档 | https://platform.minimax.cn/docs/guides/text-m3-function-call.md | 2026-12-03T07:49:33.609Z | 200 | `sha256:5df799e4ce5554baf7f2f56ac8779d00ef38bc380cf6fd64136f31a9b790a7ec` |
| cn | `minimax-cn-responses-api` · MiniMax 中国站 Responses API 接口规格 | https://platform.minimax.cn/docs/api-reference/responses-create.md | 2026-12-03T07:49:32.178Z | 200 | `sha256:e435bc7a35a5f42312701f35302ef982b89a247245678eff2281b5da1126bfdd` |
| cn | `minimax-cn-file-upload-api` · MiniMax 中国站文件管理与上传接口规格 | https://platform.minimax.cn/docs/api-reference/file-management-upload.md | 2026-12-03T07:49:32.201Z | 200 | `sha256:393041dd7e826e7d015529e3300c66bbd81f347ece7d67c36f42aa3da41f21a5` |
| cn | `minimax-cn-mcp-guide` · MiniMax 中国站 M Plan MCP 指南 | https://platform.minimax.cn/docs/guides/token-plan-mcp-guide.md | 2026-12-03T07:49:32.163Z | 200 | `sha256:cd3fe5499cdee942baca47e8b0de506361fb8ae2b4cb6f2372db8e138bddaadf` |
| cn | `minimax-cn-m-plan-page` · MiniMax 中国站 M Plan 档位与价格 | https://www.minimax.cn/m-plan | 2026-12-03T07:49:33.017Z | 200 | `sha256:1c0f97b27a3607cc253ac11c75c932f495a8a463e78970682292231d8b181cb6` |
| cn | `minimax-cn-m-plan-intro` · MiniMax 中国站 M Plan 档位使用参考原文 | https://platform.minimax.cn/docs/m-plan/intro.md | 2026-12-03T07:49:33.239Z | 200 | `sha256:95b089500d8fa4854e03ee2621548845f7552c03104e46bcf9a96ca79cb846c8` |
| global | `minimax-global-model-catalog` · MiniMax 国际站模型列表 | https://platform.minimax.io/docs/faq/models.md | 2026-12-03T07:49:31.226Z | 200 | `sha256:0183792f121a53fe2ad6bb724a4fc464b20543959175d85a707025884f37a96d` |
| global | `minimax-global-video-guide` · MiniMax International General Video Model Guide | https://platform.minimax.io/docs/guides/video-generation.md | 2026-12-03T07:49:31.235Z | 200 | `sha256:52f32aa591e77cf6ae81ce4007cd01c5e53ca46264eecc0dbfc5214b5be44c39` |
| global | `minimax-global-audio-guide` · MiniMax International General Speech Generation Guide | https://platform.minimax.io/docs/guides/speech-t2a-websocket.md | 2026-12-03T07:49:31.236Z | 200 | `sha256:2e6390bac06c72b3c9512b4274aa9804cf8e068580e40f06c2fca4311bc635d9` |
| global | `minimax-global-image-guide` · MiniMax International General Image Generation Guide | https://platform.minimax.io/docs/guides/image-generation.md | 2026-12-03T07:49:31.286Z | 200 | `sha256:d740427ec5835371c08b27b7a340721df61f67fceaff0221b0d8d3ca0ee486c0` |
| global | `minimax-global-model-overview` · MiniMax International Models overview (music models and API eligibility) | https://platform.minimax.io/docs/guides/models-intro.md | 2026-12-03T07:49:31.233Z | 200 | `sha256:90cd6051d407dc84ff953240d12397ad284fc5de04472765ef1246fe56cdb5eb` |
| global | `minimax-global-pricing` · MiniMax 国际站定价概览 | https://platform.minimax.io/docs/pricing/overview.md | 2026-12-03T07:49:31.384Z | 200 | `sha256:7f177084da0f2bf8b3711fc8669fb4e6c0f400cc307dad3d1f1736ad6c122cb9` |
| global | `minimax-global-file-upload-api` · MiniMax International File Management and Upload API | https://platform.minimax.io/docs/api-reference/file-management-upload.md | 2026-12-03T07:49:31.275Z | 200 | `sha256:62f5537d73bd58d7bf1de2e5069ff0dd08d8f5e920ad10d9b87116c1d27d1347` |
| global | `minimax-global-mcp-guide` · MiniMax International M Plan MCP Guide | https://platform.minimax.io/docs/guides/token-plan-mcp-guide.md | 2026-12-03T07:49:31.242Z | 200 | `sha256:cbb4cd5af944a091b262e3df66a236c0d84608c13d3b6d79076fb3474d8ce79e` |
| global | `minimax-global-anthropic-api` · MiniMax 国际站 Anthropic API compatibility and reasoning parameters | https://platform.minimax.io/docs/api-reference/text-anthropic-api.md | 2026-12-03T07:49:31.229Z | 200 | `sha256:887a11f040cc02188caa29aca1fcd6ed115d74434bfba2b207f1fff6cce0ac1e` |
| global | `minimax-global-responses-api` · MiniMax International Responses API specification | https://platform.minimax.io/docs/api-reference/responses-create.md | 2026-12-03T07:49:31.276Z | 200 | `sha256:1b928bfbe485c3f966b873a997f29c72d5f038217d9851c794f2784b5714a791` |
| global | `minimax-global-function-call-api` · MiniMax International M3 tool calling and interleaved thinking guide | https://platform.minimax.io/docs/guides/text-m3-function-call.md | 2026-12-03T07:49:31.243Z | 200 | `sha256:57b67d51bbb29a206eebae8a016475ee78dad4073977e4a24b98b0f1f038c3e6` |
| global | `minimax-global-m-plan-page` · MiniMax Global M Plan tiers and pricing | https://www.minimax.io/m-plan | 2026-12-03T07:49:31.379Z | 200 | `sha256:b1c47c35f0eeac34083a85b4dbdeea193de4a53cedb621e5933eed1bdf1c765e` |
| global | `minimax-global-m-plan-intro` · MiniMax International M Plan tier usage guide wording | https://platform.minimax.io/docs/m-plan/intro.md | 2026-12-03T07:49:31.274Z | 200 | `sha256:5066155c189b75927fd7cf910a7c7044398cb5441468797f0cdd71fb6c602484` |

## minimax 专属证据与核对说明

### MiniMax IR 观察候选

- IR 指纹：`sha256:d0851ed163e52b395592b412143a1bfda119cb8f8a017beb823dea9260473135`
- 来源快照：28 份
- 当前输出保留 CN/Global 目录、价格和 API 文档观察，不投影领域字段。

#### 待人工核对

- 目录状态、Token 价格、视频/语音 API、协议参数和计划权益仍需按市场映射到 IR 领域字段；当前统一候选只保留来源观察。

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
- `minimax-cn-function-call-api`：https://platform.minimax.cn/docs/guides/text-m3-function-call.md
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
- `minimax-global-function-call-api`：https://platform.minimax.io/docs/guides/text-m3-function-call.md
- `minimax-global-m-plan-page`：https://www.minimax.io/m-plan
- `minimax-global-m-plan-intro`：https://platform.minimax.io/docs/m-plan/intro.md
