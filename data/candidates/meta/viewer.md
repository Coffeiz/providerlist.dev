# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-08T08:59:48.746Z |
| 前一候选指纹 | `sha256:c3da6f9619c406cdd1dfa9136e2c001042b24de17119c78ad20f73a72f38f346` |
| 本次候选指纹 | `sha256:c3da6f9619c406cdd1dfa9136e2c001042b24de17119c78ad20f73a72f38f346` |
| 来源快照 | 18 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 8 项，更新 0 项，缺席待核实 0 项。

## 字段变化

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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-08T08:59:44.488Z | 200 | `sha256:4fa148141397aa2d6e459f6a7cbe8800ff0ce040f81cdb99705b8ee55a21ce2a` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-08T08:59:44.312Z | 200 | `sha256:f371ad2831893346423051cabbde76e5ae4fc3ecc06e1afd47104aa18ca92159` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-08T08:59:44.885Z | 200 | `sha256:3f3e749d44f7eb838678748cbd5a318399f09b92c20c4b06d66265389d0d6613` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-08T08:59:44.970Z | 200 | `sha256:73eea078db7e1c2bafc624eb7cdf4731f3cdb26aabcdf53ae5795543ff0a1e74` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-08T08:59:45.593Z | 200 | `sha256:2629cffee5b9f1da9f757fe55cca09a2b0f9e41f0b724b7662e43f95f3d9d124` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-08T08:59:45.558Z | 200 | `sha256:34f12b4284d595bbc886caf69280fe470b943cc04c14668e61b4c328b3e9a070` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-08T08:59:45.909Z | 200 | `sha256:261b9cd3c7d4670aa0b0ca0571016a00f8ef03e586ddfebef0eb66fc8e66aa64` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-08T08:59:46.075Z | 200 | `sha256:ba4b175809658835a8d649804198583ee16ba7a75e17576c3ddb382f77b943d8` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-08T08:59:46.471Z | 200 | `sha256:8e8ee3cee72923a59de4c8e63382317031368fbe5a36399a09a54accd2551678` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-08T08:59:46.442Z | 200 | `sha256:47415124f908d811e1ee971ee6142eccd0f28abe241fdb04cc3239bf1b4c6222` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-08T08:59:46.841Z | 200 | `sha256:96631572b4f6b68248baed2a5a51f14353eb40514a32a9bd4a790072b5d79122` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-08T08:59:46.787Z | 200 | `sha256:5faeaa80400d74a01b8dac447c4cd115330ce209efd4f5288f8d862fc867c2f2` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-08T08:59:47.395Z | 200 | `sha256:b3b625cae49f562bc25491883a3d41124cac7461258429da7995bc9f2b884cf2` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-08T08:59:47.298Z | 200 | `sha256:e134bd091678edc32f9de9980ff850adb6d7a31786ce69fbd1eeb5051048655f` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-08T08:59:47.872Z | 200 | `sha256:96b557546d6a1300a47315ee884d333e2510a2f28082c24ea83acb8373ad74ea` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-08T08:59:48.126Z | 200 | `sha256:dccd362007d92e097114ca79c5512d4459a3f0133a4b13216a864704c3329b57` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-08T08:59:48.636Z | 200 | `sha256:2a6293c18059e2dab054f7a33c85a5d226832b9d0aaae677daa2a87daa38d1c1` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-08T08:59:48.746Z | 200 | `sha256:a0658b2c4b83bdf3c0652ddfa75e0b8aa398b20a00d2f5fdb1095c1cb8cd15be` |

## meta 专属证据与核对说明

### Meta Model API 官方通用资料采集候选

- 来源快照：18 份
- 文档观察：18 份；模型 ID 提及：495 条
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
