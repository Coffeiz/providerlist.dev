# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-23T11:01:25.724Z |
| 前一候选指纹 | `sha256:09c391bd42828cba3eeb26c8323c82786d7e5b99631030856ea79f5c9f442bad` |
| 本次候选指纹 | `sha256:09c391bd42828cba3eeb26c8323c82786d7e5b99631030856ea79f5c9f442bad` |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-23T11:01:12.597Z | 200 | `sha256:4645e6c1b0b66dca8e4414e1302eab294ea1606924e6b5d158f34a39d4a0fb2e` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-23T11:01:11.765Z | 200 | `sha256:e4e359efdcf67dced3c6fe72314c404d37611d02f8237f8ed73f6bdc5d573b98` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-23T11:01:13.294Z | 200 | `sha256:99915234260d85fab8da4cb753ac129cc0b2ce1974cf42750b5835d3dbd4a793` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-23T11:01:13.402Z | 200 | `sha256:6ca5dd349478566df90936ddf992384454131e76c278ea225da3bde70f1da233` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-23T11:01:14.414Z | 200 | `sha256:cce91bf78f99669e3b25b5d811a254f04d9552157d1acd55752f2a58c3c33e8b` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-23T11:01:14.122Z | 200 | `sha256:4ef2207d01383f018b0213f28c5a09d2427fb4b36872858f9388079f56be8d35` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-23T11:01:15.142Z | 200 | `sha256:636ac40eef31bfd0dffa056f5d3ae69dc157f7d479290c3dfecbb2090aec4be8` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-23T11:01:15.469Z | 200 | `sha256:cd1867a482358a43e15716a77ab3e802a606d3ede0528664f8488ac3d54059ff` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-23T11:01:16.187Z | 200 | `sha256:e1c7fba17f7216690efd9c6fe768d749b9e8c29b7ebd658094b84e0f1d336048` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-23T11:01:16.921Z | 200 | `sha256:85e5369a8d5746659cb73b4493ebe1d1c45fd928142f49308609bba34d029564` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-23T11:01:17.704Z | 200 | `sha256:7822edb14c838c3a8477500433884eaa02bb7f5ab629ecae9498abf2ba37d1b9` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-23T11:01:17.491Z | 200 | `sha256:745d143d8919acda394582df7402b56f4e37eb49693dec56dc5d834326446252` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-23T11:01:18.418Z | 200 | `sha256:206209201c0d799b56de7c4488ee5ca7d30e853be2868bffd6bf619bed003520` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-23T11:01:23.601Z | 200 | `sha256:2c6a09b1d21be35ce8c952337dda6a92142e2f37880cc9132319e1a663ae1b3c` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-23T11:01:24.374Z | 200 | `sha256:ab3ce3b43a59fa1f2a9a7290d3fea61e1d55207fd7651445bd5f2baa4da4c35c` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-23T11:01:24.598Z | 200 | `sha256:3d64ecd6ff23dccace99c45581e60323b2627765c3cfdffdac2825b552451fd2` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-23T11:01:25.540Z | 200 | `sha256:227136a1a981b82c62beb24579c73240241eef7f9162b0b1afee2a8feddce61e` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-23T11:01:25.724Z | 200 | `sha256:5f2d0623ba9cd5a5ebf483360c75edb9faa2357366d2ef51420fc6243dba3f0f` |

## meta 专属证据与核对说明

### Meta Model API 官方通用资料采集候选

- 来源快照：18 份
- 文档观察：18 份；模型 ID 提及：581 条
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
