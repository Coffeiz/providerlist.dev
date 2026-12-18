# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-18T13:04:58.243Z |
| 前一候选指纹 | `sha256:2e8efefe1c2fe4f45361899935ece6ebf9779cb9a817796a0a7db43528edcc21` |
| 本次候选指纹 | `sha256:2e8efefe1c2fe4f45361899935ece6ebf9779cb9a817796a0a7db43528edcc21` |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-18T13:04:43.700Z | 200 | `sha256:833a1694aef8bd4804fcb799c9b7c38a3eff2589798aa3971793d3382a8569fe` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-18T13:04:44.068Z | 200 | `sha256:04bcc66dc427a86d8cd352a4d9fc478bb8bd0b0218911a6f2deee57af4491082` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-18T13:04:45.158Z | 200 | `sha256:2a4468d5caf815fbb0cbcca7397bf35865f3d7e7d8f52fe81c85e30b27e98d87` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-18T13:04:45.368Z | 200 | `sha256:46d9c5bdf1f7dee1082e3c23abb908b82841f9c19e94031bd807035624b7fc8a` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-18T13:04:46.520Z | 200 | `sha256:21a5f6445ce2e58b813c2adfc412ceba5c956fdb24f35da79f7493b54520a7b5` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-18T13:04:46.240Z | 200 | `sha256:21150e0d03610a63d55f86520f27cf16b06335c994c7cc52518293c99b10961c` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-18T13:04:47.317Z | 200 | `sha256:70cf05442389086c6aeb1bd53eda8b73763c05e0de11c1c13fd8c81209de3a14` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-18T13:04:47.810Z | 200 | `sha256:55a6c4d7a93e48db461ce0a4c29392ba2ea226e842c0792ac09784a82fd29441` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-18T13:04:48.503Z | 200 | `sha256:84f5620e45bf7aef3093a0f09a0197a4c97801b9e66f61bc2ff525024fb1ae15` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-18T13:04:54.030Z | 200 | `sha256:1df3f1aca0032b58a47538c025b334c042efd087b71aecaec01f7c34a0136a9e` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-18T13:04:54.770Z | 200 | `sha256:6fc1be4ae29edbba61524919c09d1f4061542e92f9319d97b8edaa51c6b0b889` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-18T13:04:55.030Z | 200 | `sha256:f4042bc0707e814e5b2d124b6a003fc53ef3a2b93396e6150d30e68a9d2e6540` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-18T13:04:55.816Z | 200 | `sha256:3c8b76ebc1bb13bbbe57bec333a4f096096f911e04add4bba7e2a7f54756b310` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-18T13:04:55.698Z | 200 | `sha256:c80f8f9551311804050ba34726dc6667f780d083b24a6fdbaa95201460f6d5c7` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-18T13:04:56.770Z | 200 | `sha256:355d7476376af03cbaf5f86d2b3bf9edea5568cecdbf74f0a8936cd698815996` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-18T13:04:56.669Z | 200 | `sha256:d7d949feaf36b6a728be689a73b388adf88a7619fc10b6bf88ff06a27bf6e907` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-18T13:04:57.522Z | 200 | `sha256:2a1ed76604e2cd421c2f04df91deca49ab4165861e01b9b931466688573e9d63` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-18T13:04:58.243Z | 200 | `sha256:2bc757f9169add85c1b836b44da935b478c8a33cf1f7f7ce1155056bee01ccf1` |

## meta 专属证据与核对说明

### Meta Model API 官方通用资料采集候选

- 来源快照：18 份
- 文档观察：18 份；模型 ID 提及：563 条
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
