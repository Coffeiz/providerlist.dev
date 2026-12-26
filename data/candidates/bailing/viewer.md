# bailing 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `bailing` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-26T11:17:40.482Z |
| 前一候选指纹 | `sha256:a222d1668b2d881f1bd7e56b4e64dc6b4078ef2e9fad79150855ebfdc2eaec3e` |
| 本次候选指纹 | `sha256:d0e3df76cd1101d5af41f49bf23f180fb6300f6d608adc8d56da697540400709` |
| 来源快照 | 12 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 175 项，更新 27 项，缺席待核实 16 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 bailing-api-anthropic › record count | 更新 | 4 | 5 |
| 记录 bailing-api-openai › record count | 更新 | 4 | 5 |
| 记录 bailing-current-models › record count | 更新 | 4 | 5 |
| 记录 bailing-pricing › note | 更新 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 | 仅解析官方原厂人民币价格表的当前报价，删除线原价和第三方市场表不进入 IR。 |
| 记录 bailing-pricing › record count | 新增 | 未记录 | 4 |
| 记录 bailing-pricing › record unit | 新增 | 未记录 | Offering PriceFact records |
| 记录 bailing-pricing › 状态（status） | 更新 | not_parsed | complete |

### 文档观察

#### 来源 / bailing-api-anthropic

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：接入 Ling-3.2-flash 时，原生支持输入文本、图片和视频，具备多模态理解能力。详情请见 多模态理解 。 | 差异项（新增；相同内容已省略）：Ling-3.3-flash 支持文本和图片输入。 Ling-3.2-flash 还支持视频输入。示例见 多模态理解 。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-api-asr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-api-openai

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：可选值 ： Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 、 Ming-3.0-audio-flash 、 AntAngelMed | 差异项（新增；相同内容已省略）：可选值 ： Ling-3.3-flash 、 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 、 Ming-3.0-audio-flash 、 AntAngelMed<br>Ling-3.3-flash 支持文本和图片输入，输出文本。图片请使用 image_url 内容块，示例见 图片理解 。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。<br>Ling-3.2-flash 1M 最新一代原生多模态模型，支持图像、文本与视频输入，重点强化复杂视觉理解、多模态长程 Agent、3D 理解与交互、医疗多模态四大能力。 | 差异项（新增；相同内容已省略）：对话、推理和工具调用推荐使用 Ling-3.3-flash 。<br>Ling-3.2-flash 1M 原生多模态模型，支持图像、文本与视频输入，重点强化复杂视觉理解、多模态长程 Agent、3D 理解与交互、医疗多模态四大能力。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：智能对话 API 推荐使用 Ling-3.2-flash 、 Ling-3.2-air 、 Ling-3.1-flash 、 Ling-3.0-tiny 以及 AntAngelMed 来执行对话任务、推理思考，并支持根据上下文触发工具调用。<br>可以通过 HTTP 请求、OpenAI SDK 或 Anthropic SDK 访问。 | 差异片段（新增；相同内容已省略）：对话、推理和工具调用推荐使用 Ling-3.3-flash 。<br>Ling-3.3-flash 支持 OpenAI 兼容的 Chat Completions 接口（ /v1/chat/completions ）和 Anthropic 兼容的 Messages 接口（ /anthropic/v1/messages ），也可在 Claude Code 中使用。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.0-tiny<br>AntAngelMed | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-api-tts

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-billing-upgrade

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-current-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-faq

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-models

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-multimodal-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Ling-3.2-flash 和 Ling-3.2-air 支持文本、图片和视频输入。 Ming-3.0-audio-flash 支持文本和音频输入。本文介绍各类输入的格式、大小限制和调用方式。<br>使用 OpenAI 兼容的 Chat Completions 接口调用 Ling-3.2-flash 或 Ling-3.2-air 时，图片使用 image_url 内容块，视频使用 video_url 内容块。<br>使用 Anthropic 兼容的 Messages 接口调用 Ling-3.2-flash 时，可输入文本、图片和视频。 | 差异项（新增；相同内容已省略）：Ling-3.3-flash 支持文本和图片输入。 Ling-3.2-flash 和 Ling-3.2-air 支持文本、图片和视频输入。 Ming-3.0-audio-flash 支持文本和音频输入。本文介绍各类输入的格式、大小限制和调用方式。<br>使用 OpenAI 兼容的 Chat Completions 接口时，图片使用 image_url 内容块，视频使用 video_url 内容块。<br>使用 Anthropic 兼容的 Messages 接口调用 Ling-3.3-flash 时，图片使用 image 内容块。 Ling-3.2-flash 还支持视频输入。 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Ling-3.2-flash 和 Ling-3.2-air 支持文本、图片和视频输入。 Ming-3.0-audio-flash 支持文本和音频输入。本文介绍各类输入的格式、大小限制和调用方式。 | 差异片段（新增；相同内容已省略）：Ling-3.3-flash 支持文本和图片输入。 Ling-3.2-flash 和 Ling-3.2-air 支持文本、图片和视频输入。 Ming-3.0-audio-flash 支持文本和音频输入。本文介绍各类输入的格式、大小限制和调用方式。 |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

#### 来源 / bailing-structured-output

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Ling-3.3-flash |

### 待核对项目

#### 项目 / bailing-coverage-07

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-faq › assertion | 新增 | 未记录 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| evidence › 记录 bailing-faq › source ref | 新增 | 未记录 | bailing-faq |
| evidence › 记录 bailing-pricing › assertion | 缺席待核实 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 | 未记录 |
| evidence › 记录 bailing-pricing › source ref | 缺席待核实 | bailing-pricing | 未记录 |
| message | 更新 | pricing 来源 bailing-pricing 尚未映射为 IR 领域事实。 | documentation 来源 bailing-faq 尚未映射为 IR 领域事实。 |

#### 项目 / bailing-coverage-08

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-faq › assertion | 缺席待核实 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 | 未记录 |
| evidence › 记录 bailing-faq › source ref | 缺席待核实 | bailing-faq | 未记录 |
| evidence › 记录 bailing-structured-output › assertion | 新增 | 未记录 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| evidence › 记录 bailing-structured-output › source ref | 新增 | 未记录 | bailing-structured-output |
| message | 更新 | documentation 来源 bailing-faq 尚未映射为 IR 领域事实。 | capability 来源 bailing-structured-output 尚未映射为 IR 领域事实。 |

#### 项目 / bailing-coverage-09

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-multimodal-api › assertion | 新增 | 未记录 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| evidence › 记录 bailing-multimodal-api › source ref | 新增 | 未记录 | bailing-multimodal-api |
| evidence › 记录 bailing-structured-output › assertion | 缺席待核实 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 | 未记录 |
| evidence › 记录 bailing-structured-output › source ref | 缺席待核实 | bailing-structured-output | 未记录 |
| message | 更新 | capability 来源 bailing-structured-output 尚未映射为 IR 领域事实。 | capability 来源 bailing-multimodal-api 尚未映射为 IR 领域事实。 |

#### 项目 / bailing-coverage-10

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-billing-upgrade › assertion | 新增 | 未记录 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 |
| evidence › 记录 bailing-billing-upgrade › source ref | 新增 | 未记录 | bailing-billing-upgrade |
| evidence › 记录 bailing-multimodal-api › assertion | 缺席待核实 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 | 未记录 |
| evidence › 记录 bailing-multimodal-api › source ref | 缺席待核实 | bailing-multimodal-api | 未记录 |
| message | 更新 | capability 来源 bailing-multimodal-api 尚未映射为 IR 领域事实。 | pricing 来源 bailing-billing-upgrade 尚未映射为 IR 领域事实。 |

#### 项目 / bailing-coverage-11

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-billing-upgrade › assertion | 缺席待核实 | 原始页面与结构化线索保留在候选中；尚未映射为 IR 领域事实。 | 未记录 |
| evidence › 记录 bailing-billing-upgrade › source ref | 缺席待核实 | bailing-billing-upgrade | 未记录 |
| ID（id） | 缺席待核实 | bailing-coverage-11 | 未记录 |
| 类别（kind） | 缺席待核实 | incomplete_coverage | 未记录 |
| message | 缺席待核实 | pricing 来源 bailing-billing-upgrade 尚未映射为 IR 领域事实。 | 未记录 |

#### 项目 / bailing-price-catalog-crosscheck

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 bailing-current-models › assertion | 更新 | 当前型号：Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-tiny | 当前型号：Ling-3.3-flash、Ling-3.2-flash、Ling-3.2-air、Ling-3.1-flash、Ling-3.0-tiny |

### 市场 / cn

#### Model / Ling-3.1-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices | 缺席待核实 | 空列表 | 未记录 |
| prices › 记录 Ling-3.1-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.1-flash › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.1-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方价格页声明所有价格均以人民币（RMB）计价。 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.1-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.1-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › list value | 新增 | 未记录 | 0.40 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read | 新增 | 未记录 | 0.10 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › list value | 新增 | 未记录 | 2.00 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input | 新增 | 未记录 | 0.50 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › list value | 新增 | 未记录 | 6.00 |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.1-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output | 新增 | 未记录 | 1.50 |
| prices › 记录 Ling-3.1-flash › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.1-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.1-flash › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.1-flash › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | Ling-3.1-flash |

#### Model / Ling-3.2-air

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices | 缺席待核实 | 空列表 | 未记录 |
| prices › 记录 Ling-3.2-air › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.2-air › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-air 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方价格页声明所有价格均以人民币（RMB）计价。 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-air 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-air 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read | 新增 | 未记录 | 0.10 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 input | 新增 | 未记录 | 0.50 |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.2-air › 价格信息（pricing） › 记录 0 › rates › 记录 output | 新增 | 未记录 | 1.50 |
| prices › 记录 Ling-3.2-air › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-air 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-air › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-air › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | Ling-3.2-air |

#### Model / Ling-3.2-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices | 缺席待核实 | 空列表 | 未记录 |
| prices › 记录 Ling-3.2-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.2-flash › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方价格页声明所有价格均以人民币（RMB）计价。 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read | 新增 | 未记录 | 0.40 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input | 新增 | 未记录 | 2.00 |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.2-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output | 新增 | 未记录 | 6.00 |
| prices › 记录 Ling-3.2-flash › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.2-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.2-flash › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.2-flash › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | Ling-3.2-flash |

#### Model / Ling-3.3-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 bailing-current-models › assertion | 新增 | 未记录 | 官方当前可用模型清单使用精确 API ID 标识模型；在没有独立展示名时沿用该官方标识。 |
| 展示名称（display_name） › evidence › 记录 bailing-current-models › source ref | 新增 | 未记录 | bailing-current-models |
| 展示名称（display_name） | 新增 | 未记录 | Ling-3.3-flash |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › ID（id） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › ID（id） | 新增 | 未记录 | text-generation |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › 类别（kind） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › 类别（kind） | 新增 | 未记录 | text_generation |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › documentation | 新增 | 未记录 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › endpoint ref | 新增 | 未记录 | openai-compatible |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › ID（id） | 新增 | 未记录 | chat-completions |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方请求定义明确使用 POST。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › HTTP 方法（method） | 新增 | 未记录 | POST |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › operation kind | 新增 | 未记录 | text_generation |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方请求 URL 明确包含路径 /chat/completions。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › API 路径（path_template） | 新增 | 未记录 | /chat/completions |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › protocol | 新增 | 未记录 | chat-completions |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids › evidence › 记录 bailing-api-openai › source ref | 新增 | 未记录 | bailing-api-openai |
| operations › 记录 text-generation › routes › 记录 chat-completions › provider model ids | 新增 | 未记录 | • Ling-3.3-flash |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › documentation › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › documentation | 新增 | 未记录 | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 该 API 请求示例与登记的同协议 Service Endpoint 一致。 |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › endpoint ref | 新增 | 未记录 | anthropic-compatible |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › ID（id） | 新增 | 未记录 | messages |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方请求定义明确使用 POST。 |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › HTTP 方法（method） | 新增 | 未记录 | POST |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › operation kind › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › operation kind | 新增 | 未记录 | text_generation |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方请求 URL 明确包含路径 /v1/messages。 |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › API 路径（path_template） | 新增 | 未记录 | /v1/messages |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › protocol › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › protocol | 新增 | 未记录 | messages |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › assertion | 新增 | 未记录 | 官方 API Schema 的 model 可选值明确包含 Ling-3.3-flash；仅与当前 API 型号清单精确相交时映射模型级 Route。 |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids › evidence › 记录 bailing-api-anthropic › source ref | 新增 | 未记录 | bailing-api-anthropic |
| operations › 记录 text-generation › routes › 记录 messages › provider model ids | 新增 | 未记录 | • Ling-3.3-flash |
| prices › 记录 Ling-3.3-flash › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.3-flash › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.3-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方价格页声明所有价格均以人民币（RMB）计价。 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.3-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.3-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read | 新增 | 未记录 | 0.22 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 input | 新增 | 未记录 | 2.20 |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 Ling-3.3-flash › 价格信息（pricing） › 记录 0 › rates › 记录 output | 新增 | 未记录 | 8.80 |
| prices › 记录 Ling-3.3-flash › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › assertion | 新增 | 未记录 | 官方人民币价格表列出 Ling-3.3-flash 的当前报价；删除线原价不作为现行价格。 |
| prices › 记录 Ling-3.3-flash › 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-pricing › source ref | 新增 | 未记录 | bailing-pricing |
| prices › 记录 Ling-3.3-flash › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | Ling-3.3-flash |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › assertion | 新增 | 未记录 | 官方当前可用模型清单明确列出该 API 型号。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 bailing-current-models › source ref | 新增 | 未记录 | bailing-current-models |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | Ling-3.3-flash |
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
| cn | `bailing-models` · 蚂蚁百灵 模型家族与选型目录 | https://developer.ant-ling.com/zh-CN/docs/models/ | 2026-12-26T11:17:33.297Z | 200 | `sha256:367215ddb10585ddc85fbca29be398dc0a1eeac8e79d55fb93bbb2d2add18756` |
| cn | `bailing-api-overview` · 蚂蚁百灵 API 概述与 API 模型说明 | https://developer.ant-ling.com/zh-CN/docs/api-reference/ | 2026-12-26T11:17:31.867Z | 200 | `sha256:859049d01010d7467a86da7623f7162cf4edccb9abc620c180ae81b2a76fad2a` |
| cn | `bailing-api-openai` · 蚂蚁百灵 OpenAI 兼容接口与 Chat Completions Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/openai | 2026-12-26T11:17:34.701Z | 200 | `sha256:2bfb0aa98378290c51583f9ed7f6feacec9142419b1b35e9a04ae0211fcdf42e` |
| cn | `bailing-api-anthropic` · 蚂蚁百灵 Anthropic 兼容接口与 Messages Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/chat/anthropic/ | 2026-12-26T11:17:33.721Z | 200 | `sha256:5bdb7c0c9273d514579d410cb08ab78e8ea2f832d8efde3d4261080a029caaba` |
| cn | `bailing-api-asr` · 蚂蚁百灵 语音识别 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/asr | 2026-12-26T11:17:36.140Z | 200 | `sha256:a9f4d112c66451539c00195d7a6dd52153e3aaf5fec8f1adbb42ae07ba4ac800` |
| cn | `bailing-api-tts` · 蚂蚁百灵 语音合成 API Route | https://developer.ant-ling.com/zh-CN/docs/api-reference/audio/tts/ | 2026-12-26T11:17:35.942Z | 200 | `sha256:4a63ed31a2fb754efeae7ca0f9735f17d994a679e13f5e4d42c3611f3c8f124f` |
| cn | `bailing-current-models` · 蚂蚁百灵 当前可用模型与下架说明 | https://developer.ant-ling.com/zh-CN/docs/models/deprecation/ | 2026-12-26T11:17:37.668Z | 200 | `sha256:c404180b0371f2c427b99aa1e6cd069855721741cca37a648aa7a7d3ac1531d7` |
| cn | `bailing-pricing` · 蚂蚁百灵 官方按量定价 | https://developer.ant-ling.com/zh-CN/docs/models/price/ | 2026-12-26T11:17:37.313Z | 200 | `sha256:9a861ab6ceef825147ffaed64faf930c5b2f151b1496ddc1eeeb9984777dc5f4` |
| cn | `bailing-faq` · 蚂蚁百灵 API 支持模型与计费 FAQ | https://developer.ant-ling.com/zh-CN/docs/faq/ | 2026-12-26T11:17:38.901Z | 200 | `sha256:3791a3b475cd546fca994d416f7bc39c09de6ba10bd859744e5bf6c36f3a66dd` |
| cn | `bailing-structured-output` · 蚂蚁百灵 结构化输出 API 能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/structured-outputs/ | 2026-12-26T11:17:39.035Z | 200 | `sha256:baeb537cbc4e30380c1ca826d6f09ba2cb5fee2a807a1a1fdf57a3dfa163d7fb` |
| cn | `bailing-multimodal-api` · 蚂蚁百灵 多模态 API 接入能力 | https://developer.ant-ling.com/zh-CN/docs/tutorials/multimodal-understanding/ | 2026-12-26T11:17:40.482Z | 200 | `sha256:8653acef721fab089c6b1ac6f16476ec88666666a78dc80c9bd67cab9e8ea4df` |
| cn | `bailing-billing-upgrade` · 蚂蚁百灵 计量计费服务升级与额度说明 | https://developer.ant-ling.com/zh-CN/docs/getting-started/changelog/billing-upgrade/ | 2026-12-26T11:17:39.441Z | 200 | `sha256:7431a0f1541273aac954249fedff95fafaf560d751ec5f4f10d66a66b9f06856` |

## bailing 专属证据与核对说明

### 蚂蚁百灵 Provider 采集 IR 候选

- 当前供应 Offering：5 个
- Token PriceFact：4 个
- 模型级 Route：10 条
- 文档观察：12 份
- 待核对：11 项

当前 IR 已映射官方当前可用清单、原厂人民币 Token 价格，以及 OpenAI Chat Completions / Anthropic Messages 的模型级 Route。Route 仅来自文档 model 枚举与当前清单的精确交集；请求参数、输入输出 Schema、音频 Route、能力和套餐仍未映射，不得把未完成覆盖解释为不支持。

#### 当前 API 型号

- `Ling-3.0-tiny`
- `Ling-3.1-flash`
- `Ling-3.2-air`
- `Ling-3.2-flash`
- `Ling-3.3-flash`

#### 已映射 Route

- `POST /chat/completions` (chat-completions) · `Ling-3.0-tiny`
- `POST /v1/messages` (messages) · `Ling-3.0-tiny`
- `POST /chat/completions` (chat-completions) · `Ling-3.1-flash`
- `POST /v1/messages` (messages) · `Ling-3.1-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-air`
- `POST /v1/messages` (messages) · `Ling-3.2-air`
- `POST /chat/completions` (chat-completions) · `Ling-3.2-flash`
- `POST /v1/messages` (messages) · `Ling-3.2-flash`
- `POST /chat/completions` (chat-completions) · `Ling-3.3-flash`
- `POST /v1/messages` (messages) · `Ling-3.3-flash`

#### 覆盖缺口

- `bailing-models`（model_catalog）：not_parsed
- `bailing-api-overview`（api）：not_parsed
- `bailing-api-openai`（api）：partial
- `bailing-api-anthropic`（api）：partial
- `bailing-api-asr`（api）：not_parsed
- `bailing-api-tts`（api）：not_parsed
- `bailing-faq`（documentation）：not_parsed
- `bailing-structured-output`（capability）：not_parsed
- `bailing-multimodal-api`（capability）：not_parsed
- `bailing-billing-upgrade`（pricing）：not_parsed
