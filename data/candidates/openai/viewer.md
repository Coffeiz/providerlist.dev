# openai 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `openai` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-22T04:51:34.165Z |
| 前一候选指纹 | `sha256:9b5ccc4be46b7c287c933e1867cb850fa633f7edf24d5d5477d944f9bfaa3eb6` |
| 本次候选指纹 | `sha256:a850be99900fa1f9b3b21d523adcdc3fd9260ab296e1273f3408800f1d9fcc45` |
| 来源快照 | 11 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 84 项，更新 6 项，缺席待核实 0 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 openai-models-all › record count | 更新 | 110 | 111 |

### 文档观察

#### 来源 / openai-models-all

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gpt-6.2-cyber |

#### 来源 / openai-models-list-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Lists the currently available models, and provides basic information about each one such as the owner and availability. | 差异片段（新增 21 项）<details><summary>展开完整差异</summary><ul><li>Lists the models available to your organization.</li><li>When pagination is enabled, the response includes `first_id`, `last_id`,</li><li>and `has_more`. When pagination is disabled, the full list is returned</li><li>with only `object` and `data`, and valid paging parameters are ignored.</li><li>### Query Parameters</li><li>- `after: optional string`</li><li>Pass the previous page's last_id to continue when has_more is true. Each request uses the current catalog and permissions. If the model is no longer visible, the request returns a 400 error. Omit after to restart from the beginning.</li><li>`minLength: 1`</li><li>- `limit: optional integer (default: 10000)`</li><li>Maximum number of models to return. Defaults to 10,000.</li><li>`minimum: 1`, `maximum: 10000`</li><li>- `order: optional "asc" or "desc" (default: "desc")`</li><li>Sort by creation time. Use `desc` for newest first (the default) or `asc` for oldest first. Exact ties are ordered by model ID in the same direction. Keep the same order when continuing.</li><li>- `"asc"`</li><li>- `"desc"`</li><li>- `first_id: optional string or null`</li><li>- `has_more: optional boolean`</li><li>- `last_id: optional string or null`</li><li>"first_id": "gpt-6.3-astra",</li><li>"last_id": "gpt-6.3-astra",</li><li>"has_more": false,</li></ul></details> |

#### 来源 / openai-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gpt-6.2-cyber<br>GPT-6.3<br>gpt-6.3-astra-law |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-6.2-cyber (short context) &#124; $40.00 &#124; $200.00 &#124; $2.00 &#124; $50.00 &#124; $100.00 &#124;<br>&#124; Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/) &#124; gpt-6.2-cyber (long context) &#124; $80.00 &#124; $300.00 &#124; $4.00 &#124; $100.00 &#124; $200.00 &#124;<br>&#124; Legal model configurations &#124; gpt-6.3-astra-law (short context) &#124; $8.00 &#124; $40.00 &#124; $0.40 &#124; $10.00 &#124; $20.00 &#124;<br>&#124; Legal model configurations &#124; gpt-6.3-astra-law (long context) &#124; $16.00 &#124; $60.00 &#124; $0.80 &#124; $20.00 &#124; $40.00 &#124; |
| tables | 更新 | 列表（21 项）<details><summary>展开完整内容</summary><ul><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Standard pricing data</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：列表（15 项）<details><summary>展开完整内容</summary><ul><li>• gpt-6.3-astra<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• gpt-6.2-sol<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• gpt-6.1-terra<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• gpt-6-luna<br>• $0.10<br>• $0.50<br>• $0.01<br>• $0.125<br>• $0.25<br>• $0.20<br>• $0.75<br>• $0.02<br>• $0.25<br>• $0.50</li><li>• gpt-6.2-astra<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• gpt-6-astra<br>• $10.00<br>• $50.00<br>• $1.00<br>• $12.50<br>• $25.00<br>• $20.00<br>• $75.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• gpt-6.1-sol<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• gpt-6-sol<br>• $2.00<br>• $10.00<br>• $0.20<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.40<br>• $5.00<br>• $10.00</li><li>• gpt-5.6-sol<br>• $5.00<br>• $30.00<br>• $0.50<br>• $6.25<br>• $12.50<br>• $10.00<br>• $45.00<br>• $1.00<br>• $12.50<br>• $25.00</li><li>• gpt-5.6-terra<br>• $2.00<br>• $12.00<br>• $0.20<br>• $2.50<br>• $5.00<br>• $4.00<br>• $18.00<br>• $0.40<br>• $5.00<br>• $10.00</li><li>• gpt-5.6-luna<br>• $0.20<br>• $1.20<br>• $0.02<br>• $0.25<br>• $0.50<br>• $0.40<br>• $1.80<br>• $0.04<br>• $0.50<br>• $1.00</li><li>• gpt-5.5 (&lt;272K context length)<br>• $5.00<br>• $30.00<br>• $0.50<br>• -<br>• -<br>• $10.00<br>• $45.00<br>• $1.00<br>• -<br>• -</li><li>• gpt-5.5-pro (&lt;272K context length)<br>• $30.00<br>• $180.00<br>• -<br>• -<br>• -<br>• $60.00<br>• $270.00<br>• -<br>• -<br>• -</li><li>• gpt-5.4 (&lt;272K context length)<br>• $2.50<br>• $15.00<br>• $0.25<br>• -<br>• -<br>• $5.00<br>• $22.50<br>• $0.50<br>• -<br>• -</li><li>• gpt-5.4-pro (&lt;272K context length)<br>• $30.00<br>• $180.00<br>• -<br>• -<br>• -<br>• $60.00<br>• $270.00<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>heading：Standard pricing data<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $0.75<br>• $4.50<br>• $0.075<br>• • gpt-5.4-nano<br>• $0.20<br>• $1.25<br>• $0.02<br>• • gpt-5.2<br>• $1.75<br>• $14.00<br>• $0.175<br>• • gpt-5.2-pro<br>• $21.00<br>• $168.00<br>• -<br>• • gpt-5.1<br>• $1.25<br>• $10.00<br>• $0.125<br>• • gpt-4.1<br>• $2.00<br>• $8.00<br>• $0.50<br>• • gpt-4.1-mini<br>• $0.40<br>• $1.60<br>• $0.10<br>• • gpt-4o<br>• $2.50<br>• $10.00<br>• $1.25<br>• • gpt-4o-mini<br>• $0.15<br>• $0.60<br>• $0.075</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Fast pricing data</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：列表（13 项）<details><summary>展开完整内容</summary><ul><li>• gpt-6.3-astra<br>• $16.00<br>• $80.00<br>• $0.80<br>• $20.00<br>• $40.00<br>• $32.00<br>• $120.00<br>• $1.60<br>• $40.00<br>• $80.00</li><li>• gpt-6.2-sol<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6.1-terra<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• gpt-6-luna<br>• $0.20<br>• $1.00<br>• $0.02<br>• $0.25<br>• $0.50<br>• $0.40<br>• $1.50<br>• $0.04<br>• $0.50<br>• $1.00</li><li>• gpt-6.2-astra<br>• $16.00<br>• $80.00<br>• $0.80<br>• $20.00<br>• $40.00<br>• $32.00<br>• $120.00<br>• $1.60<br>• $40.00<br>• $80.00</li><li>• gpt-6-astra<br>• $20.00<br>• $100.00<br>• $2.00<br>• $25.00<br>• $50.00<br>• $40.00<br>• $150.00<br>• $4.00<br>• $50.00<br>• $100.00</li><li>• gpt-6.1-sol<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6-sol<br>• $4.00<br>• $20.00<br>• $0.40<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.80<br>• $10.00<br>• $20.00</li><li>• gpt-5.6-sol<br>• $10.00<br>• $60.00<br>• $1.00<br>• $12.50<br>• $25.00<br>• $20.00<br>• $90.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• gpt-5.6-terra<br>• $4.00<br>• $24.00<br>• $0.40<br>• $5.00<br>• $10.00<br>• $8.00<br>• $36.00<br>• $0.80<br>• $10.00<br>• $20.00</li><li>• gpt-5.6-luna<br>• $0.40<br>• $2.40<br>• $0.04<br>• $0.50<br>• $1.00<br>• $0.80<br>• $3.60<br>• $0.08<br>• $1.00<br>• $2.00</li><li>• gpt-5.5 (&lt;272K context length)<br>• $12.50<br>• $75.00<br>• $1.25<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• gpt-5.4 (&lt;272K context length)<br>• $5.00<br>• $30.00<br>• $0.50<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>heading：Fast pricing data<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $1.50<br>• $9.00<br>• $0.15<br>• • gpt-5.2<br>• $3.50<br>• $28.00<br>• $0.35<br>• • gpt-5.1<br>• $2.50<br>• $20.00<br>• $0.25<br>• • gpt-4.1<br>• $3.50<br>• $14.00<br>• $0.875<br>• • gpt-4.1-mini<br>• $0.70<br>• $2.80<br>• $0.175<br>• • gpt-4o<br>• $4.25<br>• $17.00<br>• $2.125<br>• • gpt-4o-mini<br>• $0.25<br>• $1.00<br>• $0.125</li><li>heading：Ultrafast pricing data<br>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write<br>rows：• • gpt-6.2-astra<br>• $24.00<br>• $120.00<br>• $1.20<br>• $30.00<br>• $60.00<br>• $48.00<br>• $180.00<br>• $2.40<br>• $60.00<br>• $120.00<br>• • gpt-6.2-sol<br>• $6.00<br>• $30.00<br>• $0.30<br>• $7.50<br>• $15.00<br>• $12.00<br>• $45.00<br>• $0.60<br>• $15.00<br>• $30.00<br>• • gpt-6-astra<br>• $60.00<br>• $300.00<br>• $6.00<br>• $75.00<br>• $150.00<br>• $120.00<br>• $450.00<br>• $12.00<br>• $150.00<br>• $300.00<br>• • gpt-6.1-sol<br>• $12.00<br>• $60.00<br>• $0.60<br>• $15.00<br>• $30.00<br>• $24.00<br>• $90.00<br>• $1.20<br>• $30.00<br>• $60.00</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Batch</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：列表（15 项）<details><summary>展开完整内容</summary><ul><li>• gpt-6.3-astra<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6.2-sol<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• gpt-6.1-terra<br>• $0.50<br>• $2.50<br>• $0.025<br>• $0.625<br>• $1.25<br>• $1.00<br>• $3.75<br>• $0.05<br>• $1.25<br>• $2.50</li><li>• gpt-6-luna<br>• $0.05<br>• $0.25<br>• $0.005<br>• $0.0625<br>• $0.125<br>• $0.10<br>• $0.375<br>• $0.01<br>• $0.125<br>• $0.25</li><li>• gpt-6.2-astra<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6-astra<br>• $5.00<br>• $25.00<br>• $0.50<br>• $6.25<br>• $12.50<br>• $10.00<br>• $37.50<br>• $1.00<br>• $12.50<br>• $25.00</li><li>• gpt-6.1-sol<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• gpt-6-sol<br>• $1.00<br>• $5.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.20<br>• $2.50<br>• $5.00</li><li>• gpt-5.6-sol<br>• $2.50<br>• $15.00<br>• $0.25<br>• $3.125<br>• $6.25<br>• $5.00<br>• $22.50<br>• $0.50<br>• $6.25<br>• $12.50</li><li>• gpt-5.6-terra<br>• $1.00<br>• $6.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $9.00<br>• $0.20<br>• $2.50<br>• $5.00</li><li>• gpt-5.6-luna<br>• $0.10<br>• $0.60<br>• $0.01<br>• $0.125<br>• $0.25<br>• $0.20<br>• $0.90<br>• $0.02<br>• $0.25<br>• $0.50</li><li>• gpt-5.5 (&lt;272K context length)<br>• $2.50<br>• $15.00<br>• $0.25<br>• -<br>• -<br>• $5.00<br>• $22.50<br>• $0.50<br>• -<br>• -</li><li>• gpt-5.5-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• gpt-5.4 (&lt;272K context length)<br>• $1.25<br>• $7.50<br>• $0.13<br>• -<br>• -<br>• $2.50<br>• $11.25<br>• $0.25<br>• -<br>• -</li><li>• gpt-5.4-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• $30.00<br>• $135.00<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>heading：Batch<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $0.375<br>• $2.25<br>• $0.0375<br>• • gpt-5.4-nano<br>• $0.10<br>• $0.625<br>• $0.01<br>• • gpt-5.2<br>• $0.875<br>• $7.00<br>• $0.0875<br>• • gpt-5.2-pro<br>• $10.50<br>• $84.00<br>• -<br>• • gpt-5.1<br>• $0.625<br>• $5.00<br>• $0.0625<br>• • gpt-4.1<br>• $1.00<br>• $4.00<br>• -<br>• • gpt-4.1-mini<br>• $0.20<br>• $0.80<br>• -<br>• • gpt-4o<br>• $1.25<br>• $5.00<br>• -<br>• • gpt-4o-mini<br>• $0.075<br>• $0.30<br>• -</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Flex</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：• • gpt-6-astra<br>• $5.00<br>• $25.00<br>• $0.50<br>• $6.25<br>• $12.50<br>• $10.00<br>• $37.50<br>• $1.00<br>• $12.50<br>• $25.00<br>• • gpt-6.1-sol<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00<br>• • gpt-6.1-terra<br>• $0.50<br>• $2.50<br>• $0.025<br>• $0.625<br>• $1.25<br>• $1.00<br>• $3.75<br>• $0.05<br>• $1.25<br>• $2.50<br>• • gpt-6-luna<br>• $0.05<br>• $0.25<br>• $0.005<br>• $0.0625<br>• $0.125<br>• $0.10<br>• $0.375<br>• $0.01<br>• $0.125<br>• $0.25<br>• • gpt-6-sol<br>• $1.00<br>• $5.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.20<br>• $2.50<br>• $5.00<br>• • gpt-5.6-sol<br>• $2.50<br>• $15.00<br>• $0.25<br>• $3.125<br>• $6.25<br>• $5.00<br>• $22.50<br>• $0.50<br>• $6.25<br>• $12.50<br>• • gpt-5.6-terra<br>• $1.00<br>• $6.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $9.00<br>• $0.20<br>• $2.50<br>• $5.00<br>• • gpt-5.6-luna<br>• $0.10<br>• $0.60<br>• $0.01<br>• $0.125<br>• $0.25<br>• $0.20<br>• $0.90<br>• $0.02<br>• $0.25<br>• $0.50<br>• • gpt-5.5 (&lt;272K context length)<br>• $2.50<br>• $15.00<br>• $0.25<br>• -<br>• -<br>• $5.00<br>• $22.50<br>• $0.50<br>• -<br>• -<br>• • gpt-5.5-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• • gpt-5.4 (&lt;272K context length)<br>• $1.25<br>• $7.50<br>• $0.13<br>• -<br>• -<br>• $2.50<br>• $11.25<br>• $0.25<br>• -<br>• -<br>• • gpt-5.4-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• $30.00<br>• $135.00<br>• -<br>• -<br>• -</li></ul></details></li><li>heading：Flex<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $0.375<br>• $2.25<br>• $0.0375<br>• • gpt-5.4-nano<br>• $0.10<br>• $0.625<br>• $0.01<br>• • gpt-5.2<br>• $0.875<br>• $7.00<br>• $0.0875<br>• • gpt-5.1<br>• $0.625<br>• $5.00<br>• $0.0625</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-image-2.6-sunburst<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.6-sunburst<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2.6-flare<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.6-flare<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2.5-sunburst<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.5-sunburst<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2.5-flare<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.5-flare<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2<br>• Text<br>• $5.00<br>• -<br>• $1.25</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-image-2.6-sunburst<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.6-sunburst<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2.6-flare<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.6-flare<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2.5-sunburst<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.5-sunburst<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2.5-flare<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.5-flare<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2<br>• Text<br>• $2.50<br>• -<br>• $0.625</li><li>heading：Pricing Table data<br>headers：• Model<br>• Active audio<br>• Active audio and video<br>• Standby<br>rows：• • gpt-live-1.2<br>• $0.05 / minute<br>• $0.07 / minute<br>• $0.02 / minute<br>• • gpt-live-1.1<br>• $0.05 / minute<br>• -<br>• $0.02 / minute<br>• • gpt-live-1<br>• $0.05 / minute<br>• -<br>• $0.02 / minute</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Cached input<br>rows：列表（18 项）<details><summary>展开完整内容</summary><ul><li>• gpt-realtime-2.1<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime-2.1<br>• Text<br>• $4.00<br>• $24.00<br>• $0.40</li><li>• gpt-realtime-2.1<br>• Image<br>• $5.00<br>• -<br>• $0.50</li><li>• gpt-realtime-2.1-mini<br>• Audio<br>• $10.00<br>• $20.00<br>• $0.30</li><li>• gpt-realtime-2.1-mini<br>• Text<br>• $0.60<br>• $2.40<br>• $0.06</li><li>• gpt-realtime-2.1-mini<br>• Image<br>• $0.80<br>• -<br>• $0.08</li><li>• gpt-realtime-2<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime-2<br>• Text<br>• $4.00<br>• $24.00<br>• $0.40</li><li>• gpt-realtime-2<br>• Image<br>• $5.00<br>• -<br>• $0.50</li><li>• gpt-realtime-1.5<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime-1.5<br>• Text<br>• $4.00<br>• $16.00<br>• $0.40</li><li>• gpt-realtime-1.5<br>• Image<br>• $5.00<br>• -<br>• $0.50</li><li>• gpt-realtime-mini<br>• Audio<br>• $10.00<br>• $20.00<br>• $0.30</li><li>• gpt-realtime-mini<br>• Text<br>• $0.60<br>• $2.40<br>• $0.06</li><li>• gpt-realtime-mini<br>• Image<br>• $0.80<br>• -<br>• $0.08</li><li>• gpt-realtime<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime<br>• Text<br>• $4.00<br>• $16.00<br>• $0.40</li><li>• gpt-realtime<br>• Image<br>• $5.00<br>• -<br>• $0.50</li></ul></details></li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Use case<br>• Audio input<br>• Text input<br>• Text output<br>• Estimated cost<br>rows：• • gpt-realtime-translate<br>• Live translation<br>• -<br>• -<br>• -<br>• $0.034 / minute<br>• • gpt-live-transcribe<br>• Live transcription<br>• -<br>• -<br>• -<br>• $0.017 / minute<br>• • gpt-realtime-whisper<br>• Live transcription<br>• -<br>• -<br>• -<br>• $0.017 / minute<br>• • gpt-transcribe<br>• Transcription<br>• -<br>• -<br>• -<br>• $0.0045 / minute<br>• • gpt-4o-transcribe<br>• Transcription<br>• $6.00<br>• $2.50<br>• $10.00<br>• $0.006 / minute<br>• • gpt-4o-mini-transcribe<br>• Transcription<br>• $3.00<br>• $1.25<br>• $5.00<br>• $0.003 / minute<br>• • gpt-4o-transcribe-diarize<br>• Transcription + diarization<br>• $6.00<br>• $2.50<br>• $10.00<br>• $0.006 / minute<br>• • Whisper<br>• Transcription<br>• -<br>• -<br>• -<br>• $0.006 / minute</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Estimated cost<br>rows：• • gpt-audio-1.5<br>• Audio<br>• $32.00<br>• $64.00<br>• -<br>• • gpt-audio-1.5<br>• Text<br>• $2.50<br>• $10.00<br>• -<br>• • gpt-audio-mini<br>• Audio<br>• $10.00<br>• $20.00<br>• -<br>• • gpt-audio-mini<br>• Text<br>• $0.60<br>• $2.40<br>• -<br>• • gpt-audio<br>• Audio<br>• $32.00<br>• $64.00<br>• -<br>• • gpt-audio<br>• Text<br>• $2.50<br>• $10.00<br>• -<br>• • gpt-4o-mini-tts<br>• Audio<br>• -<br>• $12.00<br>• -<br>• • gpt-4o-mini-tts<br>• Text<br>• $0.60<br>• -<br>• -<br>• • tts-1<br>• Text<br>• $15.00 / 1M characters<br>• -<br>• -<br>• • tts-1-hd<br>• Text<br>• $30.00 / 1M characters<br>• -<br>• -</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Cached input<br>rows：• • gpt-6.3-astra<br>• Audio<br>• $8.00<br>• $0.40</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Grouped Pricing Table data</li><li>headers：• Category<br>• Model<br>• Input<br>• Output<br>• Cached input<br>• 30m write<br>• 12h write</li><li>rows：列表（37 项）<details><summary>展开完整内容</summary><ul><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-6-cyber (short context)<br>• $20.00<br>• $100.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-6-cyber (long context)<br>• $40.00<br>• $150.00<br>• $4.00<br>• $50.00<br>• $100.00</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.6-cyber (short context)<br>• $12.50<br>• $75.00<br>• $1.25<br>• $15.625<br>• $31.25</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.6-cyber (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.5-cyber-preview (short context)<br>• $12.50<br>• $75.00<br>• $1.25<br>• -<br>• -</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.5-cyber-preview (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-6-rosalind (short context)<br>• $10.00<br>• $50.00<br>• $1.00<br>• $12.50<br>• $25.00</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-6-rosalind (long context)<br>• $20.00<br>• $75.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-research (short context)<br>• $5.00<br>• $25.00<br>• $0.50<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-research (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-discovery (short context)<br>• $5.00<br>• $25.00<br>• $0.50<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-discovery (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Legal model configurations<br>• gpt-6.2-astra-law (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Legal model configurations<br>• gpt-6.2-astra-law (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Legal model configurations<br>• gpt-6-astra-law (short context)<br>• $10.00<br>• $50.00<br>• $1.00<br>• -<br>• -</li><li>• Legal model configurations<br>• gpt-6-astra-law (long context)<br>• $20.00<br>• $75.00<br>• $2.00<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (short context)<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (long context)<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (short context)<br>• $10.00<br>• $50.00<br>• $1.00<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (long context)<br>• $20.00<br>• $75.00<br>• $2.00<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (short context)<br>• $2.00<br>• $10.00<br>• $0.10<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (long context)<br>• $4.00<br>• $15.00<br>• $0.20<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (short context)<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (long context)<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (short context)<br>• $0.10<br>• $0.50<br>• $0.01<br>• $0.125<br>• $0.25</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (long context)<br>• $0.20<br>• $0.75<br>• $0.02<br>• $0.25<br>• $0.50</li><li>• ChatGPT<br>• chat-latest<br>• $5.00<br>• $30.00<br>• $0.50<br>• -<br>• -</li><li>• Codex<br>• gpt-5.3-codex<br>• $1.75<br>• $14.00<br>• $0.175<br>• -<br>• -</li><li>• Search<br>• gpt-5-search-api<br>• $1.25<br>• $10.00<br>• $0.125<br>• -<br>• -</li><li>• Embedding<br>• text-embedding-3-small<br>• $0.02<br>• -<br>• -<br>• -<br>• -</li><li>• Embedding<br>• text-embedding-3-large<br>• $0.13<br>• -<br>• -<br>• -<br>• -</li><li>• Embedding<br>• text-embedding-ada-002<br>• $0.10<br>• -<br>• -<br>• -<br>• -</li><li>• Moderation<br>• omni-moderation-latest<br>• Free<br>• -<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Grouped Pricing Table data</li><li>headers：• Category<br>• Model<br>• Input<br>• Output<br>• Cached input</li><li>rows：列表（15 项）<details><summary>展开完整内容</summary><ul><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (short context)<br>• $16.00<br>• $80.00<br>• $0.80</li><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (long context)<br>• $32.00<br>• $120.00<br>• $1.60</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (short context)<br>• $16.00<br>• $80.00<br>• $0.80</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (long context)<br>• $32.00<br>• $120.00<br>• $1.60</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (short context)<br>• $4.00<br>• $20.00<br>• $0.20</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (long context)<br>• $8.00<br>• $30.00<br>• $0.40</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (short context)<br>• $20.00<br>• $100.00<br>• $2.00</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (long context)<br>• $40.00<br>• $150.00<br>• $4.00</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (short context)<br>• $4.00<br>• $20.00<br>• $0.20</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (long context)<br>• $8.00<br>• $30.00<br>• $0.40</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (short context)<br>• $2.00<br>• $10.00<br>• $0.10</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (long context)<br>• $4.00<br>• $15.00<br>• $0.20</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (short context)<br>• $0.20<br>• $1.00<br>• $0.02</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (long context)<br>• $0.40<br>• $1.50<br>• $0.04</li><li>• Codex<br>• gpt-5.3-codex<br>• $3.50<br>• $28.00<br>• $0.35</li></ul></details></li></ul></details></li><li>heading：Grouped Pricing Table data<br>headers：• Tool<br>• Details<br>• Pricing<br>rows：• • Web search<br>• Web search (incl. images)<br>• $10.00 / 1k calls + Search content tokens billed at model rates.<br>• • Web search<br>• Web search preview (reasoning models)<br>• $10.00 / 1k calls + Search content tokens billed at model rates.<br>• • Web search<br>• Web search preview (other models)<br>• $25.00 / 1k calls + Search content tokens are free.<br>• • Containers<br>• Hosted Shell and Code Interpreter<br>• 1 GB $0.03, 4 GB $0.12, 16 GB $0.48, 64 GB $1.92 per 20-minute session per container<br>• • Video understanding<br>• Frames and audio<br>• Model input rates No additional fee per call<br>• • File search<br>• Storage<br>• $0.10 / GB per day 1 GB free<br>• • File search<br>• Tool call<br>• $2.50 / 1k calls<br>• • Agent Kit<br>• ChatKit file and image upload storage<br>• $0.10 / GB-day 1 GB free</li><li>heading：Pricing Table data<br>headers：• Model<br>• Training<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-4.1-2025-04-14<br>• $25.00<br>• $3.00<br>• $12.00<br>• $0.75<br>• • gpt-4.1-mini-2025-04-14<br>• $5.00<br>• $0.80<br>• $3.20<br>• $0.20<br>• • gpt-4o-2024-08-06<br>• $25.00<br>• $3.75<br>• $15.00<br>• $1.875<br>• • gpt-4o-mini-2024-07-18<br>• $3.00<br>• $0.30<br>• $1.20<br>• $0.15</li><li>heading：Pricing Table data<br>headers：• Model<br>• Training<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-4.1-2025-04-14<br>• $25.00<br>• $1.50<br>• $6.00<br>• $0.50<br>• • gpt-4.1-mini-2025-04-14<br>• $5.00<br>• $0.40<br>• $1.60<br>• $0.10<br>• • gpt-4o-2024-08-06<br>• $25.00<br>• $2.225<br>• $12.50<br>• $0.90<br>• • gpt-4o-mini-2024-07-18<br>• $3.00<br>• $0.15<br>• $0.60<br>• $0.075</li></ul></details> | 列表（21 项）<details><summary>展开完整内容</summary><ul><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Standard pricing data</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：列表（15 项）<details><summary>展开完整内容</summary><ul><li>• gpt-6.3-astra<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• gpt-6.2-sol<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• gpt-6.1-terra<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• gpt-6-luna<br>• $0.10<br>• $0.50<br>• $0.01<br>• $0.125<br>• $0.25<br>• $0.20<br>• $0.75<br>• $0.02<br>• $0.25<br>• $0.50</li><li>• gpt-6.2-astra<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• gpt-6-astra<br>• $10.00<br>• $50.00<br>• $1.00<br>• $12.50<br>• $25.00<br>• $20.00<br>• $75.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• gpt-6.1-sol<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• gpt-6-sol<br>• $2.00<br>• $10.00<br>• $0.20<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.40<br>• $5.00<br>• $10.00</li><li>• gpt-5.6-sol<br>• $5.00<br>• $30.00<br>• $0.50<br>• $6.25<br>• $12.50<br>• $10.00<br>• $45.00<br>• $1.00<br>• $12.50<br>• $25.00</li><li>• gpt-5.6-terra<br>• $2.00<br>• $12.00<br>• $0.20<br>• $2.50<br>• $5.00<br>• $4.00<br>• $18.00<br>• $0.40<br>• $5.00<br>• $10.00</li><li>• gpt-5.6-luna<br>• $0.20<br>• $1.20<br>• $0.02<br>• $0.25<br>• $0.50<br>• $0.40<br>• $1.80<br>• $0.04<br>• $0.50<br>• $1.00</li><li>• gpt-5.5 (&lt;272K context length)<br>• $5.00<br>• $30.00<br>• $0.50<br>• -<br>• -<br>• $10.00<br>• $45.00<br>• $1.00<br>• -<br>• -</li><li>• gpt-5.5-pro (&lt;272K context length)<br>• $30.00<br>• $180.00<br>• -<br>• -<br>• -<br>• $60.00<br>• $270.00<br>• -<br>• -<br>• -</li><li>• gpt-5.4 (&lt;272K context length)<br>• $2.50<br>• $15.00<br>• $0.25<br>• -<br>• -<br>• $5.00<br>• $22.50<br>• $0.50<br>• -<br>• -</li><li>• gpt-5.4-pro (&lt;272K context length)<br>• $30.00<br>• $180.00<br>• -<br>• -<br>• -<br>• $60.00<br>• $270.00<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>heading：Standard pricing data<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $0.75<br>• $4.50<br>• $0.075<br>• • gpt-5.4-nano<br>• $0.20<br>• $1.25<br>• $0.02<br>• • gpt-5.2<br>• $1.75<br>• $14.00<br>• $0.175<br>• • gpt-5.2-pro<br>• $21.00<br>• $168.00<br>• -<br>• • gpt-5.1<br>• $1.25<br>• $10.00<br>• $0.125<br>• • gpt-4.1<br>• $2.00<br>• $8.00<br>• $0.50<br>• • gpt-4.1-mini<br>• $0.40<br>• $1.60<br>• $0.10<br>• • gpt-4o<br>• $2.50<br>• $10.00<br>• $1.25<br>• • gpt-4o-mini<br>• $0.15<br>• $0.60<br>• $0.075</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Fast pricing data</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：列表（13 项）<details><summary>展开完整内容</summary><ul><li>• gpt-6.3-astra<br>• $16.00<br>• $80.00<br>• $0.80<br>• $20.00<br>• $40.00<br>• $32.00<br>• $120.00<br>• $1.60<br>• $40.00<br>• $80.00</li><li>• gpt-6.2-sol<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6.1-terra<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• gpt-6-luna<br>• $0.20<br>• $1.00<br>• $0.02<br>• $0.25<br>• $0.50<br>• $0.40<br>• $1.50<br>• $0.04<br>• $0.50<br>• $1.00</li><li>• gpt-6.2-astra<br>• $16.00<br>• $80.00<br>• $0.80<br>• $20.00<br>• $40.00<br>• $32.00<br>• $120.00<br>• $1.60<br>• $40.00<br>• $80.00</li><li>• gpt-6-astra<br>• $20.00<br>• $100.00<br>• $2.00<br>• $25.00<br>• $50.00<br>• $40.00<br>• $150.00<br>• $4.00<br>• $50.00<br>• $100.00</li><li>• gpt-6.1-sol<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6-sol<br>• $4.00<br>• $20.00<br>• $0.40<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.80<br>• $10.00<br>• $20.00</li><li>• gpt-5.6-sol<br>• $10.00<br>• $60.00<br>• $1.00<br>• $12.50<br>• $25.00<br>• $20.00<br>• $90.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• gpt-5.6-terra<br>• $4.00<br>• $24.00<br>• $0.40<br>• $5.00<br>• $10.00<br>• $8.00<br>• $36.00<br>• $0.80<br>• $10.00<br>• $20.00</li><li>• gpt-5.6-luna<br>• $0.40<br>• $2.40<br>• $0.04<br>• $0.50<br>• $1.00<br>• $0.80<br>• $3.60<br>• $0.08<br>• $1.00<br>• $2.00</li><li>• gpt-5.5 (&lt;272K context length)<br>• $12.50<br>• $75.00<br>• $1.25<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• gpt-5.4 (&lt;272K context length)<br>• $5.00<br>• $30.00<br>• $0.50<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>heading：Fast pricing data<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $1.50<br>• $9.00<br>• $0.15<br>• • gpt-5.2<br>• $3.50<br>• $28.00<br>• $0.35<br>• • gpt-5.1<br>• $2.50<br>• $20.00<br>• $0.25<br>• • gpt-4.1<br>• $3.50<br>• $14.00<br>• $0.875<br>• • gpt-4.1-mini<br>• $0.70<br>• $2.80<br>• $0.175<br>• • gpt-4o<br>• $4.25<br>• $17.00<br>• $2.125<br>• • gpt-4o-mini<br>• $0.25<br>• $1.00<br>• $0.125</li><li>heading：Ultrafast pricing data<br>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write<br>rows：• • gpt-6.2-astra<br>• $24.00<br>• $120.00<br>• $1.20<br>• $30.00<br>• $60.00<br>• $48.00<br>• $180.00<br>• $2.40<br>• $60.00<br>• $120.00<br>• • gpt-6.2-sol<br>• $6.00<br>• $30.00<br>• $0.30<br>• $7.50<br>• $15.00<br>• $12.00<br>• $45.00<br>• $0.60<br>• $15.00<br>• $30.00<br>• • gpt-6-astra<br>• $60.00<br>• $300.00<br>• $6.00<br>• $75.00<br>• $150.00<br>• $120.00<br>• $450.00<br>• $12.00<br>• $150.00<br>• $300.00<br>• • gpt-6.1-sol<br>• $12.00<br>• $60.00<br>• $0.60<br>• $15.00<br>• $30.00<br>• $24.00<br>• $90.00<br>• $1.20<br>• $30.00<br>• $60.00</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Batch</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：列表（15 项）<details><summary>展开完整内容</summary><ul><li>• gpt-6.3-astra<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6.2-sol<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• gpt-6.1-terra<br>• $0.50<br>• $2.50<br>• $0.025<br>• $0.625<br>• $1.25<br>• $1.00<br>• $3.75<br>• $0.05<br>• $1.25<br>• $2.50</li><li>• gpt-6-luna<br>• $0.05<br>• $0.25<br>• $0.005<br>• $0.0625<br>• $0.125<br>• $0.10<br>• $0.375<br>• $0.01<br>• $0.125<br>• $0.25</li><li>• gpt-6.2-astra<br>• $4.00<br>• $20.00<br>• $0.20<br>• $5.00<br>• $10.00<br>• $8.00<br>• $30.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• gpt-6-astra<br>• $5.00<br>• $25.00<br>• $0.50<br>• $6.25<br>• $12.50<br>• $10.00<br>• $37.50<br>• $1.00<br>• $12.50<br>• $25.00</li><li>• gpt-6.1-sol<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• gpt-6-sol<br>• $1.00<br>• $5.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.20<br>• $2.50<br>• $5.00</li><li>• gpt-5.6-sol<br>• $2.50<br>• $15.00<br>• $0.25<br>• $3.125<br>• $6.25<br>• $5.00<br>• $22.50<br>• $0.50<br>• $6.25<br>• $12.50</li><li>• gpt-5.6-terra<br>• $1.00<br>• $6.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $9.00<br>• $0.20<br>• $2.50<br>• $5.00</li><li>• gpt-5.6-luna<br>• $0.10<br>• $0.60<br>• $0.01<br>• $0.125<br>• $0.25<br>• $0.20<br>• $0.90<br>• $0.02<br>• $0.25<br>• $0.50</li><li>• gpt-5.5 (&lt;272K context length)<br>• $2.50<br>• $15.00<br>• $0.25<br>• -<br>• -<br>• $5.00<br>• $22.50<br>• $0.50<br>• -<br>• -</li><li>• gpt-5.5-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• gpt-5.4 (&lt;272K context length)<br>• $1.25<br>• $7.50<br>• $0.13<br>• -<br>• -<br>• $2.50<br>• $11.25<br>• $0.25<br>• -<br>• -</li><li>• gpt-5.4-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• $30.00<br>• $135.00<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>heading：Batch<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $0.375<br>• $2.25<br>• $0.0375<br>• • gpt-5.4-nano<br>• $0.10<br>• $0.625<br>• $0.01<br>• • gpt-5.2<br>• $0.875<br>• $7.00<br>• $0.0875<br>• • gpt-5.2-pro<br>• $10.50<br>• $84.00<br>• -<br>• • gpt-5.1<br>• $0.625<br>• $5.00<br>• $0.0625<br>• • gpt-4.1<br>• $1.00<br>• $4.00<br>• -<br>• • gpt-4.1-mini<br>• $0.20<br>• $0.80<br>• -<br>• • gpt-4o<br>• $1.25<br>• $5.00<br>• -<br>• • gpt-4o-mini<br>• $0.075<br>• $0.30<br>• -</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Flex</li><li>headers：• Model<br>• Short context input<br>• Short context output<br>• Short context cached input<br>• Short context 30m write<br>• Short context 12h write<br>• Long context input<br>• Long context output<br>• Long context cached input<br>• Long context 30m write<br>• Long context 12h write</li><li>rows：• • gpt-6-astra<br>• $5.00<br>• $25.00<br>• $0.50<br>• $6.25<br>• $12.50<br>• $10.00<br>• $37.50<br>• $1.00<br>• $12.50<br>• $25.00<br>• • gpt-6.1-sol<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00<br>• • gpt-6.1-terra<br>• $0.50<br>• $2.50<br>• $0.025<br>• $0.625<br>• $1.25<br>• $1.00<br>• $3.75<br>• $0.05<br>• $1.25<br>• $2.50<br>• • gpt-6-luna<br>• $0.05<br>• $0.25<br>• $0.005<br>• $0.0625<br>• $0.125<br>• $0.10<br>• $0.375<br>• $0.01<br>• $0.125<br>• $0.25<br>• • gpt-6-sol<br>• $1.00<br>• $5.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $7.50<br>• $0.20<br>• $2.50<br>• $5.00<br>• • gpt-5.6-sol<br>• $2.50<br>• $15.00<br>• $0.25<br>• $3.125<br>• $6.25<br>• $5.00<br>• $22.50<br>• $0.50<br>• $6.25<br>• $12.50<br>• • gpt-5.6-terra<br>• $1.00<br>• $6.00<br>• $0.10<br>• $1.25<br>• $2.50<br>• $2.00<br>• $9.00<br>• $0.20<br>• $2.50<br>• $5.00<br>• • gpt-5.6-luna<br>• $0.10<br>• $0.60<br>• $0.01<br>• $0.125<br>• $0.25<br>• $0.20<br>• $0.90<br>• $0.02<br>• $0.25<br>• $0.50<br>• • gpt-5.5 (&lt;272K context length)<br>• $2.50<br>• $15.00<br>• $0.25<br>• -<br>• -<br>• $5.00<br>• $22.50<br>• $0.50<br>• -<br>• -<br>• • gpt-5.5-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• -<br>• • gpt-5.4 (&lt;272K context length)<br>• $1.25<br>• $7.50<br>• $0.13<br>• -<br>• -<br>• $2.50<br>• $11.25<br>• $0.25<br>• -<br>• -<br>• • gpt-5.4-pro (&lt;272K context length)<br>• $15.00<br>• $90.00<br>• -<br>• -<br>• -<br>• $30.00<br>• $135.00<br>• -<br>• -<br>• -</li></ul></details></li><li>heading：Flex<br>headers：• Model<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-5.4-mini<br>• $0.375<br>• $2.25<br>• $0.0375<br>• • gpt-5.4-nano<br>• $0.10<br>• $0.625<br>• $0.01<br>• • gpt-5.2<br>• $0.875<br>• $7.00<br>• $0.0875<br>• • gpt-5.1<br>• $0.625<br>• $5.00<br>• $0.0625</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-image-2.6-sunburst<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.6-sunburst<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2.6-flare<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.6-flare<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2.5-sunburst<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.5-sunburst<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2.5-flare<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2.5-flare<br>• Text<br>• $5.00<br>• -<br>• $1.25<br>• • gpt-image-2<br>• Image<br>• $8.00<br>• $30.00<br>• $2.00<br>• • gpt-image-2<br>• Text<br>• $5.00<br>• -<br>• $1.25</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-image-2.6-sunburst<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.6-sunburst<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2.6-flare<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.6-flare<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2.5-sunburst<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.5-sunburst<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2.5-flare<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2.5-flare<br>• Text<br>• $2.50<br>• -<br>• $0.625<br>• • gpt-image-2<br>• Image<br>• $4.00<br>• $15.00<br>• $1.00<br>• • gpt-image-2<br>• Text<br>• $2.50<br>• -<br>• $0.625</li><li>heading：Pricing Table data<br>headers：• Model<br>• Active audio<br>• Active audio and video<br>• Standby<br>rows：• • gpt-live-1.2<br>• $0.05 / minute<br>• $0.07 / minute<br>• $0.02 / minute<br>• • gpt-live-1.1<br>• $0.05 / minute<br>• -<br>• $0.02 / minute<br>• • gpt-live-1<br>• $0.05 / minute<br>• -<br>• $0.02 / minute</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Cached input<br>rows：列表（18 项）<details><summary>展开完整内容</summary><ul><li>• gpt-realtime-2.1<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime-2.1<br>• Text<br>• $4.00<br>• $24.00<br>• $0.40</li><li>• gpt-realtime-2.1<br>• Image<br>• $5.00<br>• -<br>• $0.50</li><li>• gpt-realtime-2.1-mini<br>• Audio<br>• $10.00<br>• $20.00<br>• $0.30</li><li>• gpt-realtime-2.1-mini<br>• Text<br>• $0.60<br>• $2.40<br>• $0.06</li><li>• gpt-realtime-2.1-mini<br>• Image<br>• $0.80<br>• -<br>• $0.08</li><li>• gpt-realtime-2<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime-2<br>• Text<br>• $4.00<br>• $24.00<br>• $0.40</li><li>• gpt-realtime-2<br>• Image<br>• $5.00<br>• -<br>• $0.50</li><li>• gpt-realtime-1.5<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime-1.5<br>• Text<br>• $4.00<br>• $16.00<br>• $0.40</li><li>• gpt-realtime-1.5<br>• Image<br>• $5.00<br>• -<br>• $0.50</li><li>• gpt-realtime-mini<br>• Audio<br>• $10.00<br>• $20.00<br>• $0.30</li><li>• gpt-realtime-mini<br>• Text<br>• $0.60<br>• $2.40<br>• $0.06</li><li>• gpt-realtime-mini<br>• Image<br>• $0.80<br>• -<br>• $0.08</li><li>• gpt-realtime<br>• Audio<br>• $32.00<br>• $64.00<br>• $0.40</li><li>• gpt-realtime<br>• Text<br>• $4.00<br>• $16.00<br>• $0.40</li><li>• gpt-realtime<br>• Image<br>• $5.00<br>• -<br>• $0.50</li></ul></details></li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Use case<br>• Audio input<br>• Text input<br>• Text output<br>• Estimated cost<br>rows：• • gpt-realtime-translate<br>• Live translation<br>• -<br>• -<br>• -<br>• $0.034 / minute<br>• • gpt-live-transcribe<br>• Live transcription<br>• -<br>• -<br>• -<br>• $0.017 / minute<br>• • gpt-realtime-whisper<br>• Live transcription<br>• -<br>• -<br>• -<br>• $0.017 / minute<br>• • gpt-transcribe<br>• Transcription<br>• -<br>• -<br>• -<br>• $0.0045 / minute<br>• • gpt-4o-transcribe<br>• Transcription<br>• $6.00<br>• $2.50<br>• $10.00<br>• $0.006 / minute<br>• • gpt-4o-mini-transcribe<br>• Transcription<br>• $3.00<br>• $1.25<br>• $5.00<br>• $0.003 / minute<br>• • gpt-4o-transcribe-diarize<br>• Transcription + diarization<br>• $6.00<br>• $2.50<br>• $10.00<br>• $0.006 / minute<br>• • Whisper<br>• Transcription<br>• -<br>• -<br>• -<br>• $0.006 / minute</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Output<br>• Estimated cost<br>rows：• • gpt-audio-1.5<br>• Audio<br>• $32.00<br>• $64.00<br>• -<br>• • gpt-audio-1.5<br>• Text<br>• $2.50<br>• $10.00<br>• -<br>• • gpt-audio-mini<br>• Audio<br>• $10.00<br>• $20.00<br>• -<br>• • gpt-audio-mini<br>• Text<br>• $0.60<br>• $2.40<br>• -<br>• • gpt-audio<br>• Audio<br>• $32.00<br>• $64.00<br>• -<br>• • gpt-audio<br>• Text<br>• $2.50<br>• $10.00<br>• -<br>• • gpt-4o-mini-tts<br>• Audio<br>• -<br>• $12.00<br>• -<br>• • gpt-4o-mini-tts<br>• Text<br>• $0.60<br>• -<br>• -<br>• • tts-1<br>• Text<br>• $15.00 / 1M characters<br>• -<br>• -<br>• • tts-1-hd<br>• Text<br>• $30.00 / 1M characters<br>• -<br>• -</li><li>heading：Grouped Pricing Table data<br>headers：• Model<br>• Modality<br>• Input<br>• Cached input<br>rows：• • gpt-6.3-astra<br>• Audio<br>• $8.00<br>• $0.40</li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Grouped Pricing Table data</li><li>headers：• Category<br>• Model<br>• Input<br>• Output<br>• Cached input<br>• 30m write<br>• 12h write</li><li>rows：列表（41 项）<details><summary>展开完整内容</summary><ul><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-6.2-cyber (short context)<br>• $40.00<br>• $200.00<br>• $2.00<br>• $50.00<br>• $100.00</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-6.2-cyber (long context)<br>• $80.00<br>• $300.00<br>• $4.00<br>• $100.00<br>• $200.00</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-6-cyber (short context)<br>• $20.00<br>• $100.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-6-cyber (long context)<br>• $40.00<br>• $150.00<br>• $4.00<br>• $50.00<br>• $100.00</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.6-cyber (short context)<br>• $12.50<br>• $75.00<br>• $1.25<br>• $15.625<br>• $31.25</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.6-cyber (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.5-cyber-preview (short context)<br>• $12.50<br>• $75.00<br>• $1.25<br>• -<br>• -</li><li>• Cyber — Trusted Access: [Daybreak](https://openai.com/daybreak/)<br>• gpt-5.5-cyber-preview (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-6-rosalind (short context)<br>• $10.00<br>• $50.00<br>• $1.00<br>• $12.50<br>• $25.00</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-6-rosalind (long context)<br>• $20.00<br>• $75.00<br>• $2.00<br>• $25.00<br>• $50.00</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-research (short context)<br>• $5.00<br>• $25.00<br>• $0.50<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-research (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-discovery (short context)<br>• $5.00<br>• $25.00<br>• $0.50<br>• -<br>• -</li><li>• Life Sciences — Trusted Access: [Rosalind](https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research)<br>• gpt-rosalind-discovery (long context)<br>• -<br>• -<br>• -<br>• -<br>• -</li><li>• Legal model configurations<br>• gpt-6.3-astra-law (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Legal model configurations<br>• gpt-6.3-astra-law (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Legal model configurations<br>• gpt-6.2-astra-law (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Legal model configurations<br>• gpt-6.2-astra-law (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Legal model configurations<br>• gpt-6-astra-law (short context)<br>• $10.00<br>• $50.00<br>• $1.00<br>• -<br>• -</li><li>• Legal model configurations<br>• gpt-6-astra-law (long context)<br>• $20.00<br>• $75.00<br>• $2.00<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (short context)<br>• $8.00<br>• $40.00<br>• $0.40<br>• $10.00<br>• $20.00</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (long context)<br>• $16.00<br>• $60.00<br>• $0.80<br>• $20.00<br>• $40.00</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (short context)<br>• $2.00<br>• $10.00<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (long context)<br>• $4.00<br>• $15.00<br>• $0.20<br>• $5.00<br>• $10.00</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (short context)<br>• $10.00<br>• $50.00<br>• $1.00<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (long context)<br>• $20.00<br>• $75.00<br>• $2.00<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (short context)<br>• $2.00<br>• $10.00<br>• $0.10<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (long context)<br>• $4.00<br>• $15.00<br>• $0.20<br>• -<br>• -</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (short context)<br>• $1.00<br>• $5.00<br>• $0.05<br>• $1.25<br>• $2.50</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (long context)<br>• $2.00<br>• $7.50<br>• $0.10<br>• $2.50<br>• $5.00</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (short context)<br>• $0.10<br>• $0.50<br>• $0.01<br>• $0.125<br>• $0.25</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (long context)<br>• $0.20<br>• $0.75<br>• $0.02<br>• $0.25<br>• $0.50</li><li>• ChatGPT<br>• chat-latest<br>• $5.00<br>• $30.00<br>• $0.50<br>• -<br>• -</li><li>• Codex<br>• gpt-5.3-codex<br>• $1.75<br>• $14.00<br>• $0.175<br>• -<br>• -</li><li>• Search<br>• gpt-5-search-api<br>• $1.25<br>• $10.00<br>• $0.125<br>• -<br>• -</li><li>• Embedding<br>• text-embedding-3-small<br>• $0.02<br>• -<br>• -<br>• -<br>• -</li><li>• Embedding<br>• text-embedding-3-large<br>• $0.13<br>• -<br>• -<br>• -<br>• -</li><li>• Embedding<br>• text-embedding-ada-002<br>• $0.10<br>• -<br>• -<br>• -<br>• -</li><li>• Moderation<br>• omni-moderation-latest<br>• Free<br>• -<br>• -<br>• -<br>• -</li></ul></details></li></ul></details></li><li>对象（3 个字段）<details><summary>展开完整内容</summary><ul><li>heading：Grouped Pricing Table data</li><li>headers：• Category<br>• Model<br>• Input<br>• Output<br>• Cached input</li><li>rows：列表（15 项）<details><summary>展开完整内容</summary><ul><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (short context)<br>• $16.00<br>• $80.00<br>• $0.80</li><li>• Healthcare model configurations<br>• gpt-6.3-astra-healthcare (long context)<br>• $32.00<br>• $120.00<br>• $1.60</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (short context)<br>• $16.00<br>• $80.00<br>• $0.80</li><li>• Healthcare model configurations<br>• gpt-6.2-astra-healthcare (long context)<br>• $32.00<br>• $120.00<br>• $1.60</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (short context)<br>• $4.00<br>• $20.00<br>• $0.20</li><li>• Healthcare model configurations<br>• gpt-6.2-sol-healthcare (long context)<br>• $8.00<br>• $30.00<br>• $0.40</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (short context)<br>• $20.00<br>• $100.00<br>• $2.00</li><li>• Healthcare model configurations<br>• gpt-6-astra-healthcare (long context)<br>• $40.00<br>• $150.00<br>• $4.00</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (short context)<br>• $4.00<br>• $20.00<br>• $0.20</li><li>• Healthcare model configurations<br>• gpt-6.1-sol-healthcare (long context)<br>• $8.00<br>• $30.00<br>• $0.40</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (short context)<br>• $2.00<br>• $10.00<br>• $0.10</li><li>• Healthcare model configurations<br>• gpt-6.1-terra-healthcare (long context)<br>• $4.00<br>• $15.00<br>• $0.20</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (short context)<br>• $0.20<br>• $1.00<br>• $0.02</li><li>• Healthcare model configurations<br>• gpt-6-luna-healthcare (long context)<br>• $0.40<br>• $1.50<br>• $0.04</li><li>• Codex<br>• gpt-5.3-codex<br>• $3.50<br>• $28.00<br>• $0.35</li></ul></details></li></ul></details></li><li>heading：Grouped Pricing Table data<br>headers：• Tool<br>• Details<br>• Pricing<br>rows：• • Web search<br>• Web search (incl. images)<br>• $10.00 / 1k calls + Search content tokens billed at model rates.<br>• • Web search<br>• Web search preview (reasoning models)<br>• $10.00 / 1k calls + Search content tokens billed at model rates.<br>• • Web search<br>• Web search preview (other models)<br>• $25.00 / 1k calls + Search content tokens are free.<br>• • Containers<br>• Hosted Shell and Code Interpreter<br>• 1 GB $0.03, 4 GB $0.12, 16 GB $0.48, 64 GB $1.92 per 20-minute session per container<br>• • Video understanding<br>• Frames and audio<br>• Model input rates No additional fee per call<br>• • File search<br>• Storage<br>• $0.10 / GB per day 1 GB free<br>• • File search<br>• Tool call<br>• $2.50 / 1k calls<br>• • Agent Kit<br>• ChatKit file and image upload storage<br>• $0.10 / GB-day 1 GB free</li><li>heading：Pricing Table data<br>headers：• Model<br>• Training<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-4.1-2025-04-14<br>• $25.00<br>• $3.00<br>• $12.00<br>• $0.75<br>• • gpt-4.1-mini-2025-04-14<br>• $5.00<br>• $0.80<br>• $3.20<br>• $0.20<br>• • gpt-4o-2024-08-06<br>• $25.00<br>• $3.75<br>• $15.00<br>• $1.875<br>• • gpt-4o-mini-2024-07-18<br>• $3.00<br>• $0.30<br>• $1.20<br>• $0.15</li><li>heading：Pricing Table data<br>headers：• Model<br>• Training<br>• Input<br>• Output<br>• Cached input<br>rows：• • gpt-4.1-2025-04-14<br>• $25.00<br>• $1.50<br>• $6.00<br>• $0.50<br>• • gpt-4.1-mini-2025-04-14<br>• $5.00<br>• $0.40<br>• $1.60<br>• $0.10<br>• • gpt-4o-2024-08-06<br>• $25.00<br>• $2.225<br>• $12.50<br>• $0.90<br>• • gpt-4o-mini-2024-07-18<br>• $3.00<br>• $0.15<br>• $0.60<br>• $0.075</li></ul></details> |

### 市场 / global

#### Model / gpt-4.1-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4.1-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4.1-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-4.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4.1 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4.1 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-4o-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4o-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4o-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-4o

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-4o › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-4o › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.1 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.1 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.2-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.2-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.2-pro › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.2 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.2 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4-nano

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4-nano › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4-nano › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4-pro › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.4

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.4 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.4 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.5-pro

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.5-pro › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.5-pro › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.5 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.5 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.6-luna

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.6-luna › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.6-luna › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.6-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.6-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.6-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-5.6-terra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-5.6-terra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-5.6-terra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6-astra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6-astra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6-astra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6-luna

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6-luna › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6-luna › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.1-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.1-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.1-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.1-terra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.1-terra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.1-terra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.2-astra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.2-astra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.2-astra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.2-cyber

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 openai-models-all › assertion | 新增 | 未记录 | 官方目录列出此展示名称。 |
| 展示名称（display_name） › evidence › 记录 openai-models-all › source ref | 新增 | 未记录 | openai-models-all |
| 展示名称（display_name） | 新增 | 未记录 | GPT-6.2 Cyber |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 openai-models-all › assertion | 新增 | 未记录 | OpenAI 完整模型目录将该模型列在当前目录中。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 openai-models-all › source ref | 新增 | 未记录 | openai-models-all |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | gpt-6.2-cyber |
| 服务线 ID（service_id） › evidence › 记录 openai-models-all › assertion | 新增 | 未记录 | 该型号来自 OpenAI 全球 API 目录。 |
| 服务线 ID（service_id） › evidence › 记录 openai-models-all › source ref | 新增 | 未记录 | openai-models-all |
| 服务线 ID（service_id） | 新增 | 未记录 | global |
| supply observations › 记录 0 › evidence › 记录 openai-models-all › assertion | 新增 | 未记录 | OpenAI 完整模型目录将该模型列在当前目录中。 |
| supply observations › 记录 0 › evidence › 记录 openai-models-all › source ref | 新增 | 未记录 | openai-models-all |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / gpt-6.2-sol

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.2-sol › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.2-sol › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-6.3-astra

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-6.3-astra › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-6.3-astra › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.5-flare

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.5-flare › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.5-flare › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.5-sunburst

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.5-sunburst › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.5-sunburst › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.6-flare

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.6-flare › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.6-flare › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2.6-sunburst

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2.6-sunburst › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2.6-sunburst › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-image-2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-image-2 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-image-2 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-1.5

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-1.5 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-1.5 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-2.1-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-2.1-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-2.1-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-2.1

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-2.1 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-2.1 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-2

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-2 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-2 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime-mini

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime-mini › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime-mini › operation ref | 新增 | 未记录 | 未记录 |

#### Model / gpt-realtime

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 gpt-realtime › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 gpt-realtime › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `openai-models` · OpenAI API 模型指南（含产品范围说明） | https://developers.openai.com/api/docs/models.md | 2026-12-22T04:51:33.962Z | 200 | `sha256:4e9e8bba22b758fd2dcea5983ecebf7592f79319e822d722c96904619fd175e1` |
| global | `openai-models-all` · OpenAI 通用完整模型目录与状态标签 | https://developers.openai.com/api/docs/models/all | 2026-12-22T04:51:33.980Z | 200 | `sha256:24c024d99bb52b3bb8e00905d0ecec2230817a8dbbd0ea003c3d26c4084df703` |
| global | `openai-pricing` · OpenAI API 模型与功能定价 | https://developers.openai.com/api/docs/pricing.md | 2026-12-22T04:51:34.011Z | 200 | `sha256:6afeb283f6b6c552a91a5157be8b1c81dc9090d0f189e1f7ad8988fbf4917030` |
| global | `openai-models-list-api` · OpenAI Models API 清单端点说明（调用需账号 API Key） | https://developers.openai.com/api/reference/resources/models/methods/list | 2026-12-22T04:51:33.999Z | 200 | `sha256:a7f0bbbea9caf30053e847cd605bfef79f5bbe788bf21161ab129c8fac993207` |
| global | `openai-responses-api` · OpenAI Responses API 通用端点文档 | https://developers.openai.com/api/docs/guides/text | 2026-12-19T03:05:17.521Z | 200 | `sha256:a14a8ae572a0062ff6296827f8bf593dd59a9065cc0da400fce6f5215eab1ca4` |
| global | `openai-web-search` · OpenAI Responses API Web Search 工具文档 | https://developers.openai.com/api/docs/guides/tools-web-search.md?api-mode=responses | 2026-12-19T03:05:17.530Z | 200 | `sha256:47b4e760be1f0436e711dfcc5b07f020dffcbe09ebcc2cad1623df8ce579e924` |
| global | `openai-file-search` · OpenAI Responses API File Search 工具文档 | https://developers.openai.com/api/docs/guides/tools-file-search.md | 2026-12-19T03:05:17.566Z | 200 | `sha256:9920c372469b2cf70c62db5538fefbf601aeb7e85e5c42a93630dda458773365` |
| global | `openai-code-interpreter` · OpenAI Responses API Code Interpreter 输入与输出 | https://developers.openai.com/api/docs/guides/tools-code-interpreter | 2026-12-19T03:05:17.612Z | 200 | `sha256:57747704fb6d0b4c4b8ce7d1446d4715c93cc83f7959f1092d8ee6b4da7b42ad` |
| global | `openai-image-generation` · OpenAI Responses API Image Generation 工具文档 | https://developers.openai.com/api/docs/guides/image-generation.md?generate-images-api=responses | 2026-12-19T03:05:17.654Z | 200 | `sha256:539e5e58982ca1346d1b65f89d0832279961daf340b186a7483679fbf711603f` |
| global | `openai-audio-api` · OpenAI Audio API 通用能力与端点文档 | https://developers.openai.com/api/docs/guides/audio | 2026-12-12T12:58:25.849Z | 200 | `sha256:a68b0806cfc1a975f23177f47dffef2e3dd25a2a2a044dd058452facb9ce23ce` |
| global | `openai-chatgpt-pricing` · OpenAI ChatGPT 与 Codex 套餐定价 | https://learn.chatgpt.com/docs/pricing.md?site_locale=en | 2026-12-22T04:51:34.165Z | 200 | `sha256:1ed4caa2f76d9563b1d4b8f42f01bb621cbddbacfa4b44b69653100224d823f3` |

## openai 专属证据与核对说明

### OpenAI 官方通用资料采集候选

- 来源快照：11 份
- 文档观察：11 份；模型 ID 提及：308 条
- 已生成 Offering：111 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- GET /v1/models 返回认证账号可见范围，不调用需 Key 的真实接口。
- 公开模型文档混有 API、ChatGPT、预览/弃用与推荐模型范围；候选只记录文档 ID 提及，不能用它充当可调用全集。
- 模型目录和价格按精确 Provider 模型 ID 记录；规范模型规格由维护者手工维护。
