# bailing 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `bailing` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-16T10:34:45.855Z |
| 前一候选指纹 | `sha256:7073df45be793d039a686094c9e42c0337163f29a9349e159b3ede36a01c254d` |
| 本次候选指纹 | `sha256:3490d95cb1cbf46d24ee6d7263f1aa64f16dbcf9b0396299b5714ce9ba7de0b2` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 28 项，更新 24 项，缺席待核实 142 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 bailing-api-anthropic › record count | 更新 | 5 | 4 |
| 记录 bailing-api-openai › record count | 更新 | 6 | 4 |
| 记录 bailing-current-models › record count | 更新 | 6 | 4 |

### 文档观察

#### 来源 / bailing-api-anthropic

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL<br>Ling-3.0-flash<br>Ling-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-api-asr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-api-openai

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：可选值 ： Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 、 Ming-3.0-audio-flash 、 AntAngelMed<br>接入 Ling-3.0-flash-VL 时，支持输入文本、图片和视频。图片使用 image_url 内容块，视频使用 video_url 内容块。详情请见 多模态理解 。 | 差异项（新增；相同内容已省略）：可选值 ： Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 、 Ming-3.0-audio-flash 、 AntAngelMed |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL<br>Ling-3.0-flash | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。<br>Ling-3.0-flash 256K 新一代高性价比 Agent 模型，成本低、响应快、工具调用稳定。 | 差异项（新增；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。 | 差异片段（新增；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL<br>Ling-3.0-flash | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-api-tts

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-billing-upgrade

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-faq

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash<br>Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-multimodal-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.2-flash 是百灵最新一代原生多模态模型，原生支持文本、图片和视频输入； Ling-3.2-air 是原生多模态模型，同样支持文本、图片和视频输入； Ling-3.0-flash-VL 是支持多模态输入的视觉语言模型； Ming-3.0-audio-flash 是语音理解模型，与 VL 模型的区别是仅支持语音理解，不支持图片和视频。本文档介绍它们的能力、调用方式与限制。<br>OpenAI API 兼容的 Chat Completions 支持在选择 Ling-3.2-flash 时输入文本、图片和视频，原生多模态理解。图片使用 image_url 内容块，视频使用 video_url 内容块。<br>OpenAI API 兼容的 Chat Completions 当前支持在选择 Ling-3.2-air 时输入文本、图片和视频，原生多模态理解。图片使用 image_url 内容块，视频使用 video_url 内容块。<br>OpenAI API 兼容的 Chat Completions 支持在选择 Ling-3.0-flash-VL 时输入文本、图片和视频。图片使用 image_url 内容块，视频使用 video_url 内容块。<br>OpenAI API 兼容的 Chat Completions 支持在选择 Ming-3.0-audio-flash 时输入文本、音频。音频使用 audio_url 内容块。<br>Anthropic API 兼容的 Messages 支持在选择 Ling-3.2-flash 时输入文本、图片和视频。 | 差异项（新增；相同内容已省略）：Ling-3.2-flash 和 Ling-3.2-air 支持文本、图片和视频输入。 Ming-3.0-audio-flash 支持文本和音频输入。本文介绍各类输入的格式、大小限制和调用方式。<br>使用 OpenAI 兼容的 Chat Completions 接口调用 Ling-3.2-flash 或 Ling-3.2-air 时，图片使用 image_url 内容块，视频使用 video_url 内容块。<br>使用同一接口调用 Ming-3.0-audio-flash 时，音频使用 audio_url 内容块。<br>使用 Anthropic 兼容的 Messages 接口调用 Ling-3.2-flash 时，可输入文本、图片和视频。<br>"text": "请描述视频中的内容。" |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Ling-3.2-flash 是百灵最新一代原生多模态模型，原生支持文本、图片和视频输入； Ling-3.2-air 是原生多模态模型，同样支持文本、图片和视频输入； Ling-3.0-flash-VL 是支持多模态输入的视觉语言模型； Ming-3.0-audio-flash 是语音理解模型，与 VL 模型的区别是仅支持语音理解，不支持图片和视频。本文档介绍它们的能力、调用方式与限制。 | 差异片段（新增；相同内容已省略）：Ling-3.2-flash 和 Ling-3.2-air 支持文本、图片和视频输入。 Ming-3.0-audio-flash 支持文本和音频输入。本文介绍各类输入的格式、大小限制和调用方式。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.1-flash 2.5 折，Ling-3.0-flash-VL、Ling-3.0-flash 2.8 折，Ming-Image-0.2-Design、Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。 | 差异项（新增；相同内容已省略）：Ling-3.1-flash 2.5 折，Ming-Image-0.2-Design、Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Ling-3.1-flash 2.5 折，Ling-3.0-flash-VL、Ling-3.0-flash 2.8 折，Ming-Image-0.2-Design、Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。 | 差异片段（新增；相同内容已省略）：Ling-3.1-flash 2.5 折，Ming-Image-0.2-Design、Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL<br>Ling-3.0-flash | 差异项（新增；相同内容已省略）：无 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash-VL 原生多模态版 ¥0.50 ¥0.14 百万 token ¥1.50 ¥0.42 百万 token ¥0.10 ¥0.028 百万 token<br>Ling-3.0-flash 最新高速执行版 ¥0.50 ¥0.14 百万 token ¥1.50 ¥0.42 百万 token ¥0.10 ¥0.028 百万 token<br>Ling-3.0-flash-VL $0.075 $0.021 $0.22 $0.062 $0.015 $0.0042<br>Ling-3.0-flash $0.06 $0.0168 $0.18 $0.0504 $0.012 $0.0034 | 差异项（新增；相同内容已省略）：无 |

#### 来源 / bailing-structured-output

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-flash<br>Ling-3.0-flash-VL | 差异项（新增；相同内容已省略）：无 |

### 待核对项目

#### 项目 / bailing-price-catalog-crosscheck

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-current-models › assertion | 更新 | 当前型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-flash-VL、Ling-3.0-flash、Ling-3.0-tiny | 当前型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-tiny |
| evidence › 记录 bailing-pricing › assertion | 更新 | 价格页型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-flash-VL、Ling-3.0-flash | 价格页型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash |

### 市场 / cn

#### Model / Ling-3.0-flash-VL

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 官方当前可用模型清单使用精确 API ID 标识模型；在没有独立展示名时沿用该官方标识。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| 展示名称（display_name） | 缺席待核实 | Ling-3.0-flash-VL | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › ID（id） | 缺席待核实 | text-generation | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › 类别（kind） | 缺席待核实 | text_generation | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation | 缺席待核实 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref | 缺席待核实 | openai-compatible | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） | 缺席待核实 | chat-completions | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方请求定义明确使用 POST。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） | 缺席待核实 | POST | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind | 缺席待核实 | text_generation | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方请求 URL 明确包含路径 /chat/completions。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） | 缺席待核实 | /chat/completions | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol | 缺席待核实 | chat-completions | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids | 缺席待核实 | • Ling-3.0-flash-VL | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › documentation | 缺席待核实 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref | 缺席待核实 | anthropic-compatible | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） | 缺席待核实 | messages | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方请求定义明确使用 POST。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） | 缺席待核实 | POST | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind | 缺席待核实 | text_generation | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方请求 URL 明确包含路径 /v1/messages。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） | 缺席待核实 | /v1/messages | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › protocol | 缺席待核实 | messages | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash-VL；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids | 缺席待核实 | • Ling-3.0-flash-VL | 未记录 |
| prices | 缺席待核实 | 空列表 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 官方当前可用模型清单明确列出该 API 型号。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| 服务商模型 ID（provider_model_id） | 缺席待核实 | Ling-3.0-flash-VL | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 该型号列于中国市场 API 当前可用清单。 | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| 服务线 ID（service_id） | 缺席待核实 | cn | 未记录 |
| supply observations › 记录 0 › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 官方当前可用模型清单明确列出该 API 型号。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| supply observations › 记录 0 › 类别（kind） | 缺席待核实 | listed_current | 未记录 |

#### Model / Ling-3.0-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 官方当前可用模型清单使用精确 API ID 标识模型；在没有独立展示名时沿用该官方标识。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| 展示名称（display_name） | 缺席待核实 | Ling-3.0-flash | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › ID（id） | 缺席待核实 | text-generation | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › 类别（kind） | 缺席待核实 | text_generation | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation | 缺席待核实 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref | 缺席待核实 | openai-compatible | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） | 缺席待核实 | chat-completions | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方请求定义明确使用 POST。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） | 缺席待核实 | POST | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind | 缺席待核实 | text_generation | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方请求 URL 明确包含路径 /chat/completions。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） | 缺席待核实 | /chat/completions | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol | 缺席待核实 | chat-completions | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › source ref | 缺席待核实 | bailing-api-openai | 未记录 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids | 缺席待核实 | • Ling-3.0-flash | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › documentation | 缺席待核实 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref | 缺席待核实 | anthropic-compatible | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） | 缺席待核实 | messages | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方请求定义明确使用 POST。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） | 缺席待核实 | POST | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind | 缺席待核实 | text_generation | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方请求 URL 明确包含路径 /v1/messages。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） | 缺席待核实 | /v1/messages | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › protocol | 缺席待核实 | messages | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › assertion | 缺席待核实 | 官方 API Schema 的 model 可选值明确包含 Ling-3.0-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › source ref | 缺席待核实 | bailing-api-anthropic | 未记录 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids | 缺席待核实 | • Ling-3.0-flash | 未记录 |
| prices | 缺席待核实 | 空列表 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 官方当前可用模型清单明确列出该 API 型号。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| 服务商模型 ID（provider_model_id） | 缺席待核实 | Ling-3.0-flash | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 该型号列于中国市场 API 当前可用清单。 | 未记录 |
| 服务线 ID（service_id） › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| 服务线 ID（service_id） | 缺席待核实 | cn | 未记录 |
| supply observations › 记录 0 › evidence › 记录 bailing-current-models › assertion | 缺席待核实 | 官方当前可用模型清单明确列出该 API 型号。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 bailing-current-models › source ref | 缺席待核实 | bailing-current-models | 未记录 |
| supply observations › 记录 0 › 类别（kind） | 缺席待核实 | listed_current | 未记录 |

#### Model / Ling-3.2-air

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › documentation | 新增 | 未记录 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref | 新增 | 未记录 | anthropic-compatible |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） | 新增 | 未记录 | messages |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方请求定义明确使用 POST。 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） | 新增 | 未记录 | POST |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › operation kind | 新增 | 未记录 | text_generation |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方请求 URL 明确包含路径 /v1/messages。 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） | 新增 | 未记录 | /v1/messages |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › protocol | 新增 | 未记录 | messages |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids | 新增 | 未记录 | • Ling-3.2-air |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `bailing-models` · 蚂蚁百灵 模型家族与选型目录 | https://developer.ant-ling.com/zh-CN/docs/models/ | 2026-12-16T10:34:37.709Z | 200 | `sha256:2ab39ad500a20b11c123656111459730de337f76c1e71edfd3e56f15ff316a31` |
| cn | `bailing-api-overview` · 蚂蚁百灵 API 概述与 API 模型说明 | https://developer.ant-ling.com/zh-CN/docs/api-reference/ | 2026-12-16T10:34:37.864Z | 200 | `sha256:2ed06b45595e18b62ec998a3e9aaf4f1d5ad248b0450d1a8aab97656758f9c4f` |
| cn | `bailing-api-openai` · 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 2026-12-16T10:34:39.390Z | 200 | `sha256:66f0235a5458a7b2a8777bb4ab514b3f791cb17fa24816a4b87e47c90cd00a9f` |
| cn | `bailing-api-anthropic` · 蚂蚁百灵 Anthropic 兼容接口与 Messages Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 2026-12-16T10:34:39.375Z | 200 | `sha256:90f8b78e2a4e49a2ebbcd7b3a835a34a7e32aa5c23dbb70788a733f635f8e331` |
| cn | `bailing-api-asr` · 蚂蚁百灵 语音识别 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr | 2026-12-16T10:34:40.979Z | 200 | `sha256:3203067a33071d07e370485f66455f167e8e18a9420c88dd84e1e02fe7e8442a` |
| cn | `bailing-api-tts` · 蚂蚁百灵 语音合成 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/ | 2026-12-16T10:34:40.984Z | 200 | `sha256:2385365db1ebe9f009b2d69805f359d9ad30d26b204621ebead6744e661eda04` |
| cn | `bailing-current-models` · 蚂蚁百灵 当前可用模型与下架说明 | https://developer.ant-ling.com/zh-CN/docs/models/deprecation/ | 2026-12-16T10:34:42.562Z | 200 | `sha256:d8bf026fc58a1716e1acb7c784f6a047cb998a6efa0ee613612ec12da381272f` |
| cn | `bailing-pricing` · 蚂蚁百灵 官方按量定价 | https://developer.ant-ling.com/zh-CN/docs/models/price/ | 2026-12-16T10:34:42.473Z | 200 | `sha256:3024d16e19b4469c320d811712d422246f7d00bcd1ff81e6a6f4c302f6c95757` |
| cn | `bailing-faq` · 蚂蚁百灵 API 支持模型与计费 FAQ | https://developer.ant-ling.com/zh-CN/docs/faq/ | 2026-12-16T10:34:44.120Z | 200 | `sha256:998cfd1a40624b1dda31edf5962e76e41af459c925a7f66cc121346b51bf6546` |
| cn | `bailing-structured-output` · 蚂蚁百灵 结构化输出 API 能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/ | 2026-12-16T10:34:44.334Z | 200 | `sha256:47f4e93d0cb85eceef312de795ae846ebce74cdd58a0d4248dd15bec0da496ee` |
| cn | `bailing-multimodal-api` · 蚂蚁百灵 多模态 API 接入能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/ | 2026-12-16T10:34:45.855Z | 200 | `sha256:335cd494398b05f896871b1cb71a66446ace954979e66f6ba2bb10f5b8ff526f` |
| cn | `bailing-billing-upgrade` · 蚂蚁百灵 计量计费服务升级与额度说明 | https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/ | 2026-12-16T10:34:45.022Z | 200 | `sha256:c4e53ea7698851e2d246e78019e59b8213c99ec7b75a6d75f66c31ed86cf678f` |

## bailing 专属证据与核对说明

### 蚂蚁百灵 Provider 采集 IR 候选

- 当前供应 Offering：4 个
- Token PriceFact：0 个
- 模型级 Route：8 条
- 文档观察：12 份
- 待核对：12 项

当前 IR 已映射官方当前可用清单、原厂人民币 Token 价格，以及 OpenAI Chat Completions / Anthropic Messages 的模型级 Route。Route 仅来自文档 model 枚举与当前清单的精确交集；请求参数、输入输出 Schema、音频 Route、能力和套餐仍未映射，不得把未完成覆盖解释为不支持。

#### 当前 API 型号

- `Ling-3.0-tiny`
- `Ling-3.1-flash`
- `Ling-3.2-air`
- `Ling-3.2-flash`

#### 已映射 Route

- `POST /chat/completions` (chat-completions) · `Ling-3.0-tiny`
- `POST /v1/messages` (messages) · `Ling-3.0-tiny`
- `POST /chat/completions` (chat-completions) · `Ling-3.1-flash`
- `POST /v1/messages` (messages) · `Ling-3.1-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-air`
- `POST /v1/messages` (messages) · `Ling-3.2-air`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-flash`
- `POST /v1/messages` (messages) · `Ling-3.2-flash`

#### 覆盖缺口

- `bailing-models`（model_catalog）：not_parsed
- `bailing-api-overview`（api）：not_parsed
- `bailing-api-openai`（api）：partial
- `bailing-api-anthropic`（api）：partial
- `bailing-api-asr`（api）：not_parsed
- `bailing-api-tts`（api）：not_parsed
- `bailing-pricing`（pricing）：not_parsed
- `bailing-faq`（documentation）：not_parsed
- `bailing-structured-output`（capability）：not_parsed
- `bailing-multimodal-api`（capability）：not_parsed
- `bailing-billing-upgrade`（pricing）：not_parsed
