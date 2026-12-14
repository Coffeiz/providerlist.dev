# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-14T11:32:49.355Z |
| 前一候选指纹 | `sha256:9f90d1dc0296d0044a044c71837473cee593719ddba09e59397732fd6ec18c4a` |
| 本次候选指纹 | `sha256:9f90d1dc0296d0044a044c71837473cee593719ddba09e59397732fd6ec18c4a` |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-14T11:32:43.956Z | 200 | `sha256:89fcf7eca2ccf74e8414f7f3a7f9548660710fb6f24bebd549a496c46604ad40` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-14T11:32:43.866Z | 200 | `sha256:b230447ad8b1db1dbe467a5861f21a99657dac10f68d55ceba56b5e64f23b80e` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-14T11:32:44.340Z | 200 | `sha256:030ce4e0b30fcc67fd5f1385095fa82d9a941e41be4cd05dd6c64272ab9c4faf` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-14T11:32:44.361Z | 200 | `sha256:d02b0003f542bf6c99c2c86e0ec22c3065a7cface27fc851a9b8f11151b0bc10` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-14T11:32:44.786Z | 200 | `sha256:19661a4c00d407e446ef4ff38ef440efabaabca17e7810f4deef61dbea3194e9` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-14T11:32:44.948Z | 200 | `sha256:539c34e6753f1af69c766e036f7101f9c81e83c1ce5351f5c34abde638abb353` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-14T11:32:45.375Z | 200 | `sha256:f1c0eca88340471e9b2c1d3c6aec8318eb3946b5ea85694b4479fd4250b8cc23` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-14T11:32:45.797Z | 200 | `sha256:940955bd1be3d149e1980a128fa80ba7039422b8fe380cdd8a782d3587a6bf5a` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-14T11:32:46.190Z | 200 | `sha256:90f7bd1baee90069985b1cf8457094a8af255a167cdf46dfbbe8e462f9db8483` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-14T11:32:46.328Z | 200 | `sha256:6b064143d96d23a7c8f8f0253999dadc7543e43e2e918d312f4e20f89392c491` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-14T11:32:46.923Z | 200 | `sha256:e566c3e7e4fb4fe305ffb8262de7ae465cca4572a49e75bf45424a1cb508d608` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-14T11:32:47.107Z | 200 | `sha256:d443ffc8e49e38ab21518527faa78a992f449a0f4546c15c8bf59e2dcf5b2cee` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-14T11:32:48.144Z | 200 | `sha256:769ace7869efffc2fbf3e88a159c260759aac0bc16bcbf51b4e45993fcb13af6` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-14T11:32:47.721Z | 200 | `sha256:5dc3b0886e2679cf3c3b3b4216740da28db2224f0de4b2ac427a42a84b71f593` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-14T11:32:48.489Z | 200 | `sha256:b0f50f8d6cbf81b80b861b0a2de5582acd398d1518b4fb2fda6e284d95fd5c7b` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-14T11:32:48.855Z | 200 | `sha256:32bd4f5d25bf4af6ae073bfa7a38680f201f2d97257aaeaa18ec0033dad4e3ee` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-14T11:32:49.355Z | 200 | `sha256:056946d8d36c3ef1bd65c958f33e17c080467e49e312fe81f85842817b6a40ea` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-14T11:32:49.347Z | 200 | `sha256:20981be066a9e6d524baf4992b0a857f78765f0f5bfbe6d3d2cc3698dd20e1ee` |

## meta 专属证据与核对说明

### Meta Model API 官方通用资料采集候选

- 来源快照：18 份
- 文档观察：18 份；模型 ID 提及：549 条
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
