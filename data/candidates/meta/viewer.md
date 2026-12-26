# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-26T11:17:40.994Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-26T11:17:32.017Z | 200 | `sha256:ec7713f2d3bc4369505faf68677592a8c32cbbfeb29edd1de304f2f42f0d7b22` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-26T11:17:31.892Z | 200 | `sha256:9658a47a03d946f5febc559ba23ebcb590daf6ccbcb019355f903c169371b58f` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-26T11:17:32.699Z | 200 | `sha256:f4b0e6941b39aa466f2a6605ca8c0012e349d984b19621b467e4657cb62b8b0d` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-26T11:17:32.710Z | 200 | `sha256:8cdb75329b18b1ebe9baf54707756d2b5185269e062b55c1fb57cb57c6a8b66d` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-26T11:17:33.420Z | 200 | `sha256:2295a1eccee85c469fd0c2e695ae96ae022841eca66d7ef56e3ad6e24070b6b0` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-26T11:17:33.401Z | 200 | `sha256:0f6adf05ab32a2ef791d7c69cad0b5c4ffbdfda4f53ba310523c769c73993f89` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-26T11:17:35.746Z | 200 | `sha256:a7bd48a1022778843908b2bf8441f61518b53582cef285d9e7faeff70003f8f2` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-26T11:17:34.694Z | 200 | `sha256:c03f5a36afbd91906a8dd92b04b7df21e508c502948dcc4796939a9ab282e051` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-26T11:17:36.903Z | 200 | `sha256:db70dc30c5b4bdad952ed7e39da1ee8f9884e601b2849ebfe2c7de11b9763944` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-26T11:17:36.551Z | 200 | `sha256:db16e5efb4101e74c621b77847b862a47247972024e83ad6cd56f9b066cbed28` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-26T11:17:38.097Z | 200 | `sha256:b84213fbf2aa0f4b7e7e8e5d9a60c0265f031b945708163c880fc654e4c8cf50` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-26T11:17:37.685Z | 200 | `sha256:235e3fb0c8071ae23d41a3bc28155841c2f6b0347957dc89d41ca6d9d774b92e` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-26T11:17:39.087Z | 200 | `sha256:7fe5d3a071fa043e87b8554198c35316795664793e7a8e66d538e148509c3d9f` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-26T11:17:38.749Z | 200 | `sha256:7af0c4f278a60fa91743573aa97e7392de39b05403020346372e3b1825707090` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-26T11:17:39.706Z | 200 | `sha256:8195d9eb17c068e8eeba19c6003f95b1c6cfc6a7fa32cb3a53c65ef3ae36e94b` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-26T11:17:39.802Z | 200 | `sha256:0fe2f83917aa24590f33c4f8dde1f5e66d6e0b54741a6f9dab7ca432d1c6263a` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-26T11:17:40.586Z | 200 | `sha256:5074f0b522931d9a1aa396397cb0b39363f55ebc0fa9b31ddde3c01b4f56b454` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-26T11:17:40.994Z | 200 | `sha256:612b7dcdf1cec346f73124254d6cdfca6b830b7a6201031e8d7103f7290926b5` |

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
