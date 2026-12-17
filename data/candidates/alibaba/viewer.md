# alibaba 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `alibaba` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-17T03:53:55.715Z |
| 前一候选指纹 | `sha256:d3266a299381a0610c9a59ecd85003b7b3ab7d24dabae8776c5ce045b7ec250d` |
| 本次候选指纹 | `sha256:bc6f293e3a1846f69cd2153539b33db6db057c69bbb41010370c50390a3f3737` |
| 来源快照 | 30 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 796 项，更新 28 项，缺席待核实 8 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 alibaba-global-model-pricing › note | 更新 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 578 条）。 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 582 条）。 |
| 记录 alibaba-global-model-pricing › record count | 更新 | 578 | 582 |
| 记录 alibaba-model-pricing › note | 更新 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 624 条）。 | 仅映射与同市场 API 示例模型精确匹配的结构化 Token 价格；其它模型、非 Token 价格及促销行仍待核对（本次映射 625 条）。 |
| 记录 alibaba-model-pricing › record count | 更新 | 624 | 625 |
| 记录 alibaba-models-gallery › record count | 更新 | 43 | 44 |

### 待核对项目

#### 项目 / pricing-partial-cn

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| message | 更新 | 价格来源有 20 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 | 价格来源有 21 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 |

#### 项目 / pricing-partial-global

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| message | 更新 | 价格来源有 23 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 | 价格来源有 24 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。 |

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

#### Model / deepseek-v4.1-flash-1214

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：32.974<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：10.492<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：32.974<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：6<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：24<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：CNY<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：8<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：28<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.1<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>对象（2 个字段）<details><summary>展开完整内容</summary><ul><li>类别（kind）：priced_current</li><li>evidence：列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details></li></ul></details></li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-model-list-text-generation<br>locator：#glm-5.1<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>对象（2 个字段）<details><summary>展开完整内容</summary><ul><li>类别（kind）：priced_current</li><li>evidence：列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/94/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/95/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/96/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/97/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-model-pricing<br>locator：#GLM/table/98/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details></li></ul></details></li></ul></details> |

#### Model / glm-5.3-prime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.3-prime 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #GLM/table/94/row/6 |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.3-prime 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #GLM/table/96/row/6 |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-model-pricing |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-pricing › assertion | 缺席待核实 | 对应市场当前官方价格表列出 glm-5.3-prime 的结构化费率；不据此推断账号权限或 API 已实测。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 alibaba-model-pricing › source ref | 缺席待核实 | alibaba-model-pricing | 未记录 |

#### Model / glm-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

#### Model / happyoyster-1.0-acting

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-world-model › assertion | 缺席待核实 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 | 未记录 |
| 展示名称（display_name） › evidence › 记录 alibaba-model-list-world-model › source ref | 缺席待核实 | alibaba-model-list-world-model | 未记录 |
| 展示名称（display_name） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-world-model › assertion | 缺席待核实 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-model-list-world-model › source ref | 缺席待核实 | alibaba-model-list-world-model | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |
| supply observations › 记录 0 › evidence › 记录 alibaba-models-gallery › assertion | 新增 | 未记录 | 对应市场官方模型目录或分类页列出该模型 ID。 |
| supply observations › 记录 0 › evidence › 记录 alibaba-models-gallery › source ref | 新增 | 未记录 | alibaba-models-gallery |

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
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |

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

#### Model / qwen2.5-vl-embedding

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

#### Model / qwen3.7-text-embedding-flash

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

#### Model / qwen3.7-text-rerank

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

#### Model / deepseek-v4.1-flash-1214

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.400<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：4.400<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.400<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：4.400<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表列出 glm-5.1 在新加坡（国际部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5.1 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：官方价格表列出 glm-5.1 在德国（法兰克福）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：官方价格表列出 glm-5.1 在美国（弗吉尼亚）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.825<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：3.301<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：1.100<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=200000<br>计量单位（unit）：per_1m_tokens<br>value：3.851<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：官方价格表列出 glm-5.1 在日本（东京）（全球部署范围）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/88/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/90/row/6<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/7<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/91/row/8<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/4<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li><li>source ref：alibaba-global-model-pricing<br>locator：#GLM/table/93/row/5<br>assertion：对应市场当前官方价格表列出 glm-5.1 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> |

#### Model / glm-5.3-prime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.3-prime 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #GLM/table/88/row/6 |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 glm-5.3-prime 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #GLM/table/89/row/6 |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 记录 alibaba-global-model-pricing › assertion | 缺席待核实 | 对应市场当前官方价格表列出 glm-5.3-prime 的结构化费率；不据此推断账号权限或 API 已实测。 | 未记录 |
| supply observations › 记录 0 › evidence › 记录 alibaba-global-model-pricing › source ref | 缺席待核实 | alibaba-global-model-pricing | 未记录 |

#### Model / glm-5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.573<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：2.580<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：0.860<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：3.154<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：0.573<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;0 &amp; &lt;=32000<br>计量单位（unit）：per_1m_tokens<br>value：2.580<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：0.860<br>• 计费指标（metric）：output<br>上下文长度（context）：&gt;32000 &amp; &lt;=166000<br>计量单位（unit）：per_1m_tokens<br>value：3.154<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/10<br>assertion：官方价格表列出 glm-5 在华北2（北京）的 GLM 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/8<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/9<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#GLM/table/89/row/10<br>assertion：对应市场当前官方价格表列出 glm-5 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / kimi-k2.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/8<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/8<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/8<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/8<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/8<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（4 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表列出 kimi-k2.5 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：官方价格表列出 kimi-k2.5 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.5 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.574<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.011<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：官方价格表列出 kimi-k2.5 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/6<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/8<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/7<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k2.5 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.95<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（5 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表列出 kimi-k2.7-code 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.894<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：3.713<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：官方价格表列出 kimi-k2.7-code 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.95<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：4<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/6<br>assertion：官方价格表列出 kimi-k2.7-code 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/7<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/6<br>assertion：对应市场当前官方价格表列出 kimi-k2.7-code 的结构化费率；不据此推断账号权限或 API 已实测。 |

#### Model / kimi-k3.1-pro-prime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-pricing › assertion | 新增 | 未记录 | 以官方目录、价格表或 API 示例中明确列出的模型 ID 作为展示名。 |
| 展示名称（display_name） › evidence › 记录 alibaba-global-model-pricing › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| 展示名称（display_name） | 新增 | 未记录 | kimi-k3.1-pro-prime |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | #Kimi/table/86/row/4 |
| prices › 记录 0 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 | 新增 | 未记录 | 0.184 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 | 新增 | 未记录 | 19.222 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 1 项 › region | 新增 | 未记录 | 华北2（北京） |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表明确标注结算币种。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › 币种（currency） | 新增 | 未记录 | USD |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/86/row/4 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › deployment | 新增 | 未记录 | 国际 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/86/row/4 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/86/row/4 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 | 新增 | 未记录 | 0.2 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 | 新增 | 未记录 | 20 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › assertion | 新增 | 未记录 | 官方价格表列出 kimi-k3.1-pro-prime 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/86/row/4 |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| prices › 记录 0 › 价格信息（pricing） › 第 2 项 › region | 新增 | 未记录 | 新加坡 |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-pricing › assertion | 新增 | 未记录 | 官方市场目录、价格表或 API 示例中明确列出的精确模型 ID。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 alibaba-global-model-pricing › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | kimi-k3.1-pro-prime |
| 服务线 ID（service_id） › evidence › 记录 alibaba-global-model-catalog › assertion | 新增 | 未记录 | API 市场由对应市场的官方目录来源确定。 |
| 服务线 ID（service_id） › evidence › 记录 alibaba-global-model-catalog › source ref | 新增 | 未记录 | alibaba-global-model-catalog |
| 服务线 ID（service_id） | 新增 | 未记录 | global |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 kimi-k3.1-pro-prime 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #Kimi/table/81/row/3 |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 对应市场当前官方价格表列出 kimi-k3.1-pro-prime 的结构化费率；不据此推断账号权限或 API 已实测。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #Kimi/table/86/row/4 |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | alibaba-global-model-pricing |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | priced_current |

#### Model / kimi-k3.1-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.2<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.2<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（7 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.2<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：官方价格表列出 kimi-k3.1-pro 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.2<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：10<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：0.184<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：9.611<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3.1-pro 在新加坡（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations | 更新 | • 类别（kind）：listed_current<br>evidence：• source ref：alibaba-global-model-catalog<br>locator：#kimi-k3.1-pro<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。<br>• 类别（kind）：priced_current<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。 | 列表（2 项）<details><summary>展开完整内容</summary><ul><li>类别（kind）：listed_current<br>evidence：• source ref：alibaba-global-model-catalog<br>locator：#kimi-k3.1-pro<br>assertion：对应市场官方模型目录或分类页列出该模型 ID。</li><li>类别（kind）：priced_current<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/2<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3.1-pro 的结构化费率；不据此推断账号权限或 API 已实测。</li></ul></details> |

#### Model / kimi-k3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 0 › 价格信息（pricing） › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/5<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。 |
| prices › 记录 0 › 价格信息（pricing） | 更新 | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：15<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：15<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> | 列表（6 项）<details><summary>展开完整内容</summary><ul><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：华北2（北京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表列出 kimi-k3 在华北2（北京）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：德国（法兰克福）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：官方价格表列出 kimi-k3 在德国（法兰克福）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：15<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：美国<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：美国（弗吉尼亚）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：官方价格表列出 kimi-k3 在美国（弗吉尼亚）（美国部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：2.827<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：14.133<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：全球<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：日本（东京）<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：官方价格表列出 kimi-k3 在日本（东京）（全球部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li><li>币种（currency）：value：USD<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：官方价格表明确标注结算币种。<br>rates：value：• 计费指标（metric）：input<br>计量单位（unit）：per_1m_tokens<br>value：3<br>• 计费指标（metric）：output<br>计量单位（unit）：per_1m_tokens<br>value：15<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/5<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>deployment：value：国际<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/5<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>region：value：新加坡<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/5<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。<br>evidence：• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/5<br>assertion：官方价格表列出 kimi-k3 在新加坡（国际部署范围）的 Kimi 费率；保留原币种、计量单位和输入条件。</li></ul></details> |
| prices › 记录 0 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | 未记录 |
| supply observations › 记录 0 › evidence | 更新 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/6<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。 | • source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/81/row/4<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/82/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/83/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/85/row/3<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。<br>• source ref：alibaba-global-model-pricing<br>locator：#Kimi/table/86/row/5<br>assertion：对应市场当前官方价格表列出 kimi-k3 的结构化费率；不据此推断账号权限或 API 已实测。 |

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
| cn | `alibaba-model-pricing` · 阿里云百炼 模型调用价格与公开价格表 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-pricing.md | 2026-12-17T03:53:40.044Z | 200 | `sha256:527f0718adb7db92f29b07ff9504328ec8c281c830e4c4b14b3264c8fee66512` |
| global | `alibaba-global-model-pricing` · 阿里云百炼 国际模型调用价格与公开价格表 | https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/model-pricing.md | 2026-12-17T03:53:40.987Z | 200 | `sha256:c2a773a85881c7bf0dd75f770990ef6ad467245464fbaf0f6579eb6c4c257db5` |
| global | `alibaba-global-model-catalog` · 阿里云百炼 国际推荐模型与能力分类 | https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/models.md | 2026-12-17T03:53:41.528Z | 200 | `sha256:e1603e3d67e521ce15c3eff4f434cdbbde54f5941b8b8cd1e49bbaa47565ddb3` |
| global | `alibaba-global-api-base-url` · 阿里云百炼 国际按量 API Base URL 与区域端点 | https://www.alibabacloud.com/help/en/model-studio/base-url | 2026-12-17T03:53:45.061Z | 200 | `sha256:a602d65a924beaafb48223538673ec7772c25b757821d4b56e9df8fe9ff61cdf` |
| 未分市场 | `alibaba-openai-chat-api` · 阿里云百炼 OpenAI 兼容 Chat API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-chat-completions | 2026-12-17T03:53:46.058Z | 200 | `sha256:bdc68e3f7c9ef599c733631c70122873d42dfe45437787a4e10c4e47484e3626` |
| 未分市场 | `alibaba-openai-responses-api` · 阿里云百炼 OpenAI 兼容 Responses API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/qwen-api-via-openai-responses | 2026-12-17T03:53:46.457Z | 200 | `sha256:acf8e1b531b651a0be0153a59fdec2cdd4dce328f7d10d0087967316926be625` |
| 未分市场 | `alibaba-anthropic-messages-api` · 阿里云百炼 Anthropic 兼容 Messages API 请求路径与区域 | https://www.alibabacloud.com/help/en/model-studio/anthropic-api-messages | 2026-12-17T03:53:47.368Z | 200 | `sha256:9bce2a7bbe95de7e20fb15d029140be30bb54f0fc57b6a05d9788a2528e6b640` |
| global | `alibaba-global-coding-plan` · 阿里云百炼 国际 Coding Plan 套餐、额度与适用范围 | https://www.alibabacloud.com/help/en/model-studio/coding-plan | 2026-12-17T03:53:46.838Z | 200 | `sha256:735a5d57eb933b7c203b141a68a60f789d2c55b77f769b63fa058c6db944424d` |
| global | `alibaba-global-token-plan` · 阿里云百炼 国际 Token Plan 个人版、团队版及套餐价格 | https://www.alibabacloud.com/help/en/model-studio/token-plan-overview | 2026-12-17T03:53:47.865Z | 200 | `sha256:477d1a8a658f8e0a27cb269d47ef9d6f9161c85fc6932dd44367c379ff72da13` |
| cn | `alibaba-models-gallery` · 阿里云百炼 模型大全与能力分类 | https://docs.bailian.console.aliyun.com/zh/model-studio/models.md | 2026-12-17T03:53:48.891Z | 200 | `sha256:9bddb52f4cb33ea3bb44d20c1abf96d5ebb8687365e5754e00fa0b3b6f58f814` |
| cn | `alibaba-model-list-text-generation` · 阿里云百炼 文本生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-text-generation.md | 2026-12-17T03:53:48.791Z | 200 | `sha256:e7f8f36779837fa7745187b5797ef38aafe191f9c6bff5f995c6d37d778b615b` |
| cn | `alibaba-model-list-visual-understanding` · 阿里云百炼 视觉理解模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-visual-understanding.md | 2026-12-17T03:53:49.861Z | 200 | `sha256:4cd4dc5f84f396ba8fd0856209606d2019201c88d18b2629c5a4ee2cafa4e3ec` |
| cn | `alibaba-model-list-omni` · 阿里云百炼 全模态模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-omni.md | 2026-12-17T03:53:49.220Z | 200 | `sha256:6409e026f69d1756fded5f881ff49c6646e3e24e1f00974806e2d01d4fa4b47a` |
| cn | `alibaba-model-list-image-generation` · 阿里云百炼 图像生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-image-generation.md | 2026-12-17T03:53:50.148Z | 200 | `sha256:1fc8f29eb284860da48bfc009b5b6cf58b237f07153be3665b175ebf5ab67e20` |
| cn | `alibaba-model-list-video-generation` · 阿里云百炼 视频生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-video-generation.md | 2026-12-17T03:53:50.169Z | 200 | `sha256:03eb4526bafb910da97fd71ab42f04200a0bec9877c288e1a8f298d53eed0f7c` |
| cn | `alibaba-model-list-world-model` · 阿里云百炼 世界模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-world-model.md | 2026-12-17T03:53:50.441Z | 200 | `sha256:ad20013f28bc0b05533c2383e7b38e3ddce4e26fd3abca9ec2a6efc0392adb9e` |
| cn | `alibaba-model-list-3d-generation` · 阿里云百炼 3D生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-3d-generation.md | 2026-12-17T03:53:50.502Z | 200 | `sha256:4196b15bf2cbf56094312ded96790f317d6600067dacba07b5d465a05a134316` |
| cn | `alibaba-model-list-speech-synthesis` · 阿里云百炼 语音合成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-synthesis.md | 2026-12-17T03:53:51.954Z | 200 | `sha256:c3461ab3b9b00af1ef8217dd18369135269bc467313b2323abbb235df75d7f63` |
| cn | `alibaba-model-list-audio-generation` · 阿里云百炼 音频生成模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-audio-generation.md | 2026-12-17T03:53:50.753Z | 200 | `sha256:419588bf29a12b1f96ec3cf30bee5f98783eb303b598bfc18da319371d62fac6` |
| cn | `alibaba-model-list-speech-recognition` · 阿里云百炼 语音识别模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-recognition.md | 2026-12-17T03:53:52.327Z | 200 | `sha256:94a2fc60deb3e10c84a6c5773cc14c4fef0d317cec8a0d23a94c778404d38b7f` |
| cn | `alibaba-model-list-speech-to-speech` · 阿里云百炼 语音转语音模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-speech-to-speech.md | 2026-12-17T03:53:52.297Z | 200 | `sha256:b611c728ab37284ff06fdd98a4ffb179619c215231c50226106a2d01cd78a04d` |
| cn | `alibaba-model-list-embedding-reranking` · 阿里云百炼 向量与重排序模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-embedding-reranking.md | 2026-12-17T03:53:52.732Z | 200 | `sha256:68abe7f9288c03d78a22a88cbf2aab72f6096042930ab99c9bc15bf3f974de02` |
| cn | `alibaba-model-list-decision` · 阿里云百炼 决策模型目录 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-list-decision.md | 2026-12-17T03:53:52.629Z | 200 | `sha256:82f9f137d5753cf447f65a99e059f6811361921285bab5e5572fe23af0f69cf9` |
| cn | `alibaba-service-model-catalog` · 阿里云百炼 服务支持模型列表分类索引 | https://docs.bailian.console.aliyun.com/zh/model-studio/model-studio-model-list.md | 2026-12-17T03:53:53.019Z | 200 | `sha256:0329b1fd24b9933466b460fe8edcce936080dedf6c191ba483a327d6b6223818` |
| cn | `alibaba-api-compatibility` · 阿里云百炼 按量计费兼容协议与 Base URL | https://docs.bailian.console.aliyun.com/zh/model-studio/more-tools.md | 2026-12-17T03:53:53.346Z | 200 | `sha256:fd59c72f33776ff4358fc231591b3bddf78cf43b1560b900641b059a6e0dc7c6` |
| cn | `alibaba-coding-plan` · 阿里云百炼 Coding Plan 套餐与模型范围 | https://docs.bailian.console.aliyun.com/zh/model-studio/coding-plan.md | 2026-12-17T03:53:53.645Z | 200 | `sha256:e3c55fd515d99719a3176003c776d2b900de45941e8e6706baf5785bc4b03f32` |
| cn | `alibaba-token-plan-personal` · 阿里云百炼 Token Plan 个人版套餐与计量说明 | https://docs.bailian.console.aliyun.com/zh/model-studio/token-plan-personal-overview.md | 2026-12-17T03:53:53.977Z | 200 | `sha256:3c3ee26f099a5e55d7db5287fecb43fdaa0fe91b047d7db3918fbf57ea0bd626` |
| cn | `alibaba-token-plan` · 阿里云百炼 Token Plan 套餐说明 | https://docs.bailian.console.aliyun.com/zh/model-studio/token-plan-overview.md | 2026-12-17T03:53:53.951Z | 200 | `sha256:7761f5e3b5dc33efc643382b807dfab5a7b0b4de878e9a7685092432545b5ea4` |
| cn | `alibaba-token-plan-team` · 阿里云百炼 Token Plan 团队版席位与共享用量包定价 | https://help.aliyun.com/zh/model-studio/token-plan-team-overview | 2026-12-17T03:53:55.715Z | 200 | `sha256:d01ce3d7d7e767e0e82aee565ec462c9467ad6db56c5169c0fc84323e54522f5` |
| 未分市场 | `alibaba-token-plan-ui-copy` · 阿里云百炼 Token Plan 控制台中英文档位原文 | https://g.alicdn.com/bailian-fe/bailian-tokenplan/0.0.125/app-tokenplan/js/app-tokenplan.js | 2026-12-17T03:53:54.169Z | 200 | `sha256:2a9d513181786ac5661eac3acb0c88a8befd8b92ad56b85a4f3918bfcd838407` |

## alibaba 专属证据与核对说明

### 阿里云百炼 API 与 Token 价格 IR 采集候选

- Endpoint：12 个
- 已关联模型的 Route：0 个
- 与精确示例模型关联的 Token 价格规则：1167 条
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
- 价格来源有 21 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。
- 价格来源有 24 条 Token 价格行未迁入领域 IR。未迁入原因是型号尚未进入当前 Offering、属于限时促销，或输入 Token 范围无法解析；这是采集/转换覆盖缺口，不表示缺少区域价格，也不要求补 Route。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
- 套餐价格与 Credits 已按明确档位写入 PlanFact；购买资格、促销期限、额度使用限制及团队席位变更规则仍需核对。
