# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-20T02:50:12.030Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-20T02:50:03.360Z | 200 | `sha256:87f7ec29fefc5ac7b699687faaecf362c7fa2aac1fc85e8a5246d026b3e3c665` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-20T02:50:03.305Z | 200 | `sha256:2f2e0333aed62f24048fb0cddeb75ca01227093b79ff6a93cb94fc676d515ae7` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-20T02:50:04.936Z | 200 | `sha256:2617572a5c1eaa096eeb322b1b3a35ce9d6e45de4c1f996871b77ac4ae111285` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-20T02:50:04.839Z | 200 | `sha256:cecace2b586c7fdf71fc2c569b118378306b3fbc7f9d7b29df350478850f3e07` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-20T02:50:05.648Z | 200 | `sha256:86ced9c47151cc58c1bef1870d47fecf66fd7382ac1db0fad758542e75403eef` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-20T02:50:05.629Z | 200 | `sha256:82573fa36ca003fa77198ec1b98182e7dca2e80cc82aceedcf64bf2a3cdd6930` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-20T02:50:06.489Z | 200 | `sha256:3ab6a4a1c697d1aacad37753e4e3eccd0dbcbe227f090d3c84c4c4b4d340cf2d` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-20T02:50:06.718Z | 200 | `sha256:6fab65dd9e17b25b4379d675a61c720b3be139d91180e31cf28b26c29e7c03b9` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-20T02:50:07.375Z | 200 | `sha256:9ed55c6039c7ba1ec379f28576f6bd81294f76a4c104fa2cc37b6d1486e0b4c9` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-20T02:50:07.963Z | 200 | `sha256:302090287ac7c927baf5f1c843410fbeaff593e13410499234f6c60f3b263884` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-20T02:50:08.783Z | 200 | `sha256:6097dfc1700ba3db8d394835c239b96d8bb2ce4ba5c51d99d592c06f168415ae` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-20T02:50:08.713Z | 200 | `sha256:06bd967ae45e102233a291a85a2108dd84dbf64ed65d7e0fe8ea8643de7a6b73` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-20T02:50:09.539Z | 200 | `sha256:710403e7ba521c963e904ae644c4aad1c4b4ec2e6e4136ec1eaae949ff2ecec8` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-20T02:50:09.693Z | 200 | `sha256:6b152b327762a5b9782984561f29fee6e086ed5cdb3375c7a67872d97211c248` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-20T02:50:10.847Z | 200 | `sha256:6b591efc5780f0eafa9f14167a65cfdab6a7469f3bee8fe49ac0b8c5ebfa43d8` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-20T02:50:10.549Z | 200 | `sha256:8a8af8f02bfc1ccedc285d7748f92a6c6a3a6ae937f63d6e2f67b98233e22a70` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-20T02:50:12.030Z | 200 | `sha256:3031263fca25be2534e3d93e3fd261a7222525cb3d2221b7d2c6204d44273ad1` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-20T02:50:11.713Z | 200 | `sha256:b5a2b762d3cf72c0d7d063bde5b5e45b8c991e66dd38d36ac8f306c0da09b932` |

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
