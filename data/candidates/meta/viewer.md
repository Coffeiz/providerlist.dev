# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2027-01-02T04:01:44.702Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2027-01-02T04:01:37.201Z | 200 | `sha256:78de43008c2c227e472b78f8345c78e442c06ebc401a59e98f59a39b5e48ae61` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2027-01-02T04:01:37.491Z | 200 | `sha256:821ec2311d56ff677f8acba262bf85b14818b9f5d0f465e1b86ae0765fadb211` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2027-01-02T04:01:38.260Z | 200 | `sha256:9fe154cec23b88a40784d7f148f093595be11653f15a4b33f6a5dbf42022bd34` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2027-01-02T04:01:38.161Z | 200 | `sha256:0cf708eb85106048a545959b9b11a104d842f5acc4ce6e84fc355f2d3837f9f5` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2027-01-02T04:01:39.051Z | 200 | `sha256:399741821c0fab9a197e3ad7be97c6f91ae770880532770a1690d2876337ea13` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2027-01-02T04:01:38.933Z | 200 | `sha256:11659f95748045b934516eeed6de17919e9532245424b253fcc32ab358afb1ef` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2027-01-02T04:01:39.928Z | 200 | `sha256:03bed60aca21fcdfdd5d83817c7131acf3965ccf5ff26794c77c7cd1fc452140` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2027-01-02T04:01:39.708Z | 200 | `sha256:c8bd3f3c7b26b691dfcbb070602f3d438e1c03038c98abe741c317914a40c15e` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2027-01-02T04:01:40.647Z | 200 | `sha256:bb931273e0b10c3c5c98081ebe44ca3b79d87426c128fe910b99a22bb6a051dd` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2027-01-02T04:01:40.764Z | 200 | `sha256:155aba12c11363cb3c79d81a224dc461f9ba701843f533fd6bfe50848a2246ea` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2027-01-02T04:01:41.463Z | 200 | `sha256:2caea75c799f32752ad4b9dda654c1d64a02f44412c98874d484c3bf3dd8c0d6` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2027-01-02T04:01:41.437Z | 200 | `sha256:3ac1a931e1308318e305ca2e5c8f32ef3408838aab10474d906b48c957176ec9` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2027-01-02T04:01:42.632Z | 200 | `sha256:f3955b5d46267143fcd89098fb4d533ce1c7df4db25089cbfacde7080479be32` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2027-01-02T04:01:42.220Z | 200 | `sha256:55ffb41a1b6754d1fb04100dc9c9a8e9a75e8528a2bf69f7d4b05b7b84c82f67` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2027-01-02T04:01:43.418Z | 200 | `sha256:f741bda75020627e6dc88b302430e9bfd1d94ff3d1486f5b717482b7a9688f04` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2027-01-02T04:01:43.404Z | 200 | `sha256:ae901885bfa02d9465d35f3062faec26d55288a46415151ca87b8f59d66ca487` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2027-01-02T04:01:44.702Z | 200 | `sha256:34a0cfa3615b7274b49a00536a633daadad13fb8d26849ab517e278b6bdec057` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2027-01-02T04:01:44.288Z | 200 | `sha256:86bc0b0d25b2dabc73278ce178158bfaca9d041ecfff91a565c6012343f648df` |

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
