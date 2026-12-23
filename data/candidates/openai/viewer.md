# openai 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `openai` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-23T04:00:23.989Z |
| 前一候选指纹 | `sha256:a850be99900fa1f9b3b21d523adcdc3fd9260ab296e1273f3408800f1d9fcc45` |
| 本次候选指纹 | `sha256:4a8258b036d7c0ca673e3dc7abeaebee5ea864ea1fd1305b0d661cfc364797f2` |
| 来源快照 | 11 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 73 项，更新 5 项，缺席待核实 3 项。

## 字段变化

### 文档观察

#### 来源 / openai-code-interpreter

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| tables › 记录  › rows › 记录 [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) Supported [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) Not supported [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md) | 新增 | 未记录 | • [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) Supported [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) Not supported [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md)<br>• 100 RPM per org<br>• [Pricing](https://developers.openai.com/api/docs/pricing.md#built-in-tools) [ZDR and data residency](https://developers.openai.com/api/docs/guides/your-data.md) |
| tables › 记录  › rows › 记录 [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md) | 缺席待核实 | • [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md)<br>• 100 RPM per org<br>• [Pricing](https://developers.openai.com/api/docs/pricing.md#built-in-tools) [ZDR and data residency](https://developers.openai.com/api/docs/guides/your-data.md) | 未记录 |

#### 来源 / openai-file-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| tables › 记录  › rows › 记录 [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) Supported [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) Not supported [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md) | 新增 | 未记录 | • [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) Supported [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) Not supported [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md)<br>• **Build** 500 RPM **Launch and Grow** 1000 RPM<br>• [Pricing](https://developers.openai.com/api/docs/pricing.md#built-in-tools) [ZDR and data residency](https://developers.openai.com/api/docs/guides/your-data.md) |
| tables › 记录  › rows › 记录 [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md) | 缺席待核实 | • [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md)<br>• **Build** 500 RPM **Launch and Grow** 1000 RPM<br>• [Pricing](https://developers.openai.com/api/docs/pricing.md#built-in-tools) [ZDR and data residency](https://developers.openai.com/api/docs/guides/your-data.md) | 未记录 |

#### 来源 / openai-image-generation

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：gpt-5 | 差异项（新增；相同内容已省略）：无 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增 13 项）<details><summary>展开完整差异</summary><ul><li>&#124; GPT-Image-2 &#124; low &#124; 196 tokens · $0.00588 &#124; 158 tokens · $0.00474 &#124;</li><li>&#124; GPT-Image-2 &#124; medium &#124; 1,756 tokens · $0.05268 &#124; 1,372 tokens · $0.04116 &#124;</li><li>&#124; GPT-Image-2 &#124; high &#124; 7,024 tokens · $0.21072 &#124; 5,488 tokens · $0.16464 &#124;</li><li>&#124; GPT-Image-2.5 &#124; low &#124; 196 tokens · $0.00588 &#124; 158 tokens · $0.00474 &#124;</li><li>&#124; GPT-Image-2.5 &#124; medium &#124; 439 tokens · $0.01317 &#124; 343 tokens · $0.01029 &#124;</li><li>&#124; GPT-Image-2.5 &#124; high &#124; 1,756 tokens · $0.05268 &#124; 1,372 tokens · $0.04116 &#124;</li><li>&#124; GPT-Image-2.5 &#124; xhigh &#124; 3,122 tokens · $0.09366 &#124; 2,459 tokens · $0.07377 &#124;</li><li>&#124; GPT-Image-2.5 &#124; max &#124; 7,024 tokens · $0.21072 &#124; 5,488 tokens · $0.16464 &#124;</li><li>&#124; GPT-Image-2.6 &#124; low &#124; 824 tokens · $0.02472 &#124; 664 tokens · $0.01992 &#124;</li><li>&#124; GPT-Image-2.6 &#124; medium &#124; 1,449 tokens · $0.04347 &#124; 1,132 tokens · $0.03396 &#124;</li><li>&#124; GPT-Image-2.6 &#124; high &#124; 1,756 tokens · $0.05268 &#124; 1,372 tokens · $0.04116 &#124;</li><li>&#124; GPT-Image-2.6 &#124; xhigh &#124; 3,122 tokens · $0.09366 &#124; 2,459 tokens · $0.07377 &#124;</li><li>&#124; GPT-Image-2.6 &#124; max &#124; 7,024 tokens · $0.21072 &#124; 5,488 tokens · $0.16464 &#124;</li></ul></details> |
| tables | 更新 | 列表（8 项）<details><summary>展开完整内容</summary><ul><li>heading：Result<br>headers：• Partial 1<br>• Partial 2<br>• Final image<br>rows：• • 空字符串<br>• 空字符串<br>• 空字符串</li><li>heading：Save the image to a file<br>headers：• Image<br>• Mask<br>• Output<br>rows：• • 空字符串<br>• 空字符串<br>• 空字符串</li><li>heading：Size and quality options<br>headers：• Setting<br>• Options<br>rows：• • Recommended sizes<br>• `1024x1024` (square), `1536x1024` (landscape), `1024x1536` (portrait)<br>• • Quality<br>• `low`, `medium`, `high`, `xhigh`, `max`, `auto`</li><li>heading：Generate animated GIF output<br>headers：• Field<br>• Values<br>• Default<br>rows：• • `frame_count`<br>• 2–16 frames<br>• 9<br>• • `frame_duration_ms`<br>• 20–2000 milliseconds per frame, rounded to 10 ms<br>• 200<br>• • `size`<br>• `auto`, or `WIDTHxHEIGHT` with positive dimensions that are multiples of 16<br>• `auto`</li><li>heading：Models prior to `gpt-image-2`<br>headers：• Quality<br>• Square (1024×1024)<br>• Portrait (1024×1536)<br>• Landscape (1536×1024)<br>rows：• • Low<br>• 272 tokens<br>• 408 tokens<br>• 400 tokens<br>• • Medium<br>• 1056 tokens<br>• 1584 tokens<br>• 1568 tokens<br>• • High<br>• 4160 tokens<br>• 6240 tokens<br>• 6208 tokens</li><li>heading：空字符串<br>headers：• "Generate an image of gray tabby cat hugging an otter with an orange scarf"<br>• 空字符串<br>rows：• • "Now make it look realistic"<br>• 空字符串</li><li>heading：空字符串<br>headers：• Popular sizes<br>• `1024x1024` (square) `1536x1024` (landscape) `1024x1536` (portrait) `2048x2048` (2K square) `2048x1152` (2K landscape) `3840x2160` (4K landscape) `2160x3840` (4K portrait) `auto` (default)<br>rows：• • Size constraints<br>• Maximum edge length must be less than or equal to `3840px` Both edges must be multiples of `16px` Long edge to short edge ratio must not exceed `3:1` Total pixels must be at least `655,360` and no more than `8,294,400`<br>• • Quality options<br>• `low` `medium` `high` `auto` (default)</li><li>heading：空字符串<br>headers：• Model<br>• Quality<br>• 1024 × 1024<br>• 1024 × 1536<br>• 1536 × 1024<br>rows：• • GPT-Image-2 Additional sizes available<br>• Low<br>• $0.006<br>• $0.005<br>• $0.005<br>• • Medium<br>• $0.053<br>• $0.041<br>• $0.041<br>• • High<br>• $0.211<br>• $0.165<br>• $0.165<br>• • GPT Image 1<br>• Low<br>• $0.011<br>• $0.016<br>• $0.016<br>• • Medium<br>• $0.042<br>• $0.063<br>• $0.063<br>• • High<br>• $0.167<br>• $0.25<br>• $0.25</li></ul></details> | 列表（9 项）<details><summary>展开完整内容</summary><ul><li>heading：Result<br>headers：• Partial 1<br>• Partial 2<br>• Final image<br>rows：• • 空字符串<br>• 空字符串<br>• 空字符串</li><li>heading：Save the image to a file<br>headers：• Image<br>• Mask<br>• Output<br>rows：• • 空字符串<br>• 空字符串<br>• 空字符串</li><li>heading：Size and quality options<br>headers：• Setting<br>• Options<br>rows：• • Recommended sizes<br>• `1024x1024` (square), `1536x1024` (landscape), `1024x1536` (portrait)<br>• • Quality<br>• `low`, `medium`, `high`, `xhigh`, `max`, `auto`</li><li>heading：Generate animated GIF output<br>headers：• Field<br>• Values<br>• Default<br>rows：• • `frame_count`<br>• 2–16 frames<br>• 9<br>• • `frame_duration_ms`<br>• 20–2000 milliseconds per frame, rounded to 10 ms<br>• 200<br>• • `size`<br>• `auto`, or `WIDTHxHEIGHT` with positive dimensions that are multiples of 16<br>• `auto`</li><li>heading：Calculating costs<br>headers：• Model family<br>• Quality<br>• 1024 × 1024<br>• 1536 × 1024 or 1024 × 1536<br>rows：列表（13 项）<details><summary>展开完整内容</summary><ul><li>• GPT-Image-2<br>• low<br>• 196 tokens · $0.00588<br>• 158 tokens · $0.00474</li><li>• GPT-Image-2<br>• medium<br>• 1,756 tokens · $0.05268<br>• 1,372 tokens · $0.04116</li><li>• GPT-Image-2<br>• high<br>• 7,024 tokens · $0.21072<br>• 5,488 tokens · $0.16464</li><li>• GPT-Image-2.5<br>• low<br>• 196 tokens · $0.00588<br>• 158 tokens · $0.00474</li><li>• GPT-Image-2.5<br>• medium<br>• 439 tokens · $0.01317<br>• 343 tokens · $0.01029</li><li>• GPT-Image-2.5<br>• high<br>• 1,756 tokens · $0.05268<br>• 1,372 tokens · $0.04116</li><li>• GPT-Image-2.5<br>• xhigh<br>• 3,122 tokens · $0.09366<br>• 2,459 tokens · $0.07377</li><li>• GPT-Image-2.5<br>• max<br>• 7,024 tokens · $0.21072<br>• 5,488 tokens · $0.16464</li><li>• GPT-Image-2.6<br>• low<br>• 824 tokens · $0.02472<br>• 664 tokens · $0.01992</li><li>• GPT-Image-2.6<br>• medium<br>• 1,449 tokens · $0.04347<br>• 1,132 tokens · $0.03396</li><li>• GPT-Image-2.6<br>• high<br>• 1,756 tokens · $0.05268<br>• 1,372 tokens · $0.04116</li><li>• GPT-Image-2.6<br>• xhigh<br>• 3,122 tokens · $0.09366<br>• 2,459 tokens · $0.07377</li><li>• GPT-Image-2.6<br>• max<br>• 7,024 tokens · $0.21072<br>• 5,488 tokens · $0.16464</li></ul></details></li><li>heading：Models prior to `gpt-image-2`<br>headers：• Quality<br>• Square (1024×1024)<br>• Portrait (1024×1536)<br>• Landscape (1536×1024)<br>rows：• • Low<br>• 272 tokens<br>• 408 tokens<br>• 400 tokens<br>• • Medium<br>• 1056 tokens<br>• 1584 tokens<br>• 1568 tokens<br>• • High<br>• 4160 tokens<br>• 6240 tokens<br>• 6208 tokens</li><li>heading：空字符串<br>headers：• "Generate an image of gray tabby cat hugging an otter with an orange scarf"<br>• 空字符串<br>rows：• • "Now make it look realistic"<br>• 空字符串</li><li>heading：空字符串<br>headers：• Popular sizes<br>• `1024x1024` (square) `1536x1024` (landscape) `1024x1536` (portrait) `2048x2048` (2K square) `2048x1152` (2K landscape) `3840x2160` (4K landscape) `2160x3840` (4K portrait) `auto` (default)<br>rows：• • Size constraints<br>• Maximum edge length must be less than or equal to `3840px` Both edges must be multiples of `16px` Long edge to short edge ratio must not exceed `3:1` Total pixels must be at least `655,360` and no more than `8,294,400`<br>• • Quality options<br>• `low` `medium` `high` `auto` (default)</li><li>heading：空字符串<br>headers：• Model<br>• Quality<br>• 1024 × 1024<br>• 1024 × 1536<br>• 1536 × 1024<br>rows：• • GPT-Image-2 Additional sizes available<br>• Low<br>• $0.006<br>• $0.005<br>• $0.005<br>• • Medium<br>• $0.053<br>• $0.041<br>• $0.041<br>• • High<br>• $0.211<br>• $0.165<br>• $0.165<br>• • GPT Image 1<br>• Low<br>• $0.011<br>• $0.016<br>• $0.016<br>• • Medium<br>• $0.042<br>• $0.063<br>• $0.063<br>• • High<br>• $0.167<br>• $0.25<br>• $0.25</li></ul></details> |

#### 来源 / openai-models-list-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：When pagination is enabled, the response includes `first_id`, `last_id`,<br>and `has_more`. When pagination is disabled, the full list is returned<br>with only `object` and `data`, and valid paging parameters are ignored.<br>- `first_id: optional string or null`<br>- `has_more: optional boolean`<br>- `last_id: optional string or null` | 差异片段（新增；相同内容已省略）：- `first_id: string or null`<br>- `has_more: boolean`<br>- `last_id: string or null` |

#### 来源 / openai-web-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&#124; `o4-mini` in Responses &#124; Migrate to a supported reasoning model with `web_search` &#124; [The model shut down on October 23, 2026](https://developers.openai.com/api/docs/deprecations.md#2026-04-22-legacy-gpt-model-snapshots) &#124;<br>&#124; `gpt-5` in Responses &#124; Migrate to `gpt-6.2-sol` with `web_search`. If `reasoning.effort` is `minimal`, set it to `low`. &#124; [Update parameters](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.2-astra.md#update-api-and-model-parameters) &#124; |
| tables › 记录  › rows › 记录 [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) Supported [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) Search models only [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md) | 新增 | 未记录 | • [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) Supported [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) Search models only [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md)<br>• Same as tiered rate limits for underlying [model](https://developers.openai.com/api/docs/models) used with the tool.<br>• [Pricing](https://developers.openai.com/api/docs/pricing.md#built-in-tools) [ZDR and data residency](https://developers.openai.com/api/docs/guides/your-data.md) |
| tables › 记录  › rows › 记录 [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md) | 缺席待核实 | • [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) [Chat Completions](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) [Assistants (retired)](https://developers.openai.com/api/docs/assistants/migration.md)<br>• Same as tiered rate limits for underlying [model](https://developers.openai.com/api/docs/models) used with the tool.<br>• [Pricing](https://developers.openai.com/api/docs/pricing.md#built-in-tools) [ZDR and data residency](https://developers.openai.com/api/docs/guides/your-data.md) | 未记录 |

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
| global | `openai-models` · OpenAI API 模型指南（含产品范围说明） | https://developers.openai.com/api/docs/models.md | 2026-12-23T04:00:23.403Z | 200 | `sha256:4e9e8bba22b758fd2dcea5983ecebf7592f79319e822d722c96904619fd175e1` |
| global | `openai-models-all` · OpenAI 通用完整模型目录与状态标签 | https://developers.openai.com/api/docs/models/all | 2026-12-23T04:00:23.441Z | 200 | `sha256:70e6a0506cd484345ebd230e69785cca20eee27efb1eae2c532a32e76406b971` |
| global | `openai-pricing` · OpenAI API 模型与功能定价 | https://developers.openai.com/api/docs/pricing.md | 2026-12-22T04:51:34.011Z | 200 | `sha256:6afeb283f6b6c552a91a5157be8b1c81dc9090d0f189e1f7ad8988fbf4917030` |
| global | `openai-models-list-api` · OpenAI Models API 清单端点说明（调用需账号 API Key） | https://developers.openai.com/api/reference/resources/models/methods/list | 2026-12-23T04:00:23.475Z | 200 | `sha256:1b3d5c13356afd298b2dc445ad898a44f8e7dacdec69db2c04b1c6d735dd6cdd` |
| global | `openai-responses-api` · OpenAI Responses API 通用端点文档 | https://developers.openai.com/api/docs/guides/text | 2026-12-19T03:05:17.521Z | 200 | `sha256:a14a8ae572a0062ff6296827f8bf593dd59a9065cc0da400fce6f5215eab1ca4` |
| global | `openai-web-search` · OpenAI Responses API Web Search 工具文档 | https://developers.openai.com/api/docs/guides/tools-web-search.md?api-mode=responses | 2026-12-23T04:00:23.659Z | 200 | `sha256:cd4f2e2957fef827eb3a7a1a821b9374ad6b65f76d96ca8538585a1b5a0d793c` |
| global | `openai-file-search` · OpenAI Responses API File Search 工具文档 | https://developers.openai.com/api/docs/guides/tools-file-search.md | 2026-12-23T04:00:23.736Z | 200 | `sha256:3edccacf5b17c0e5f59f08095c3133731d9c0896b3c2e09596f70ee493421c8e` |
| global | `openai-code-interpreter` · OpenAI Responses API Code Interpreter 输入与输出 | https://developers.openai.com/api/docs/guides/tools-code-interpreter | 2026-12-23T04:00:23.725Z | 200 | `sha256:59d027945106f5c7f47df297358a05d4160a24e745f92456ed54079c777c3b66` |
| global | `openai-image-generation` · OpenAI Responses API Image Generation 工具文档 | https://developers.openai.com/api/docs/guides/image-generation.md?generate-images-api=responses | 2026-12-23T04:00:23.798Z | 200 | `sha256:fc3aae9f5ef7e2c2c8518eb06733e26f15d5c98b9edcc9d24bb315e406fbe153` |
| global | `openai-audio-api` · OpenAI Audio API 通用能力与端点文档 | https://developers.openai.com/api/docs/guides/audio | 2026-12-12T12:58:25.849Z | 200 | `sha256:a68b0806cfc1a975f23177f47dffef2e3dd25a2a2a044dd058452facb9ce23ce` |
| global | `openai-chatgpt-pricing` · OpenAI ChatGPT 与 Codex 套餐定价 | https://learn.chatgpt.com/docs/pricing.md?site_locale=en | 2026-12-23T04:00:23.989Z | 200 | `sha256:1ed4caa2f76d9563b1d4b8f42f01bb621cbddbacfa4b44b69653100224d823f3` |

## openai 专属证据与核对说明

### OpenAI 官方通用资料采集候选

- 来源快照：11 份
- 文档观察：11 份；模型 ID 提及：307 条
- 已生成 Offering：111 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- GET /v1/models 返回认证账号可见范围，不调用需 Key 的真实接口。
- 公开模型文档混有 API、ChatGPT、预览/弃用与推荐模型范围；候选只记录文档 ID 提及，不能用它充当可调用全集。
- 模型目录和价格按精确 Provider 模型 ID 记录；规范模型规格由维护者手工维护。
