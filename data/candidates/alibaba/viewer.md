# alibaba 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `alibaba` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-15T17:37:45.574Z |
| 前一候选指纹 | `sha256:6b8cee8ab48ba864ad0c6033daf0fb24359360679366d7e87a15c817896bff97` |
| 本次候选指纹 | `sha256:e29cbe46055d3ddb65dfe62784a2cad936052894bbdddb71f7b6884a31ca42fd` |
| 来源快照 | 30 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 1118 项，更新 60 项，缺席待核实 10 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 alibaba-global-model-pricing › note | 更新 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 573 条）。 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 578 条）。 |
| 记录 alibaba-global-model-pricing › record count | 更新 | 573 | 578 |
| 记录 alibaba-model-list-video-generation › record count | 更新 | 91 | 94 |
| 记录 alibaba-model-pricing › note | 更新 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 617 条）。 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 622 条）。 |
| 记录 alibaba-model-pricing › record count | 更新 | 617 | 622 |

### 文档观察

#### 来源 / alibaba-anthropic-messages-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last Updated:Dec 11, 2026<br>Third-party models deepseek-v4.1-flash, deepseek-v4-pro, deepseek-v4-pro-0813, deepseek-v4-flash-0731, kimi-k3.1-pro, kimi-k3, kimi-k2.7-code, kimi-k2.6, kimi-k2.5, glm-5.3, glm-5.2, glm-5.1, glm-5, MiniMax-M2.5, deepseek-v4.1-flash-1017 | 差异片段（新增；相同内容已省略）：Last Updated:Dec 15, 2026<br>Third-party models deepseek-v4.1-flash, deepseek-v4-pro, deepseek-v4-pro-0813, deepseek-v4-flash-0731, kimi-k3.1-pro, kimi-k3, kimi-k2.7-code, kimi-k2.6, kimi-k2.5, glm-5.3, glm-5.2, glm-5.1, glm-5, MiniMax-M2.5, deepseek-v4.1-flash-1017, deepseek-v4.1-flash-1214 |

#### 来源 / alibaba-openai-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last Updated:Dec 11, 2026 | 差异片段（新增；相同内容已省略）：Last Updated:Dec 15, 2026 |

#### 来源 / alibaba-openai-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：parallel_tool_calls boolean (Optional) Default value: true<br>Enables or disables reasoning mode. When enabled, the model performs a reasoning step before it responds. The reasoning process is returned as an output item of type reasoning . When enabling reasoning mode, we recommend also enabling built-in tools to achieve the best results on complex tasks.<br>true : Enables reasoning mode.<br>This parameter is not a standard OpenAI parameter. In the Python SDK, pass it using extra_body={"enable_thinking": True} . In the Node.js SDK and curl, use enable_thinking: true as a top-level parameter. We recommend using reasoning.effort instead, as enable_thinking will be deprecated.<br>Controls the model's reasoning effort. The model performs a reasoning step before replying, and the reasoning process is returned through an output item of type reasoning .<br>web_search_image_call : The call type for a text-to-image search. This is returned when you use the web_search_image tool. It contains a list of the found images. | 差异项（新增；相同内容已省略）：array : An ordered list of input items, such as messages, tool calls, and tool results.<br>Controls whether the model reasons before responding. Use reasoning.effort instead. It takes precedence if you set both parameters. Support for enable_thinking will end in a future release.<br>true : The model reasons before responding and returns the reasoning in a reasoning output item. For complex tasks, we recommend enabling built-in tools as well.<br>parallel_tool_calls boolean (optional) Defaults to true<br>Configures reasoning effort ( effort ) and how reasoning is returned ( summary ). When enabled, the model reasons before responding and returns a reasoning output item.<br>Reasoning effort and summaries |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last Updated:Dec 11, 2026<br>qwen4-max , qwen4-35b-a3b , qwen3.8-max , qwen3.8-max-0902 , qwen3.8-flash , qwen3.8-2.4t-a95b , qwen3.8-27b , qwen3.8-omni-flash , qwen3.7-max , qwen3.7-max-2026-05-20 , qwen3.7-max-2026-06-08 , qwen3.7-max-2026-05-17 , qwen3.7-max-preview , qwen3.7-plus , qwen3.7-plus-2026-05-26 , qwen3.6-plus , qwen3.6-plus-2026-04-02 , qwen3.5-plus , qwen3.5-plus-2026-04-20 , qwen3.5-plus-2026-02-15 , qwen3.7-flash , qwen3.7-flash-2026-07-15 , qwen3.6-flash , qwen3.6-flash-2026-04-16 , qwen3.5-flash , qwen3.5-flash-2026-02-23 , qwen3.6-35b-a3b , qwen3.5-397b-a17b , qwen3.5-122b-a10b , qwen3.5-27b , qwen3.5-35b-a3b , deepseek-v4.1-flash , deepseek-v4.1-flash-1017 , deepseek-v4-pro , deepseek-v4-pro-0813 , deepseek-v4-flash-0731 , glm-5.3 , glm-5.2 , kimi-k3.1-pro , kimi-k3<br>array : An array of messages, ordered by conversation turn.<br>Array item types | 差异片段（新增；相同内容已省略）：Last Updated:Dec 15, 2026<br>qwen4-max , qwen4-35b-a3b , qwen3.8-max , qwen3.8-max-0902 , qwen3.8-flash , qwen3.8-2.4t-a95b , qwen3.8-27b , qwen3.8-omni-flash , qwen3.7-max , qwen3.7-max-2026-05-20 , qwen3.7-max-2026-06-08 , qwen3.7-max-2026-05-17 , qwen3.7-max-preview , qwen3.7-plus , qwen3.7-plus-2026-05-26 , qwen3.6-plus , qwen3.6-plus-2026-04-02 , qwen3.5-plus , qwen3.5-plus-2026-04-20 , qwen3.5-plus-2026-02-15 , qwen3.7-flash , qwen3.7-flash-2026-07-15 , qwen3.6-flash , qwen3.6-flash-2026-04-16 , qwen3.5-flash , qwen3.5-flash-2026-02-23 , qwen3.6-35b-a3b , qwen3.5-397b-a17b , qwen3.5-122b-a10b , qwen3.5-27b , qwen3.5-35b-a3b , deepseek-v4.1-flash , deepseek-v4.1-flash-1017 , deepseek-v4.1-flash-1214 , deepseek-v4-pro , deepseek-v4-pro-0813 , deepseek-v4-flash-0731 , glm-5.3 , glm-5.2 , kimi-k3.1-pro , kimi-k3<br>array : An ordered list of input items, such as messages, tool calls, and tool results.<br>Input item types and fields |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：console.log(`Cached tokens: ${response2.usage.prompt_tokens_details.cached_tokens}`); | 差异项（新增；相同内容已省略）：console.log(`Cached tokens: ${response2.usage.input_tokens_details.cached_tokens}`); |

### 市场 / cn

#### Model / MiniMax-M2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / MiniMax/MiniMax-M2.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / MiniMax/MiniMax-M2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / MiniMax/MiniMax-M2.7

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / MiniMax/MiniMax-M3.1-Flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / MiniMax/MiniMax-M3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / MiniMax/MiniMax-M4

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.3-Flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.3-FlashX

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.4

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-ocr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-r1-0528

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-r1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v3-0324

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v3.1-terminus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v3.2-think

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v3.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-flash-0731

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.604<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.625<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.604<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.625<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.604<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.625<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.604<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.625<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.604<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.625<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.604<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.625<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / deepseek-v4-pro-0813

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.813<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：28.875<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：9<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.813<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：28.875<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：9<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：27<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#deepseek-v4-pro-0813<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#deepseek-v4-pro-0813<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> |

#### Model / deepseek-v4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：17.986<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：35.972<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：17.986<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：35.972<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：17.986<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：35.972<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：17.986<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：35.972<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（美国部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：17.986<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：35.972<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：12<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：17.986<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：35.972<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#deepseek-v4-pro<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#deepseek-v4-pro<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> |

#### Model / deepseek-v4.1-flash-1017

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-model-pricing › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-model-pricing › source ref | 新增 | 未记录 | alibaba-model-pricing |
| 展示名称（display_name） › evidence › 记录 alibaba-models-gallery › assertion | 缺席待核实 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 alibaba-models-gallery › source ref | 缺席待核实 | alibaba-models-gallery | 未记录 |
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.094<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8.75<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.094<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8.75<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-pricing › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-pricing › source ref | 新增 | 未记录 | alibaba-model-pricing |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-models-gallery › assertion | 缺席待核实 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-models-gallery › source ref | 缺席待核实 | alibaba-models-gallery | 未记录 |
| supply observations | 缺席待核实 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#deepseek-v4.1-flash-1017<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 | 未记录 |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/2 |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/2 |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/2 |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/4 |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/2 |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/2 |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | priced_current |

#### Model / deepseek-v4.1-flash-1214

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4.1-flash-1214 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 3 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 3 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 4 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 4 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 5 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 5 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 | 新增 | 未记录 | 1 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 | 新增 | 未记录 | 8 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region | 新增 | 未记录 | 华北2（北京） |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment | 新增 | 未记录 | 全球 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 | 新增 | 未记录 | 1 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 | 新增 | 未记录 | 8 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region | 新增 | 未记录 | 美国（弗吉尼亚） |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment | 新增 | 未记录 | 国际 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 1 项 | 新增 | 未记录 | 1.094 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 2 项 | 新增 | 未记录 | 8.75 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region | 新增 | 未记录 | 新加坡 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment | 新增 | 未记录 | 全球 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 1 项 | 新增 | 未记录 | 1 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 2 项 | 新增 | 未记录 | 8 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region | 新增 | 未记录 | 德国（法兰克福） |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment | 新增 | 未记录 | 全球 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 1 项 | 新增 | 未记录 | 1 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 2 项 | 新增 | 未记录 | 8 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region | 新增 | 未记录 | 日本（东京） |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4.1-flash-1214 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | API 市场由对应市场的官方目录来源确定。 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #deepseek-v4.1-flash-1214 |
| supply observations › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-models-gallery |
| supply observations › 第 1 项 › 类别（kind） | 新增 | 未记录 | listed_current |
| supply observations › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| supply observations › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 2 项 › locator | 新增 | 未记录 | #DeepSeek/table/80/row/3 |
| supply observations › 第 2 项 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 3 项 › locator | 新增 | 未记录 | #DeepSeek/table/81/row/3 |
| supply observations › 第 2 项 › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 4 项 › locator | 新增 | 未记录 | #DeepSeek/table/82/row/3 |
| supply observations › 第 2 项 › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 5 项 › locator | 新增 | 未记录 | #DeepSeek/table/83/row/3 |
| supply observations › 第 2 项 › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › 类别（kind） | 新增 | 未记录 | priced_current |

#### Model / deepseek-v4.1-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.094<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8.75<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.094<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8.75<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek-快手万擎 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#deepseek-v4.1-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#deepseek-v4.1-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/80/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/81/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/82/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek/table/83/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#DeepSeek-快手万擎/table/86/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / glm-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k2.6

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k2.7-code

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k3.1-pro-prime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k3.1-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k2.6

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k2.7-code-highspeed

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k2.7-code

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k3.1-pro-highspeed

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k3.1-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi/kimi-k3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / mimo-v2.5-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / mimo-v2.6-pro-ultraspeed

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / pixverse/pixverse-v7-it2v

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| 展示名称（display_name） | 新增 | 未记录 | pixverse/pixverse-v7-it2v |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | pixverse/pixverse-v7-it2v |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | API 市场由对应市场的官方目录来源确定。 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / pixverse/pixverse-v7-r2v

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| 展示名称（display_name） | 新增 | 未记录 | pixverse/pixverse-v7-r2v |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | pixverse/pixverse-v7-r2v |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | API 市场由对应市场的官方目录来源确定。 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / pixverse/pixverse-v7-t2v

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| 展示名称（display_name） | 新增 | 未记录 | pixverse/pixverse-v7-t2v |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | pixverse/pixverse-v7-t2v |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | API 市场由对应市场的官方目录来源确定。 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-video-generation › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-video-generation › source ref | 新增 | 未记录 | alibaba-model-list-video-generation |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / qwen-audio-3.0-realtime-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.0-realtime-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-asr-flash-message

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-realtime-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-realtime-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-tts-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-deep-research-2025-12-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-deep-research

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-doc-turbo

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-flash-2025-07-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-flash-character-2026-02-26

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-flash-character

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.375<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2.998<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.375<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2.998<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-flash-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-flash-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-long

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-lite

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-uni

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2024-12-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-01-12

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-01-25

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-04-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-07-14

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-12-01

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-character-ja

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character-ja<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/4<br>assertion：对应市场当前官方价格表列出 qwen-plus-character-ja 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character-ja<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/4<br>assertion：对应市场当前官方价格表列出 qwen-plus-character-ja 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-plus-character

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/290/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.747<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.747<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/290/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/290/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/290/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/290/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/290/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-plus-latest

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-vl-ocr-2024-10-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-vl-ocr-2025-11-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-vl-ocr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen2.5-vl-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen2.5-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen2.5-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3-coder-flash-2025-07-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-coder-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-livetranslate-flash-2025-12-01

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-livetranslate-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-omni-flash-realtime-2025-09-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-omni-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-rerank

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/284/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.74942<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.74942<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/284/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/284/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/284/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/284/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/284/row/2<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3-vl-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/282/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3-vl-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-vl-rerank

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.5-122b-a10b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-27b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-35b-a3b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-397b-a17b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-flash-2026-02-23

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-livetranslate-flash-realtime-2026-05-19

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-livetranslate-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-ocr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash-realtime-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus-realtime-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-plus-2026-02-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-plus-2026-04-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-27b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-35b-a3b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-flash-2026-04-16

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-plus-2026-04-02

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-flash-2026-07-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-2026-05-17

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-2026-05-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-2026-06-08

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-preview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-plus-2026-05-26

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-text-embedding-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.7-text-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.525<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.525<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/280/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.7-text-rerank

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.8-2.4t-a95b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-27b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-livetranslate-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-max-0902

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-omni-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen4-35b-a3b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen4-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

### 市场 / global

#### Model / MiniMax-M2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / ZHIPU/GLM-5.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-flash-0731

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.22<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.32<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.32<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.22<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.32<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.22<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.32<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.32<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.212<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.272<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.22<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.32<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/9<br>assertion：官方价格表列出 deepseek-v4-flash-0731 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/9<br>assertion：对应市场当前官方价格表列出 deepseek-v4-flash-0731 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / deepseek-v4-pro-0813

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.66<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.96<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.66<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.96<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.636<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.816<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：官方价格表列出 deepseek-v4-pro-0813 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-global-model-catalog<br>locator：#deepseek-v4-pro-0813<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-global-model-catalog<br>locator：#deepseek-v4-pro-0813<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro-0813 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / deepseek-v4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.400<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.800<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.400<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.800<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.4<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.8<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.400<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.800<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.400<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.800<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：官方价格表列出 deepseek-v4-pro 在美国（弗吉尼亚）（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.65<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.4<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.8<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：日本<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：官方价格表列出 deepseek-v4-pro 在日本（东京）（日本部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/6<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/7<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/8<br>assertion：对应市场当前官方价格表列出 deepseek-v4-pro 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / deepseek-v4.1-flash-1017

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-catalog › assertion | 缺席待核实 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-catalog › source ref | 缺席待核实 | alibaba-global-model-catalog | 未记录 |
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-pricing › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-pricing › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.15<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.2<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.15<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.2<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在新加坡（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：官方价格表列出 deepseek-v4.1-flash-1017 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-catalog › assertion | 缺席待核实 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-catalog › source ref | 缺席待核实 | alibaba-global-model-catalog | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-pricing › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-pricing › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations | 缺席待核实 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-global-model-catalog<br>locator：#deepseek-v4.1-flash-1017<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/2<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 | 未记录 |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/2 |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/4 |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #DeepSeek/table/76/row/2 |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/2 |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/2 |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1017 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/2 |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | priced_current |

#### Model / deepseek-v4.1-flash-1214

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-catalog › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-catalog › source ref | 新增 | 未记录 | alibaba-global-model-catalog |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4.1-flash-1214 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | #DeepSeek/table/76/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 3 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 3 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 4 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 4 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 5 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 5 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › deployment | 新增 | 未记录 | 国际 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 | 新增 | 未记录 | 0.15 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 | 新增 | 未记录 | 1.2 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region | 新增 | 未记录 | 新加坡 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/76/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/76/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 | 新增 | 未记录 | 0.141 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 | 新增 | 未记录 | 1.131 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/76/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region | 新增 | 未记录 | 华北2（北京） |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › deployment | 新增 | 未记录 | 全球 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 1 项 | 新增 | 未记录 | 0.141 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › rates › 第 2 项 | 新增 | 未记录 | 1.131 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 3 项 › region | 新增 | 未记录 | 德国（法兰克福） |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › deployment | 新增 | 未记录 | 全球 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 1 项 | 新增 | 未记录 | 0.141 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › rates › 第 2 项 | 新增 | 未记录 | 1.131 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 4 项 › region | 新增 | 未记录 | 美国（弗吉尼亚） |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › deployment | 新增 | 未记录 | 全球 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 1 项 | 新增 | 未记录 | 0.141 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › rates › 第 2 项 | 新增 | 未记录 | 1.131 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 deepseek-v4.1-flash-1214 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 5 项 › region | 新增 | 未记录 | 日本（东京） |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-catalog › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-catalog › source ref | 新增 | 未记录 | alibaba-global-model-catalog |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4.1-flash-1214 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-global-model-catalog › assertion | 新增 | 未记录 | API 市场由对应市场的官方目录来源确定。 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-global-model-catalog › source ref | 新增 | 未记录 | alibaba-global-model-catalog |
| 服务线 ID（service_id） | 新增 | 未记录 | global |
| supply observations › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #deepseek-v4.1-flash-1214 |
| supply observations › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-catalog |
| supply observations › 第 1 项 › 类别（kind） | 新增 | 未记录 | listed_current |
| supply observations › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #DeepSeek/table/75/row/3 |
| supply observations › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 2 项 › locator | 新增 | 未记录 | #DeepSeek/table/76/row/3 |
| supply observations › 第 2 项 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 3 项 › locator | 新增 | 未记录 | #DeepSeek/table/77/row/3 |
| supply observations › 第 2 项 › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 4 项 › locator | 新增 | 未记录 | #DeepSeek/table/78/row/3 |
| supply observations › 第 2 项 › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 deepseek-v4.1-flash-1214 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 5 项 › locator | 新增 | 未记录 | #DeepSeek/table/79/row/3 |
| supply observations › 第 2 项 › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › 类别（kind） | 新增 | 未记录 | priced_current |

#### Model / deepseek-v4.1-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.15<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.2<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.15<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.2<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表列出 deepseek-v4.1-flash 在新加坡（国际部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在华北2（北京）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在德国（法兰克福）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在美国（弗吉尼亚）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.141<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.131<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：官方价格表列出 deepseek-v4.1-flash 在日本（东京）（全球部署范围）的 DeepSeek 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/3<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/75/row/5<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/76/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/77/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/78/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#DeepSeek/table/79/row/4<br>assertion：对应市场当前官方价格表列出 deepseek-v4.1-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / glm-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k2.6

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k2.7-code

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k3.1-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / kimi-k3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.0-realtime-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.0-realtime-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-asr-flash-message

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-realtime-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-realtime-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-audio-3.1-tts-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-deep-research

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-doc-turbo

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-flash-2025-07-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-flash-character

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-math-plus-2024-09-19

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-lite

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-mt-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2024-12-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-01-12

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-01-25

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-04-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-07-14

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-2025-12-01

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-character-ja

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-character

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus-latest

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-vl-ocr-2024-10-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-vl-ocr-2025-11-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen-vl-ocr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen2-vl-72b-instruct

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-coder-flash-2025-07-28

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-coder-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-livetranslate-flash-2025-12-01

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-livetranslate-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-omni-flash-realtime-2025-09-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-omni-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-rerank

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-vl-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-vl-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3-vl-rerank

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-122b-a10b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-27b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-35b-a3b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-397b-a17b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-flash-2026-02-23

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-livetranslate-flash-realtime-2026-05-19

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-livetranslate-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-ocr

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash-realtime-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus-realtime-2026-03-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-omni-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-plus-2026-02-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-plus-2026-04-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.5-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-27b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-35b-a3b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-flash-2026-04-16

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-plus-2026-04-02

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.6-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-flash-2026-07-15

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-2026-05-17

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-2026-05-20

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-2026-06-08

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max-preview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-plus-2026-05-26

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.7-text-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-2.4t-a95b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-27b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-livetranslate-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-max-0902

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen3.8-omni-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen4-35b-a3b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / qwen4-max

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `alibaba-model-pricing` · 阿里云百炼 模型调用价格与公开价格表 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-pricing.md | 2026-12-15T17:37:27.347Z | 200 | `sha256:365fa34119af91b32a4c4acf3804d8c4646b0811226b713fe580cfd5816d53ec` |
| global | `alibaba-global-model-pricing` · 阿里云百炼 国际模型调用价格与公开价格表 | https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/model-pricing.md | 2026-12-15T17:37:25.546Z | 200 | `sha256:8c34b95421e2907a40867a6ef18507cbbcb5bf72c1d96bd35e8df52327eabd94` |
| global | `alibaba-global-model-catalog` · 阿里云百炼 国际推荐模型与能力分类 | https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/models.md | 2026-12-15T17:37:27.773Z | 200 | `sha256:dfd3e4ece67a8d741099a5ecb24cdb6652f7145fabb12910f55e1549e6128023` |
| global | `alibaba-global-api-base-url` · 阿里云百炼 国际按量 API Base URL 与区域端点 | https://www.alibabacloud.com/help/en/model-studio/base-url | 2026-12-15T17:37:32.843Z | 200 | `sha256:2e4cddf3ba8a6e349db622f34f944ccd7f9d763f27253602990f7f961b04ec4c` |
| 未分市场 | `alibaba-openai-chat-api` · 阿里云百炼 OpenAI 兼容 Chat API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-chat-completions | 2026-12-15T17:37:33.477Z | 200 | `sha256:974b3ed9b674caad46179fe84051e0af984f7f30542bdf8360a8fd4da572bc8e` |
| 未分市场 | `alibaba-openai-responses-api` · 阿里云百炼 OpenAI 兼容 Responses API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-responses | 2026-12-15T17:37:34.616Z | 200 | `sha256:1ce5f118ba585a24973e61092af224290b7f649d201ff1d5ccbd546425a848e3` |
| 未分市场 | `alibaba-anthropic-messages-api` · 阿里云百炼 Anthropic 兼容 Messages API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/anthropic-api-messages | 2026-12-15T17:37:35.338Z | 200 | `sha256:e97d5af6c95ca71649ceb7d8157e130398ee912c2abeb012cfdd2c34edfc7b34` |
| global | `alibaba-global-coding-plan` · 阿里云百炼 国际 Coding Plan 套餐、额度与适用范围 | https://www.alibabacloud.com/help/en/model-studio/coding-plan | 2026-12-15T17:37:35.298Z | 200 | `sha256:0a099fd9bab11b4782d38d9ba7086e919300a94ffadac885ab80ddb942ee3b88` |
| global | `alibaba-global-token-plan` · 阿里云百炼 国际 Token Plan 个人版、团队版及套餐价格 | https://www.alibabacloud.com/help/en/model-studio/token-plan-overview | 2026-12-15T17:37:36.517Z | 200 | `sha256:989b17d2e5b0ec9afa018fcb0d5d175f1524a7e6100192dbc4564ab68ee36c40` |
| cn | `alibaba-models-gallery` · 阿里云百炼 模型大全与能力分类 | https://docs.bailian.console.aliyun.com/zh/model-studio/models.md | 2026-12-15T17:37:37.262Z | 200 | `sha256:3b6c66ecda33c1914d4feba67c22bb3d3edb726dee3ddb908f68d29ba8c79f5b` |
| cn | `alibaba-model-list-text-generation` · 阿里云百炼 文本生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-text-generation.md | 2026-12-15T17:37:37.246Z | 200 | `sha256:e7f8f36779837fa7745187b5797ef38aafe191f9c6bff5f995c6d37d778b615b` |
| cn | `alibaba-model-list-visual-understanding` · 阿里云百炼 视觉理解模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-visual-understanding.md | 2026-12-15T17:37:37.637Z | 200 | `sha256:4cd4dc5f84f396ba8fd0856209606d2019201c88d18b2629c5a4ee2cafa4e3ec` |
| cn | `alibaba-model-list-omni` · 阿里云百炼 全模态模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-omni.md | 2026-12-15T17:37:37.585Z | 200 | `sha256:6409e026f69d1756fded5f881ff49c6646e3e24e1f00974806e2d01d4fa4b47a` |
| cn | `alibaba-model-list-image-generation` · 阿里云百炼 图像生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-image-generation.md | 2026-12-15T17:37:38.808Z | 200 | `sha256:1fc8f29eb284860da48bfc009b5b6cf58b237f07153be3665b175ebf5ab67e20` |
| cn | `alibaba-model-list-video-generation` · 阿里云百炼 视频生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-video-generation.md | 2026-12-15T17:37:38.007Z | 200 | `sha256:03eb4526bafb910da97fd71ab42f04200a0bec9877c288e1a8f298d53eed0f7c` |
| cn | `alibaba-model-list-world-model` · 阿里云百炼 世界模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-world-model.md | 2026-12-15T17:37:39.147Z | 200 | `sha256:ad20013f28bc0b05533c2383e7b38e3ddce4e26fd3abca9ec2a6efc0392adb9e` |
| cn | `alibaba-model-list-3d-generation` · 阿里云百炼 3D生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-3d-generation.md | 2026-12-15T17:37:39.160Z | 200 | `sha256:4196b15bf2cbf56094312ded96790f317d6600067dacba07b5d465a05a134316` |
| cn | `alibaba-model-list-speech-synthesis` · 阿里云百炼 语音合成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-synthesis.md | 2026-12-15T17:37:39.557Z | 200 | `sha256:c3461ab3b9b00af1ef8217dd18369135269bc467313b2323abbb235df75d7f63` |
| cn | `alibaba-model-list-audio-generation` · 阿里云百炼 音频生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-audio-generation.md | 2026-12-15T17:37:39.553Z | 200 | `sha256:419588bf29a12b1f96ec3cf30bee5f98783eb303b598bfc18da319371d62fac6` |
| cn | `alibaba-model-list-speech-recognition` · 阿里云百炼 语音识别模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-recognition.md | 2026-12-15T17:37:39.940Z | 200 | `sha256:94a2fc60deb3e10c84a6c5773cc14c4fef0d317cec8a0d23a94c778404d38b7f` |
| cn | `alibaba-model-list-speech-to-speech` · 阿里云百炼 语音转语音模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-to-speech.md | 2026-12-15T17:37:39.876Z | 200 | `sha256:b611c728ab37284ff06fdd98a4ffb179619c215231c50226106a2d01cd78a04d` |
| cn | `alibaba-model-list-embedding-reranking` · 阿里云百炼 向量与重排序模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-embedding-reranking.md | 2026-12-15T17:37:40.709Z | 200 | `sha256:68abe7f9288c03d78a22a88cbf2aab72f6096042930ab99c9bc15bf3f974de02` |
| cn | `alibaba-model-list-decision` · 阿里云百炼 决策模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-decision.md | 2026-12-15T17:37:40.269Z | 200 | `sha256:82f9f137d5753cf447f65a99e059f6811361921285bab5e5572fe23af0f69cf9` |
| cn | `alibaba-service-model-catalog` · 阿里云百炼 服务支持模型列表分类索引 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-studio-model-list.md | 2026-12-15T17:37:41.037Z | 200 | `sha256:0329b1fd24b9933466b460fe8edcce936080dedf6c191ba483a327d6b6223818` |
| cn | `alibaba-api-compatibility` · 阿里云百炼 按量计费兼容协议与 Base URL | https://docs.bailian.console.aliyun.com/zh/model-studio/more-tools.md | 2026-12-15T17:37:41.578Z | 200 | `sha256:e41f8f1cfb09ce4649dd42523a35f086dbc4eb99e36f585ec3834955efcd018d` |
| cn | `alibaba-coding-plan` · 阿里云百炼 Coding Plan 套餐与模型范围 | https://docs.bailian.console.aliyun.com/zh/model-studio/coding-plan.md | 2026-12-15T17:37:43.079Z | 200 | `sha256:e3c55fd515d99719a3176003c776d2b900de45941e8e6706baf5785bc4b03f32` |
| cn | `alibaba-token-plan-personal` · 阿里云百炼 Token Plan 个人版套餐与计量说明 | https://docs.bailian.console.aliyun.com/zh/model-studio/token-plan-personal-overview.md | 2026-12-15T17:37:43.447Z | 200 | `sha256:3c3ee26f099a5e55d7db5287fecb43fdaa0fe91b047d7db3918fbf57ea0bd626` |
| cn | `alibaba-token-plan` · 阿里云百炼 Token Plan 套餐说明 | https://docs.bailian.console.aliyun.com/zh/model-studio/token-plan-overview.md | 2026-12-15T17:37:44.004Z | 200 | `sha256:3f3f1f5cd575f20dc271c4a4584691b69ada86223b1684e85c4c43777f2f1b1d` |
| cn | `alibaba-token-plan-team` · 阿里云百炼 Token Plan 团队版席位与共享用量包定价 | https://help.aliyun.com/zh/model-studio/token-plan-team-overview | 2026-12-15T17:37:45.574Z | 200 | `sha256:a784341abe342e66be2e950178c949c7e39695fb8c75532e6724b1ff28756548` |
| 未分市场 | `alibaba-token-plan-ui-copy` · 阿里云百炼 Token Plan 控制台中英文档位原文 | https://g.alicdn.com/bailian-fe/bailian-tokenplan/0.0.125/app-tokenplan/js/app-tokenplan.js | 2026-12-15T17:37:44.993Z | 200 | `sha256:2a9d513181786ac5661eac3acb0c88a8befd8b92ad56b85a4f3918bfcd838407` |

## alibaba 专属证据与核对说明

### 阿里云百炼 API 与 Token 价格 IR 采集候选

- Endpoint：12 个
- 已关联模型的 Route：0 个
- 与精确示例模型关联的 Token 价格规则：1162 条
- 待核对项：19 条

#### 核对边界

- 只把同一区域官方代码示例里的精确模型 ID 关联到 Route；页面中概括的模型系列不扩展成逐模型供应事实。
- 没有精确模型示例的区域 Route 保留在原始事实候选中并进入 review，不生成模型 Route。
- 价格只映射与同市场精确 Route 模型匹配的结构化 Token 行；促销、其它模型与非 Token 价格保留为 partial/review。
- 不覆盖已有模型目录中的完整供应、能力或套餐事实。

- 未找到按量计费端点表，不能把套餐端点映射为按量端点。
- 官方文档列出 us-east-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 eu-central-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 ap-northeast-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 cn-hongkong Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 us-east-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 eu-central-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 cn-hongkong Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 ap-northeast-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 us-east-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 eu-central-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 官方文档列出 ap-northeast-1 Route，但没有在同一区域的代码示例中找到精确 model ID；保留为未关联模型的 Route 线索。
- 价格来源有 20 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。
- 价格来源有 23 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
