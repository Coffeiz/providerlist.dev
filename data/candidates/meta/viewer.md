# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-11T12:48:19.993Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-11T12:48:16.573Z | 200 | `sha256:881ef4bcaff7e2c10bbdb20ae2260668970a70a0325076f0da3f1f1764434d60` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-11T12:48:16.580Z | 200 | `sha256:ade34e5c471a6c47f62ed9b107d185fa877de1abba3c1de3f20b696d797626ec` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-11T12:48:16.830Z | 200 | `sha256:6b7b001515d5f609d1c26262fbb4c7947c3a659d27862cc2a748428328791344` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-11T12:48:16.874Z | 200 | `sha256:09d28e0438085a2d706b786ca8af6330698bac2dcbe4c276b259c2ecd53e356b` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-11T12:48:17.110Z | 200 | `sha256:1aa8e27d5de6ef6ffcfc2195b24b2a8ecde85754eee418de64254438bd926921` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-11T12:48:17.177Z | 200 | `sha256:76a53b6df1554cd42ad913cc1fbfc0959c2c3aaa61cad76e01b2e9f09591ba13` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-11T12:48:17.559Z | 200 | `sha256:a3b872de8ef78b0f0bcb2f463b1a21978308c327c5c5403104a6d2cb5f9f35b3` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-11T12:48:17.604Z | 200 | `sha256:3eb2f35c7d25476ef372ca381d86348dd91830296260e0db062c2061443a3cf4` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-11T12:48:17.823Z | 200 | `sha256:5a9f054d6a47be3f3b9e540910cb7beb73288b1a6f4be4f50877478c80159d33` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-11T12:48:18.054Z | 200 | `sha256:f68983546eb73c0bf17c9d16969b310b0470fd315ae9436c76049909020ec423` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-11T12:48:18.425Z | 200 | `sha256:235a62956b2a4386d890cf81b2106870d9f5e3c27979d13d1bb69201bd1f4c10` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-11T12:48:18.270Z | 200 | `sha256:f2f57a670579c6e0fe90482bc40f7549ae49c509c05eb2225fe2c77de34c4214` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-11T12:48:18.705Z | 200 | `sha256:45f4516b30943971ef7bc69be5bb8d2aed100ad0680a03bde6c02e7cfc0892ee` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-11T12:48:18.712Z | 200 | `sha256:e2165b0e91acc95680fb06ab050bad95bcca227297d8a89dbd47d5bb40b818c1` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-11T12:48:18.994Z | 200 | `sha256:e393be7b407b49a1d947884a28f2ccbd7e22098f5f5810396ffcc54b29ef9cda` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-11T12:48:19.178Z | 200 | `sha256:2f8ba81265fedf2a325a8d4b234d85f2bd44be68728898dcf410de9c5ac676ce` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-11T12:48:19.868Z | 200 | `sha256:c4f7d355f6bfd54b1f1524bace8d631e57aba9c43a4b8dba8e0fd999d1373a98` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-11T12:48:19.993Z | 200 | `sha256:8fcb40dbd16dff73232115b0da88d275b571a6e73a33f6ed617c0afdd881bc89` |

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
