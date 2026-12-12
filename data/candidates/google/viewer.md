# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-12T12:58:03.945Z |
| 前一候选指纹 | `sha256:5c3a2765ccbd8bbe7617bec157985d6c75ef5ce5db8d8beb1688bba28f2e5483` |
| 本次候选指纹 | `sha256:641ee409710df75733bdb6fdd6038e7eeaa83fbcfeb3ddf8f2ea288653749514` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 2 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / google-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：* Grounding with Google Search{% sup %}*{% /sup %}<br>* Not available<br>* 5,000 free search requests per month (shared across all Gemini 3 and newer models), | 差异片段（新增；相同内容已省略）：{% callout type="warning" %}<br>Starting January 12, 2027, cache writes on all Gemini 4 models cost 1.25x your service tier's base input rate. In exchange, prompt caching becomes more predictable with a default minimum 5-minute TTL for the 95% read discount (0.05x). You can opt out of cache writes ahead of time. See [Upcoming Gemini 4 caching and pricing changes](/docs/caching#gemini-4-caching-pricing-changes).<br>{% /callout %} |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-4-caching-pricing-changes |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-12T12:58:02.930Z | 200 | `sha256:907479aca8acf021c71f33e13e35f320f8d0f063137be778f293aefda9eb059e` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-12T12:58:02.934Z | 200 | `sha256:67972ed3c51956a349d29d6b90467f875a23e776657930753cd12a8b93bf6602` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-12T12:58:03.056Z | 200 | `sha256:9efb7213f63a02378f58945817a2e283cc785e3cd0eeaf8af2ad39f7b8e7c570` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-12T12:58:03.052Z | 200 | `sha256:5cdb333d464a5471100e01f322d49161e3175f6cd08ed28f923146bc89ae014d` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-12T12:58:03.144Z | 200 | `sha256:9e562c385c25f981c4c7250c2ad6da0b59e4f66f8137bd85a7694e7a52075033` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-12T12:58:03.108Z | 200 | `sha256:695b76c63a185fca90eabbdfb80f5f3013b864b0d9b148d94ddd09820cd377f3` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-12T12:58:03.202Z | 200 | `sha256:c052556d20e3100f5fc339bcac92c5e0c0ecc54886e48bc0653b8125caf166a4` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-12T12:58:03.223Z | 200 | `sha256:e6044a8466e8d3ec140acb104c78dc41846fea15006246f7ce6229edde142cca` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-12T12:58:03.279Z | 200 | `sha256:798b04b7ea2c52ccdcdd7332e00a74eee9d68a8b02078fece5d3f2b8478e35c0` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-12T12:58:03.331Z | 200 | `sha256:59b19a5ba2045c701bbdbe5cbbdc8c5aee8519deca80e581e92104377626ea09` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-12T12:58:03.382Z | 200 | `sha256:9b6f6e3fa65b40a54448910d35dfed1d4f402e38616fc403b19820538fcc099a` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-12T12:58:03.451Z | 200 | `sha256:ca3d84719ecaeb5e5b48b225f010b579774c821c1e7ad9b6485d13ec1c07b697` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-12T12:58:03.582Z | 200 | `sha256:962c950c19ad7771b42571e884f6fb0d9f11922dd9ee5413fc9afca2a3ea4142` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-12T12:58:03.517Z | 200 | `sha256:ad338af871d92cc4bbedd1484eb86434fb4d25fabd5109a93d210fcf157cc972` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-12T12:58:03.632Z | 200 | `sha256:54c2cd87f4193aace4401b0d0c19d216047fc5fe09e9f63bb7018f94b7c85d4f` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-12T12:58:03.889Z | 200 | `sha256:6ac5fcc8ac290bf3b96c5c4f5117748ed1c6c0b74340c4b4b5ca7ed8dd36d089` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-12T12:58:03.945Z | 200 | `sha256:0117b1b5e8259533fbdb544dea65e222db1485016958bd9505bc4832150b5ad0` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：219 条
- 已生成 Offering：0 个

#### 适配器核对边界

- 页面线索留在文档观察区；目录提及不等于当前供应，价格线索不等于已解析的计费规则。
- 每个来源的覆盖状态为「尚未解析」，需由 Provider 专属解析逻辑形成字段事实后才能进入通用投影。
- 不调用需 API Key、Cookie 或登录会话的接口，不执行推理请求，也不采集单模型专属页面。

#### 已知边界

- models.list 需要 API Key 且按项目/API 权限列出账号可见模型；不使用凭证调用。
- Gemini Developer API 与 Vertex AI Model Garden 是不同服务与授权面；只采集已登记的 Gemini Developer API 来源。
- 模型指南、定价页与模型清单接口覆盖范围不同；价格页提及不能证明当前供应，API 行为示例不能证明逐模型能力。
- Batch 是请求处理模式与折扣，不是订阅 Plan，也不单独构成模型 Offering。
