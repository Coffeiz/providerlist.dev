# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-29T05:16:48.977Z |
| 前一候选指纹 | `sha256:edc1bbe12cd7bc53a35cec482dfb472be3763337f4147218e4935ae3f79c1389` |
| 本次候选指纹 | `sha256:2664e41249a660cab6da6370b1ad69b0eb03535825e9b8583e2b7e4ecd80d8d5` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 2 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / google-batch

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：});<br>console.log(response);<br>```<br>Java<br>```java<br>import java.util.Arrays;<br>import com.google.genai.Client;<br>import com.google.genai.types.BatchJob;<br>import com.google.genai.types.BatchJobSource;<br>import com.google.genai.types.Content; | 差异片段（新增；相同内容已省略）：&gt; **Note:**<br>&gt;<br>&gt; For high-volume classification, multi-label tagging,<br>&gt; moderation, or rubric scoring, use<br>&gt; [Gemini Decision 2](/docs/models/gemini-decision-2) with the<br>&gt; [Decisions API](/docs/decisions-api). The model evaluates 1 to 1,000 yes/no,<br>&gt; choice, or score questions per input and returns calibrated probabilities. The<br>&gt; Decisions API does not support Batch API, but it processes shared input once<br>&gt; per request. With zero output tokens, it often costs less than Batch. See<br>&gt; [Gemini Decision 2 pricing](/docs/pricing#gemini-decision-2) for current rates. |
| model id mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：gemini-decision-2 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-29T05:16:48.042Z | 200 | `sha256:3e775dc00a6f88917416b356a71a3decb0cd1a6daec4ff7a0ea553ebaf33015d` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-29T05:16:47.973Z | 200 | `sha256:7891643b0be922474a262954e1d09eea1a5877abe03d2c0a234c77f482255de3` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-29T05:16:48.144Z | 200 | `sha256:8c55cc1a77f77cce947b43cdfd4ed7d3d7bfb84951bfe98f8f3f7250cd91c1d7` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-29T05:16:48.095Z | 200 | `sha256:672629a0b0dbcc1acbfbf032ab8fca4440592fb30e8884d0093205a639fcee8f` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-29T05:16:48.307Z | 200 | `sha256:05084ccd51ba3212bf3212652cfbc727305cfe021860b8ae52dd7bb42c06dafe` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-29T05:16:48.271Z | 200 | `sha256:bbcc3d220cddad2414d2682bb12255a97eaadd83cb7b636a44b83efef97c1ab0` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-29T05:16:48.387Z | 200 | `sha256:f54eb5b092c32fb0fc3d1b2b4efee64cfce7349d57073588c4739455087f4de2` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-29T05:16:48.361Z | 200 | `sha256:3c7bdd4115aa745d8fcdc6dba891ff3e6afcdbf27b4316d7f5551ca5fd1a7608` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-29T05:16:48.446Z | 200 | `sha256:795fbb38cb6ce48d86eebe6c2a171ae7eaa21c2aa8c8f3f859ff975b7e621ce3` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-29T05:16:48.436Z | 200 | `sha256:8567792dca9ffbad0b2a643b97228d6d823062c85cd112d4a7425f131efee938` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-29T05:16:48.572Z | 200 | `sha256:61626a96399218ba56d37f9698a05da565c570155c49b366e727905213d92995` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-29T05:16:48.495Z | 200 | `sha256:18bcd871658cc2ace24f3c4cc193ff26bdd3e8b1d77f014cc11c897afa4c1ff4` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-29T05:16:48.629Z | 200 | `sha256:2ad7669d1b65872b2b4221898086129cf21bbd229356bad825fdb6421cac67dd` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-29T05:16:48.623Z | 200 | `sha256:fd66ef6ddb6a059c67fa72ac8095a8bf81f469f5ef732c3f2ceb969c67cee39c` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-29T05:16:48.687Z | 200 | `sha256:d4bfc92eae0839eb3c7fee4bc742ba03697c8b49dcad1c2898271e5618160ab9` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-29T05:16:48.863Z | 200 | `sha256:20b11b055e94897b429970eaf926fc0d8f346ee2781c58c6e389904955f3a843` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-29T05:16:48.977Z | 200 | `sha256:62dd6676232302d06a6841d38b428abe0fd161b4d82d501f68b99250e4e424ce` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：228 条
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
