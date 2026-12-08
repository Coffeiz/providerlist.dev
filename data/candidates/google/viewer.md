# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-08T08:59:59.278Z |
| 前一候选指纹 | `sha256:b5bc4148d94e33edd0fc16d894d2642f9c66716b768c87fe807d4fc877576739` |
| 本次候选指纹 | `sha256:ac653e5e163e230e91426f1cfee10b5b6d81bccb4cb8f6e207c143a5c423baf1` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 21 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / google-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：* {% mark class="http-wss" %} | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-batch-api-schema

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：**text**: `string` | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-batch

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：import com.google.genai.types.BatchJob; | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-billing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除 20 项）<details><summary>展开完整差异</summary><ul><li>&#124; Usage tier &#124; Qualification &#124; [Billing tier cap](/docs/billing#spend-caps) &#124;</li><li>&#124; :--- &#124; :--- &#124; :--- &#124;</li><li>&#124; **Free** &#124; [Active project](/docs/api-key#google-cloud-projects) or free trial; some projects need [verification](/docs/verification) &#124; N/A &#124;</li><li>&#124; **Tier 1** &#124; [Set up and link an active billing account](/docs/billing#setup-billing) &#124; $250 &#124;</li><li>&#124; **Tier 2** &#124; Paid $100 + 3 days from first successful payment &#124; $2,000 &#124;</li><li>&#124; **Tier 3** &#124; Paid $1,000 + 30 days from first successful payment &#124; $20,000 - $100,000+ &#124;</li><li>Then, you'll move through higher tiers based on cumulative spend and account</li><li>age.</li><li>for a plan change, you will be automatically upgraded to the next tier</li><li>(subject to [processing times](/docs/billing#processing-times)).</li><li>## Monitor usage {% id="monitor-usage" %}</li><li>You can monitor your usage of the Gemini API in</li><li>[Google AI Studio](https://aistudio.google.com/usage) in **Dashboard** &gt;</li><li>**Usage**.</li><li>## Billing plans {% id="billing-plans" %}</li><li>Billing plans for the Gemini API and AI Studio fall into two categories that</li><li>determine when you pay for usage: Prepay and Postpay. You can check your</li><li>assigned billing plan and manage payment methods on the</li><li>[AI Studio Billing](https://aistudio.google.com/billing) page.</li><li>Important: Prepay and Postpay billing plans start taking effect</li></ul></details> | 差异片段（新增 20 项）<details><summary>展开完整差异</summary><ul><li>&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md</li><li>&#124; Usage tier &#124; [Prepay](/docs/billing#prepay) qualification &#124; [Postpay](/docs/billing#postpay) qualification &#124; [Billing tier cap](/docs/billing#spend-caps) &#124;</li><li>&#124; :--- &#124; :--- &#124; :--- &#124; :--- &#124;</li><li>&#124; **Free** &#124; [Active project](/docs/api-key#google-cloud-projects) or free trial; some projects need [verification](/docs/verification) &#124; Same as Prepay &#124; N/A &#124;</li><li>&#124; **Tier 1** &#124; [Set up billing](/docs/billing#setup-billing) and add at least $5 to your Prepay balance &#124; [Set up and link an active billing account](/docs/billing#setup-billing) &#124; $250 &#124;</li><li>&#124; **Tier 2** &#124; Add $100 total to your Prepay balance (no waiting period) &#124; Paid $100 + 3 days from first successful payment &#124; $2,000 &#124;</li><li>&#124; **Tier 3** &#124; Add $1,000 total to your Prepay balance (no waiting period) &#124; Paid $1,000 + 30 days from first successful payment &#124; $20,000 - $100,000+ &#124;</li><li>On Prepay, upgrades to Tiers 2 and 3 are based on total credits added to your</li><li>Prepay balance (manual purchases and auto-reloads, minus any chargebacks or</li><li>reversals). Credits count as soon as the payment clears. You don't need to spend</li><li>them first, and there is no waiting period. On Postpay, you move to higher tiers</li><li>based on cumulative Google Cloud payments and time since your first successful</li><li>payment. To request an unlimited or custom tier with higher limits,</li><li>[submit a request](https://docs.google.com/forms/d/e/1FAIpQLSdiP6BWJyNNN65lnwnlOr-5Kv0MOFp0jLQyqi_ixVCfddqWBw/viewform).</li><li>for the next tier, your account upgrades automatically (subject to</li><li>[processing times](/docs/billing#processing-times)). On [Prepay](/docs/billing#prepay),</li><li>upgrades to Tiers 2 and 3 happen with no waiting period once your total Prepay</li><li>credit purchases reach $100 or $1,000 and the payment clears, even before you</li><li>spend the credits. To request an unlimited or custom tier with higher limits,</li><li>[submit a request](https://docs.google.com/forms/d/e/1FAIpQLSdiP6BWJyNNN65lnwnlOr-5Kv0MOFp0jLQyqi_ixVCfddqWBw/viewform).</li></ul></details> |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：&#124; **Tier 1** &#124; [Set up and link an active billing account](/docs/billing#setup-billing) &#124; $250 &#124;<br>&#124; **Tier 2** &#124; Paid $100 + 3 days from first successful payment &#124; $2,000 &#124;<br>&#124; **Tier 3** &#124; Paid $1,000 + 30 days from first successful payment &#124; $20,000 - $100,000+ &#124;<br>for a plan change, you will be automatically upgraded to the next tier<br>Monthly usage caps are enforced for the Gemini API at the [billing account](/docs/billing#cloud-billing) level. While default limits are preset, you can [request an | 差异项（新增；相同内容已省略）：&#124; **Tier 1** &#124; [Set up billing](/docs/billing#setup-billing) and add at least $5 to your Prepay balance &#124; [Set up and link an active billing account](/docs/billing#setup-billing) &#124; $250 &#124;<br>&#124; **Tier 2** &#124; Add $100 total to your Prepay balance (no waiting period) &#124; Paid $100 + 3 days from first successful payment &#124; $2,000 &#124;<br>&#124; **Tier 3** &#124; Add $1,000 total to your Prepay balance (no waiting period) &#124; Paid $1,000 + 30 days from first successful payment &#124; $20,000 - $100,000+ &#124;<br>credit purchases reach $100 or $1,000 and the payment clears, even before you<br>Monthly usage caps are enforced for the Gemini API at the [billing account](/docs/billing#cloud-billing) level. While default limits are preset, you can [submit a<br>purchases reach $100 or $1,000 and the payment clears, before you spend the |
| tables › 记录 About billing and tiers  {% id="about-billing" %} › headers | 更新 | 差异项（删除；相同内容已省略）：Qualification | 差异项（新增；相同内容已省略）：[Prepay](/docs/billing#prepay) qualification<br>[Postpay](/docs/billing#postpay) qualification |
| tables › 记录 About billing and tiers  {% id="about-billing" %} › rows › 记录 **Free** | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Same as Prepay |
| tables › 记录 About billing and tiers  {% id="about-billing" %} › rows › 记录 **Tier 1** | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：[Set up billing](/docs/billing#setup-billing) and add at least $5 to your Prepay balance |
| tables › 记录 About billing and tiers  {% id="about-billing" %} › rows › 记录 **Tier 2** | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Add $100 total to your Prepay balance (no waiting period) |
| tables › 记录 About billing and tiers  {% id="about-billing" %} › rows › 记录 **Tier 3** | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：Add $1,000 total to your Prepay balance (no waiting period) |

#### 来源 / google-code-execution

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：} | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-files-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：for (const contentBlock of step.content &#124;&#124; []) { | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-generate-content-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：{% /summary %} | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-google-maps

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）："tools": [{"googleMaps": {}}], | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-google-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：```json | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-live-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：### BidiGenerateContentClientContent {% id="BidiGenerateContentClientContent" %} | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-models-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | &gt; ## AI Agent Context<br>&gt; - Full documentation index: https://aistudio.google.com/llms.txt<br>&gt; - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev<br>&gt; - Coding agent skills &amp; setup guide: https://aistudio.google.com/docs/coding-agents.md<br># Models<br>The models endpoint provides a way for you to programmatically list the available models, and retrieve extended metadata such as supported functionality and context window sizing. Read more in [the Models guide](/docs/models).<br>## Methods {% id="methods" %}<br>{% table %}<br>* Method<br>* HTTP request<br>---<br>* [Getting a model](/api-reference/models/get-model)<br>* {% mark class="http-get" %}{% icon name="south_west" /%}`GET`{% /mark %} `/v1beta/models/{model}`<br>Gets information about a specific [`Model`](/api-reference/models#Resource:Model) such as its version number, token limits, [parameters](/docs/prompting-strategies#model-parameters) and other metadata.<br>---<br>* [Listing models](/api-reference/models/list-models)<br>* {% mark class="http-get" %}{% icon name="south_west" /%}`GET`{% /mark %} `/v1beta/models`<br>Lists the [`Model`s](/docs/models) available through the Gemini API.<br>{% /table %}<br>## Resources {% id="resources" %}<br>### Model {% id="Resource:Model" %}<br>Information about a Generative Language Model.<br>**Properties:**<br>{% section class="api-ref-property-list" %}<br>**name**: {% mark %}required{% /mark %} `string`<br>The resource name of the [`Model`](/api-reference/models#Resource:Model). Refer to [Model variants](/docs/models#model-versions) for all allowed values. Format: `models/{model}` with a `{model}` naming convention of:<br>- "{base_model_id}-{version}"<br>Examples:<br>- `models/gemini-1.5-flash-001`<br>{% hr /%}<br>**baseModelId**: {% mark %}required{% /mark %} `string`<br>The name of the base model, pass this to the generation request. Examples:<br>- `gemini-1.5-flash`<br>{% hr /%}<br>**version**: {% mark %}required{% /mark %} `string`<br>The version number of the model. This represents the major version (`1.0` or `1.5`)<br>{% hr /%}<br>**displayName**: `string`<br>The human-readable name of the model. E.g. "Gemini 1.5 Flash". The name can be up to 128 characters long and can consist of any UTF-8 characters.<br>{% hr /%}<br>**description**: `string`<br>A short description of the model.<br>{% hr /%}<br>**inputTokenLimit**: `integer`<br>Maximum number of input tokens allowed for this model.<br>{% hr /%}<br>**outputTokenLimit**: `integer`<br>Maximum number of output tokens available for this model.<br>{% hr /%}<br>**supportedGenerationMethods**: `string array`<br>The model's supported generation methods. The corresponding API method names are defined as Pascal case strings, such as `generateMessage` and `generateContent`.<br>{% hr /%}<br>**temperature**: `number`<br>Controls the randomness of the output. Values can range over `[0.0,max_temperature]`, inclusive. A higher value will produce responses that are more varied, while a value closer to `0.0` will typically result in less surprising responses from the model. This value specifies default to be used by the backend while making the call to the model.<br>{% hr /%}<br>**maxTemperature**: `number`<br>The maximum temperature this model can use.<br>{% hr /%}<br>**topP**: `number`<br>For [Nucleus sampling](/docs/prompting-strategies#model-parameters). Nucleus sampling considers the smallest set of tokens whose probability sum is at least `top_p`. This value specifies default to be used by the backend while making the call to the model.<br>{% hr /%}<br>**topK**: `integer`<br>For Top-k sampling. Top-k sampling considers the set of `top_k` most probable tokens. This value specifies default to be used by the backend while making the call to the model. If empty, indicates the model doesn't use top-k sampling, and `top_k` isn't allowed as a generation parameter.<br>{% hr /%}<br>**thinking**: `boolean`<br>Whether the model supports thinking.<br>{% /section %} | &gt; ## AI Agent Context<br>&gt; - Full documentation index: https://aistudio.google.com/llms.txt<br>&gt; - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev<br>&gt; - Coding agent skills &amp; setup guide: https://aistudio.google.com/docs/coding-agents.md<br>&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md<br># Models<br>The models endpoint provides a way for you to programmatically list the available models, and retrieve extended metadata such as supported functionality and context window sizing. Read more in [the Models guide](/docs/models).<br>## Methods {% id="methods" %}<br>{% table %}<br>* Method<br>* HTTP request<br>---<br>* [Getting a model](/api-reference/models/get-model)<br>* {% mark class="http-get" %}{% icon name="south_west" /%}`GET`{% /mark %} `/v1beta/models/{model}`<br>Gets information about a specific [`Model`](/api-reference/models#Resource:Model) such as its version number, token limits, [parameters](/docs/prompting-strategies#model-parameters) and other metadata.<br>---<br>* [Listing models](/api-reference/models/list-models)<br>* {% mark class="http-get" %}{% icon name="south_west" /%}`GET`{% /mark %} `/v1beta/models`<br>Lists the [`Model`s](/docs/models) available through the Gemini API.<br>{% /table %}<br>## Resources {% id="resources" %}<br>### Model {% id="Resource:Model" %}<br>Information about a Generative Language Model.<br>**Properties:**<br>{% section class="api-ref-property-list" %}<br>**name**: {% mark %}required{% /mark %} `string`<br>The resource name of the [`Model`](/api-reference/models#Resource:Model). Refer to [Model variants](/docs/models#model-versions) for all allowed values. Format: `models/{model}` with a `{model}` naming convention of:<br>- "{base_model_id}-{version}"<br>Examples:<br>- `models/gemini-1.5-flash-001`<br>{% hr /%}<br>**baseModelId**: {% mark %}required{% /mark %} `string`<br>The name of the base model, pass this to the generation request. Examples:<br>- `gemini-1.5-flash`<br>{% hr /%}<br>**version**: {% mark %}required{% /mark %} `string`<br>The version number of the model. This represents the major version (`1.0` or `1.5`)<br>{% hr /%}<br>**displayName**: `string`<br>The human-readable name of the model. E.g. "Gemini 1.5 Flash". The name can be up to 128 characters long and can consist of any UTF-8 characters.<br>{% hr /%}<br>**description**: `string`<br>A short description of the model.<br>{% hr /%}<br>**inputTokenLimit**: `integer`<br>Maximum number of input tokens allowed for this model.<br>{% hr /%}<br>**outputTokenLimit**: `integer`<br>Maximum number of output tokens available for this model.<br>{% hr /%}<br>**supportedGenerationMethods**: `string array`<br>The model's supported generation methods. The corresponding API method names are defined as Pascal case strings, such as `generateMessage` and `generateContent`.<br>{% hr /%}<br>**temperature**: `number`<br>Controls the randomness of the output. Values can range over `[0.0,max_temperature]`, inclusive. A higher value will produce responses that are more varied, while a value closer to `0.0` will typically result in less surprising responses from the model. This value specifies default to be used by the backend while making the call to the model.<br>{% hr /%}<br>**maxTemperature**: `number`<br>The maximum temperature this model can use.<br>{% hr /%}<br>**topP**: `number`<br>For [Nucleus sampling](/docs/prompting-strategies#model-parameters). Nucleus sampling considers the smallest set of tokens whose probability sum is at least `top_p`. This value specifies default to be used by the backend while making the call to the model.<br>{% hr /%}<br>**topK**: `integer`<br>For Top-k sampling. Top-k sampling considers the set of `top_k` most probable tokens. This value specifies default to be used by the backend while making the call to the model. If empty, indicates the model doesn't use top-k sampling, and `top_k` isn't allowed as a generation parameter.<br>{% hr /%}<br>**thinking**: `boolean`<br>Whether the model supports thinking.<br>{% /section %} |

#### 来源 / google-openai-compatibility

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：```python | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：then $14 per 1,000 requests (subject to a [daily cap](/docs/pricing#pricing-for-tools) of 1,500 requests per day). | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-tools

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：[Gemini Embedding 2](/docs/pricing#gemini-embedding-2) rates. | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |

#### 来源 / google-url-context

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：workflows. | 差异片段（新增；相同内容已省略）：&gt; - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-08T08:59:50.985Z | 200 | `sha256:a65b1bbad80aa0910324c4fd167d008a552776441e9fd3a4e7640af144f7f7fd` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-08T08:59:50.989Z | 200 | `sha256:f1ce102be8251b9f5f29d080c554220a3a8ed19eb2c828233a07d55bd302c739` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-08T08:59:51.336Z | 200 | `sha256:9efb7213f63a02378f58945817a2e283cc785e3cd0eeaf8af2ad39f7b8e7c570` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-08T08:59:51.103Z | 200 | `sha256:eab9725f222b7d90ac06c4d0056474fd0fd0b79727f56b664e8b5164d3e6abfe` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-08T08:59:51.694Z | 200 | `sha256:d0f5187d78f9b5c696dfe7ca7bfca626d18d971f7482c8e83dd74974b80ee248` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-08T08:59:51.465Z | 200 | `sha256:042d9b91e52a9e8d221c9556bc5d59a05e59f69dca9b5b30b9902163c7e79554` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-08T08:59:57.743Z | 200 | `sha256:d9c82e870f97e2177b85e1157a82efd1d871e2f8a575203b9d64082d38ebb094` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-08T08:59:51.827Z | 200 | `sha256:e6044a8466e8d3ec140acb104c78dc41846fea15006246f7ce6229edde142cca` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-08T08:59:58.143Z | 200 | `sha256:798b04b7ea2c52ccdcdd7332e00a74eee9d68a8b02078fece5d3f2b8478e35c0` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-08T08:59:58.130Z | 200 | `sha256:59b19a5ba2045c701bbdbe5cbbdc8c5aee8519deca80e581e92104377626ea09` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-08T08:59:58.602Z | 200 | `sha256:9b6f6e3fa65b40a54448910d35dfed1d4f402e38616fc403b19820538fcc099a` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-08T08:59:58.424Z | 200 | `sha256:ca3d84719ecaeb5e5b48b225f010b579774c821c1e7ad9b6485d13ec1c07b697` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-08T08:59:58.722Z | 200 | `sha256:962c950c19ad7771b42571e884f6fb0d9f11922dd9ee5413fc9afca2a3ea4142` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-08T08:59:58.877Z | 200 | `sha256:98b736d39f01a39f7ca31e07d1122a6f725d03f0973d21ab4eccff7c00fcf76d` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-08T08:59:59.006Z | 200 | `sha256:54c2cd87f4193aace4401b0d0c19d216047fc5fe09e9f63bb7018f94b7c85d4f` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-08T08:59:59.152Z | 200 | `sha256:1350bc1ae9acbfae5aaabe90ebe02b2fce1541235e3336c953e370a2e2cfee44` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-08T08:59:59.278Z | 200 | `sha256:0117b1b5e8259533fbdb544dea65e222db1485016958bd9505bc4832150b5ad0` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：207 条
- 已生成 Offering：0 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- models.list 需要 API Key 且按项目/API 权限列出账号可见模型；不使用凭证调用。
- Gemini Developer API 与 Vertex AI Model Garden 是不同服务与授权面；只采集已登记的 Gemini Developer API 来源。
- 模型指南、定价页与模型清单接口覆盖范围不同；价格页提及不能证明当前供应，API 行为示例不能证明逐模型能力。
- Batch 是请求处理模式与折扣，不是订阅 Plan，也不单独构成模型 Offering。
