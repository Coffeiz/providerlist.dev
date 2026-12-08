# bailing 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `bailing` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-08T09:00:04.739Z |
| 前一候选指纹 | `sha256:463f978008184cc7e2f2a421a5dd6f2b8c0bc1fcdd5ceac9666c6379ff904503` |
| 本次候选指纹 | `sha256:2b59c6a674b4aff858bbfdfa087632c4c033cb9837fd4a7df2386776344f2c69` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 43 项，更新 24 项，缺席待核实 0 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 bailing-api-openai › record count | 更新 | 5 | 6 |
| 记录 bailing-current-models › record count | 更新 | 5 | 6 |

### 文档观察

#### 来源 / bailing-api-anthropic

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-air |

#### 来源 / bailing-api-asr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-flash<br>Ling-3.2-air |

#### 来源 / bailing-api-openai

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：可选值 ： Ling-3.2-flash 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 、 Ming-3.0-audio-flash 、 AntAngelMed | 差异项（新增；相同内容已省略）：可选值 ： Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 、 Ming-3.0-audio-flash 、 AntAngelMed<br>接入 Ling-3.2-air 时，原生支持输入文本、图片和视频，具备多模态理解能力。图片使用 image_url 内容块，视频使用 video_url 内容块。详情请见 多模态理解 。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.2-air<br>Ming-Image-0.2-Design |

#### 来源 / bailing-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。 | 差异项（新增；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。<br>Ling-3.2-air 1M 新一代原生多模态模型，支持文本、图像与视频输入，重点提升编程、智能体工作流、视觉理解和专业文档推理能力。<br>Ming-Image-0.2-Design 文生图、图片编辑 文生图使用 images/generations ，图片编辑使用 images/edits 。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。<br>Ling-3.0-flash 256K 新一代高性价比 Agent 模型，成本低、响应快、工具调用稳定。 | 差异片段（新增；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-flash-VL 、 Ling-3.0-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。<br>Ling-3.2-air 1M 新一代原生多模态模型，支持文本、图像与视频输入，重点提升编程、智能体工作流、视觉理解和专业文档推理能力。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.2-air<br>Ming-Image-0.2-Design |

#### 来源 / bailing-api-tts

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-flash<br>Ling-3.2-air |

#### 来源 / bailing-billing-upgrade

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-flash<br>Ling-3.2-air |

#### 来源 / bailing-current-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.2-air<br>Ming-Image-0.2-Design |

#### 来源 / bailing-faq

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.2-air<br>Ming-Image-0.2-Design |

#### 来源 / bailing-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-flash<br>Ling-3.2-air |

#### 来源 / bailing-multimodal-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.2-flash 是百灵最新一代原生多模态模型，原生支持文本、图片和视频输入； Ling-3.0-flash-VL 是支持多模态输入的视觉语言模型，能够同时理解文本、图片和视频内容； Ming-3.0-audio-flash 是语音理解模型，与 VL 模型的区别是仅支持语音理解，不支持图片和视频。本文档介绍它们的能力、调用方式与限制。 | 差异项（新增；相同内容已省略）：Ling-3.2-flash 是百灵最新一代原生多模态模型，原生支持文本、图片和视频输入； Ling-3.2-air 是原生多模态模型，同样支持文本、图片和视频输入； Ling-3.0-flash-VL 是支持多模态输入的视觉语言模型； Ming-3.0-audio-flash 是语音理解模型，与 VL 模型的区别是仅支持语音理解，不支持图片和视频。本文档介绍它们的能力、调用方式与限制。<br>OpenAI API 兼容的 Chat Completions 当前支持在选择 Ling-3.2-air 时输入文本、图片和视频，原生多模态理解。图片使用 image_url 内容块，视频使用 video_url 内容块。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Ling-3.2-flash 是百灵最新一代原生多模态模型，原生支持文本、图片和视频输入； Ling-3.0-flash-VL 是支持多模态输入的视觉语言模型，能够同时理解文本、图片和视频内容； Ming-3.0-audio-flash 是语音理解模型，与 VL 模型的区别是仅支持语音理解，不支持图片和视频。本文档介绍它们的能力、调用方式与限制。<br>Anthropic API 兼容的 Messages 支持在选择 Ling-3.2-flash 时输入文本、图片和视频。 | 差异片段（新增；相同内容已省略）：Ling-3.2-flash 是百灵最新一代原生多模态模型，原生支持文本、图片和视频输入； Ling-3.2-air 是原生多模态模型，同样支持文本、图片和视频输入； Ling-3.0-flash-VL 是支持多模态输入的视觉语言模型； Ming-3.0-audio-flash 是语音理解模型，与 VL 模型的区别是仅支持语音理解，不支持图片和视频。本文档介绍它们的能力、调用方式与限制。<br>OpenAI API 兼容的 Chat Completions 当前支持在选择 Ling-3.2-air 时输入文本、图片和视频，原生多模态理解。图片使用 image_url 内容块，视频使用 video_url 内容块。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.2-air<br>Ming-Image-0.2-Design |

#### 来源 / bailing-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.1-flash 2.5 折，Ling-3.0-flash-VL、Ling-3.0-flash 2.8 折，Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折 优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。 | 差异项（新增；相同内容已省略）：Ling-3.1-flash 2.5 折，Ling-3.0-flash-VL、Ling-3.0-flash 2.8 折，Ming-Image-0.2-Design、Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。<br>Ming-Image-0.2-Design 设计图生成 — — ¥0.10 ¥0.03 张 — — |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Ling-3.1-flash 2.5 折，Ling-3.0-flash-VL、Ling-3.0-flash 2.8 折，Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折 优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。<br>Ling-3.0-flash 最新高速执行版 ¥0.50 ¥0.14 百万 token ¥1.50 ¥0.42 百万 token ¥0.10 ¥0.028 百万 token | 差异片段（新增；相同内容已省略）：Ling-3.1-flash 2.5 折，Ling-3.0-flash-VL、Ling-3.0-flash 2.8 折，Ming-Image-0.2-Design、Ming-Image-0.1-Design、Ming-Image-0.1-Design-Layer 3 折优惠中 ！优惠结束后将逐步恢复原价，请注意您的账户余额。<br>Ling-3.2-air 新一代原生多模态版 ¥0.50 百万 token ¥1.50 百万 token ¥0.10 百万 token |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-air |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.2-air 新一代原生多模态版 ¥0.50 百万 token ¥1.50 百万 token ¥0.10 百万 token<br>Ming-Image-0.2-Design 设计图生成 — — ¥0.10 ¥0.03 张 — —<br>Ling-3.2-air $0.075 $0.22 $0.015 |

#### 来源 / bailing-structured-output

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ming-Image-0.2-Design<br>Ling-3.2-air |

### 待核对项目

#### 项目 / bailing-price-catalog-crosscheck

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-current-models › assertion | 更新 | 当前型号：Ling-3.2-flash、Ling-3.1-flash、Ling-3.0-flash-VL、Ling-3.0-flash、Ling-3.0-tiny | 当前型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-flash-VL、Ling-3.0-flash、Ling-3.0-tiny |
| evidence › 记录 bailing-pricing › assertion | 更新 | 价格页型号：Ling-3.2-flash、Ling-3.1-flash、Ling-3.0-flash-VL、Ling-3.0-flash | 价格页型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-flash-VL、Ling-3.0-flash |

### 市场 / cn

#### Model / Ling-3.2-air

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 bailing-current-models › assertion | 新增 | 未记录 | 官方当前可用模型清单使用精确 API ID 标识模型；在没有独立展示名时沿用该官方标识。 |
| 展示名称（display_name） › evidence › 记录 bailing-current-models › source ref | 新增 | 未记录 | bailing-current-models |
| 展示名称（display_name） | 新增 | 未记录 | Ling-3.2-air |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › ID（id） | 新增 | 未记录 | text-generation |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › 类别（kind） | 新增 | 未记录 | text_generation |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation | 新增 | 未记录 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref | 新增 | 未记录 | openai-compatible |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） | 新增 | 未记录 | chat-completions |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方请求定义明确使用 POST。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） | 新增 | 未记录 | POST |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind | 新增 | 未记录 | text_generation |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方请求 URL 明确包含路径 /chat/completions。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） | 新增 | 未记录 | /chat/completions |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol | 新增 | 未记录 | chat-completions |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.2-air；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids | 新增 | 未记录 | • Ling-3.2-air |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › assertion | 新增 | 未记录 | 官方当前可用模型清单明确列出该 API 型号。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › source ref | 新增 | 未记录 | bailing-current-models |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | Ling-3.2-air |
| 服务线 ID（service_id） › evidence › 记录 bailing-current-models › assertion | 新增 | 未记录 | 该型号列于中国市场 API 当前可用清单。 |
| 服务线 ID（service_id） › evidence › 记录 bailing-current-models › source ref | 新增 | 未记录 | bailing-current-models |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 bailing-current-models › assertion | 新增 | 未记录 | 官方当前可用模型清单明确列出该 API 型号。 |
| supply observations › 记录 0 › evidence › 记录 bailing-current-models › source ref | 新增 | 未记录 | bailing-current-models |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `bailing-models` · 蚂蚁百灵 模型家族与选型目录 | https://developer.ant-ling.com/zh-CN/docs/models/ | 2026-12-08T08:59:56.470Z | 200 | `sha256:6a9e0e42ef142814375f03e62b670f5e7de29ea5147706029602dda50e571bb7` |
| cn | `bailing-api-overview` · 蚂蚁百灵 API 概述与 API 模型说明 | https://developer.ant-ling.com/zh-CN/docs/api-reference/ | 2026-12-08T08:59:56.503Z | 200 | `sha256:0a67110cd1e91836dbe5ce2e17e53f74f0721eca359a0aa8a50137d261b0330e` |
| cn | `bailing-api-openai` · 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 2026-12-08T08:59:58.137Z | 200 | `sha256:27fd5542f76e013aafbd565c8c260766d2f988bda3afde3f38fcab61a794c044` |
| cn | `bailing-api-anthropic` · 蚂蚁百灵 Anthropic 兼容接口与 Messages Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 2026-12-08T08:59:58.068Z | 200 | `sha256:85ab946739fb5ce860400d93026858dbd4f0a5de364ce648f00224f41e63d19c` |
| cn | `bailing-api-asr` · 蚂蚁百灵 语音识别 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr | 2026-12-08T08:59:59.943Z | 200 | `sha256:75f22275422a2eac693af2dc749bf5021f12fe3209ae0c361c4993548c8543d4` |
| cn | `bailing-api-tts` · 蚂蚁百灵 语音合成 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/ | 2026-12-08T08:59:59.700Z | 200 | `sha256:fd3d657ba406fb3c46eadc8a4c3a97cc527cccc29f0d6ed5f3d087aefae06d3d` |
| cn | `bailing-current-models` · 蚂蚁百灵 当前可用模型与下架说明 | https://developer.ant-ling.com/zh-CN/docs/models/deprecation/ | 2026-12-08T09:00:01.490Z | 200 | `sha256:1b00f6ba9ff47e16df4bca2a76d085da6e85a8e985a7c25a2fc7ca331e2309de` |
| cn | `bailing-pricing` · 蚂蚁百灵 官方按量定价 | https://developer.ant-ling.com/zh-CN/docs/models/price/ | 2026-12-08T09:00:01.155Z | 200 | `sha256:e5b9bb14173d344191d79f68d910d5d6bbb416a26cfdb864df765dd5d8705232` |
| cn | `bailing-faq` · 蚂蚁百灵 API 支持模型与计费 FAQ | https://developer.ant-ling.com/zh-CN/docs/faq/ | 2026-12-08T09:00:02.606Z | 200 | `sha256:6af99f5c6a569d9223f9f3339ae4a428aae7994cecfef5db21e2b517cb22eec5` |
| cn | `bailing-structured-output` · 蚂蚁百灵 结构化输出 API 能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/ | 2026-12-08T09:00:03.156Z | 200 | `sha256:18c5a5f4b2aac1c78b2a568ca94eafbb47417945338e36ead791fbccff567d4c` |
| cn | `bailing-multimodal-api` · 蚂蚁百灵 多模态 API 接入能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/ | 2026-12-08T09:00:04.739Z | 200 | `sha256:cb91bc87be81f7c7080b6e81099e53dec3c3677f971ee31ca01cda4c8ef05de0` |
| cn | `bailing-billing-upgrade` · 蚂蚁百灵 计量计费服务升级与额度说明 | https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/ | 2026-12-08T09:00:03.615Z | 200 | `sha256:9920f488c7282dac34b115647f9f0aaf4504df577ca68bf0c9ebbf30879f5c76` |

## bailing 专属证据与核对说明

### 蚂蚁百灵 Provider 采集 IR 候选

- 当前供应 Offering：6 个
- Token PriceFact：0 个
- 模型级 Route：11 条
- 文档观察：12 份
- 待核对：12 项

当前 IR 已映射官方当前可用清单、原厂人民币 Token 价格，以及 OpenAI Chat Completions / Anthropic Messages 的模型级 Route。Route 仅来自文档 model 枚举与当前清单的精确交集；请求参数、输入输出 Schema、音频 Route、能力和套餐仍未映射，不得把未完成覆盖解释为不支持。

#### 当前 API 型号

- `Ling-3.0-flash`
- `Ling-3.0-flash-VL`
- `Ling-3.0-tiny`
- `Ling-3.1-flash`
- `Ling-3.2-air`
- `Ling-3.2-flash`

#### 已映射 Route

- `POST /chat/completions` (chat-completions) · `Ling-3.0-flash`
- `POST /v1/messages` (messages) · `Ling-3.0-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.0-flash-VL`
- `POST /v1/messages` (messages) · `Ling-3.0-flash-VL`
- `POST /chat/completions` (chat-completions) · `Ling-3.0-tiny`
- `POST /v1/messages` (messages) · `Ling-3.0-tiny`
- `POST /chat/completions` (chat-completions) · `Ling-3.1-flash`
- `POST /v1/messages` (messages) · `Ling-3.1-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-air`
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
