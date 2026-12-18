# google 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `google` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | global |
| 观察时间（UTC） | 2026-12-18T03:11:16.035Z |
| 前一候选指纹 | `sha256:028c4004f5822b7914917144c8ca336979e25f22dacb23fb9c983b86d1cd32da` |
| 本次候选指纹 | `sha256:4b191cf8285f1798db7aa715ac5ee610cfee7f60d7d27fa45f168546554d0fd1` |
| 来源快照 | 17 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 0 项，更新 1 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / google-google-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除 32 项）<details><summary>展开完整差异</summary><ul><li>"google_search": {}</li><li>}</li><li>]</li><li>}'</li><li>```</li><li>You can learn more by trying the [Search tool</li><li>notebook](https://colab.research.google.com/github/google-gemini/cookbook/blob/main/quickstarts/Search_Grounding.ipynb).</li><li>## How grounding with Google Search works {#how-grounding-with-google-search-works}</li><li>When you enable the `google_search` tool, the model handles the entire workflow</li><li>of searching, processing, and citing information automatically.</li><li>![](https://www.gstatic.com/cloud-cms/0c893db002557e538dbe4c9afe8f5abf.png)</li><li>1. **User Prompt:** Your application sends a user's prompt to the Gemini API</li><li>with the `google_search` tool enabled.</li><li>2. **Prompt Analysis:** The model analyzes the prompt and determines if a</li><li>Google Search can improve the answer.</li><li>3. **Google Search:** If needed, the model automatically generates one or</li><li>multiple search queries and executes them.</li><li>4. **Search Results Processing:** The model processes the search results,</li><li>synthesizes the information, and formulates a response.</li><li>5. **Grounded Response:** The API returns a final, user-friendly response that</li><li>is grounded in the search results. This response includes the model's text</li><li>answer and `groundingMetadata` with the search queries, web results, and</li><li>citations.</li><li>## Understanding the grounding response {#understanding-the-grounding-response}</li><li>When a response is successfully grounded, the response includes a</li><li>`groundingMetadata` field. This structured data is essential for verifying</li><li>claims and building a rich citation experience in your application.</li><li>```json</li><li>{</li><li>"candidates": [</li><li>{</li><li>"content": {</li></ul></details> | 差异片段（新增 32 项）<details><summary>展开完整差异</summary><ul><li>Go</li><li>```go</li><li>package main</li><li>import (</li><li>"context"</li><li>"fmt"</li><li>"log"</li><li>"google.golang.org/genai"</li><li>)</li><li>func main() {</li><li>ctx := context.Background()</li><li>client, err := genai.NewClient(ctx, nil)</li><li>if err != nil {</li><li>log.Fatal(err)</li><li>}</li><li>config := &amp;genai.GenerateContentConfig{</li><li>Tools: []*genai.Tool{</li><li>{GoogleSearch: &amp;genai.GoogleSearch{}},</li><li>},</li><li>}</li><li>result, err := client.Models.GenerateContent(</li><li>ctx,</li><li>"gemini-4-hydrogen",</li><li>genai.Text("Who won the euro 2024?"),</li><li>config,</li><li>)</li><li>if err != nil {</li><li>log.Fatal(err)</li><li>}</li><li>fmt.Println(result.Text())</li><li>}</li><li>```</li></ul></details> |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| global | `google-models` · Google Gemini API 模型指南 | https://aistudio.google.com/docs/models?hl=en | 2026-12-18T03:11:14.126Z | 200 | `sha256:340a1006d7e2b4b9f1dad29a63e5074af2a71408f5e9d85c0a39f829e4684ba3` |
| global | `google-pricing` · Google Gemini Developer API 定价 | https://aistudio.google.com/docs/pricing?hl=en | 2026-12-18T03:11:14.230Z | 200 | `sha256:20dbf3e997e12910b4d4d0fa51d8c12715ec8c2401e0e78d7e22b0a01d0fec37` |
| global | `google-models-api` · Google models.list / models.get API 参考（实际清单需 API Key） | https://aistudio.google.com/api-reference/models?hl=en | 2026-12-18T03:11:14.369Z | 200 | `sha256:8c55cc1a77f77cce947b43cdfd4ed7d3d7bfb84951bfe98f8f3f7250cd91c1d7` |
| global | `google-api-overview` · Google Gemini API 通用端点与能力概览 | https://aistudio.google.com/api-reference?hl=en | 2026-12-18T03:11:14.331Z | 200 | `sha256:672629a0b0dbcc1acbfbf032ab8fca4440592fb30e8884d0093205a639fcee8f` |
| global | `google-generate-content-api` · Google Gemini GenerateContent 工具配置与 API Schema | https://aistudio.google.com/api-reference/generate-content?hl=en | 2026-12-18T03:11:14.696Z | 200 | `sha256:17a75363ff1717111c1e4080942c7ded968aa3099e54e9b2519fb0d3ed9c963e` |
| global | `google-batch` · Google Gemini API Batch 模式与计费说明 | https://aistudio.google.com/docs/batch-api | 2026-12-18T03:11:14.456Z | 200 | `sha256:4545aaa3d362963390556b77baa035a2718007eb289f972e217922b0810a2996` |
| global | `google-batch-api-schema` · Google Gemini API Batch 请求与响应 Schema | https://aistudio.google.com/api-reference/batch-api?hl=en | 2026-12-18T03:11:14.760Z | 200 | `sha256:444e00049029b37eac038546e5cbadaf493f739a9d87b004a89d5697132299e6` |
| global | `google-tools` · Google Gemini API 内置工具与能力说明 | https://aistudio.google.com/docs/tools?hl=en | 2026-12-18T03:11:14.783Z | 200 | `sha256:3c7bdd4115aa745d8fcdc6dba891ff3e6afcdbf27b4316d7f5551ca5fd1a7608` |
| global | `google-code-execution` · Google Gemini API Code execution 输入与结果格式 | https://aistudio.google.com/docs/code-execution | 2026-12-18T03:11:14.851Z | 200 | `sha256:6a4e5b9e1ec3b000d689cebb85701102fa692a4cc1880b2b5ba11026f5179270` |
| global | `google-google-search` · Google Gemini API Grounding with Google Search 输入与响应 | https://aistudio.google.com/docs/google-search?generate-content=true&amp;hl=en | 2026-12-18T03:11:14.877Z | 200 | `sha256:55cc3d5c009b16c38e1722303b937bdf7805a748071f2301b76d1e488b5a6abb` |
| global | `google-google-maps` · Google Gemini API Grounding with Google Maps 输入与响应 | https://aistudio.google.com/docs/maps-grounding?generate-content=true&amp;hl=en | 2026-12-18T03:11:14.969Z | 200 | `sha256:dcf1354d966d49d83cd89a8f9c56ea250dbfc71402df59990e9851913549cb95` |
| global | `google-url-context` · Google Gemini API URL Context 输入与响应 | https://aistudio.google.com/docs/url-context?generate-content=true&amp;hl=en | 2026-12-18T03:11:14.958Z | 200 | `sha256:8bd6570d729c4c7a0ffd39c3610ee15f40cb5999f990f34518fd1e695c49ead6` |
| global | `google-openai-compatibility` · Google Gemini API OpenAI 兼容接口 | https://aistudio.google.com/docs/openai?hl=en | 2026-12-18T03:11:15.044Z | 200 | `sha256:7971be6bdf800a46a47f3462c59c86ba815f4b7c2eff36fc831b3d1db002c56a` |
| global | `google-live-api` · Google Gemini API Live WebSocket 接口参考 | https://aistudio.google.com/api-reference/live | 2026-12-18T03:11:15.060Z | 200 | `sha256:fd66ef6ddb6a059c67fa72ac8095a8bf81f469f5ef732c3f2ceb969c67cee39c` |
| global | `google-billing` · Google Gemini API Free/Paid 层级与付款方式 | https://aistudio.google.com/docs/billing?hl=en | 2026-12-18T03:11:15.973Z | 200 | `sha256:dc19472715b745f1c57ba668a9f143a43ccae67fed43afc25991e550f9f88f0a` |
| global | `google-consumer-plans-us` · Google Google One 美国 Google AI 订阅计划 | https://one.google.com/about/plans?hl=en_US | 2026-12-18T03:11:15.328Z | 200 | `sha256:7fc5c88ffc071ea6a30269456cc8051eee737b59ef92ce8799e94ecf66744e49` |
| global | `google-files-api` · Google Gemini API Files 与 File Search API | https://aistudio.google.com/docs/file-search?hl=en | 2026-12-18T03:11:16.035Z | 200 | `sha256:9fa7a8de1be3f51bb3d7e86480236872aa8e8ee44904ef708be51cd2b33851d3` |

## google 专属证据与核对说明

### Google Gemini API 官方通用资料采集候选

- 来源快照：17 份
- 文档观察：17 份；模型 ID 提及：220 条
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
