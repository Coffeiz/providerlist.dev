# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-10T12:01:30.195Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-10T12:01:23.643Z | 200 | `sha256:0434f38dc5c9855bdf2f92c0c847432e15364d2bc9da00992b1bfc65f1e24df5` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-10T12:01:23.476Z | 200 | `sha256:7bbc551966fbc0dd32884f52d25aa42b1ba0c749aeca38109c7277d38369e89d` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-10T12:01:24.126Z | 200 | `sha256:3f474f5132f33ba7105f43d6d81583c4d96c80c842f813dfd90591d13abcff3c` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-10T12:01:24.208Z | 200 | `sha256:4c19965af38b4d7cca34f8dabe8c282ee4423de05d1926e853bcaad148bb73a7` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-10T12:01:24.809Z | 200 | `sha256:76ffd66db21dde899b7420a1e690bc13bb5ef72e4b4faae1d0bd5cb79285f8bb` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-10T12:01:24.870Z | 200 | `sha256:0cb70fed591ed245b8044ab76e8623315be066541463cfddfffa6ec761726915` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-10T12:01:25.618Z | 200 | `sha256:96a8cff9edbabd1f96751328c984b8b6e79fc02b498516c212572db92addac89` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-10T12:01:25.643Z | 200 | `sha256:a3bfeb87cfe18e1150fcc4ee5489374d1b1e50e31a9f02b004944713a7c4197b` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-10T12:01:26.110Z | 200 | `sha256:23c2a40488b0c9540d0a1e9b67f7e70bd258cbf8d659a16e158f62cc5bc2d37f` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-10T12:01:26.580Z | 200 | `sha256:ed6d07ff97b3993e3e423abc26d3ee74a081be64b7d91f7a108a0218e43b0396` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-10T12:01:27.095Z | 200 | `sha256:589c29ab98e9cd4738e742286b068697269b192307570165c8884f3ec1a1d4c8` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-10T12:01:27.561Z | 200 | `sha256:c98400abbaa9715745b471f415cce6125545bfb8a8598b58c78fad7b720901e7` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-10T12:01:28.043Z | 200 | `sha256:e3649c29dcf99f95cdf2f9aac3e7de7cd48e098b427b5669b428f9a08377d527` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-10T12:01:28.309Z | 200 | `sha256:34d8c24b130f7fb9b0cd2f82d14ffd9983f1069bfebcced3a9471178871a3616` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-10T12:01:28.833Z | 200 | `sha256:74a9d34b1b5a65886ad5d9473be6be8a1beaa4cb817545268bc9b5fb90231eb5` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-10T12:01:29.109Z | 200 | `sha256:f82d3132087c48d5c0c2227c08daca1d3045cdf8527f589adb543bb1eab2ed32` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-10T12:01:29.930Z | 200 | `sha256:e8ebe46b3053c1282925aeb8c8f0d803fd5adca5ac30b44cf01e1390fccb645d` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-10T12:01:30.195Z | 200 | `sha256:50bcfed223ed05e998cb663822fefab2dfd223dfa4b05bad86862678c937b37a` |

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
