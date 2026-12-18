# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-18T12:37:25.357Z |
| 前一候选指纹 | `sha256:2e8efefe1c2fe4f45361899935ece6ebf9779cb9a817796a0a7db43528edcc21` |
| 本次候选指纹 | `sha256:2e8efefe1c2fe4f45361899935ece6ebf9779cb9a817796a0a7db43528edcc21` |
| 来源快照 | 18 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 6 项，更新 0 项，缺席待核实 0 项。

## 字段变化

### 市场 / global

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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-18T12:37:15.918Z | 200 | `sha256:0aaad022a8b33895cdaa108295bafd09f04f34cdc0efdf21dbbc9e0a71be4714` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-18T12:37:16.160Z | 200 | `sha256:3ce50949dd701419a9f878ba72a378622f23c0f7828184c7fd9a3c93e831672e` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-18T12:37:16.598Z | 200 | `sha256:4f063ce8ed5df00337b3beffcec73905cd4117b6b79ffac42a2f251ff9b0e858` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-18T12:37:17.540Z | 200 | `sha256:30f7508476c1cc02232117461f6c89a8dde488ce04a76d003124c1311a591d64` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-18T12:37:18.461Z | 200 | `sha256:2aeea05d263c204d6b684518095d91702c35884dae68083d126afb3428ad9cb3` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-18T12:37:18.578Z | 200 | `sha256:6dd6d81d1f8d9be08dfb7900e5610a3c0fe52eb3b709987b73705993d5cdb656` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-18T12:37:19.344Z | 200 | `sha256:b8b47253fb2a555f55709e4b39bd9d5a3d3d967f9063652b795e5e40ab407dbc` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-18T12:37:19.054Z | 200 | `sha256:b320dce5cb2fbb65b159316d2d49ea7bea9cc0b29828df4f61d9570a808050c9` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-18T12:37:20.312Z | 200 | `sha256:3ee048b266ae2fb19d57e8672096e6f85d71b0e54a1fb9bded5dff6f23ba6b1f` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-18T12:37:20.391Z | 200 | `sha256:b2386e31e6244a0992c2c51644caec6f9e7532f9aee32f038dc649b46088b4b7` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-18T12:37:20.891Z | 200 | `sha256:ab8df861d2627ed9c84cab505564725ee10b91de830941b0d3ca82d503ca65f4` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-18T12:37:21.472Z | 200 | `sha256:7fd23090dfdf89b80aed7f0f26e396e9f8a8879b6f235a7d22cd638404753676` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-18T12:37:22.039Z | 200 | `sha256:0495472a6fbfdd06d45771ed19416186c45ea55d7bb95e449b40c7a61f3aab9b` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-18T12:37:22.832Z | 200 | `sha256:b27e64d572789b3516103d93921fcbcaaadeae9a7ce9dd44d543794bff30319c` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-18T12:37:24.322Z | 200 | `sha256:f535475bc6f67d046e3d37de3e8d66273c08de21a1e758e4b4dc528a56706225` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-18T12:37:23.636Z | 200 | `sha256:d005dfed619f804fc98f58984218613d3e53850e67f98654175fe07ad359115f` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-18T12:37:25.357Z | 200 | `sha256:ed3ca0b69166b237ec9aa445199de70c1a19c319b5144dc927f63e09f0f7e438` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-18T12:37:25.275Z | 200 | `sha256:49106eeb7d51cfe07dc9eff13d2d66b7359c2b01d959499e9954fae215c33a95` |

## meta 专属证据与核对说明

### Meta Model API 官方通用资料采集候选

- 来源快照：18 份
- 文档观察：18 份；模型 ID 提及：563 条
- 已生成 Offering：9 个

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
