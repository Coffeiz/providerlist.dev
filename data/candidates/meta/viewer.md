# meta 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `meta` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-31T04:19:16.455Z |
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
| global | `meta-models` · Meta Model API 通用模型目录与规格 | https://dev.meta.ai/docs/models | 2026-12-31T04:19:02.413Z | 200 | `sha256:84345a3b71e5c1607c7b1f97617d89b82c401af84fbb2a263162e9feb6cacea8` |
| global | `meta-pricing` · Meta Model API 按量定价与限额 | https://dev.meta.ai/docs/pricing-rate-limits | 2026-12-31T04:19:02.217Z | 200 | `sha256:8ff53b3dcfea951958c9afc9bdf9d086bd14e50e1ce109fd29e7c06f0183e6e1` |
| global | `meta-subscriptions` · Muse Code 订阅计划与权益 | https://dev.meta.ai/docs/muse-code/subscriptions | 2026-12-31T04:19:03.252Z | 200 | `sha256:c6484aa715d944e76c2af2795b3167a22c25250ec6dafda47b72186b2d6e7832` |
| global | `meta-models-list` · Meta models.list 账号可用目录 API 参考（实际调用需 Key） | https://dev.meta.ai/docs/api-reference/models/list-models | 2026-12-31T04:19:03.331Z | 200 | `sha256:fe4755ac597950bc35dcab8ce9ce9b415fd55995b4500c8425767e96cbda35b4` |
| global | `meta-api-reference` · Meta Model API 通用 API 参考 | https://dev.meta.ai/docs/api-reference | 2026-12-31T04:19:09.953Z | 200 | `sha256:5a715e5d35d36c3b70c956d67afca9ff4d3df09e85f143ede7999dc0d68db6c4` |
| global | `meta-files-upload-api` · Files API 上传文件参考 | https://dev.meta.ai/docs/api-reference/files/upload-file | 2026-12-31T04:19:03.997Z | 200 | `sha256:3e7745454f7124911b3ff3a3e5f6d60fe8b5f6dc2f4a3df5ec4f7b12b0954eee` |
| global | `meta-files-list-api` · Files API 列表参考 | https://dev.meta.ai/docs/api-reference/files/list-files | 2026-12-31T04:19:10.758Z | 200 | `sha256:9f0c4027f1ee4bc8033de25d034dd0da90cbd07a39edfafa101fa69c6d9c1ff2` |
| global | `meta-files-retrieve-api` · Files API 读取文件参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file | 2026-12-31T04:19:10.917Z | 200 | `sha256:a09678f7e73f9533d618949f773b6731a6d4cbe3b1864ddb1fa3b7d25f093b3a` |
| global | `meta-files-content-api` · Files API 下载文件内容参考 | https://dev.meta.ai/docs/api-reference/files/retrieve-file-content | 2026-12-31T04:19:11.710Z | 200 | `sha256:90ea5d6aa704922229fced94f35982fa116a0d899b638870e9ff1e789a51e81f` |
| global | `meta-files-delete-api` · Files API 删除文件参考 | https://dev.meta.ai/docs/api-reference/files/delete-file | 2026-12-31T04:19:12.116Z | 200 | `sha256:4b2b1a0a829c332c515e1c79d71e13ac5f6fd8f04c2eb69aa3372b230ba36a6b` |
| global | `meta-files-schemas` · Files API 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/files/schemas | 2026-12-31T04:19:13.749Z | 200 | `sha256:3aa0ca3c21875bc437213baf1f1d184e32c53cc6562c550f92b54475d5bfcb37` |
| global | `meta-protocols` · Responses、Chat Completions 与 Messages 协议 | https://dev.meta.ai/docs/protocols | 2026-12-31T04:19:12.979Z | 200 | `sha256:bfb4e15dd5c15e63d4fb6155f17362822a2392e30d75c14c54bf933d018b3a9e` |
| global | `meta-search-grounding` · Meta Model API 网页搜索工具 | https://dev.meta.ai/docs/search-grounding | 2026-12-31T04:19:14.503Z | 200 | `sha256:9abc68e5e0c033b771bbe4fe767f5b75514a637daf8fc31b106e734f5dc0f746` |
| global | `meta-image-create-api` · Muse Image 图片生成 API 参考 | https://dev.meta.ai/docs/api-reference/images/create-image | 2026-12-31T04:19:14.337Z | 200 | `sha256:718416513288bf12a4ae797c3fb7720726acb460b19edcc5eb2403135baf6223` |
| global | `meta-image-edit-api` · Muse Image 图片编辑 API 参考 | https://dev.meta.ai/docs/api-reference/images/edit-image | 2026-12-31T04:19:15.257Z | 200 | `sha256:8e2bdb8c30de1e2d772b91309d25a22f89b4337a15d20d67930d8a918f24c18a` |
| global | `meta-image-schemas` · Muse Image 请求与响应 Schema | https://dev.meta.ai/docs/api-reference/images/schemas | 2026-12-31T04:19:15.479Z | 200 | `sha256:7956dc7750eaceede9213846e4470108c9202a1a1b3cf908fec23a60d2400ea4` |
| global | `meta-voice-transcribe-api` · Muse Voice Transcribe 文件转录 API 参考 | https://dev.meta.ai/docs/api-reference/voice/transcribe | 2026-12-31T04:19:16.455Z | 200 | `sha256:58d1211721a88be92d6f1251aeb2c1314915d5437a585233b5b296708257e010` |
| global | `meta-voice-realtime-api` · Muse Voice Transcribe 实时 WebSocket API 参考 | https://dev.meta.ai/docs/api-reference/voice/realtime | 2026-12-31T04:19:16.214Z | 200 | `sha256:939530359c63077219f83a0796d6041d13dc66553e485999a949d5e70632934f` |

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
