# alibaba 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `alibaba` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-11T12:48:31.538Z |
| 前一候选指纹 | `sha256:daa251897ecafa2ddd373ed237ba9e51f468f7285bc8ad3b4396742b5393fbe1` |
| 本次候选指纹 | `sha256:9569c9ee559f03c839dc9d767ffdd0a847b9012c5f5885735dec277eb70accbb` |
| 来源快照 | 30 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 745 项，更新 83 项，缺席待核实 8 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 alibaba-global-model-pricing › note | 更新 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 568 条）。 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 573 条）。 |
| 记录 alibaba-global-model-pricing › record count | 更新 | 568 | 573 |
| 记录 alibaba-model-pricing › note | 更新 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 612 条）。 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 617 条）。 |
| 记录 alibaba-model-pricing › record count | 更新 | 612 | 617 |

### 文档观察

#### 来源 / alibaba-anthropic-messages-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last Updated:Dec 07, 2026<br>Third-party models deepseek-v4.1-flash、deepseek-v4-pro、deepseek-v4-pro-0813、deepseek-v4-flash-0731、kimi-k3.1-pro、kimi-k3、kimi-k2.7-code、kimi-k2.6、kimi-k2.5、glm-5.3、glm-5.2、glm-5.1、glm-5、MiniMax-M2.5、deepseek-v4.1-flash-1017 | 差异片段（新增；相同内容已省略）：Last Updated:Dec 11, 2026<br>Third-party models deepseek-v4.1-flash, deepseek-v4-pro, deepseek-v4-pro-0813, deepseek-v4-flash-0731, kimi-k3.1-pro, kimi-k3, kimi-k2.7-code, kimi-k2.6, kimi-k2.5, glm-5.3, glm-5.2, glm-5.1, glm-5, MiniMax-M2.5, deepseek-v4.1-flash-1017 |

#### 来源 / alibaba-openai-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：Pass in an image list: {"video":["https://xx1.jpg",...,"https://xxn.jpg"]，"fps":2}<br>Pass in a video file: {"video": "https://xx1.mp4"，"fps":2}<br>For models other than qwen4-max , vl_high_resolution_images：true : Uses a fixed resolution strategy, ignores the max_pixels setting, and scales down the total pixels of the image to within this upper limit when the resolution is exceeded. | 差异项（新增；相同内容已省略）：Pass in an image list: {"video":["https://xx1.jpg",...,"https://xxn.jpg"],"fps":2}<br>Pass in a video file: {"video": "https://xx1.mp4","fps":2}<br>For models other than qwen4-max , vl_high_resolution_images: true : Uses a fixed resolution strategy, ignores the max_pixels setting, and scales down the total pixels of the image to within this upper limit when the resolution is exceeded. |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last Updated:Dec 09, 2026 | 差异片段（新增；相同内容已省略）：Last Updated:Dec 11, 2026 |

#### 来源 / alibaba-openai-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last Updated:Dec 04, 2026 | 差异片段（新增；相同内容已省略）：Last Updated:Dec 11, 2026 |

### 待核对项目

#### 项目 / pricing-partial-cn

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| message | 更新 | 价格来源有 15 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 | 价格来源有 20 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 |

#### 项目 / pricing-partial-global

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| message | 更新 | 价格来源有 18 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 | 价格来源有 23 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 |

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
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-pro-0813

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4.1-flash-1017

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4.1-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / glm-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：32.974<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：32.974<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.1<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>对象（2 个字段）<details><summary>展开完整内容</summary><ul><li>类别（kind）：priced_current</li><li>evidence：列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details></li></ul></details></li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.1<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>对象（2 个字段）<details><summary>展开完整内容</summary><ul><li>类别（kind）：priced_current</li><li>evidence：列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details></li></ul></details></li></ul></details> |

#### Model / glm-5.2-fast-preview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.2-fast-preview<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.2-fast-preview<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.2<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.2<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.3<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.3<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.4

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #glm-5.4 |
| supply observations › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-models-gallery |
| supply observations › 第 1 项 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 第 1 项 › evidence › 第 2 项 › locator | 新增 | 未记录 | #glm-5.4 |
| supply observations › 第 1 项 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-model-list-text-generation |
| supply observations › 第 1 项 › 类别（kind） | 新增 | 未记录 | listed_current |
| supply observations › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #GLM/table/94/row/2 |
| supply observations › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 2 项 › locator | 新增 | 未记录 | #GLM/table/95/row/2 |
| supply observations › 第 2 项 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 3 项 › locator | 新增 | 未记录 | #GLM/table/96/row/2 |
| supply observations › 第 2 项 › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 4 项 › locator | 新增 | 未记录 | #GLM/table/97/row/2 |
| supply observations › 第 2 项 › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 5 项 › locator | 新增 | 未记录 | #GLM/table/98/row/2 |
| supply observations › 第 2 项 › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 第 2 项 › 类别（kind） | 新增 | 未记录 | priced_current |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-text-generation › assertion | 缺席待核实 | 对应市场官方模型目录或分类页列出该模型 ID。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-list-text-generation › source ref | 缺席待核实 | alibaba-model-list-text-generation | 未记录 |
| supply observations › 记录 0 › evidence › 记录 alibaba-models-gallery › assertion | 缺席待核实 | 对应市场官方模型目录或分类页列出该模型 ID。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 alibaba-models-gallery › source ref | 缺席待核实 | alibaba-models-gallery | 未记录 |
| supply observations › 记录 0 › 类别（kind） | 缺席待核实 | listed_current | 未记录 |

#### Model / glm-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：4<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：18<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=198000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=198000<br>计量单位（unit）：per_1m_tokens<br>value：22<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：4<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：18<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=198000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=198000<br>计量单位（unit）：per_1m_tokens<br>value：22<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/9<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/10<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。 |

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

#### Model / qwen-audio-3.0-realtime-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6.781<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6.781<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.0-realtime-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.0-realtime-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/6<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-audio-3.0-realtime-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5.995<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：47.963<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：47.963<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：47.963<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5.995<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：47.963<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：47.963<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：47.963<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen-audio-3.0-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.0-realtime-plus<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.0-realtime-plus<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/5<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.0-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-audio-3.1-asr-flash-message

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/155/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>对象（5 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6.781<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在华北2（北京）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>对象（5 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6.781<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/155/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/155/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/155/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/155/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-asr-flash-message 在新加坡（国际部署范围）的 Qwen-Audio-ASR-Message 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-asr-flash-message<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-recognition<br>locator：#qwen-audio-3.1-asr-flash-message<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/153/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-asr-flash-message 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-asr-flash-message 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-asr-flash-message<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-recognition<br>locator：#qwen-audio-3.1-asr-flash-message<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/154/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-asr-flash-message 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-ASR-Message/table/155/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-asr-flash-message 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-audio-3.1-realtime-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6.781<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：6.781<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：5.104<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-flash 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-realtime-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.1-realtime-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-realtime-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.1-realtime-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/4<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-audio-3.1-realtime-plus

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5.833<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：46.667<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：46.667<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：46.667<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：40<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在华北2（北京）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：5.833<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：46.667<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：text</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：46.667<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：46.667<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen-audio-3.1-realtime-plus 在新加坡（国际部署范围）的 Qwen-Audio-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-realtime-plus<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.1-realtime-plus<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/185/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-realtime-plus<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen-audio-3.1-realtime-plus<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/186/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-Realtime/table/187/row/3<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-realtime-plus 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-audio-3.1-tts-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/168/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/170/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/169/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/171/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：12<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：13.636<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/168/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/168/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/168/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：13.636<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/170/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>deployment：value：欧盟<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/170/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/170/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/170/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：12<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在华北2（北京）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：13.636<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/169/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/169/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/169/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在新加坡的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.677<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：13.636<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/171/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>deployment：value：欧盟<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/171/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/171/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/171/row/2<br>assertion：官方价格表列出 qwen-audio-3.1-tts-flash 在德国（法兰克福）（欧盟部署范围）的 Qwen-Audio-TTS 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-tts-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-synthesis<br>locator：#qwen-audio-3.1-tts-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/166/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-tts-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/168/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-tts-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/170/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-tts-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen-audio-3.1-tts-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-speech-synthesis<br>locator：#qwen-audio-3.1-tts-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/167/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-tts-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/169/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-tts-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#Qwen-Audio-TTS/table/171/row/2<br>assertion：对应市场当前官方价格表列出 qwen-audio-3.1-tts-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.375<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2.998<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表列出 qwen-flash-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.375<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2.998<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：官方价格表列出 qwen-flash-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.25<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：1.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：官方价格表列出 qwen-flash-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-flash-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-flash-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/3<br>assertion：对应市场当前官方价格表列出 qwen-flash-character 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character-ja<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/4<br>assertion：对应市场当前官方价格表列出 qwen-plus-character-ja 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character-ja<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/4<br>assertion：对应市场当前官方价格表列出 qwen-plus-character-ja 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen-plus-character

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.747<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表列出 qwen-plus-character 在华北2（北京）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.747<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：官方价格表列出 qwen-plus-character 在新加坡（国际部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：官方价格表列出 qwen-plus-character 在美国（弗吉尼亚）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：官方价格表列出 qwen-plus-character 在德国（法兰克福）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.8<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：2<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：官方价格表列出 qwen-plus-character 在日本（东京）（全球部署范围）的 角色扮演 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/284/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#qwen-plus-character<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/285/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/286/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/287/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/288/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#角色扮演/table/289/row/2<br>assertion：对应市场当前官方价格表列出 qwen-plus-character 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：官方价格表列出 qwen2.5-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen2.5-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen2.5-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/4<br>assertion：对应市场当前官方价格表列出 qwen2.5-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：10<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.629<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：10<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.629<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：官方价格表列出 qwen3-livetranslate-flash-2025-12-01 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash-2025-12-01 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3-livetranslate-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：10<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.629<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：10<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在华北2（北京）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.629<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：11.573<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：官方价格表列出 qwen3-livetranslate-flash 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen3-livetranslate-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/189/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen3-livetranslate-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/190/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash/table/191/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-livetranslate-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.74942<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表列出 qwen3-rerank 在华北2（北京）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.74942<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：官方价格表列出 qwen3-rerank 在新加坡（国际部署范围）的 文本排序模型 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/4<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/283/row/2<br>assertion：对应市场当前官方价格表列出 qwen3-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3-vl-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.7<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：text<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：1.8<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：官方价格表列出 qwen3-vl-embedding 在华北2（北京）的 多模态向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/280/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#多模态向量/table/281/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3-vl-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/3<br>assertion：对应市场当前官方价格表列出 qwen3-vl-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：56.207<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.122<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：56.207<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.122<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/5<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime-2026-05-19 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.5-livetranslate-flash-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：56.207<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.122<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：56.207<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.122<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：149.884<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：官方价格表列出 qwen3.5-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen3.5-livetranslate-flash-realtime<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen3.5-livetranslate-flash-realtime<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/4<br>assertion：对应市场当前官方价格表列出 qwen3.5-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding-flash 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding-flash<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding-flash 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.7-text-embedding

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.525<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（3 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在华北2（北京）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.525<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（国际部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.5<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：官方价格表列出 qwen3.7-text-embedding 在新加坡（全球部署范围）的 文本向量 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/277/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-embedding<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本向量/table/278/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#文本向量/table/279/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-embedding 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / qwen3.7-text-rerank

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/281/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-models-gallery<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• source ref：alibaba-model-list-embedding-reranking<br>locator：#qwen3.7-text-rerank<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#文本排序模型/table/282/row/2<br>assertion：对应市场当前官方价格表列出 qwen3.7-text-rerank 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：54.688<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：145.835<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.01<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：145.835<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：40<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：audio<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3.3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：100<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。<br>适用条件（conditions）：• field：usage.input_modality<br>value：image<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在华北2（北京）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：54.688<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：145.835<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：audio</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li><li>对象（6 个字段）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：官方价格表明确标注结算币种。</li><li>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：4.01<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：145.835<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li><li>适用条件（conditions）：• field：usage.input_modality<br>value：image</li><li>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：官方价格表列出 qwen3.8-livetranslate-flash-realtime 在新加坡（国际部署范围）的 千问-LiveTranslate-Flash-Realtime 费率；保留原币种、计量单位和输入条件。</li></ul></details></li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen3.8-livetranslate-flash-realtime<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/187/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-speech-to-speech<br>locator：#qwen3.8-livetranslate-flash-realtime<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/188/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-model-pricing<br>locator：#千问-LiveTranslate-Flash-Realtime/table/189/row/3<br>assertion：对应市场当前官方价格表列出 qwen3.8-livetranslate-flash-realtime 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-pro-0813

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4.1-flash-1017

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / deepseek-v4.1-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / glm-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/5<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.400<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：4.400<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/5<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/5<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/5<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.400<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：4.400<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> |

#### Model / glm-5.2-fast-preview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2-fast-preview 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.2 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/2<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/3<br>assertion：对应市场当前官方价格表列出 glm-5.3 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / glm-5.4

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #glm-5.4 |
| supply observations › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-catalog |
| supply observations › 第 1 项 › 类别（kind） | 新增 | 未记录 | listed_current |
| supply observations › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #GLM/table/88/row/2 |
| supply observations › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 2 项 › locator | 新增 | 未记录 | #GLM/table/89/row/2 |
| supply observations › 第 2 项 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 3 项 › locator | 新增 | 未记录 | #GLM/table/90/row/2 |
| supply observations › 第 2 项 › evidence › 第 3 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 4 项 › locator | 新增 | 未记录 | #GLM/table/91/row/2 |
| supply observations › 第 2 项 › evidence › 第 4 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.4 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 第 2 项 › evidence › 第 5 项 › locator | 新增 | 未记录 | #GLM/table/93/row/2 |
| supply observations › 第 2 项 › evidence › 第 5 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 第 2 项 › 类别（kind） | 新增 | 未记录 | priced_current |
| supply observations › 记录 0 › evidence › 记录 alibaba-global-model-catalog › assertion | 缺席待核实 | 对应市场官方模型目录或分类页列出该模型 ID。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 alibaba-global-model-catalog › source ref | 缺席待核实 | alibaba-global-model-catalog | 未记录 |
| supply observations › 记录 0 › 类别（kind） | 缺席待核实 | listed_current | 未记录 |

#### Model / glm-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.573<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：2.580<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：0.860<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：3.154<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.573<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：2.580<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：0.860<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：3.154<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| cn | `alibaba-model-pricing` · 阿里云百炼 模型调用价格与公开价格表 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-pricing.md | 2026-12-11T12:48:08.723Z | 200 | `sha256:b28e54433b12d0d893e32db29655c99b9c88b02b9bcffdf9f76ff26adc45f3f3` |
| global | `alibaba-global-model-pricing` · 阿里云百炼 国际模型调用价格与公开价格表 | https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/model-pricing.md | 2026-12-11T12:48:09.753Z | 200 | `sha256:c202a61b1f128443b9bb52df53667e5e8008ef6d8b1a80e094635922653146fd` |
| global | `alibaba-global-model-catalog` · 阿里云百炼 国际推荐模型与能力分类 | https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/models.md | 2026-12-11T12:48:10.862Z | 200 | `sha256:4b6cf41240434cb1aa8e4d12e49881e8c8d6f917fc40e4966ccf02b32b113528` |
| global | `alibaba-global-api-base-url` · 阿里云百炼 国际按量 API Base URL 与区域端点 | https://www.alibabacloud.com/help/en/model-studio/base-url | 2026-12-11T12:48:15.084Z | 200 | `sha256:1974faeed59ba6df88be9e40a04ac2046d7b68e7c9ac440d99d6dea77b2a927e` |
| 未分市场 | `alibaba-openai-chat-api` · 阿里云百炼 OpenAI 兼容 Chat API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-chat-completions | 2026-12-11T12:48:15.763Z | 200 | `sha256:cd36cc3dcc256b0e9dc2fe9932c76d3f9314f17897e80949a7978561d829a12b` |
| 未分市场 | `alibaba-openai-responses-api` · 阿里云百炼 OpenAI 兼容 Responses API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-responses | 2026-12-11T12:48:15.761Z | 200 | `sha256:c7ee81d79fb0608940da5efbf8111274b202968dd9eae4567d7c6a9d1fee3700` |
| 未分市场 | `alibaba-anthropic-messages-api` · 阿里云百炼 Anthropic 兼容 Messages API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/anthropic-api-messages | 2026-12-11T12:48:16.731Z | 200 | `sha256:4a362777446cffcc479c43a62f25b15a7d3769d4b8612e4ab508aeeecbfdf89a` |
| global | `alibaba-global-coding-plan` · 阿里云百炼 国际 Coding Plan 套餐、额度与适用范围 | https://www.alibabacloud.com/help/en/model-studio/coding-plan | 2026-12-11T12:48:16.186Z | 200 | `sha256:10e2aa94a72ff9e685a269a632e43a2fed0c86d7e2ae798b5190c8115c26b2ed` |
| global | `alibaba-global-token-plan` · 阿里云百炼 国际 Token Plan 个人版、团队版及套餐价格 | https://www.alibabacloud.com/help/en/model-studio/token-plan-overview | 2026-12-11T12:48:18.311Z | 200 | `sha256:1606ad0c89b7b16a077d537e45e09116faa63db0f9304cd03e96d30ce77ebfb7` |
| cn | `alibaba-models-gallery` · 阿里云百炼 模型大全与能力分类 | https://docs.bailian.console.aliyun.com/zh/model-studio/models.md | 2026-12-11T12:48:19.804Z | 200 | `sha256:8174a58fc5571cfce892a7a0face0c404a5038d90b8cc84923589d99eb998fca` |
| cn | `alibaba-model-list-text-generation` · 阿里云百炼 文本生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-text-generation.md | 2026-12-11T12:48:19.050Z | 200 | `sha256:e7f8f36779837fa7745187b5797ef38aafe191f9c6bff5f995c6d37d778b615b` |
| cn | `alibaba-model-list-visual-understanding` · 阿里云百炼 视觉理解模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-visual-understanding.md | 2026-12-11T12:48:20.207Z | 200 | `sha256:4cd4dc5f84f396ba8fd0856209606d2019201c88d18b2629c5a4ee2cafa4e3ec` |
| cn | `alibaba-model-list-omni` · 阿里云百炼 全模态模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-omni.md | 2026-12-11T12:48:20.148Z | 200 | `sha256:6409e026f69d1756fded5f881ff49c6646e3e24e1f00974806e2d01d4fa4b47a` |
| cn | `alibaba-model-list-image-generation` · 阿里云百炼 图像生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-image-generation.md | 2026-12-11T12:48:20.824Z | 200 | `sha256:1fc8f29eb284860da48bfc009b5b6cf58b237f07153be3665b175ebf5ab67e20` |
| cn | `alibaba-model-list-video-generation` · 阿里云百炼 视频生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-video-generation.md | 2026-12-11T12:48:20.553Z | 200 | `sha256:0a258b0b1d52a70f67213fd0543d12bb92dcb02ae9a6a37d8fae7f287f008335` |
| cn | `alibaba-model-list-world-model` · 阿里云百炼 世界模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-world-model.md | 2026-12-11T12:48:21.194Z | 200 | `sha256:ad20013f28bc0b05533c2383e7b38e3ddce4e26fd3abca9ec2a6efc0392adb9e` |
| cn | `alibaba-model-list-3d-generation` · 阿里云百炼 3D生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-3d-generation.md | 2026-12-11T12:48:21.147Z | 200 | `sha256:4196b15bf2cbf56094312ded96790f317d6600067dacba07b5d465a05a134316` |
| cn | `alibaba-model-list-speech-synthesis` · 阿里云百炼 语音合成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-synthesis.md | 2026-12-11T12:48:21.494Z | 200 | `sha256:c3461ab3b9b00af1ef8217dd18369135269bc467313b2323abbb235df75d7f63` |
| cn | `alibaba-model-list-audio-generation` · 阿里云百炼 音频生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-audio-generation.md | 2026-12-11T12:48:25.413Z | 200 | `sha256:419588bf29a12b1f96ec3cf30bee5f98783eb303b598bfc18da319371d62fac6` |
| cn | `alibaba-model-list-speech-recognition` · 阿里云百炼 语音识别模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-recognition.md | 2026-12-11T12:48:25.777Z | 200 | `sha256:94a2fc60deb3e10c84a6c5773cc14c4fef0d317cec8a0d23a94c778404d38b7f` |
| cn | `alibaba-model-list-speech-to-speech` · 阿里云百炼 语音转语音模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-to-speech.md | 2026-12-11T12:48:25.958Z | 200 | `sha256:b611c728ab37284ff06fdd98a4ffb179619c215231c50226106a2d01cd78a04d` |
| cn | `alibaba-model-list-embedding-reranking` · 阿里云百炼 向量与重排序模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-embedding-reranking.md | 2026-12-11T12:48:26.594Z | 200 | `sha256:68abe7f9288c03d78a22a88cbf2aab72f6096042930ab99c9bc15bf3f974de02` |
| cn | `alibaba-model-list-decision` · 阿里云百炼 决策模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-decision.md | 2026-12-11T12:48:27.047Z | 200 | `sha256:82f9f137d5753cf447f65a99e059f6811361921285bab5e5572fe23af0f69cf9` |
| cn | `alibaba-service-model-catalog` · 阿里云百炼 服务支持模型列表分类索引 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-studio-model-list.md | 2026-12-11T12:48:27.989Z | 200 | `sha256:0329b1fd24b9933466b460fe8edcce936080dedf6c191ba483a327d6b6223818` |
| cn | `alibaba-api-compatibility` · 阿里云百炼 按量计费兼容协议与 Base URL | https://docs.bailian.console.aliyun.com/zh/model-studio/more-tools.md | 2026-12-11T12:48:28.315Z | 200 | `sha256:e41f8f1cfb09ce4649dd42523a35f086dbc4eb99e36f585ec3834955efcd018d` |
| cn | `alibaba-coding-plan` · 阿里云百炼 Coding Plan 套餐与模型范围 | https://docs.bailian.console.aliyun.com/zh/model-studio/coding-plan.md | 2026-12-11T12:48:28.959Z | 200 | `sha256:e3c55fd515d99719a3176003c776d2b900de45941e8e6706baf5785bc4b03f32` |
| cn | `alibaba-token-plan-personal` · 阿里云百炼 Token Plan 个人版套餐与计量说明 | https://docs.bailian.console.aliyun.com/zh/model-studio/token-plan-personal-overview.md | 2026-12-11T12:48:29.765Z | 200 | `sha256:1a25ab4f1431bfb07144cd280d1a31f3378b42a6993d4bcd254be1f1444433c1` |
| cn | `alibaba-token-plan` · 阿里云百炼 Token Plan 套餐说明 | https://docs.bailian.console.aliyun.com/zh/model-studio/token-plan-overview.md | 2026-12-11T12:48:29.763Z | 200 | `sha256:3f3f1f5cd575f20dc271c4a4584691b69ada86223b1684e85c4c43777f2f1b1d` |
| cn | `alibaba-token-plan-team` · 阿里云百炼 Token Plan 团队版席位与共享用量包定价 | https://help.aliyun.com/zh/model-studio/token-plan-team-overview | 2026-12-11T12:48:31.538Z | 200 | `sha256:d184d8124e4aa1fe0abce7ca814b13b42dcc71996ad5e5b2d65c0ad5a7945bd5` |
| 未分市场 | `alibaba-token-plan-ui-copy` · 阿里云百炼 Token Plan 控制台中英文档位原文 | https://g.alicdn.com/bailian-fe/bailian-tokenplan/0.0.125/app-tokenplan/js/app-tokenplan.js | 2026-12-11T12:48:30.132Z | 200 | `sha256:2a9d513181786ac5661eac3acb0c88a8befd8b92ad56b85a4f3918bfcd838407` |

## alibaba 专属证据与核对说明

### 阿里云百炼 API 与 Token 价格 IR 采集候选

- Endpoint：12 个
- 已关联模型的 Route：0 个
- 与精确示例模型关联的 Token 价格规则：1152 条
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
