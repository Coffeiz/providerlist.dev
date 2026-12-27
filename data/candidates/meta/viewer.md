# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-27T03:24:47.746Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-27T03:24:40.587Z | 200 | `sha256:6402731e66de8c6c341347d451bb530d0a2bffaa03d1d075cbd764c41ba77b6d` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-27T03:24:40.680Z | 200 | `sha256:a0b5bc6c25d584557c4cbe64fcbd0a93e992e599ea2085ec42b99edaf444e7a5` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-27T03:24:41.629Z | 200 | `sha256:0bcff72c175eb3add2156412cecdec7aaec3698c3816ec1f158803e5816ab28e` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-27T03:24:41.435Z | 200 | `sha256:d3c6403396482dde778c760511c661c0d6d7e0307be40e1182f004988438dcf4` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-27T03:24:42.326Z | 200 | `sha256:9674d36b20068c47d62664a81687270d57d38b9ba480bbcbcd0b28f6e51b873a` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-27T03:24:42.500Z | 200 | `sha256:6d2dd2b5e7359f39c1c37ac84a0c5ea421bafd2ff3907396802c6d35d67b84b3` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-27T03:24:43.807Z | 200 | `sha256:81bc94ae503340f9bdb262fd87b23bc9b819e35da9aa8b1a9d939f407e31575f` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-27T03:24:43.314Z | 200 | `sha256:8787fa79f8a7eaef2b36d1ce96660206ed0452c7bc8816374022d3c641aee89d` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-27T03:24:44.547Z | 200 | `sha256:38db41bdd9eb036ecc88f4e2bf6f91fafb5a210f29733e90aa3e1cf3aa698e27` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-27T03:24:44.521Z | 200 | `sha256:81b875d182243f93ba42ae8e53371395843a33fe758d8d9379855211c24a7c17` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-27T03:24:45.311Z | 200 | `sha256:ccde7a4e46a517834424935c71491adf1a3dd8578adc8d4383a086905c05042d` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-27T03:24:45.229Z | 200 | `sha256:6ee5f9f6365de72e11999666249ed21a8661b3c4fbc87dd746bd7c57160a85b8` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-27T03:24:46.177Z | 200 | `sha256:f1aaccf51ff61191aa5a3156ad0cc8ba84495aa170e0f6861981edcf67fc1ac5` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-27T03:24:46.187Z | 200 | `sha256:93e7b93aedf8812bb85027a775b5f68b7394f99a9492a295c3f53b78eda550e7` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-27T03:24:46.873Z | 200 | `sha256:1481caab3dd5810fdbce900f0c4898917f75e3b46a6fc5e6d1090561a7702704` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-27T03:24:46.972Z | 200 | `sha256:50e293c31ab0536f7d7982da848909d4e1906112ffe2d18a6d2456a49a09e1e3` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-27T03:24:47.687Z | 200 | `sha256:3992fc610a08651da8dcca1545fa5d457d57ac3fed36eca759dbc02cc2700931` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-27T03:24:47.746Z | 200 | `sha256:e5eb91a307927e35eba69852101b67e4b92b15a4b4297ef509d03a4dc98c6520` |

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
