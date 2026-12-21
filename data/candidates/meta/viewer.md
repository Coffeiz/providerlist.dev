# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-21T03:07:03.040Z |
| 前一候选指纹 | `sha256:c0ef883666651c55583d79373a2a82c35b8ef08ff3a940458eda31c068aac8a3` |
| 本次候选指纹 | `sha256:c0ef883666651c55583d79373a2a82c35b8ef08ff3a940458eda31c068aac8a3` |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-21T03:06:51.764Z | 200 | `sha256:3ac019323141b7792f75378d66981c8c5f23be9ad904c19ff1e9105ad58ff649` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-21T03:06:51.651Z | 200 | `sha256:bbdde0b167a74f7d902d02cdac6ceaca39b7e9d4f191c770988e418c213a6260` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-21T03:06:52.835Z | 200 | `sha256:ed1e310dc2c009bd61bcdaaa8c3f160ebf3a5356138a590382efef9ffa30480c` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-21T03:06:52.554Z | 200 | `sha256:72c67baa8d173c5f324d07d74a409d26c9d37f9c1591d3e77e2f4e7f4b26ca4e` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-21T03:06:54.179Z | 200 | `sha256:f7c6d9ab6f83cedeedadb0231c5f449cfd1f6c7d1e670b31905c30bd96e83d35` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-21T03:06:54.050Z | 200 | `sha256:431bd312fd7b9eefc9895969bb3778a7bd9717734a8f3de94dea37da8480ba82` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-21T03:06:55.947Z | 200 | `sha256:008978777ae3fe2daa830b18b208b7d38b68ca2eca4a2c706f4b669eb46eb156` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-21T03:06:54.963Z | 200 | `sha256:913be25fe5201c143b916adf5016524f726d4d7da7076748ca2456ba7551d677` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-21T03:06:56.493Z | 200 | `sha256:0391292321040e43f966e77f50162a2364bf6bba36f30dda92c6b2f857bfb40f` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-21T03:06:56.762Z | 200 | `sha256:e6f8e21d5c7a79047f9bf8b4514735b49da1be58af598a1f4e7d2989d03288a2` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-21T03:06:57.715Z | 200 | `sha256:fb834117767d27dee3ce52fa296b940f13f95ab8ff6f47385a01fd4fa7f1a35b` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-21T03:06:58.106Z | 200 | `sha256:6ae14157154028483205f0a1c5ce62f3835491cc5b6069e6c99c54e8dc81fc2c` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-21T03:06:59.344Z | 200 | `sha256:3d471bacb0390ea330e2a558e505050d0e667b69ff92d66d094c0fba42672fd8` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-21T03:06:59.054Z | 200 | `sha256:165ae655cc7ee56cf053ad8f2e5d71cfb20b964a7ca90cea1d33505674a441c1` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-21T03:07:01.847Z | 200 | `sha256:aad8f796aa9875b57d5916cc1a1c2feb3671ec34c114513cb8009f378a50e3cf` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-21T03:07:00.432Z | 200 | `sha256:0ccb2d809931f62a44a974761772b75d25a83cfbb41f2b9fc4685e7db383495e` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-21T03:07:02.607Z | 200 | `sha256:12f980300943576fa7c58e8d59f75e82b3179e9d82b2457aff5bf6042bce626f` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-21T03:07:03.040Z | 200 | `sha256:67cb06487f049a2bf62f6c6a5eef52e4ce3188e10ae303a8ce7681ea1de63c9d` |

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
