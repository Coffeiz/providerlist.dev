# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-03T08:22:19.569Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-03T08:22:14.730Z | 200 | `sha256:aa81cc77e2683c55d49b25f221a72adc2d77390f32bdb9e2b416f57364e658a7` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-03T08:22:14.626Z | 200 | `sha256:de2317a671ca247d05fafc9e62653763979591f101be74b0443253313c3e2d7c` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-03T08:22:15.110Z | 200 | `sha256:5ba0e01c4917c9e86d86d982afe751f6a002fddd8463c690eac8220f4cac98bd` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-03T08:22:15.358Z | 200 | `sha256:8f1aa0ed6f243e2b0c632a6086c59f4cd4cf167cd002e67f11f5d3ab5c499188` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-03T08:22:15.776Z | 200 | `sha256:31eb92fd8c9fbca3727cda5af27fe17379403a8ebdce9ba4db92244af70009d7` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-03T08:22:15.766Z | 200 | `sha256:1df7383a0ef55affcc214349a6ea7e34eb73369ab53ff08e8d5b11a532dcec24` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-03T08:22:16.248Z | 200 | `sha256:ab165f68c00d133146714399e77ca30b767b411b7f3ae1248d6800a08a62721b` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-03T08:22:16.304Z | 200 | `sha256:c8376288ae55efe2d04644f1d2c5ddbade67eaaad20bb522c4897bce4d3aa571` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-03T08:22:17.251Z | 200 | `sha256:f25626fa613cca386b75f2b6e3be5eb607c8f9b29f76257ede6e5303f95bc521` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-03T08:22:16.987Z | 200 | `sha256:73fcc98bd0771fc1bb6877735e15a3487c0ee2192a6bbbe5cd02c063644654b0` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-03T08:22:17.663Z | 200 | `sha256:5f0a316ad1148767573525dcbb0665525ccd4b397f4ce68fb41bec5fea4ad5ba` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-03T08:22:17.618Z | 200 | `sha256:deda014b9ac109d217ad926c7abb71904747331e90a2c1b2f11a6830bc45f3be` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-03T08:22:18.221Z | 200 | `sha256:78c36a97a70fa876ca3040fdf61a58259db6f5a4e3114f3b82a7c5bd63f4dbab` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-03T08:22:18.264Z | 200 | `sha256:c120899052ef8c2e7cb902e7b2ebbccb9cb4bf331f053b6d7b0c668344ed8ae9` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-03T08:22:18.731Z | 200 | `sha256:05993942c533ede53a57c9a99085d77873a475260f8f09584dbfb132313667b8` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-03T08:22:18.872Z | 200 | `sha256:f681c7bbee17684a2ccc1dc5738b6f908db7b173acc62a8d54b301f6eb7d0551` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-03T08:22:19.569Z | 200 | `sha256:449d9d61cb62495f98fd4c5a9db6178c3012e33f271d55ee69de5842165ef176` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-03T08:22:19.479Z | 200 | `sha256:d674ebce07e366a816856f07eb28b959716d7ab6a0d9edfecf6b59a3bbd6b23b` |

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
