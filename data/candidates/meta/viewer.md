# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-06T04:50:39.032Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-06T04:50:35.653Z | 200 | `sha256:180f25a60d245540f81f280bcdce823f7c99f55e6b9820b540b1d22dd0c9cd9a` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-06T04:50:35.569Z | 200 | `sha256:070afc7ca79567b3b4721076c5ccad003275a3a336f2e4394c96990184d9eb7a` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-06T04:50:36.125Z | 200 | `sha256:1120291e6ee7ed58dcaaa0ee49bede2ae5103253fa8483802d3e74e593a2a557` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-06T04:50:36.066Z | 200 | `sha256:ac6121451d99881dd222af1f09296db4dd1c1909f5e149001de409ded2491925` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-06T04:50:36.323Z | 200 | `sha256:93fb8f76a74cd50fc5a159b996237d022248eac4b7d99c6bb133f3154686c28d` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-06T04:50:36.560Z | 200 | `sha256:5de6d45e47691b67d9358f4aaf7d0f78372a5a210a4e92bb352b4f3dfbdc48ef` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-06T04:50:37.314Z | 200 | `sha256:5fada59badc2c9978f15cba7f0ac4c3976b194a5983e28436ff1256002b2a0b4` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-06T04:50:36.849Z | 200 | `sha256:677330b6c252cb4c664be06a3756c3f9a48ec45132461bc79a5b7888d277b4b6` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-06T04:50:37.510Z | 200 | `sha256:a581e82d83510ab874cb35130fbc915dc77f038a8222f1d1d415bc36891ab580` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-06T04:50:37.574Z | 200 | `sha256:38704f65d76fb70eb815e541fd54d10801bf866a3cd53a82c3ee4c8204a6d403` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-06T04:50:37.947Z | 200 | `sha256:7c8b2b93eeb8a40dd9f1d21e31cb752f9943da3dcb1b743e20b758583392aeb1` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-06T04:50:37.788Z | 200 | `sha256:2944d728a6f115a22a3dba6e21d1ea1938b00c4e0df02adbfd12ef767346f085` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-06T04:50:38.209Z | 200 | `sha256:af330e1b02568a20f62f5ff27d7ae6c8343aee223454730e5a14ad8ff7d609f3` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-06T04:50:38.204Z | 200 | `sha256:18d0ea8f5855186d48bc9d78435059210c14bf1fe4c0f3955e97846505faebc8` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-06T04:50:38.523Z | 200 | `sha256:dabeefedc16501d03d188dbab9cd4d8fbb063891f676d4a7bf9317fdcf035a9b` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-06T04:50:38.635Z | 200 | `sha256:4d2fa1fb32240864c7d18afb1b72d46625db7d9a3332184c6d0f6453bb9a9528` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-06T04:50:39.032Z | 200 | `sha256:6279423bf5cd9282a64ff06622400d28122df6279deef9179763550a9c9ce9d8` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-06T04:50:38.943Z | 200 | `sha256:031d571af94117af20875f07b7ae053ae168d66c3b4533edd2a36dec3ba8c28c` |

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
