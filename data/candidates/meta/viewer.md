# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-12T12:58:03.836Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-12T12:57:58.631Z | 200 | `sha256:3f2bca50c9d55dd9456539f1ca97770d9411f1cdc34cdb8991d121b617fe21e6` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-12T12:57:58.578Z | 200 | `sha256:8e1e710777d003d2c9dd970963910bc80f6f15aa2cbf144023f0f70e39ec0656` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-12T12:57:59.231Z | 200 | `sha256:0b173620f5c4f91ef0fbc0772c9de1163354f471e4a6b69a8f74657cdf004cec` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-12T12:57:59.291Z | 200 | `sha256:cab27eecaa911bca09f21aecf77632d4fa26ee53e1f58882245a48835dfe14cc` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-12T12:57:59.784Z | 200 | `sha256:a1c3c47df36dbbeba35a8962e4bcd0310479b37281b65283d130bcbd2bcb0ed0` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-12T12:57:59.812Z | 200 | `sha256:5d089430828e53c45ca65065db94a4e3b492de90c57685b9f8a3cf6285f25212` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-12T12:58:00.409Z | 200 | `sha256:f19302aa4f9ec8e98c0e543bc0c348ee0ea98f4a1572e323ad3e24b50b737aba` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-12T12:58:00.237Z | 200 | `sha256:335cbbe0fc7423b0fb76401d710330c6b8fab5d29ef6f41e30b039dfdcf1718b` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-12T12:58:00.771Z | 200 | `sha256:f74e7dd9248b3a79bb0c1e950d5fb43e4faaf07617d7e9d20d6963c7ac65862e` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-12T12:58:00.865Z | 200 | `sha256:5f922eda952dea5a713c1b97002ce0739c7879d5315150aaec8a6ade9ddeee2a` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-12T12:58:01.403Z | 200 | `sha256:637c438c07442fe5668864b5b3d1b2c254e3d772d5289ba22c90c432596c8981` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-12T12:58:01.326Z | 200 | `sha256:767968b7fb79849afcadc26628f15362801bd0e150b453a4d35a214d97b64fcc` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-12T12:58:02.002Z | 200 | `sha256:db68ae7088b5f6cffb65d609f081f3dd5496db2dd8b3694ec09d0e9e41e799d7` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-12T12:58:01.892Z | 200 | `sha256:eb5e539f1b5adc51fba3b037ea81ca0b27025416718ce6ebd89389f62f2f62e0` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-12T12:58:03.208Z | 200 | `sha256:91c124a04df5c920f326ff54663efc9100d780a80cc4529c67a9fb6baeae3039` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-12T12:58:02.498Z | 200 | `sha256:40f9dfc526f0f5c32783eb29528a61dda87cda713ec4c74488e6d0f41f42bcb4` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-12T12:58:03.830Z | 200 | `sha256:586810ea0a1190f464887f51ab1b656c799389c69452feb3ba26234e244a6806` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-12T12:58:03.836Z | 200 | `sha256:2040aaed6857fd58780d166850a117bf678a2eec0918b16cf26fcfec98206c9a` |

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
