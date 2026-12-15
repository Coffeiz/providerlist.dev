# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-15T17:37:23.670Z |
| 前一候选指纹 | `sha256:9f90d1dc0296d0044a044c71837473cee593719ddba09e59397732fd6ec18c4a` |
| 本次候选指纹 | `sha256:d19469894f002707bb35ed4f9db96f1625b458bf0c0735b23fa2bc2c8989d3e6` |
| 来源快照 | 18 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 13 项，更新 30 项，缺席待核实 1 项。

## 字段变化

### 文档观察

#### 来源 / meta-image-schemas

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| api mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：file_id string No The ID of a file uploaded with POST /v1/files . |
| capability mentions | 更新 | 差异项（删除 13 项）<details><summary>展开完整差异</summary><ul><li>image string (binary) No Image to edit. PNG format.</li><li>n integer No Number of edited images to generate. Range: 1-10. Defaults to 1. (minimum: 1, maximum: 10, default: 1)</li><li>size string No Requested image shape as width x height (e.g., '1024x1024'). The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied.</li><li>partial_images integer No Number of partial images to generate during streaming. Range: 0-3. Accepted but ignored. (minimum: 0, maximum: 3, default: 0)</li><li>prompt string Yes Text description of the images to generate.</li><li>n integer No Number of images to generate. Range: 1-10. Defaults to 1. (minimum: 1, maximum: 10, default: 1)</li><li>size string No Requested image shape as width x height (e.g., '1024x1024'). The value is converted into an aspect ratio only; the image is produced at the generator's own fixed output resolution, so the returned pixel dimensions stay constant regardless of the numbers supplied — only the aspect ratio changes.</li><li>output_format string No Requested file type for the generated images. One of png , jpeg , or webp . Defaults to webp when omitted; any other value is rejected.</li><li>user string No A stable end-user identifier that helps detect and mitigate abuse. Use it on the images endpoints; on the Responses and Chat Completions endpoints, use safety_identifier instead.</li><li>images array of ImageInputItem Yes Images to edit. (minItems: 1)</li><li>output_format string No Requested file type for the edited images. One of png , jpeg , or webp . Defaults to webp when omitted; any other value is rejected.</li><li>size string No Requested image shape as width x height. The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied.</li><li>image_url string No Image URL.</li></ul></details> | 差异项（新增 13 项）<details><summary>展开完整差异</summary><ul><li>image string (binary) No Image to edit. Send up to 10 images as repeated image fields or as image[0] , image[1] , and so on, but not both. Supported formats are JPEG, PNG, GIF, WebP and ICO, each up to 50,000,000 bytes, and a declared content type must match the file. Otherwise the request returns 400 naming the field.</li><li>n integer No Number of edited images to generate, from 1 to 10. Defaults to 1. A value outside that range returns 400 naming n . (minimum: 1, maximum: 10, default: 1)</li><li>size string No Requested image size as width x height in pixels (for example, '1024x1024'), or 'auto'. Some models render this exact size, and return a 400 error with a suggested size when the size is not valid for the model. Other models use only the aspect ratio and render at their own resolution. The response size gives the rendered size.</li><li>moderation string No Moderation level for the safety checks. One of auto or low . Enabled per model, and not enabled on muse-image-1.0 : on a model where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 .</li><li>prompt string Yes Text description of the images to generate. A prompt that is empty or only whitespace returns 400 naming prompt .</li><li>n integer No Number of images to generate, from 1 to 10. Defaults to 1. A value outside that range returns 400 naming n . (minimum: 1, maximum: 10, default: 1)</li><li>output_format string No Requested file type for the generated images. One of png , jpeg (or jpg ), or webp , in any case. Defaults to webp . Any other value returns 400 naming output_format .</li><li>images array of ImageInputItem Yes Images to edit, from 1 to 10, in order. Each item gives exactly one of image_url or file_id . Supported formats are JPEG, PNG, GIF, WebP and ICO, each up to 50,000,000 bytes. More than 10 images, an item with both or neither field, an unsupported format, or a larger file returns 400 naming the item. (minItems: 1)</li><li>output_format string No Requested file type for the edited images. One of png , jpeg (or jpg ), or webp , in any case. Defaults to webp . Any other value returns 400 naming output_format .</li><li>size string No Rendered size of this image as width x height in pixels (for example, '1024x1024'). Absent if the size is not known.</li><li>size string No Size of the partial image as width x height in pixels. Absent if the size is not known.</li><li>image_url string No An http(s) URL or a base64 data: URL of the image.</li><li>size string No Rendered size of the images as width x height in pixels (for example, '1536x1024'). Absent if the images have different sizes, or if the size is not known, for example with response_format: url .</li></ul></details> |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：muse-image-1.0 |
| tables › 记录 Create Image Edit Request › rows › 记录 image | 更新 | 差异项（删除；相同内容已省略）：Image to edit. PNG format. | 差异项（新增；相同内容已省略）：Image to edit. Send up to 10 images as repeated image fields or as image[0] , image[1] , and so on, but not both. Supported formats are JPEG, PNG, GIF, WebP and ICO, each up to 50,000,000 bytes, and a declared content type must match the file. Otherwise the request returns 400 naming the field. |
| tables › 记录 Create Image Edit Request › rows › 记录 moderation | 更新 | 差异项（删除；相同内容已省略）：Moderation level for the safety pipeline. One of auto or low . Enabled per model: on models where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 . | 差异项（新增；相同内容已省略）：Moderation level for the safety checks. One of auto or low . Enabled per model, and not enabled on muse-image-1.0 : on a model where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 . |
| tables › 记录 Create Image Edit Request › rows › 记录 n | 更新 | 差异项（删除；相同内容已省略）：Number of edited images to generate. Range: 1-10. Defaults to 1. (minimum: 1, maximum: 10, default: 1) | 差异项（新增；相同内容已省略）：Number of edited images to generate, from 1 to 10. Defaults to 1. A value outside that range returns 400 naming n . (minimum: 1, maximum: 10, default: 1) |
| tables › 记录 Create Image Edit Request › rows › 记录 partial_images | 缺席待核实 | • partial_images<br>• integer<br>• No<br>• Number of partial images to generate during streaming. Range: 0-3. Accepted but ignored. (minimum: 0, maximum: 3, default: 0) | 未记录 |
| tables › 记录 Create Image Edit Request › rows › 记录 prompt | 更新 | 差异项（删除；相同内容已省略）：Text description of the edits to apply. | 差异项（新增；相同内容已省略）：Text description of the edits to apply. A prompt that is empty or only whitespace returns 400 naming prompt . |
| tables › 记录 Create Image Edit Request › rows › 记录 safety_identifier | 新增 | 未记录 | • safety_identifier<br>• string<br>• No<br>• A stable identifier that helps detect users who may be violating usage policies. Use a string that uniquely identifies each user, up to 64 characters; hash a username or email so you do not send identifying information. (maxLength: 64) |
| tables › 记录 Create Image Edit Request › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height (e.g., '1024x1024'). The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied. | 差异项（新增；相同内容已省略）：Requested image size as width x height in pixels (for example, '1024x1024'), or 'auto'. Some models render this exact size, and return a 400 error with a suggested size when the size is not valid for the model. Other models use only the aspect ratio and render at their own resolution. The response size gives the rendered size. |
| tables › 记录 Create Image Edit Request › rows › 记录 user | 新增 | 未记录 | • user<br>• string<br>• No<br>• Deprecated: use safety_identifier instead. This parameter remains accepted for backward compatibility and is used when safety_identifier is omitted, null, or empty. |
| tables › 记录 Create Image Request › rows › 记录 moderation | 更新 | 差异项（删除；相同内容已省略）：Moderation level for the safety pipeline. One of auto or low . Enabled per model: on models where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 . | 差异项（新增；相同内容已省略）：Moderation level for the safety checks. One of auto or low . Enabled per model, and not enabled on muse-image-1.0 : on a model where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 . |
| tables › 记录 Create Image Request › rows › 记录 n | 更新 | 差异项（删除；相同内容已省略）：Number of images to generate. Range: 1-10. Defaults to 1. (minimum: 1, maximum: 10, default: 1) | 差异项（新增；相同内容已省略）：Number of images to generate, from 1 to 10. Defaults to 1. A value outside that range returns 400 naming n . (minimum: 1, maximum: 10, default: 1) |
| tables › 记录 Create Image Request › rows › 记录 output_format | 更新 | 差异项（删除；相同内容已省略）：Requested file type for the generated images. One of png , jpeg , or webp . Defaults to webp when omitted; any other value is rejected. | 差异项（新增；相同内容已省略）：Requested file type for the generated images. One of png , jpeg (or jpg ), or webp , in any case. Defaults to webp . Any other value returns 400 naming output_format . |
| tables › 记录 Create Image Request › rows › 记录 prompt | 更新 | 差异项（删除；相同内容已省略）：Text description of the images to generate. | 差异项（新增；相同内容已省略）：Text description of the images to generate. A prompt that is empty or only whitespace returns 400 naming prompt . |
| tables › 记录 Create Image Request › rows › 记录 safety_identifier | 新增 | 未记录 | • safety_identifier<br>• string<br>• No<br>• A stable identifier that helps detect users who may be violating usage policies. Use a string that uniquely identifies each user, up to 64 characters; hash a username or email so you do not send identifying information. (maxLength: 64) |
| tables › 记录 Create Image Request › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height (e.g., '1024x1024'). The value is converted into an aspect ratio only; the image is produced at the generator's own fixed output resolution, so the returned pixel dimensions stay constant regardless of the numbers supplied — only the aspect ratio changes. | 差异项（新增；相同内容已省略）：Requested image size as width x height in pixels (for example, '1024x1024'), or 'auto'. Some models render this exact size, and return a 400 error with a suggested size when the size is not valid for the model. Other models use only the aspect ratio and render at their own resolution. The response size gives the rendered size. |
| tables › 记录 Create Image Request › rows › 记录 user | 更新 | 差异项（删除；相同内容已省略）：A stable end-user identifier that helps detect and mitigate abuse. Use it on the images endpoints; on the Responses and Chat Completions endpoints, use safety_identifier instead. | 差异项（新增；相同内容已省略）：Deprecated: use safety_identifier instead. This parameter remains accepted for backward compatibility and is used when safety_identifier is omitted, null, or empty. |
| tables › 记录 Edit Image Body Json Param › rows › 记录 images | 更新 | 差异项（删除；相同内容已省略）：Images to edit. (minItems: 1) | 差异项（新增；相同内容已省略）：Images to edit, from 1 to 10, in order. Each item gives exactly one of image_url or file_id . Supported formats are JPEG, PNG, GIF, WebP and ICO, each up to 50,000,000 bytes. More than 10 images, an item with both or neither field, an unsupported format, or a larger file returns 400 naming the item. (minItems: 1) |
| tables › 记录 Edit Image Body Json Param › rows › 记录 moderation | 更新 | 差异项（删除；相同内容已省略）：Moderation level for the safety pipeline. One of auto or low . Enabled per model: on models where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 . | 差异项（新增；相同内容已省略）：Moderation level for the safety checks. One of auto or low . Enabled per model, and not enabled on muse-image-1.0 : on a model where it is not enabled, any moderation value returns 400 ( code: unsupported_parameter , param: moderation ); omitting moderation is always valid. On enabled models, unknown or empty values return 400 . |
| tables › 记录 Edit Image Body Json Param › rows › 记录 n | 更新 | 差异项（删除；相同内容已省略）：Number of edited images to generate. Range: 1-10. Defaults to 1. (minimum: 1, maximum: 10, default: 1) | 差异项（新增；相同内容已省略）：Number of edited images to generate, from 1 to 10. Defaults to 1. A value outside that range returns 400 naming n . (minimum: 1, maximum: 10, default: 1) |
| tables › 记录 Edit Image Body Json Param › rows › 记录 output_format | 更新 | 差异项（删除；相同内容已省略）：Requested file type for the edited images. One of png , jpeg , or webp . Defaults to webp when omitted; any other value is rejected. | 差异项（新增；相同内容已省略）：Requested file type for the edited images. One of png , jpeg (or jpg ), or webp , in any case. Defaults to webp . Any other value returns 400 naming output_format . |
| tables › 记录 Edit Image Body Json Param › rows › 记录 prompt | 更新 | 差异项（删除；相同内容已省略）：Text description of the edits to apply. | 差异项（新增；相同内容已省略）：Text description of the edits to apply. A prompt that is empty or only whitespace returns 400 naming prompt . |
| tables › 记录 Edit Image Body Json Param › rows › 记录 safety_identifier | 新增 | 未记录 | • safety_identifier<br>• string<br>• No<br>• A stable identifier that helps detect users who may be violating usage policies. Use a string that uniquely identifies each user, up to 64 characters; hash a username or email so you do not send identifying information. (maxLength: 64) |
| tables › 记录 Edit Image Body Json Param › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height (e.g., '1024x1024'). The value is converted into an aspect ratio only; the image is produced at the generator's own fixed output resolution, so the returned pixel dimensions stay constant regardless of the numbers supplied — only the aspect ratio changes. | 差异项（新增；相同内容已省略）：Requested image size as width x height in pixels (for example, '1024x1024'), or 'auto'. Some models render this exact size, and return a 400 error with a suggested size when the size is not valid for the model. Other models use only the aspect ratio and render at their own resolution. The response size gives the rendered size. |
| tables › 记录 Edit Image Body Json Param › rows › 记录 user | 更新 | 差异项（删除；相同内容已省略）：A stable end-user identifier that helps detect and mitigate abuse. Use it on the images endpoints; on the Responses and Chat Completions endpoints, use safety_identifier instead. | 差异项（新增；相同内容已省略）：Deprecated: use safety_identifier instead. This parameter remains accepted for backward compatibility and is used when safety_identifier is omitted, null, or empty. |
| tables › 记录 Image Edit Completed Event › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height. The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied. | 差异项（新增；相同内容已省略）：Rendered size of this image as width x height in pixels (for example, '1024x1024'). Absent if the size is not known. |
| tables › 记录 Image Edit Partial Image Event › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height. The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied. | 差异项（新增；相同内容已省略）：Size of the partial image as width x height in pixels. Absent if the size is not known. |
| tables › 记录 Image Gen Completed Event › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height. The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied. | 差异项（新增；相同内容已省略）：Rendered size of this image as width x height in pixels (for example, '1024x1024'). Absent if the size is not known. |
| tables › 记录 Image Gen Partial Image Event › rows › 记录 size | 更新 | 差异项（删除；相同内容已省略）：Requested image shape as width x height. The values set the aspect ratio; the image is produced at the generator's own resolution, so the returned pixel dimensions will not necessarily match the numbers supplied. | 差异项（新增；相同内容已省略）：Size of the partial image as width x height in pixels. Absent if the size is not known. |
| tables › 记录 Image Input Item › rows › 记录 file_id | 更新 | 差异项（删除；相同内容已省略）：File ID. | 差异项（新增；相同内容已省略）：The ID of a file uploaded with POST /v1/files . |
| tables › 记录 Image Input Item › rows › 记录 image_url | 更新 | 差异项（删除；相同内容已省略）：Image URL. | 差异项（新增；相同内容已省略）：An http(s) URL or a base64 data: URL of the image. |
| tables › 记录 Images Response › rows › 记录 size | 新增 | 未记录 | • size<br>• string<br>• No<br>• Rendered size of the images as width x height in pixels (for example, '1536x1024'). Absent if the images have different sizes, or if the size is not known, for example with response_format: url . |

#### 来源 / meta-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：On December 16, 2026, at 8am PT, the Contributor-mode variants of Muse Spark, muse-spark-1.3-contributor and muse-spark-1.2-contributor , will be removed from Model API and Muse Code pay-as-you-go, and requests to them will fail. Before then, change the model ID to muse-spark-1.3 or muse-spark-1.2 , which run in Standard mode at Standard mode prices. For a lower-cost model, try Muse Ember 1.1 and compare its rates . Contributor mode on a Muse Code subscription isn't affected by this change. |

#### 来源 / meta-voice-transcribe-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：HTTP 400 — The audio is not a supported WAV file, the audio exceeds 10 minutes, or the body is not multipart/form-data . | 差异项（新增；相同内容已省略）：HTTP 400 — The audio is not a supported WAV or Ogg Opus file, the audio exceeds 10 minutes, or the body is not multipart/form-data . |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：HTTP 429 — The caller reached its concurrency or hourly session limit, or a subscription account used up its usage limit. Retry with exponential backoff. |

### 市场 / global

#### Model / muse-image-1.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 muse-image-1.0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 muse-image-1.0 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / muse-spark-1.3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 muse-spark-1.3 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 muse-spark-1.3 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / muse-voice-transcribe-1.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 muse-voice-transcribe-1.0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 muse-voice-transcribe-1.0 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / muse-wonder-1.0

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 muse-wonder-1.0 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 muse-wonder-1.0 › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-15T17:37:17.748Z | 200 | `sha256:86806df7fbabbd1a7eaa641599af7dadff63cdaf4145dc76d367212caf6cbbb9` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-15T17:37:17.832Z | 200 | `sha256:644bc844649e1adfa802962eeabb1d2db8efcf42b57a7b8b318712a4d8d626c2` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-15T17:37:18.390Z | 200 | `sha256:604fc1a8d425d8446cf008b78907c12fae45518d502ef4c56f59da0e82702bd0` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-15T17:37:18.682Z | 200 | `sha256:6f653337ad9a798493c11e130dd5dfdaef249ddf4d5bdd07858fe3a7ec6b316b` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-15T17:37:19.060Z | 200 | `sha256:6b0351e12236ad659a81361fcde5c3f5438949dac29b2df315218134b0fd121f` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-15T17:37:19.539Z | 200 | `sha256:1ddcbf7d4a57ea36e1f76120a914aae6cc86f5dcf665a459b140529cfc4e84ec` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-15T17:37:20.837Z | 200 | `sha256:9483f88f3d11338d71952d2da7b1b37e22093dde69f1d470651a3231437c7443` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-15T17:37:19.860Z | 200 | `sha256:02321187fbdb0ef0813b253975d65df342e8fdc3d0f62044057649f8920c7f49` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-15T17:37:21.434Z | 200 | `sha256:173c1decd0ec1b4b3260bf79fb060e2bdc7c8a083fcce45c2eb428f69b15f2ff` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-15T17:37:21.324Z | 200 | `sha256:ae61cd7a61305625937006e412f218b9a8d7f4e0638d1319846a3aec47d46163` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-15T17:37:21.957Z | 200 | `sha256:c1cd56f2fd5b6399bb3bd59f41e1bfcb2252b476af783c161bcd839891c10fd1` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-15T17:37:21.831Z | 200 | `sha256:8d2036dc77cb781a78c2160453366491d8e0c8dec980cc2c00b027b47da661f5` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-15T17:37:22.416Z | 200 | `sha256:d35dd82e27cd8a5111e3e4383d95ffa7f87f20b4fd914a8a0c4422f533e4e4dc` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-15T17:37:22.381Z | 200 | `sha256:5650b8d42a5adb44e04a337ede8ac02d2be3bd8a3429322657089e6543a4b353` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-15T17:37:23.029Z | 200 | `sha256:f38f72b8738b2856e733bc2dc577b4696e6452647d04af26a78980257d4222c3` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-15T17:37:23.044Z | 200 | `sha256:fcf6d4e3b5c19c1aaf3ae990e57ac0da685a46e6196d294f2c9a8b0936d65336` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-15T17:37:23.492Z | 200 | `sha256:eb2f2073a48ff5c1fd435a5a1d13b6f705165024f24faba435f8bdd6ba86c1b0` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-15T17:37:23.670Z | 200 | `sha256:4bb3c0effc439132f765b61398b821bc46967bf5327a0bcb44fa355c3eb649cd` |

## meta 专属证据与核对说明

### Meta Model API 官方通用资料采集候选

- 来源快照：18 份
- 文档观察：18 份；模型 ID 提及：550 条
- 已生成 Offering：6 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- 官方通用 Models 页面区分 Model API、Muse Code 与开放权重范围；团队实时授权目录由需 Key 的 models.list 返回，本采集器不请求该接口。
- Muse Code 订阅与 Model API 按量计费是不同计划；订阅页的权益不等于公开 API 按量价格，计划价格/地区资格需独立核验。
- Llama/Muse Spark Open 开放权重模型不是 Meta 托管推理 API；第三方托管商的 API、路线与价格不归入 Meta Model API。
- 对消费数据的使用选项可能造成同一系列不同 Offering/费率，需要保留差异，不能按名称去重合并。
- 公开通用页面未逐项披露全部 API 路由、能力参数和逐模型限制；需从通用参考逐字段补充，不能用专属页面补洞。
- Llama、Muse Spark Open、Muse Glimmer 等自托管开放权重及第三方托管服务不作为 Meta Model API 当前供应。
