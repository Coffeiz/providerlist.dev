# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-25T03:51:48.834Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-25T03:51:39.301Z | 200 | `sha256:24a624bbb9f172cbb255a0dee0d34d4049542ea5175470fb2104ff018c8a1f15` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-25T03:51:39.378Z | 200 | `sha256:dc274e0602a9ac3e550e451e4fc913a5858e8ca9b43e1e1b6b579bca2e060993` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-25T03:51:40.080Z | 200 | `sha256:b39845644e2d3f4acfc9c39575196d5d6d872b4664cf34852489f31dba678893` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-25T03:51:40.045Z | 200 | `sha256:6b31d8e127c2cc040394807df4045751ab611fe6de6815531d7f7cea258c472c` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-25T03:51:40.715Z | 200 | `sha256:892931a8ddd5e4a34a330c0f312b2034e2e5511444a2e39c41618133be8d6af2` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-25T03:51:41.194Z | 200 | `sha256:40646020b2a1a5b9fd675c6cb133684d397089440a2d834b5d264a7421982418` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-25T03:51:42.386Z | 200 | `sha256:b4d535b88a730623c511f2ed2e54cce5f4c5070801ebd8528e60b607ffc7db4f` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-25T03:51:42.006Z | 200 | `sha256:608803f0a0e0b0c7b49532abee2bb75c90027e16378ea5ce5b0cc4ad0bb98c25` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-25T03:51:44.175Z | 200 | `sha256:6e0bf496004834db0ae4ae57d6c74d0adc0a0d29de4c5a0daecdefe2aeed94ab` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-25T03:51:44.189Z | 200 | `sha256:95b54412e68aab8977d2feb4d468f906e92659682ac71774f4ae8e781c673a0c` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-25T03:51:44.862Z | 200 | `sha256:cd2377c4325e50af4f1fe6a1d305ddc5fbc8efce4670a0943eda4735952d3226` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-25T03:51:44.789Z | 200 | `sha256:f54597ea9c501271ae3ccd6c40c76e5ac3733c0521bf6d1575eb90550759fe9b` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-25T03:51:45.600Z | 200 | `sha256:4a51a13cda86e3dab3c1bb97f2c2a97b6dbc7d776740d7b635c9da645c02770c` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-25T03:51:45.758Z | 200 | `sha256:be7ad08ea3f319901cbcabc2e49d366aa1e6f240431a581684f0bca48a98466e` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-25T03:51:48.122Z | 200 | `sha256:bf06f1f66c32983ed205057966f5974fa5b534454e0449dcf40581cb84a8f45f` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-25T03:51:46.805Z | 200 | `sha256:a9396b1229993a6658501a3b409c26f7b0c1309f1cc3135159f747322c41a5d9` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-25T03:51:48.834Z | 200 | `sha256:5534ab0c2e3b473fa1c3656e9486c8117f236c18ce06df556036db2002cd6bd0` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-25T03:51:48.770Z | 200 | `sha256:3c7f901e263362cd328bd81854f1589527762ea437c446789dae0bb59c0a0c32` |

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
