# volcengine 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `volcengine` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn |
| 观察时间（UTC） | 2026-12-05T13:21:25.110Z |
| 前一候选指纹 | 首次观察 |
| 本次候选指纹 | `sha256:71a2167eda017fe4f806a5f9c1260722fa967c7faa09529d669ba1e78b473889` |
| 来源快照 | 13 份 |

## 变更摘要

首次观察；以下逐项列出本次取得的候选事实。

变更统计：新增 2539 项，更新 0 项，缺席待核实 0 项。

## 字段变化

### Provider / volcengine

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| collection notes | 新增 | 未记录 | • 方舟各市场、地域和 Coding Plan 作为不同服务/计费范围处理；不跨市场推断。 |
| ir version | 新增 | 未记录 | 1.0.0 |
| 服务商（provider_id） | 新增 | 未记录 | volcengine |
| source refs | 新增 | 未记录 | 列表（13 项）<details><summary>展开完整内容</summary><ul><li>volcengine-model-list</li><li>volcengine-model-pricing</li><li>volcengine-model-billing</li><li>volcengine-chat-api</li><li>volcengine-create-model-responses-api</li><li>volcengine-messages-api</li><li>volcengine-web-search</li><li>volcengine-responses-api-migration</li><li>volcengine-integrate-third-party-tools</li><li>volcengine-coding-plan-overview</li><li>volcengine-coding-plan-faq</li><li>volcengine-agent-plan-overview</li><li>volcengine-agent-plan-faq</li></ul></details> |

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 第 1 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 1 项 › note | 新增 | 未记录 | 官方模型目录明确列出的模型 ID 已映射为中国区 listed_current Offering；这不表示账号已开通或 API 调用成功。 |
| 第 1 项 › record count | 新增 | 未记录 | 35 |
| 第 1 项 › record unit | 新增 | 未记录 | unique current model IDs |
| 第 1 项 › scope | 新增 | 未记录 | model_catalog |
| 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| 第 1 项 › 状态（status） | 新增 | 未记录 | complete |
| 第 2 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 2 项 › note | 新增 | 未记录 | Token 在线常规、低优先级与批量价格已按官方价格表行映射，并保留峰谷时段、服务档位和计费模式；其他价格章节仍需映射或 Review。 |
| 第 2 项 › record count | 新增 | 未记录 | 7 |
| 第 2 项 › record unit | 新增 | 未记录 | mapped PriceFact records |
| 第 2 项 › scope | 新增 | 未记录 | pricing |
| 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| 第 2 项 › 状态（status） | 新增 | 未记录 | partial |
| 第 3 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 3 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 3 项 › scope | 新增 | 未记录 | pricing |
| 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-billing |
| 第 3 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 4 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 4 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 4 项 › scope | 新增 | 未记录 | documentation |
| 第 4 项 › source ref | 新增 | 未记录 | volcengine-chat-api |
| 第 4 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 5 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 5 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 5 项 › scope | 新增 | 未记录 | documentation |
| 第 5 项 › source ref | 新增 | 未记录 | volcengine-create-model-responses-api |
| 第 5 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 6 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 6 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 6 项 › scope | 新增 | 未记录 | documentation |
| 第 6 项 › source ref | 新增 | 未记录 | volcengine-messages-api |
| 第 6 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 7 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 7 项 › note | 新增 | 未记录 | 官方联网搜索文档已解析并映射输入、输出；该来源仍按文档范围记录。 |
| 第 7 项 › scope | 新增 | 未记录 | documentation |
| 第 7 项 › source ref | 新增 | 未记录 | volcengine-web-search |
| 第 7 项 › 状态（status） | 新增 | 未记录 | partial |
| 第 8 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 8 项 › note | 新增 | 未记录 | 联网搜索请求输入项和响应字段从官方示例解析；保留同一市场其他未覆盖能力。 |
| 第 8 项 › record count | 新增 | 未记录 | 1 |
| 第 8 项 › record unit | 新增 | 未记录 | independent Capability records |
| 第 8 项 › scope | 新增 | 未记录 | capability |
| 第 8 项 › source ref | 新增 | 未记录 | volcengine-web-search |
| 第 8 项 › 状态（status） | 新增 | 未记录 | partial |
| 第 9 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 9 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 9 项 › scope | 新增 | 未记录 | documentation |
| 第 9 项 › source ref | 新增 | 未记录 | volcengine-responses-api-migration |
| 第 9 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 10 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 10 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 10 项 › scope | 新增 | 未记录 | documentation |
| 第 10 项 › source ref | 新增 | 未记录 | volcengine-integrate-third-party-tools |
| 第 10 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 11 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 11 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 11 项 › scope | 新增 | 未记录 | plan |
| 第 11 项 › source ref | 新增 | 未记录 | volcengine-coding-plan-overview |
| 第 11 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 12 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 12 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 12 项 › scope | 新增 | 未记录 | documentation |
| 第 12 项 › source ref | 新增 | 未记录 | volcengine-coding-plan-faq |
| 第 12 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 13 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 13 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 13 项 › scope | 新增 | 未记录 | plan |
| 第 13 项 › source ref | 新增 | 未记录 | volcengine-agent-plan-overview |
| 第 13 项 › 状态（status） | 新增 | 未记录 | not_parsed |
| 第 14 项 › 市场（market） | 新增 | 未记录 | cn |
| 第 14 项 › note | 新增 | 未记录 | 来源线索保留在观察区，尚未映射为可投影 Provider 领域字段。 |
| 第 14 项 › scope | 新增 | 未记录 | documentation |
| 第 14 项 › source ref | 新增 | 未记录 | volcengine-agent-plan-faq |
| 第 14 项 › 状态（status） | 新增 | 未记录 | not_parsed |

### 文档观察

#### 来源 / volcengine-agent-plan-faq

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • &#124;Base URL 与 API Key &#124;在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 获取专属 Base URL 和专属 API Key。 &#124;在 [Coding Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 获取专属 Base URL 和 API Key（方舟 API Key）。 &#124; |
| capability mentions | 新增 | 未记录 | • &#124;模型范围 &#124;语言模型、向量化模型、视觉模型（生图模型、生视频模型）、语音模型 &#124;语言模型、向量化模型 &#124; |
| excerpt | 新增 | 未记录 | # 常见问题<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>&lt;span id="about-agent-plan"&gt;&lt;/span&gt;<br># 关于 Agent Plan<br>&lt;span id="agent-plan-vs-coding-plan"&gt;&lt;/span&gt;<br>## Agent Plan 和 Coding Plan 有什么区别？<br>Agent Plan 是在 Coding Plan 基础上升级推出的全新订阅包。具体区别如下：<br>&#124;对比 &#124;Agent Plan &#124;Coding Plan &#124;<br>&#124;---&#124;---&#124;---&#124;<br>&#124;核心定位 &#124;主打 Agent 场景，向多模态及 Harness 发展的全新订阅式大模型服务套餐包。 &#124;主打 Coding 场景，面向个人开发者推出的订阅式 Coding 大模型服务套餐包。 &#124;<br>&#124;模型范围 &#124;语言模型、向量化模型、视觉模型（生图模型、生视频模型）、语音模型 &#124;语言模型、向量化模型 &#124;<br>&#124;Harness &#124;豆包搜索、Agent 进化、AI Native 应用开发底座、Agent 记忆等 &#124;/ &#124;<br>&#124;Base URL 与 API Key &#124;在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 获取专属 Base URL 和专属 API Key。 &#124;在 [Coding Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 获取专属 Base URL 和 API Key（方舟 API Key）。 &#124;<br>&#124;套餐信息 &#124;4 档套餐，灵活可选择 &#124;2 档套餐 &#124;<br>&#124;计费方式 &#124;按照 Agent 燃料值（AFP）消费抵扣，额度用量清晰可查。 &#124;预估模型调用次数 &#124; |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • &lt;span id="about-agent-plan"&gt;&lt;/span&gt;<br>• # 关于 Agent Plan<br>• &lt;span id="agent-plan-vs-coding-plan"&gt;&lt;/span&gt;<br>• ## Agent Plan 和 Coding Plan 有什么区别？<br>• Agent Plan 是在 Coding Plan 基础上升级推出的全新订阅包。具体区别如下：<br>• &#124;对比 &#124;Agent Plan &#124;Coding Plan &#124;<br>• &#124;Base URL 与 API Key &#124;在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 获取专属 Base URL 和专属 API Key。 &#124;在 [Coding Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 获取专属 Base URL 和 API Key（方舟 API Key）。 &#124; |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-agent-plan-faq |
| source ref | 新增 | 未记录 | volcengine-agent-plan-faq |
| structured records › 第 1 项 › coding plan evidence | 新增 | 未记录 | &#124;核心定位 &#124;主打 Agent 场景，向多模态及 Harness 发展的全新订阅式大模型服务套餐包。 &#124;主打 Coding 场景，面向个人开发者推出的订阅式 Coding 大模型服务套餐包。 &#124; |
| structured records › 第 2 项 › coding plan evidence | 新增 | 未记录 | &#124;模型范围 &#124;语言模型、向量化模型、视觉模型（生图模型、生视频模型）、语音模型 &#124;语言模型、向量化模型 &#124; |
| structured records › 第 3 项 › coding plan evidence | 新增 | 未记录 | &#124;Base URL 与 API Key &#124;在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 获取专属 Base URL 和专属 API Key。 &#124;在 [Coding Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 获取专属 Base URL 和 API Key（方舟 API Key）。 &#124; |
| structured records › 第 4 项 › coding plan evidence | 新增 | 未记录 | &#124;套餐信息 &#124;4 档套餐，灵活可选择 &#124;2 档套餐 &#124; |
| structured records › 第 5 项 › coding plan evidence | 新增 | 未记录 | &#124;计费方式 &#124;按照 Agent 燃料值（AFP）消费抵扣，额度用量清晰可查。 &#124;预估模型调用次数 &#124; |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › headers | 新增 | 未记录 | • 对比<br>• Agent Plan<br>• Coding Plan |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › heading | 新增 | 未记录 | Agent Plan 和 Coding Plan 有什么区别？ |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › rows › 记录 Base URL 与 API Key | 新增 | 未记录 | • Base URL 与 API Key<br>• 在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 获取专属 Base URL 和专属 API Key。<br>• 在 [Coding Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 获取专属 Base URL 和 API Key（方舟 API Key）。 |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › rows › 记录 Harness | 新增 | 未记录 | • Harness<br>• 豆包搜索、Agent 进化、AI Native 应用开发底座、Agent 记忆等<br>• / |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › rows › 记录 套餐信息 | 新增 | 未记录 | • 套餐信息<br>• 4 档套餐，灵活可选择<br>• 2 档套餐 |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › rows › 记录 核心定位 | 新增 | 未记录 | • 核心定位<br>• 主打 Agent 场景，向多模态及 Harness 发展的全新订阅式大模型服务套餐包。<br>• 主打 Coding 场景，面向个人开发者推出的订阅式 Coding 大模型服务套餐包。 |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › rows › 记录 模型范围 | 新增 | 未记录 | • 模型范围<br>• 语言模型、向量化模型、视觉模型（生图模型、生视频模型）、语音模型<br>• 语言模型、向量化模型 |
| tables › 记录 Agent Plan 和 Coding Plan 有什么区别？ › rows › 记录 计费方式 | 新增 | 未记录 | • 计费方式<br>• 按照 Agent 燃料值（AFP）消费抵扣，额度用量清晰可查。<br>• 预估模型调用次数 |
| title | 新增 | 未记录 | 常见问题 |

#### 来源 / volcengine-agent-plan-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | 空列表 |
| capability mentions | 新增 | 未记录 | 列表（22 项）<details><summary>展开完整内容</summary><ul><li>* **全模态模型及 Harness 升级**：提供文本生成、图像生成、视频生成、向量化等能力模型，新增豆包搜索等专属 Harness。</li><li>![20260706-141656.jpeg](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/20260706-141656.jpeg)</li><li>![img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg](https://arkdocs.tos-cn-beijing.volces.com/images/agent-plan/img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg)</li><li>&gt; Small 、Medium 套餐仅供轻量化体验，不支持视频生成，建议选购 Large 和 Max 这两种支持视频生成套餐。</li><li>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124; \</li><li>&#124; &#124; &#124; &#124; &#124;音频 &#124; &#124; &#124; &#124; &#124;</li><li>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;</li><li>&#124;^^&#124;向量化 &#124;doubao-embedding-vision &#124;* 上下文窗口：128K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \</li><li>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.0 &#124;\- &#124;文本 &#124;\- &#124;\-  &#124;● &#124;● &#124; \</li><li>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.0-fast &#124;\- &#124;文本 &#124;\- &#124;\-  &#124;● &#124;● &#124; \</li><li>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.0-mini &#124;\- &#124;文本 &#124;\- &#124;\-  &#124;● &#124;● &#124; \</li><li>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.5 &#124;\- &#124;文本 &#124;\- &#124;\- &#124;● &#124;● &#124; \</li><li>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.5-flash &#124;\- &#124;文本 &#124;\- &#124;\- &#124;● &#124;● &#124; \</li><li>&#124;^^&#124;语音模型 &#124;doubao-seed-tts-2.0 &#124;\- &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124;</li><li>&#124;^^&#124;语音模型 &#124;doubao-seed-asr-2.0 &#124;\- &#124;音频 &#124;● &#124;● &#124;● &#124;● &#124;</li><li>&gt; * 图片生成模型、视频生成模型、语音模型、Harness 没有5小时、周额度限制，仅受模型日额度、套餐月额度限制。</li><li>* 日限额：每日 00:00:00 重置日限额（仅限视觉模型、语音模型、Harness）。</li><li>&gt; * 文本生成模型、向量化模型：开启超额后付费后，当触达5小时限额、周限额或月限额时，将自动切换至超额后付费模式。套餐周期额度刷新后，会自动切换至套餐内抵扣。</li><li>&gt; * 语音模型、Harness：没有5小时限额与周限额；开启超额后付费后，仅在触达月限额时才会自动切换至超额后付费模式。</li><li>* 文本生成模型及向量化模型不可用于 API 调用，在非 AI 工具中使用 Agent Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。</li><li>![image-20260923-153708-728.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-153708-728.png)</li><li>![image-20260923-153450-972.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-153450-972.png)</li></ul></details> |
| excerpt | 新增 | 未记录 | # 套餐概览<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>方舟 Agent Plan 是面向个人用户推出的订阅式大模型服务套餐包，新增支持全模态模型及专属 Harness，采用精细化积分计费模式，助力开启 Agent 场景的全新体验。<br>&lt;span id="core-advantages"&gt;&lt;/span&gt;<br>## 核心优势<br>* **全模态模型及 Harness 升级**：提供文本生成、图像生成、视频生成、向量化等能力模型，新增豆包搜索等专属 Harness。<br>* **量大管饱性价比高**：灵活提供 Small、Medium、Large、Max 四档套餐，兼顾大容量与高性价比，相较于后付费模式，享受更高折扣。<br>* **兼容主流编程与 Agent 工具**：多生态兼容，无缝接入 OpenClaw、Hermes Agent、Claude Code、OpenCode 等主流编程及 Agent 工具。<br>* **包月省心管理**：包月形式订阅，减少预算管理负担。<br>* **用量清晰可查**：采用 Agent 燃料值（Agent Fuel Point，后简称 AFP）作为统一用量单位，额度用量清晰可查。<br>方舟 Coding 开发者交流群<br>飞书扫码进群，交流 AI Coding 实践与心得<br>![20260706-141656.jpeg](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/20260706-141656.jpeg)<br>方舟 Agent 开发者交流群<br>飞书扫码进群，交流 Agent 开发与应用(如 OpenClaw)<br>![img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg](https://arkdocs.tos-cn-beijing.volces.com/images/agent-plan/img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg)<br>&lt;span id="quick-start"&gt;&lt;/span&gt;<br>## 快速开始<br>已购买套餐用户？参考[快速开始](/docs/agent-plan-personal-get-started) 开启 AI 工具使用之旅。<br>&lt;span id="plan-details"&gt;&lt;/span&gt;<br>## 套餐权益<br>&gt; **注意**<br>&gt;<br>&gt; Small 、Medium 套餐仅供轻量化体验，不支持视频生成，建议选购 Large 和 Max 这两种支持视频生成套餐。<br>&lt;span id="supported-models-harness"&gt;&lt;/span&gt;<br>### 支持模型及 Harness<br>&gt; **注意**<br>&gt;<br>&gt; * Agent Plan 针对指定模型提供限时优惠，当前进行中的活动覆盖 Auto 模式、glm-5.4、deepseek-v4.1-flash、deepseek-v4.1-flash-economy、kimi-k2.8-preview、kimi-k3.1-pro。具体活动时间、活动状态与优惠规则请以 [Agent/Coding Plan 指定模型抵扣系数限时折扣活动](/docs/agent-plan-personal-model-discount) 为准。<br>&gt; * `glm-5.4`、`glm-5.3`、`glm-5.3-flash`、`deepseek-v4.1-flash`、`deepseek-v4.1-flash-economy`、`deepseek-v4-flash`、`deepseek-v4-pro`、`kimi-k3.1-pro`、`kimi-k3` `即将下线`、`kimi-k2.8-preview` 支持 1M 上下文窗口用于包含大型代码库的长会话。在工具中开启 1M 上下文的方案可参见 [Claude Code](/docs/agent-plan-personal-claude-code#extended-context)、[OpenCode](/docs/agent-plan-personal-opencode#method-2-manual)、[OpenClaw](/docs/agent-plan-personal-openclaw#method-2-manual)。<br>不同套餐支持的模型及 Harness 不同，详细信息如下：<br>&#124;分类 &#124;领域 &#124;模型名称 &#124;长度限制(token) &#124;输入模态 &#124;Small &#124;Medium &#124;Large &#124;Max &#124;<br>&#124;---&#124;---&#124;---&#124;---&#124;---&#124;---&#124;---&#124;---&#124;---&#124;<br>&#124;模型 &#124;文本生成 &#124;ark-code-latest &#124;以实际调用模型为准 &#124;以实际调用模型为准 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124;&gt; 对应 Auto 模型 &#124; &#124; &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（极速） &#124;doubao-seed-2.0-mini &#124;* 上下文窗口：256K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：128K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;音频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（标准） &#124;doubao-seed-2.1-lite &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：256K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;音频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（标准） &#124;deepseek-v4-flash &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：384K &#124; &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（标准） &#124;glm-5.3-flash &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：128K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;doubao-seed-2.1-pro &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：256K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;doubao-seed-evolving &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：256K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;glm-5.4 &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：128K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;glm-5.3 (glm-latest) &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：128K &#124; &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;kimi-k2.8-preview &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：128k &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;deepseek-v4-pro &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：384K &#124; &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;kimi-k3 &#124;* 上下文窗口：1024K &#124;文本 &#124;\- &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：128K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;kimi-k3.1-pro &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：1024K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;deepseek-v4.1-flash &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：384K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;文本生成（进阶） &#124;deepseek-v4.1-flash-economy &#124;* 上下文窗口：1024K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124;* 最大输出：384K &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;向量化 &#124;doubao-embedding-vision &#124;* 上下文窗口：128K &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;图片生成 &#124;doubao-seedream-5-0-pro &#124;\- &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;图片生成 &#124;doubao-seedream-5.0-flash &#124;\- &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;图片生成 &#124;doubao-seedream-5.5 &#124;\- &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.0 &#124;\- &#124;文本 &#124;\- &#124;\-  &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.0-fast &#124;\- &#124;文本 &#124;\- &#124;\-  &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.0-mini &#124;\- &#124;文本 &#124;\- &#124;\-  &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.5 &#124;\- &#124;文本 &#124;\- &#124;\- &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;视频 &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; &#124;音频 &#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124;视频生成 &#124;doubao-seedance-2.5-flash &#124;\- &#124;文本 &#124;\- &#124;\- &#124;● &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124;图片 &#124; &#124; &#124; &#124; &#124; \ |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | 列表（34 项）<details><summary>展开完整内容</summary><ul><li>方舟 Agent Plan 是面向个人用户推出的订阅式大模型服务套餐包，新增支持全模态模型及专属 Harness，采用精细化积分计费模式，助力开启 Agent 场景的全新体验。</li><li>![20260706-141656.jpeg](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/20260706-141656.jpeg)</li><li>![img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg](https://arkdocs.tos-cn-beijing.volces.com/images/agent-plan/img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg)</li><li>已购买套餐用户？参考[快速开始](/docs/agent-plan-personal-get-started) 开启 AI 工具使用之旅。</li><li>&lt;span id="plan-details"&gt;&lt;/span&gt;</li><li>&gt; * Agent Plan 针对指定模型提供限时优惠，当前进行中的活动覆盖 Auto 模式、glm-5.4、deepseek-v4.1-flash、deepseek-v4.1-flash-economy、kimi-k2.8-preview、kimi-k3.1-pro。具体活动时间、活动状态与优惠规则请以 [Agent/Coding Plan 指定模型抵扣系数限时折扣活动](/docs/agent-plan-personal-model-discount) 为准。</li><li>&gt; * `glm-5.4`、`glm-5.3`、`glm-5.3-flash`、`deepseek-v4.1-flash`、`deepseek-v4.1-flash-economy`、`deepseek-v4-flash`、`deepseek-v4-pro`、`kimi-k3.1-pro`、`kimi-k3` `即将下线`、`kimi-k2.8-preview` 支持 1M 上下文窗口用于包含大型代码库的长会话。在工具中开启 1M 上下文的方案可参见 [Claude Code](/docs/agent-plan-personal-claude-code#extended-context)、[OpenCode](/docs/agent-plan-personal-opencode#method-2-manual)、[OpenClaw](/docs/agent-plan-personal-openclaw#method-2-manual)。</li><li>采用积分（AFP）抵扣模式，详细抵扣规则请参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)。</li><li>您可以在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 查看模型调用明细、Harness用量明细信息。模型调用明细数据存在 0.5 - 1天的延迟。超额后付费部分用量仅作预估，实际以账单为准。</li><li>&lt;span id="plan-validity"&gt;&lt;/span&gt;</li><li>* **未开启超额后付费**：套餐额度在时间周期内耗尽后，需要等待下一个周期自动恢复额度，不会消耗其他资源包或账户余额。抵扣规则参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)。</li><li>* **开启超额后付费**：在套餐周期内额度未用尽时优先抵扣套餐额度；当套餐周期内额度用尽时，无需修改任何配置信息（如 Base URL、API Key、模型名称），系统将自动切换至超额后付费模式继续使用，并产生后付费账单。具体规则与操作参见 [超额后付费规则](/docs/agent-plan-personal-over-quota-postpaid-rules) 和 [超额后付费管理](/docs/agent-plan-personal-over-quota-postpaid-management)。</li><li>Agent Plan 套餐满足正常开发需求的 TPM，超高 TPM 建议使用后付费 API。推荐的使用项目数量如下：</li><li>* 文本生成模型及向量化模型不可用于 API 调用，在非 AI 工具中使用 Agent Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。</li><li>&lt;span id="subscription-rules"&gt;&lt;/span&gt;</li><li>![image-20260923-153708-728.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-153708-728.png)</li><li>![image-20260923-153450-972.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-153450-972.png)</li><li>使用 Agent Plan 套餐时遇到报错，可查看对应的报错场景并定位问题，具体可参考[错误码](/docs/error-codes)。</li><li>**[Claude Code](/docs/agent-plan-personal-claude-code)**</li><li>**[TraeCode](/docs/agent-plan-personal-trae)**</li><li>**[Roo Code](https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-other-tools#e60a76e3)**</li><li>**[Codex CLI](/docs/agent-plan-personal-codex)**</li><li>**[Pi](/docs/agent-plan-personal-pi)**</li><li>**[OpenCode](/docs/agent-plan-personal-opencode)**</li><li>**[Cline](/docs/agent-plan-personal-other-tools)**</li><li>**[Kilo Code](/docs/agent-plan-personal-other-tools)**</li><li>**[WorkBuddy](/docs/agent-plan-personal-workbuddy)**</li><li>**[ZCode](/docs/agent-plan-personal-zcode)**</li><li>**[OpenClaw](/docs/agent-plan-personal-openclaw)**</li><li>**[Cursor](/docs/agent-plan-personal-other-tools)**</li><li>**[Hermes Agent](/docs/agent-plan-personal-hermes-agent)**</li><li>**[DeepSeek Harness](/docs/agent-plan-personal-deepseek-harness)**</li><li>**[OpenAI4S](/docs/agent-plan-personal-openai4s)**</li><li>[常见问题](/docs/agent-plan-personal-faq)</li></ul></details> |
| scope | 新增 | 未记录 | plan |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-agent-plan-overview |
| source ref | 新增 | 未记录 | volcengine-agent-plan-overview |
| structured records › 第 1 项 › coding plan evidence | 新增 | 未记录 | # 套餐概览 |
| structured records › 第 2 项 › coding plan evidence | 新增 | 未记录 | 方舟 Agent Plan 是面向个人用户推出的订阅式大模型服务套餐包，新增支持全模态模型及专属 Harness，采用精细化积分计费模式，助力开启 Agent 场景的全新体验。 |
| structured records › 第 3 项 › coding plan evidence | 新增 | 未记录 | * **全模态模型及 Harness 升级**：提供文本生成、图像生成、视频生成、向量化等能力模型，新增豆包搜索等专属 Harness。 |
| structured records › 第 4 项 › coding plan evidence | 新增 | 未记录 | * **量大管饱性价比高**：灵活提供 Small、Medium、Large、Max 四档套餐，兼顾大容量与高性价比，相较于后付费模式，享受更高折扣。 |
| structured records › 第 5 项 › coding plan evidence | 新增 | 未记录 | * **用量清晰可查**：采用 Agent 燃料值（Agent Fuel Point，后简称 AFP）作为统一用量单位，额度用量清晰可查。 |
| structured records › 第 6 项 › coding plan evidence | 新增 | 未记录 | 已购买套餐用户？参考[快速开始](/docs/agent-plan-personal-get-started) 开启 AI 工具使用之旅。 |
| structured records › 第 7 项 › coding plan evidence | 新增 | 未记录 | ## 套餐权益 |
| structured records › 第 8 项 › coding plan evidence | 新增 | 未记录 | &gt; Small 、Medium 套餐仅供轻量化体验，不支持视频生成，建议选购 Large 和 Max 这两种支持视频生成套餐。 |
| structured records › 第 9 项 › coding plan evidence | 新增 | 未记录 | ### 支持模型及 Harness |
| structured records › 第 10 项 › coding plan evidence | 新增 | 未记录 | &gt; * Agent Plan 针对指定模型提供限时优惠，当前进行中的活动覆盖 Auto 模式、glm-5.4、deepseek-v4.1-flash、deepseek-v4.1-flash-economy、kimi-k2.8-preview、kimi-k3.1-pro。具体活动时间、活动状态与优惠规则请以 [Agent/Coding Plan 指定模型抵扣系数限时折扣活动](/docs/agent-plan-personal-model-discount) 为准。 |
| structured records › 第 11 项 › coding plan evidence | 新增 | 未记录 | 不同套餐支持的模型及 Harness 不同，详细信息如下： |
| structured records › 第 12 项 › coding plan evidence | 新增 | 未记录 | &#124;分类 &#124;领域 &#124;模型名称 &#124;长度限制(token) &#124;输入模态 &#124;Small &#124;Medium &#124;Large &#124;Max &#124; |
| structured records › 第 13 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;文本生成 &#124;ark-code-latest &#124;以实际调用模型为准 &#124;以实际调用模型为准 &#124;● &#124;● &#124;● &#124;● &#124; \ |
| structured records › 第 14 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124; &#124;&gt; 对应 Auto 模型 &#124; &#124; &#124; &#124; &#124; &#124; &#124; |
| structured records › 第 15 项 › coding plan evidence | 新增 | 未记录 | &#124;^^&#124;语音模型 &#124;doubao-seed-tts-2.0 &#124;\- &#124;文本 &#124;● &#124;● &#124;● &#124;● &#124; |
| structured records › 第 16 项 › coding plan evidence | 新增 | 未记录 | &#124;^^&#124;语音模型 &#124;doubao-seed-asr-2.0 &#124;\- &#124;音频 &#124;● &#124;● &#124;● &#124;● &#124; |
| structured records › 第 17 项 › coding plan evidence | 新增 | 未记录 | ### 用量说明 |
| structured records › 第 18 项 › coding plan evidence | 新增 | 未记录 | 采用积分（AFP）抵扣模式，详细抵扣规则请参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)。 |
| structured records › 第 19 项 › coding plan evidence | 新增 | 未记录 | &gt; * 图片生成模型、视频生成模型、语音模型、Harness 没有5小时、周额度限制，仅受模型日额度、套餐月额度限制。 |
| structured records › 第 20 项 › coding plan evidence | 新增 | 未记录 | &gt; * 日额度限制统一都是套餐月额度的一半。 |
| structured records › 第 21 项 › coding plan evidence | 新增 | 未记录 | &#124;套餐 &#124;Small &#124;Medium &#124;Large &#124;Max &#124; |
| structured records › 第 22 项 › coding plan evidence | 新增 | 未记录 | &#124;价格 &#124;40 元/月 &#124;200 元/月 &#124;500 元/月 &#124;1000 元/月 &#124; |
| structured records › 第 23 项 › coding plan evidence | 新增 | 未记录 | &#124;月额度（AFP） &#124;20,000 &#124;100,000 &#124;250,000 &#124;500,000 &#124; |
| structured records › 第 24 项 › coding plan evidence | 新增 | 未记录 | &#124;周额度（AFP） &#124;7,000 &#124;35,000 &#124;87,500 &#124;175,000 &#124; |
| structured records › 第 25 项 › coding plan evidence | 新增 | 未记录 | &#124;5小时额度（AFP） &#124;2,000 &#124;10,000 &#124;25,000 &#124;50,000 &#124; |
| structured records › 第 26 项 › coding plan evidence | 新增 | 未记录 | &#124;日额度（AFP） &#124;10,000 &#124;50,000 &#124;125,000 &#124;250,000 &#124; \ |
| structured records › 第 27 项 › coding plan evidence | 新增 | 未记录 | &#124; &gt; 仅部分模型、Harness 支持 &#124; &#124; &#124; &#124; &#124; |
| structured records › 第 28 项 › coding plan evidence | 新增 | 未记录 | 您可以在 [Agent Plan 控制台](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 查看模型调用明细、Harness用量明细信息。模型调用明细数据存在 0.5 - 1天的延迟。超额后付费部分用量仅作预估，实际以账单为准。 |
| structured records › 第 29 项 › coding plan evidence | 新增 | 未记录 | 套餐有效期以自然月为单位，自购买成功当日开始计算。1 个月套餐有效期示例：01.31日订购成功，02.28日 23:59 到期（非闰年）。 |
| structured records › 第 30 项 › coding plan evidence | 新增 | 未记录 | ### 额度刷新规则 |
| structured records › 第 31 项 › coding plan evidence | 新增 | 未记录 | * **未开启超额后付费**：套餐额度在时间周期内耗尽后，需要等待下一个周期自动恢复额度，不会消耗其他资源包或账户余额。抵扣规则参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)。 |
| structured records › 第 32 项 › coding plan evidence | 新增 | 未记录 | * 日限额：每日 00:00:00 重置日限额（仅限视觉模型、语音模型、Harness）。 |
| structured records › 第 33 项 › coding plan evidence | 新增 | 未记录 | * **开启超额后付费**：在套餐周期内额度未用尽时优先抵扣套餐额度；当套餐周期内额度用尽时，无需修改任何配置信息（如 Base URL、API Key、模型名称），系统将自动切换至超额后付费模式继续使用，并产生后付费账单。具体规则与操作参见 [超额后付费规则](/docs/agent-plan-personal-over-quota-postpaid-rules) 和 [超额后付费管理](/docs/agent-plan-personal-over-quota-postpaid-management)。 |
| structured records › 第 34 项 › coding plan evidence | 新增 | 未记录 | &gt; * 文本生成模型、向量化模型：开启超额后付费后，当触达5小时限额、周限额或月限额时，将自动切换至超额后付费模式。套餐周期额度刷新后，会自动切换至套餐内抵扣。 |
| structured records › 第 35 项 › coding plan evidence | 新增 | 未记录 | &gt; * 语音模型、Harness：没有5小时限额与周限额；开启超额后付费后，仅在触达月限额时才会自动切换至超额后付费模式。 |
| structured records › 第 36 项 › coding plan evidence | 新增 | 未记录 | Agent Plan 套餐满足正常开发需求的 TPM，超高 TPM 建议使用后付费 API。推荐的使用项目数量如下： |
| structured records › 第 37 项 › coding plan evidence | 新增 | 未记录 | ### 额度使用限制 |
| structured records › 第 38 项 › coding plan evidence | 新增 | 未记录 | * 同一订阅套餐可在所有支持的工具中使用，额度共享。 |
| structured records › 第 39 项 › coding plan evidence | 新增 | 未记录 | * 文本生成模型及向量化模型不可用于 API 调用，在非 AI 工具中使用 Agent Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。 |
| structured records › 第 40 项 › coding plan evidence | 新增 | 未记录 | 单次下单套餐时长不能超过12个月，存量套餐时长 + 新购套餐时长不能超过24个月。 |
| structured records › 第 41 项 › coding plan evidence | 新增 | 未记录 | * 自动续费：若您在下单时勾选自动续费，即连续包月，每次默认续费 1 个月，到期会自动扣除下一个月的套餐费用。 |
| structured records › 第 42 项 › coding plan evidence | 新增 | 未记录 | 套餐有效期不变，补齐升配套餐的差价，即可升配，可在 [开通管理](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=agentPlan) 进行升配操作。**套餐仅支持升配，不支持降配**。 |
| structured records › 第 43 项 › coding plan evidence | 新增 | 未记录 | &gt; 升配完成后，当月的 5 小时限额、周限额、月限额将按升配规则调整。当月套餐的已用额度不变，不会清零。 |
| structured records › 第 44 项 › coding plan evidence | 新增 | 未记录 | `升配需补差价金额 = (升配套餐月价 - 原套餐月价) / 30 天 * 套餐剩余时长` |
| structured records › 第 45 项 › coding plan evidence | 新增 | 未记录 | &gt; 升配套餐月价以升配后套餐的应付金额为准，原套餐月价以升配前套餐的实付金额为准。 |
| structured records › 第 46 项 › coding plan evidence | 新增 | 未记录 | * **额度折算规则** |
| structured records › 第 47 项 › coding plan evidence | 新增 | 未记录 | * 月限额：`升配后当月可用额度 = 升配套餐月额度 * 当月剩余时长占比 + 原套餐月额度 * 当月已用时长占比` |
| structured records › 第 48 项 › coding plan evidence | 新增 | 未记录 | * 5小时限额与周限额：升配完成后，5小时限额、周限额均直接为升配套餐对应的限额。 |
| structured records › 第 49 项 › coding plan evidence | 新增 | 未记录 | * **非七天无理由退订**：在**退订资源**页签，单击**非七天无理由退订**，在**产品**列过滤**火山方舟订阅套餐**，找到要退订的套餐，在操作列单击**退订**，根据界面提示完成套餐退订。 |
| structured records › 第 50 项 › coding plan evidence | 新增 | 未记录 | * **退订未生效续费订单**：在**退订未生效续费周期**页签，找到商品名称为**火山方舟订阅套餐**的待生效的续费订单，在操作列单击**退订**，根据界面提示完成退订。 |
| structured records › 第 51 项 › coding plan evidence | 新增 | 未记录 | 使用 Agent Plan 套餐时遇到报错，可查看对应的报错场景并定位问题，具体可参考[错误码](/docs/error-codes)。 |
| tables › 记录 支持模型及 Harness › headers | 新增 | 未记录 | • 分类<br>• 领域<br>• 模型名称<br>• 长度限制(token)<br>• 输入模态<br>• Small<br>• Medium<br>• Large<br>• Max |
| tables › 记录 支持模型及 Harness › heading | 新增 | 未记录 | 支持模型及 Harness |
| tables › 记录 支持模型及 Harness › rows › 第 1 项 | 新增 | 未记录 | • 模型<br>• 文本生成<br>• ark-code-latest<br>• 以实际调用模型为准<br>• 以实际调用模型为准<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 2 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; 对应 Auto 模型<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 3 项 | 新增 | 未记录 | • ^^<br>• 文本生成（极速）<br>• doubao-seed-2.0-mini<br>• * 上下文窗口：256K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：128K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 音频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 文本生成（标准）<br>• doubao-seed-2.1-lite<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：256K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 音频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 11 项 | 新增 | 未记录 | • ^^<br>• 文本生成（标准）<br>• deepseek-v4-flash<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：384K<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 13 项 | 新增 | 未记录 | • ^^<br>• 文本生成（标准）<br>• glm-5.3-flash<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：128K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 16 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• doubao-seed-2.1-pro<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：256K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 18 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 19 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• doubao-seed-evolving<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 20 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：256K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 21 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 22 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• glm-5.4<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 23 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：128K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 24 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 25 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• glm-5.3 (glm-latest)<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 26 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：128K<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 27 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• kimi-k2.8-preview<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 28 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：128k<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 29 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 30 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• deepseek-v4-pro<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 31 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：384K<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 32 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• kimi-k3<br>• * 上下文窗口：1024K<br>• 文本<br>• \-<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 33 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：128K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 34 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 35 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• kimi-k3.1-pro<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 36 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：1024K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 37 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 38 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• deepseek-v4.1-flash<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 39 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：384K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 40 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 41 项 | 新增 | 未记录 | • ^^<br>• 文本生成（进阶）<br>• deepseek-v4.1-flash-economy<br>• * 上下文窗口：1024K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 42 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * 最大输出：384K<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 43 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 44 项 | 新增 | 未记录 | • ^^<br>• 向量化<br>• doubao-embedding-vision<br>• * 上下文窗口：128K<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 45 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 46 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 47 项 | 新增 | 未记录 | • ^^<br>• 图片生成<br>• doubao-seedream-5-0-pro<br>• \-<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 48 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 49 项 | 新增 | 未记录 | • ^^<br>• 图片生成<br>• doubao-seedream-5.0-flash<br>• \-<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 50 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 51 项 | 新增 | 未记录 | • ^^<br>• 图片生成<br>• doubao-seedream-5.5<br>• \-<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 52 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 53 项 | 新增 | 未记录 | • ^^<br>• 视频生成<br>• doubao-seedance-2.0<br>• \-<br>• 文本<br>• \-<br>• \-<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 54 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 55 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 56 项 | 新增 | 未记录 | • ^^<br>• 视频生成<br>• doubao-seedance-2.0-fast<br>• \-<br>• 文本<br>• \-<br>• \-<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 57 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 58 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 59 项 | 新增 | 未记录 | • ^^<br>• 视频生成<br>• doubao-seedance-2.0-mini<br>• \-<br>• 文本<br>• \-<br>• \-<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 60 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 61 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 62 项 | 新增 | 未记录 | • ^^<br>• 视频生成<br>• doubao-seedance-2.5<br>• \-<br>• 文本<br>• \-<br>• \-<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 63 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 64 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 65 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 音频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 66 项 | 新增 | 未记录 | • ^^<br>• 视频生成<br>• doubao-seedance-2.5-flash<br>• \-<br>• 文本<br>• \-<br>• \-<br>• ●<br>• ●<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 67 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 图片<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 68 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 视频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 支持模型及 Harness › rows › 第 69 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 音频<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型及 Harness › rows › 第 70 项 | 新增 | 未记录 | • ^^<br>• 语音模型<br>• doubao-seed-tts-2.0<br>• \-<br>• 文本<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 71 项 | 新增 | 未记录 | • ^^<br>• 语音模型<br>• doubao-seed-asr-2.0<br>• \-<br>• 音频<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 72 项 | 新增 | 未记录 | • Harness<br>• 专业数据集<br>• \-<br>• \-<br>• \-<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 73 项 | 新增 | 未记录 | • ^^<br>• 豆包搜索<br>• \-<br>• \-<br>• \-<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 74 项 | 新增 | 未记录 | • ^^<br>• Agent 记忆<br>• \-<br>• \-<br>• \-<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 75 项 | 新增 | 未记录 | • ^^<br>• AI Native 应用开发底座<br>• \-<br>• \-<br>• \-<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 76 项 | 新增 | 未记录 | • ^^<br>• Agent 进化<br>• \-<br>• \-<br>• \-<br>• ●<br>• ●<br>• ●<br>• ● |
| tables › 记录 支持模型及 Harness › rows › 第 77 项 | 新增 | 未记录 | • ^^<br>• Computer Use Agent<br>• \-<br>• \-<br>• \-<br>• \-<br>• ●<br>• ●<br>• ● |
| tables › 记录 用量说明 › headers | 新增 | 未记录 | • 套餐<br>• Small<br>• Medium<br>• Large<br>• Max |
| tables › 记录 用量说明 › heading | 新增 | 未记录 | 用量说明 |
| tables › 记录 用量说明 › rows › 记录 5小时额度（AFP） | 新增 | 未记录 | • 5小时额度（AFP）<br>• 2,000<br>• 10,000<br>• 25,000<br>• 50,000 |
| tables › 记录 用量说明 › rows › 记录 &gt; 仅部分模型、Harness 支持 | 新增 | 未记录 | • &gt; 仅部分模型、Harness 支持<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 用量说明 › rows › 记录 价格 | 新增 | 未记录 | • 价格<br>• 40 元/月<br>• 200 元/月<br>• 500 元/月<br>• 1000 元/月 |
| tables › 记录 用量说明 › rows › 记录 周额度（AFP） | 新增 | 未记录 | • 周额度（AFP）<br>• 7,000<br>• 35,000<br>• 87,500<br>• 175,000 |
| tables › 记录 用量说明 › rows › 记录 日额度（AFP） | 新增 | 未记录 | • 日额度（AFP）<br>• 10,000<br>• 50,000<br>• 125,000<br>• 250,000<br>• \ |
| tables › 记录 用量说明 › rows › 记录 月额度（AFP） | 新增 | 未记录 | • 月额度（AFP）<br>• 20,000<br>• 100,000<br>• 250,000<br>• 500,000 |
| title | 新增 | 未记录 | 套餐概览 |

#### 来源 / volcengine-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • `POST https://ark.cn-beijing.volces.com/api/v3/chat/completions`<br>• base_url="https://ark.cn-beijing.volces.com/api/v3", |
| capability mentions | 新增 | 未记录 | 列表（120 项）<details><summary>展开完整内容</summary><ul><li>发送包含文本、图片、视频、音频等模态的消息列表，模型将生成对话中的下一条消息。</li><li>不同模型支持不同类型的消息，如文本、图片、视频、音频等</li><li>多模态内容，支持文本、图片、视频、音频等模态内容。</li><li>**image_url** `object` `必选` &#124; 图片内容</li><li>`messages.content.image_url`</li><li>图片模态的内容。 图片输入支持**file_id、url**两个字段，需二选一传入。具体使用请参见 [图片理解说明](/docs/image-understanding)</li><li>`messages.content.image_url.detail`</li><li>理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。可选值：`low`、`high`、`xhigh`。</li><li>`messages.content.image_url.file_id`</li><li>**image_pixel_limit** `object` `默认值 null` &#124; 图片像素限制</li><li>`messages.content.image_url.image_pixel_limit`</li><li>* 生效优先级：高于 **detail** 字段，即同时配置 **detail** 与 **image_pixel_limit** 字段时，生效 **image_pixel_limit** 字段配置。</li><li>* 默认生效规则：若未设置**image_pixel_limit**，则使用 **detail** 配置的值对应的 **min_pixels** / **max_pixels** 值。</li><li>`messages.content.image_url.image_pixel_limit.max_pixels`</li><li>`messages.content.image_url.image_pixel_limit.min_pixels`</li><li>`messages.content.image_url.url`</li><li>内容模态类型，此处固定为 `image_url`</li><li>视频信息 `object`</li><li>视频部分</li><li>内容模态类型，此处固定为 `video_url`</li><li>**video_url** `object` `必选` &#124; 视频内容</li><li>`messages.content.video_url`</li><li>视频消息的内容部分。 视频输入支持**file_id、url**两个字段，需二选一传入。具体使用请参见 [视频理解说明](/docs/video-understanding)</li><li>`messages.content.video_url.file_id`</li><li>**fps** `number` `默认值 1.0` &#124; 视频帧率</li><li>`messages.content.video_url.fps`</li><li>抽帧频率，详见 [视频理解](/docs/video-understanding)。</li><li>* 取值越高，对视频中画面变化越敏感。</li><li>* 取值越低，对视频中画面变化越迟钝，但 token 花费少，速度更快。</li><li>`messages.content.video_url.url`</li><li>发给模型的视频 URL。支持格式如下：</li><li>* 视频链接</li><li>* 视频的 Base64 编码</li><li>音频信息 `object`</li><li>音频部分</li><li>**input_audio** `object` `必选` &#124; 音频内容</li><li>`messages.content.input_audio`</li><li>音频模态的内容。 音频输入支持**file_id、url、data**三个字段，需三选一传入。具体使用请参见 [音频理解](/docs/audio-understanding)</li><li>&gt; * 单次请求音频总时长不超过 120 分钟，仅统计纯音频时长，视频内嵌音频不计入统计。</li><li>&gt; * 详细说明请参见 [音频理解](/docs/audio-understanding)。</li><li>**data** `string` &#124; 音频数据</li><li>`messages.content.input_audio.data`</li><li>音频内容的 Base64 编码</li><li>`messages.content.input_audio.file_id`</li><li>**format** `string` &#124; 音频格式</li><li>`messages.content.input_audio.format`</li><li>音频格式。当使用 **data** 时，该参数必填。支持的音频格式 `MIME` 类型如下： 纯音频格式：</li><li>* mp3：`audio/mpeg`</li><li>* wav：`audio/wav`</li><li>* aac：`audio/aac`</li><li>* m4a：`audio/mp4`</li><li>视频内嵌音频格式：</li><li>* pcm：`audio/L16`</li><li>* ac3：`audio/ac3`</li><li>* alac：`audio/mp4`</li><li>`messages.content.input_audio.url`</li><li>音频内容的 URL</li><li>内容模态类型，此处固定为 `input_audio`</li><li>在支持的模型调用时，必须回传思考内容加密原文，保证模型推理效果。</li><li>&gt; * `encrypted_content` 优先级高于 `reasoning_content`，回传 `encrypted_content` 时，将忽略 `reasoning_content` 内容。</li><li>**reasoning_content** `string` &#124; 思维链内容</li><li>`messages.reasoning_content`</li><li>**tool_calls** `object[]` &#124; 工具调用</li><li>`messages.tool_calls`</li><li>模型消息中工具调用部分</li><li>`messages.tool_calls.function`</li><li>模型生成的工具调用函数信息。</li><li>`messages.tool_calls.function.arguments`</li><li>`messages.tool_calls.function.name`</li><li>`messages.tool_calls.type`</li><li>**id** `string` &#124; 工具调用 ID</li><li>`messages.tool_calls.id`</li><li>历史模型消息中的工具调用 ID，用于与后续工具消息的 `tool_call_id` 关联。省略或传入 `null` 时，服务端会按空字符串处理。</li><li>工具消息，历史对话中调用工具返回的消息。工具调用场景中使用。</li><li>**tool_call_id** `string` &#124; 工具调用 ID</li><li>`messages.tool_call_id`</li><li>工具结果关联的工具调用 ID。取值对应历史模型消息中 `tool_calls.id` 的值，用于让服务端将工具返回结果匹配到对应的工具调用。省略或传入 `null` 时，服务端会按空字符串处理。</li><li>多个应用及精细管理场景，推荐使用推理接入点 ID 调用，详细请参考 [获取 Endpoint ID](/docs/online-inference-standard)。</li><li>**parallel_tool_calls** `boolean` `默认值 true` &#124; 并行工具调用</li><li>**reasoning_effort** `string` &#124; 思考深度</li><li>* `max`：最高程度思考，适配高难度推理任务。</li><li>&gt; * 支持该参数的模型请参见 [文档](/docs/structured-output-beta#3aae5325)。</li><li>**service_tier** `string` &#124; 推理模式</li><li>指定本次请求使用的在线推理模式。</li><li>未指定 `service_tier` 时，使用已配置的推理模式；若未配置，则默认使用 `default` 模式。</li><li>* `default`：本次请求只使用 [在线推理（常规）](/docs/online-inference-standard) 模式，维持常规的服务等级。</li><li>* 即使调用的推理接入点有低延迟限流额度，也只使用在线推理（常规）模式。</li><li>* `fast`：本次请求优先使用 [在线推理（低延迟）](/docs/online-inference-low-latency) 模式。</li><li>* 推理接入点（`model` 字段指定）有低延迟限流配额，本次请求将会优先使用低延迟限流配额，获得更高的服务等级（延迟、可用性等）。</li><li>* 推理接入点无低延迟限流配额，或者限流配额已满，降级至 **在线推理（常规）** 模式，维持常规的服务等级。</li><li>* `flex`：本次请求使用 [在线推理（低优）](/docs/online-inference-flex) 模式。</li><li>**tool_choice** `string / object` &#124; 工具调用控制</li><li>* `tool_calls`：模型调用了工具。</li><li>`choices.message.reasoning_content`</li><li>`choices.message.tool_calls`</li><li>模型生成的工具调用</li><li>`choices.message.tool_calls.function`</li><li>`choices.message.tool_calls.function.arguments`</li><li>`choices.message.tool_calls.function.name`</li><li>`choices.message.tool_calls.id`</li><li>模型生成的工具调用 ID。开发者调用工具后，需要在后续工具消息的 `tool_call_id` 中回传该值，用于关联工具返回结果与对应的工具调用。响应中该字段始终返回。</li><li>`choices.message.tool_calls.type`</li><li>&gt; 注意：当前只有 [视觉理解模型](/docs/image-understanding#f8d6cc48)支持返回该字段，且只有在方舟控制台 [接入点配置页面](https://ark.volcengine.com/region:cn-beijing/endpoint/create?customModelId=) 或者 CreateEndpoint 接口中，将内容护栏方案（ModerationStrategy）设置为基础方案（Basic）时，才会返回风险分类标签。</li><li>本次请求实际使用的推理模式。</li><li>* `default`：本次请求使用 [在线推理（常规）](/docs/online-inference-standard) 模式。</li><li>* `fast`：本次请求使用 [在线推理（低延迟）](/docs/online-inference-low-latency) 模式。</li><li>**reasoning_tokens** `integer` &#124; 思维链 Token 数</li><li>`usage.completion_tokens_details.reasoning_tokens`</li><li>缓存命中的输入内容（含文本、音频等所有类型）所消耗的 token 总数</li><li>**audio_cached_tokens** `integer` &#124; 音频缓存 Token 数</li><li>`usage.prompt_tokens_details.audio_cached_tokens`</li><li>缓存命中的音频输入内容所消耗的 token 数量。仅在隐式缓存模式且命中音频缓存时返回；开启显式缓存时该字段不返回。</li><li>**audio_tokens** `integer` &#124; 音频 Token 数</li><li>`usage.prompt_tokens_details.audio_tokens`</li><li>音频输入内容所消耗的 token 数量</li><li>本次请求内的工具调用次数。</li><li>&gt; 流式输出场景下，将在思考内容输出完成后、正式应答内容输出前，输出包含完整 `encrypted_content` 的数据。其中 `content` 与 `reasoning_content` 字段均为空。</li><li>`choices.delta.reasoning_content`</li><li>&gt; 针对长文本生成、深度推理等耗时场景，建议适当调大首 Token 超时时间（TTFT）与逐 Token 生成超时时间（TPOT），避免请求因超时而中断。</li><li>`choices.delta.tool_calls`</li></ul></details> |
| excerpt | 新增 | 未记录 | # 对话(Chat) API<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>`POST https://ark.cn-beijing.volces.com/api/v3/chat/completions`<br>发送包含文本、图片、视频、音频等模态的消息列表，模型将生成对话中的下一条消息。<br>## 鉴权<br>本接口支持鉴权方式如下，详情请参见 [Base URL 及鉴权](/docs/base-url-and-authentication)。<br>* 【推荐】API Key 鉴权，请在 [API Key 管理](https://ark.volcengine.com/region:cn-beijing/apiKey) 页面，获取长效 API Key。<br>* 【可选】Access Key 鉴权，请在 [Access Key 管理](https://console.volcengine.com/iam/keymanage) 页面，获取 Access Key。<br>---<br>&lt;span id="request-parameters"&gt;&lt;/span&gt;<br>## 请求参数<br>### Body 参数<br>**messages** `object[]` `必选` &#124; 消息列表<br>不同模型支持不同类型的消息，如文本、图片、视频、音频等<br>系统消息 `object`<br>系统消息，模型需遵循的指令，包括扮演的角色、背景信息等。<br>**content** `string / object[]` `必选` &#124; 消息内容<br>`messages.content`<br>系统消息的内容，支持纯文本或多模态内容<br>纯文本 `string`<br>纯文本内容<br>多模态内容 `object[]`<br>多模态内容，支持文本、图片、视频、音频等模态内容。<br>文本信息 `object`<br>文本部分，多模态消息中文本模态的部分。<br>**text** `string` `必选` &#124; 文本内容<br>`messages.content.text`<br>文本模态部分的内容<br>**type** `string` `必选` &#124; 类型<br>`messages.content.type`<br>内容模态类型，此处固定为 `text`<br>图片信息 `object`<br>图片部分<br>**image_url** `object` `必选` &#124; 图片内容<br>`messages.content.image_url`<br>图片模态的内容。 图片输入支持**file_id、url**两个字段，需二选一传入。具体使用请参见 [图片理解说明](/docs/image-understanding)<br>**detail** `string` &#124; 图片解析粒度<br>`messages.content.image_url.detail`<br>图片解析粒度。<br>理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。可选值：`low`、`high`、`xhigh`。<br>**file_id** `string` &#124; 文件 ID<br>`messages.content.image_url.file_id`<br>文件 ID。<br>* 文件 ID 是通过 [Files API](/docs/upload-files-api)上传文件后返回的 id。<br>* **file_id** 对应的文件类型需要和 **type** 保持一致，且文件状态需要为**active**。<br>* **API Key** 所属项目与 **file_id** 上传时所属项目需保持一致<br>**image_pixel_limit** `object` `默认值 null` &#124; 图片像素限制<br>`messages.content.image_url.image_pixel_limit`<br>输入给模型的图片的像素范围，如不在此范围，图片会被等比例缩放至该范围。<br>* 生效优先级：高于 **detail** 字段，即同时配置 **detail** 与 **image_pixel_limit** 字段时，生效 **image_pixel_limit** 字段配置。<br>* 默认生效规则：若未设置**image_pixel_limit**，则使用 **detail** 配置的值对应的 **min_pixels** / **max_pixels** 值。<br>&gt; **注意**<br>&gt;<br>&gt; 图片像素范围需在 [196, 36,000,000]，否则会直接报错。<br>**max_pixels** `integer` &#124; 最大像素<br>`messages.content.image_url.image_pixel_limit.max_pixels`<br>传入图片最大像素限制，大于此像素则等比例缩小至 `max_pixels` 字段取值以下。若未设置，则取值为 `detail` 配置的值对应的 `max_pixels` 值。<br>**最大值**：`9031680`<br>**min_pixels** `integer` &#124; 最小像素<br>`messages.content.image_url.image_pixel_limit.min_pixels`<br>传入图片最小像素限制，小于此像素则等比例放大至 `min_pixels` 字段取值以上。若未设置，则取值为 `detail` 配置的值对应的 `min_pixels` 值。<br>**最小值**：`1764`<br>**url** `string` &#124; 资源 URL<br>`messages.content.image_url.url`<br>发给模型的图片 URL。支持格式如下：<br>* 图片链接<br>* 图片的 Base64 编码<br>**type** `string` `必选` &#124; 类型<br>`messages.content.type`<br>内容模态类型，此处固定为 `image_url`<br>视频信息 `object`<br>视频部分<br>**type** `string` `必选` &#124; 类型<br>`messages.content.type`<br>内容模态类型，此处固定为 `video_url`<br>**video_url** `object` `必选` &#124; 视频内容<br>`messages.content.video_url`<br>视频消息的内容部分。 视频输入支持**file_id、url**两个字段，需二选一传入。具体使用请参见 [视频理解说明](/docs/video-understanding)<br>**file_id** `string` &#124; 文件 ID<br>`messages.content.video_url.file_id`<br>文件 ID。<br>* 文件 ID 是通过 [Files API](/docs/upload-files-api)上传文件后返回的 id。<br>* **file_id** 对应的文件类型需要和 **type** 保持一致，且文件状态需要为**active**。<br>* **API Key** 所属项目与 **file_id** 上传时所属项目需保持一致<br>**fps** `number` `默认值 1.0` &#124; 视频帧率<br>`messages.content.video_url.fps`<br>抽帧频率，详见 [视频理解](/docs/video-understanding)。<br>* 取值越高，对视频中画面变化越敏感。<br>* 取值越低，对视频中画面变化越迟钝，但 token 花费少，速度更快。<br>**取值范围**：`[0.2, 5]`<br>**url** `string` &#124; 资源 URL<br>`messages.content.video_url.url`<br>发给模型的视频 URL。支持格式如下：<br>* 视频链接<br>* 视频的 Base64 编码<br>音频信息 `object`<br>音频部分<br>**input_audio** `object` `必选` &#124; 音频内容<br>`messages.content.input_audio`<br>音频模态的内容。 音频输入支持**file_id、url、data**三个字段，需三选一传入。具体使用请参见 [音频理解](/docs/audio-understanding) |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • 图片模态的内容。 图片输入支持**file_id、url**两个字段，需二选一传入。具体使用请参见 [图片理解说明](/docs/image-understanding)<br>• 理解图片的精细度、不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。可选值：`low`、`high`、`xhigh`。<br>• * 同一取值对应的请求总流量建议控制在每分钟 15 个请求以内。超过该范围时，部分请求可能回退到常规路由。<br>• &gt; 注意：当前只有 [视觉理解模型](/docs/image-understanding#f8d6cc48)支持返回该字段，且只有在方舟控制台 [接入点配置页面](https://ark.volcengine.com/region:cn-beijing/endpoint/create?customModelId=) 或者 CreateEndpoint 接口中，将内容护栏方案（ModerationStrategy）设置为基础方案（Basic）时，才会返回风险分类标签。<br>• -H "Authorization: Bearer $ARK_API_KEY" \<br>• &lt;version&gt;${ark-runtime.version}&lt;/version&gt;<br>• -d $'{<br>• "url": "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/view.jpeg"<br>• messages=[{"content":[{"image_url":{"url":"https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/view.jpeg"},"type":"image_url"},{"text":"图片主要讲了什么?","type":"text"}],"role":"user"}],<br>• "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/view.jpeg",<br>• "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/view.jpeg");<br>• -H "Authorization: Bearer $ARK_API_KEY"  \ |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-chat-api |
| source ref | 新增 | 未记录 | volcengine-chat-api |
| structured records › 第 1 项 › api evidence | 新增 | 未记录 | `POST https://ark.cn-beijing.volces.com/api/v3/chat/completions` |
| structured records › 第 2 项 › api evidence | 新增 | 未记录 | 在支持的模型调用时，必须回传思考内容加密原文，保证模型推理效果。 |
| structured records › 第 3 项 › api evidence | 新增 | 未记录 | **web_search_options** `object` &#124; 联网搜索配置 |
| structured records › 第 4 项 › api evidence | 新增 | 未记录 | &gt; * `web_search_options` 仅用于启用 Chat API 内置联网搜索能力。传入 `{}` 或包含任意子参数的 object 都会触发搜索准入判定。 |
| structured records › 第 5 项 › api evidence | 新增 | 未记录 | &gt; * `web_search_options` 缺省、传入 `null` 或传入非 object 时，系统会静默忽略该参数，不会新增报错。 |
| structured records › 第 6 项 › api evidence | 新增 | 未记录 | &gt; * 如果请求同时携带 `tools` 与 `web_search_options`，系统会优先保留用户自定义工具，联网搜索不会生效。 |
| structured records › 第 7 项 › api evidence | 新增 | 未记录 | `web_search_options.search_context_size` |
| structured records › 第 8 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location` |
| structured records › 第 9 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location.approximate` |
| structured records › 第 10 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location.approximate.city` |
| structured records › 第 11 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location.approximate.country` |
| structured records › 第 12 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location.approximate.region` |
| structured records › 第 13 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location.approximate.timezone` |
| structured records › 第 14 项 › api evidence | 新增 | 未记录 | `web_search_options.user_location.type` |
| structured records › 第 15 项 › api evidence | 新增 | 未记录 | 仅当请求通过 `web_search_options` 触发联网搜索，且最终回答引用了搜索结果时返回。系统会对引用结果去重后返回。 |
| structured records › 第 16 项 › api evidence | 新增 | 未记录 | **web_search** `integer` &#124; 联网搜索次数 |
| structured records › 第 17 项 › api evidence | 新增 | 未记录 | `usage.tool_usage.web_search` |
| structured records › 第 18 项 › api evidence | 新增 | 未记录 | **web_search** `integer` &#124; 联网搜索次数 |
| structured records › 第 19 项 › api evidence | 新增 | 未记录 | `usage.tool_usage.web_search` |
| structured records › 第 20 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 21 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 22 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 23 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 24 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 25 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 26 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 27 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 28 项 › api evidence | 新增 | 未记录 | # web_search_options 传入空对象即可启用 Chat API 内置联网搜索，模型会按用户问题自行判断是否搜索。 |
| structured records › 第 29 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 30 项 › api evidence | 新增 | 未记录 | "web_search_options": {} |
| structured records › 第 31 项 › api evidence | 新增 | 未记录 | "web_search": 1 |
| structured records › 第 32 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 33 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 34 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 35 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 36 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 37 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 38 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 39 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 40 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 41 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 42 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 43 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 44 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 45 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 46 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 47 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 48 项 › api evidence | 新增 | 未记录 | base_url="https://ark.cn-beijing.volces.com/api/v3", |
| structured records › 第 49 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 50 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| tables | 新增 | 未记录 | 空列表 |
| title | 新增 | 未记录 | 对话(Chat) API |

#### 来源 / volcengine-coding-plan-faq

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • * 配置 Base URL（如 Claude Code）：https://ark.cn-beijing.volces.com/api/coding<br>• * 兼容 OpenAI API 工具 Base URL（如 Cline、Cursor、OpenCode）：https://ark.cn-beijing.volces.com/api/coding/v3 |
| capability mentions | 新增 | 未记录 | • ![](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/beb557544bfe466bbc41b242c8ecf7cb~tplv-goo7wpa0wc-image.image)<br>• "reasoning": true,<br>• &lt;span id="openclaw-image-not-recognized"&gt;&lt;/span&gt;<br>• 检查配置文件 `~/.openclaw/openclaw.json` 中的模型`input`字段是否包含 `image` 输入类型。以模型 doubao-seed-2.1-lite 为例，配置信息如下：<br>• "input": ["text", "image"],<br>• 2. 配置 Image Model，并检查模型别名配置。<br>• 在 `agents.defaults.imageModel` 中显式设置用于图片识别的模型，确保 `agents.defaults.models` 中包含正确的模型别名。<br>• "imageModel": {<br>• ![](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/a9dbd626ff7543698ddfd20a33a73b1f~tplv-goo7wpa0wc-image.image)<br>• ### 购买 Coding Plan 后，是否需要到火山方舟控制台单独开通模型，并创建推理接入点？<br>• ![image-20260923-154049-861.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-154049-861.png)<br>• ![image-20260923-154307-087.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-154307-087.png) |
| excerpt | 新增 | 未记录 | # 常见问题<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>&lt;span id="about-ai-coding-tools"&gt;&lt;/span&gt;<br>## 关于接入 AI 编程工具<br>&lt;span id="claude-code-enable-deep-thinking"&gt;&lt;/span&gt;<br>### Claude Code 如何开启深度思考模式？<br>1. 编辑 Claude Code 的配置文件`~/.claude/settings.json`，在`env`中新增`"CLAUDE_CODE_EXTRA_BODY": "{\"thinking\":{\"type\":\"enabled\"}}"`。<br>2. 配置完成后执行命令`claude`重新启动。<br>&lt;span id="opencode-enable-deep-thinking"&gt;&lt;/span&gt;<br>### OpenCode 如何开启深度思考模式？<br>1. 编辑 OpenCode 的配置文件`~/.config/opencode/opencode.json`，在`&lt;Model_Name&gt;`模型配置中新增`options`配置，内容为` {"thinking": {"type": "enabled"}}`。参考示例如下：<br>```JSON<br>{<br>"$schema": "https://opencode.ai/config.json",<br>"provider": {<br>"volcengine-plan": {<br>"npm": "@ai-sdk/openai-compatible",<br>"name": "volcengine",<br>"options": {<br>"baseURL": "https://ark.cn-beijing.volces.com/api/coding/v3",<br>"apiKey": "&lt;ARK_API_KEY_FROM_VOLCENGINE_ARK_CONSOLE&gt;"<br>},<br>"models": {<br>"&lt;Model_Name&gt;": {<br>"name": "&lt;Model_Name&gt;",<br>"options": {<br>"thinking": {<br>"type": "enabled"<br>}<br>}<br>}<br>}<br>}<br>}<br>}<br>```<br>2. 配置完成后执行命令`opencode`重新启动。如果在对话时仍看不到`Thinking`信息，可以在输入框按`ctrl+p`，搜索`think`，选中`Show thinking`，则可以查看思考的信息。<br>![](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/beb557544bfe466bbc41b242c8ecf7cb~tplv-goo7wpa0wc-image.image)<br>&lt;span id="openclaw-enable-deep-thinking"&gt;&lt;/span&gt;<br>### OpenClaw 如何开启深度思考模式？<br>OpenClaw 支持以下几种方式开启深度思考模式：<br>&gt; **说明**<br>&gt;<br>&gt; OpenClaw 支持设置的深度思考 level：off、minimal、low、medium、high、xhigh。具体参见 [Thinking Levels](https://docs.openclaw.ai/tools/thinking#thinking-levels)。<br>1. 在当前消息临时开启深度思考模式<br>在消息前面添加内联指令：`/think:&lt;level&gt;` 或`/t &lt;level&gt;`，示例如下：<br>```Bash<br>/think:high 你的问题<br># 或者使用简写模式<br>/t high 你的问题<br>```<br>2. 在会话级别开启深度思考模式<br>单独发送一条指令消息：`/think:&lt;level&gt;` 或`/t &lt;level&gt;`，示例如下：<br>```Bash<br>/think:high<br># 或者使用简写模式<br>/t high<br>```<br>3. 全局配置开启深度思考模式<br>使用 config 命令修改全局配置：`openclaw config set agents.defaults.thinkingDefault &lt;level&gt;`，示例如下：<br>```Bash<br>openclaw config set agents.defaults.thinkingDefault high<br># 重启 gateway 才能生效<br>openclaw gateway restart<br># 查看配置是否生效<br>openclaw config get agents.defaults.thinkingDefault<br>```<br>&lt;span id="openclaw-developer-role-error"&gt;&lt;/span&gt;<br>### 使用 OpenClaw 时，出现不支持 developer role 的报错，如何解决？<br>**问题描述**<br>在 OpenClaw Chat 中发送消息后没有响应，错误信息如下：<br>```SQL<br>HTTP 400: The parameter messages.role specified in the request are not valid:<br>invalid value: developer, supported values are: system, assistant, user, tool.<br>```<br>**问题原因**<br>API 兼容性问题：方舟 API 不支持 **developer** role（OpenAI 新版 API 格式）。<br>**解决方案**<br>1. 在 **model** 对象内部添加 **compat** 兼容性配置 `"compat": { "supportsDeveloperRole": false }`，示例如下：<br>&gt; **说明**<br>&gt;<br>&gt; **compat** 配置必须放在 model 级别，不能放在 provider 级别，否则会报 `Unrecognized key: "compat"`错误。<br>```JSON<br>{<br>"models": {<br>"providers": {<br>"volcengine-plan": {<br>"baseUrl": "https://ark.cn-beijing.volces.com/api/coding/v3",<br>"apiKey": "&lt;ARK_API_KEY&gt;",<br>"api": "openai-completions",<br>"models": [<br>{<br>"id": "&lt;Model_Name&gt;",<br>"name": "&lt;Model_Name&gt;",<br>"reasoning": true,<br>"input": ["text"],<br>"cost": {<br>"input": 0,<br>"output": 0,<br>"cacheRead": 0, |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | 列表（44 项）<details><summary>展开完整内容</summary><ul><li>"$schema": "https://opencode.ai/config.json",</li><li>"volcengine-plan": {</li><li>"primary": "volcengine-plan/&lt;Model_Name&gt;"</li><li>"primary": "volcengine-plan/doubao-seed-2.1-lite"</li><li>"volcengine-plan/doubao-seed-2.1-lite": {</li><li>&lt;span id="about-agent-plan"&gt;&lt;/span&gt;</li><li>## 关于方舟 Coding Plan 的使用</li><li>&lt;span id="plan-quota-limit"&gt;&lt;/span&gt;</li><li>&gt; 方舟已推出 Agent Plan 套餐，新增支持全模态模型及专属 Harness，采用精细化 AFP 抵扣规则，用量清晰可查。如需使用，请前往 [方舟 Agent Plan 活动](https://ai.volcengine.com/activity/agentplan?_vtm_=a441938.b656048.0_0.0_0.0.2709_7612576610202109478) 订阅套餐。</li><li>方舟 Coding Plan 提供 2 种订阅套餐，满足不同开发场景的需求。</li><li>&lt;span id="view-plan-usage"&gt;&lt;/span&gt;</li><li>### 如何查看 Coding Plan 套餐的用量？</li><li>您可以在控制台的 [Coding Plan 管理页面](https://ark.volcengine.com/region:cn-beijing/openManagement?&amp;advancedActiveKey=subscribe) 上查看套餐的用量统计数据和剩余额度。</li><li>&lt;span id="purchase-plan-enable-model-endpoint"&gt;&lt;/span&gt;</li><li>### 购买 Coding Plan 后，是否需要到火山方舟控制台单独开通模型，并创建推理接入点？</li><li>不需要，Coding Plan 购买即开通，您成功订阅套餐后，相应的能力即已开通，无需任何额外的模型开通、Endpoint 创建等复杂配置。关于如何在您熟悉的编程工具（如 Claude Code、Cursor 等）开始使用，请参阅 [接入 AI 编程工具](/docs/coding-plan-personal-ai-claude-code)。</li><li>支持使用的模型以控制台实际展示为准，完整列表参见：[支持的模型](/docs/coding-plan-personal-plan-overview#supported-models)。</li><li>&lt;span id="plan-supported-coding-tools"&gt;&lt;/span&gt;</li><li>### Coding Plan 支持哪些编程工具？</li><li>Coding Plan 支持多款主流编程工具，如 Claude Code、Cursor、Cline（VSCode）、Kilo Code、Roo Code、OpenCode、TraeCode 等编程工具。</li><li>&lt;span id="plan-connect-coding-tools"&gt;&lt;/span&gt;</li><li>### Coding Plan 套餐如何接入编程工具？</li><li>需要使用 Coding Plan 专用 API Base URL 接入，接入步骤可参考接入 AI 编程工具。</li><li>&lt;span id="use-plan-multiple-tools"&gt;&lt;/span&gt;</li><li>&lt;span id="plan-team-support"&gt;&lt;/span&gt;</li><li>目前方舟 Coding Plan 主要面向个人开发者。团队协作使用，请使用方舟模型 API 按量付费方式接入。</li><li>&lt;span id="plan-only-for-ai-tools"&gt;&lt;/span&gt;</li><li>是的，在非 AI 工具中使用方舟 Coding Plan / Agent Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。</li><li>&lt;span id="about-agent-plan-subscription"&gt;&lt;/span&gt;</li><li>## 关于方舟 Coding Plan 的订阅</li><li>&lt;span id="upgrade-plan"&gt;&lt;/span&gt;</li><li>您可以通过访问 [方舟 Coding Plan 活动](https://www.volcengine.com/activity/codingplan) 或 [方舟控制台-开通管理](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 进行套餐升级操作。升级后立即生效。</li><li>&lt;span id="plan-refund-policy"&gt;&lt;/span&gt;</li><li>* **非七天无理由退订**：在**退订资源**页签，单击**非七天无理由退订**，在**产品**列过滤**字节跳动大模型服务（豆包大模型）**，在配置列找到要退订的 Coding Plan 套餐，在对应操作列单击**退订**，根据界面提示完成套餐退订。</li><li>![image-20260923-154049-861.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-154049-861.png)</li><li>![image-20260923-154307-087.png](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/image-20260923-154307-087.png)</li><li>&lt;span id="renew-plan"&gt;&lt;/span&gt;</li><li>&lt;span id="one-time-plan-discount"&gt;&lt;/span&gt;</li><li>### 一个用户只能享受一次 Coding Plan 套餐优惠？</li><li>&lt;span id="plan-discount-restrictions"&gt;&lt;/span&gt;</li><li>### 订阅 Coding Plan 套餐，享受优惠有什么限制？</li><li>如果您没有享受首购优惠，需要您确认：当前账号的认证主体是否有其他账号已经购买过 Coding Plan 套餐。</li><li>为鼓励开发者探索 AI 的无限可能，您的邀请奖励代金券除了能用于订阅 Coding Plan 外，还能用于抵扣豆包大模型商品的后付费 API 调用费用，具体适用模型以代金券使用规则为准。自发放之日起有效期为 90天，逾期自动作废。</li><li>因为您的奖励是基于好友的 “实际支付金额” 计算的，而非订单原价。实际支付金额”指好友支付的真实现金部分。举例，您邀请好友订阅方舟 Coding Plan，好友订阅了 Lite 月套餐，好友实际支付了9.9元 × 90% = 8.9元，您将获得 8.9元 × 10% = 0.89元 面值的代金券。</li></ul></details> |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-coding-plan-faq |
| source ref | 新增 | 未记录 | volcengine-coding-plan-faq |
| structured records › 第 1 项 › coding plan evidence | 新增 | 未记录 | 1. 编辑 OpenCode 的配置文件`~/.config/opencode/opencode.json`，在` `模型配置中新增`options`配置，内容为` {"thinking": {"type": "enabled"}}`。参考示例如下： |
| structured records › 第 2 项 › coding plan evidence | 新增 | 未记录 | 1. 确认模型支持图片输入。 |
| structured records › 第 3 项 › coding plan evidence | 新增 | 未记录 | 检查配置文件 `~/.openclaw/openclaw.json` 中的模型`input`字段是否包含 `image` 输入类型。以模型 doubao-seed-2.1-lite 为例，配置信息如下： |
| structured records › 第 4 项 › coding plan evidence | 新增 | 未记录 | 2. 配置 Image Model，并检查模型别名配置。 |
| structured records › 第 5 项 › coding plan evidence | 新增 | 未记录 | 在 `agents.defaults.imageModel` 中显式设置用于图片识别的模型，确保 `agents.defaults.models` 中包含正确的模型别名。 |
| structured records › 第 6 项 › coding plan evidence | 新增 | 未记录 | * `~/.openclaw/agents/main/agent/models.json`：单个 Agent 本地模型配置，优先级高，会覆盖全局配置。 |
| structured records › 第 7 项 › coding plan evidence | 新增 | 未记录 | ### 套餐的用量额度限制是多少？ |
| structured records › 第 8 项 › coding plan evidence | 新增 | 未记录 | &gt; 方舟已推出 Agent Plan 套餐，新增支持全模态模型及专属 Harness，采用精细化 AFP 抵扣规则，用量清晰可查。如需使用，请前往 [方舟 Agent Plan 活动](https://ai.volcengine.com/activity/agentplan?_vtm_=a441938.b656048.0_0.0_0.0.2709_7612576610202109478) 订阅套餐。 |
| structured records › 第 9 项 › coding plan evidence | 新增 | 未记录 | 方舟 Coding Plan 提供 2 种订阅套餐，满足不同开发场景的需求。 |
| structured records › 第 10 项 › coding plan evidence | 新增 | 未记录 | 资源消耗因请求上下文长度和模型差异巨大，实际可用次数会因此有较大波动。**基于 Doubao Seed 2.0 Lite 模型 在 Claude Code 未开启 Agent Team 模式下**，**套餐的预估用量可参考下表**。 |
| structured records › 第 11 项 › coding plan evidence | 新增 | 未记录 | &#124;套餐 &#124;适用场景 &#124;用量限制 &#124; |
| structured records › 第 12 项 › coding plan evidence | 新增 | 未记录 | &#124;Lite 套餐 &#124;中等强度的开发任务，适合大多数开发者。 &#124;* 每 5 小时：最多约 1,200 次请求。 &#124; \ |
| structured records › 第 13 项 › coding plan evidence | 新增 | 未记录 | &#124;Pro 套餐 &#124;复杂项目开发，适合高强度工作的开发者。 &#124;&gt; Lite 套餐的 5 倍用量。 &#124; \ |
| structured records › 第 14 项 › coding plan evidence | 新增 | 未记录 | 注意：实际用量会因开发任务复杂度、代码库大小及 Coding 工具的使用方式等因素有所不同。 |
| structured records › 第 15 项 › coding plan evidence | 新增 | 未记录 | ### 如何查看 Coding Plan 套餐的用量？ |
| structured records › 第 16 项 › coding plan evidence | 新增 | 未记录 | 您可以在控制台的 [Coding Plan 管理页面](https://ark.volcengine.com/region:cn-beijing/openManagement?&amp;advancedActiveKey=subscribe) 上查看套餐的用量统计数据和剩余额度。 |
| structured records › 第 17 项 › coding plan evidence | 新增 | 未记录 | ### 套餐额度耗尽后是否会继续消耗其他资源包或账户余额？ |
| structured records › 第 18 项 › coding plan evidence | 新增 | 未记录 | 不会，套餐额度在时间周期内耗尽后，您需要等待下一个周期自动恢复额度，不会消耗其他资源包或账户余额。 |
| structured records › 第 19 项 › coding plan evidence | 新增 | 未记录 | ### 购买 Coding Plan 后，是否需要到火山方舟控制台单独开通模型，并创建推理接入点？ |
| structured records › 第 20 项 › coding plan evidence | 新增 | 未记录 | 不需要，Coding Plan 购买即开通，您成功订阅套餐后，相应的能力即已开通，无需任何额外的模型开通、Endpoint 创建等复杂配置。关于如何在您熟悉的编程工具（如 Claude Code、Cursor 等）开始使用，请参阅 [接入 AI 编程工具](/docs/coding-plan-personal-ai-claude-code)。 |
| structured records › 第 21 项 › coding plan evidence | 新增 | 未记录 | ### 支持使用哪些模型？ |
| structured records › 第 22 项 › coding plan evidence | 新增 | 未记录 | 支持使用的模型以控制台实际展示为准，完整列表参见：[支持的模型](/docs/coding-plan-personal-plan-overview#supported-models)。 |
| structured records › 第 23 项 › coding plan evidence | 新增 | 未记录 | ### Coding Plan 套餐如何接入编程工具？ |
| structured records › 第 24 项 › coding plan evidence | 新增 | 未记录 | 需要使用 Coding Plan 专用 API Base URL 接入，接入步骤可参考接入 AI 编程工具。 |
| structured records › 第 25 项 › coding plan evidence | 新增 | 未记录 | * 配置 Base URL（如 Claude Code）：https://ark.cn-beijing.volces.com/api/coding |
| structured records › 第 26 项 › coding plan evidence | 新增 | 未记录 | * 兼容 OpenAI API 工具 Base URL（如 Cline、Cursor、OpenCode）：https://ark.cn-beijing.volces.com/api/coding/v3 |
| structured records › 第 27 项 › coding plan evidence | 新增 | 未记录 | 注意：套餐额度仅在支持的 Coding 工具中生效，不能用于 API 调用，API 调用需要按照方舟现有计费规则进行收费。 |
| structured records › 第 28 项 › coding plan evidence | 新增 | 未记录 | ### **我可以同时在多个工具中使用我的套餐吗？** |
| structured records › 第 29 项 › coding plan evidence | 新增 | 未记录 | 可以，您可以在所有支持的工具中使用同一套餐，但额度是共享的，所有工具的使用会消耗同一套餐额度。 |
| structured records › 第 30 项 › coding plan evidence | 新增 | 未记录 | ### 套餐是否支持团队使用？ |
| structured records › 第 31 项 › coding plan evidence | 新增 | 未记录 | 目前方舟 Coding Plan 主要面向个人开发者。团队协作使用，请使用方舟模型 API 按量付费方式接入。 |
| structured records › 第 32 项 › coding plan evidence | 新增 | 未记录 | ### 套餐是否仅可用于 AI 工具中的调用？ |
| structured records › 第 33 项 › coding plan evidence | 新增 | 未记录 | 是的，在非 AI 工具中使用方舟 Coding Plan / Agent Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。 |
| structured records › 第 34 项 › coding plan evidence | 新增 | 未记录 | ### **如何升级我的套餐？** |
| structured records › 第 35 项 › coding plan evidence | 新增 | 未记录 | 您可以通过访问 [方舟 Coding Plan 活动](https://www.volcengine.com/activity/codingplan) 或 [方舟控制台-开通管理](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 进行套餐升级操作。升级后立即生效。 |
| structured records › 第 36 项 › coding plan evidence | 新增 | 未记录 | ### 订阅套餐后可以退款吗？ |
| structured records › 第 37 项 › coding plan evidence | 新增 | 未记录 | * **非七天无理由退订**：在**退订资源**页签，单击**非七天无理由退订**，在**产品**列过滤**字节跳动大模型服务（豆包大模型）**，在配置列找到要退订的 Coding Plan 套餐，在对应操作列单击**退订**，根据界面提示完成套餐退订。 |
| structured records › 第 38 项 › coding plan evidence | 新增 | 未记录 | * **退订未生效续费订单**：在**退订未生效续费周期**页签，找到商品名称为**字节跳动大模型服务（豆包大模型）** 的待生效的续费订单，在操作列单击**退订**，根据界面提示完成退订。 |
| structured records › 第 39 项 › coding plan evidence | 新增 | 未记录 | ### 如何续费我的套餐？ |
| structured records › 第 40 项 › coding plan evidence | 新增 | 未记录 | 强烈建议您在订阅时开启自动续费，避免后续影响使用。若您在订阅时，没有开启自动续费，可跳转至 [方舟控制台-开通管理](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe)，点击套餐对应的**续费**按钮，进行续费操作。 |
| structured records › 第 41 项 › coding plan evidence | 新增 | 未记录 | ### 一个用户只能享受一次 Coding Plan 套餐优惠？ |
| structured records › 第 42 项 › coding plan evidence | 新增 | 未记录 | 是的，一个用户仅能享受一次优惠价格，再次购买及续订都无法享受该优惠。 |
| structured records › 第 43 项 › coding plan evidence | 新增 | 未记录 | ### 订阅 Coding Plan 套餐，享受优惠有什么限制？ |
| structured records › 第 44 项 › coding plan evidence | 新增 | 未记录 | 一个认证主体只能享受一次套餐优惠。如果该认证主体下有多个账号，则只有首次购买的账号能享受该优惠。 |
| structured records › 第 45 项 › coding plan evidence | 新增 | 未记录 | 如果您没有享受首购优惠，需要您确认：当前账号的认证主体是否有其他账号已经购买过 Coding Plan 套餐。 |
| structured records › 第 46 项 › coding plan evidence | 新增 | 未记录 | 为鼓励开发者探索 AI 的无限可能，您的邀请奖励代金券除了能用于订阅 Coding Plan 外，还能用于抵扣豆包大模型商品的后付费 API 调用费用，具体适用模型以代金券使用规则为准。自发放之日起有效期为 90天，逾期自动作废。 |
| structured records › 第 47 项 › coding plan evidence | 新增 | 未记录 | 因为您的奖励是基于好友的 “实际支付金额” 计算的，而非订单原价。实际支付金额”指好友支付的真实现金部分。举例，您邀请好友订阅方舟 Coding Plan，好友订阅了 Lite 月套餐，好友实际支付了9.9元 × 90% = 8.9元，您将获得 8.9元 × 10% = 0.89元 面值的代金券。 |
| tables › 记录 套餐的用量额度限制是多少？ › headers | 新增 | 未记录 | • 套餐<br>• 适用场景<br>• 用量限制 |
| tables › 记录 套餐的用量额度限制是多少？ › heading | 新增 | 未记录 | 套餐的用量额度限制是多少？ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 1 项 | 新增 | 未记录 | • Lite 套餐<br>• 中等强度的开发任务，适合大多数开发者。<br>• * 每 5 小时：最多约 1,200 次请求。<br>• \ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 2 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 每周：最多约 9,000 次请求。<br>• \ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 每订阅月：最多约 18,000 次请求。 |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 4 项 | 新增 | 未记录 | • Pro 套餐<br>• 复杂项目开发，适合高强度工作的开发者。<br>• &gt; Lite 套餐的 5 倍用量。<br>• \ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 每 5 小时：最多约 6,000 次请求。<br>• \ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 7 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 每周：最多约 45,000 次请求。<br>• \ |
| tables › 记录 套餐的用量额度限制是多少？ › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 每订阅月：最多约 90,000 次请求。 |
| title | 新增 | 未记录 | 常见问题 |

#### 来源 / volcengine-coding-plan-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | 空列表 |
| capability mentions | 新增 | 未记录 | 列表（17 项）<details><summary>展开完整内容</summary><ul><li>* **支持主流模型**：不仅支持主流大语言模型，还支持 Embedding 向量化模型，涵盖 Doubao Seed Evolving、Doubao Seed 2.0 系列、GLM 系列、Kimi 系列、DeepSeek 系列、Doubao Embedding Vision 等模型。</li><li>![20260706-141656.jpeg](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/20260706-141656.jpeg)</li><li>![img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg](https://arkdocs.tos-cn-beijing.volces.com/images/agent-plan/img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg)</li><li>支持主流模型：不仅支持主流大语言模型，还支持 Embedding 向量化模型。不同区域可选择的模型请以控制台为准。</li><li>* 配置 Model Name，实时切换模型。</li><li>&#124;doubao-seed-evolving &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;doubao-seed-2.1-pro &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;doubao-seed-2.1-lite &#124;* 上下文窗口：1024K &#124;文本、图片、视频、音频 &#124; \</li><li>&#124;doubao-seed-2.0-mini &#124;* 上下文窗口：256K &#124;文本、图片、视频、音频 &#124; \</li><li>&#124;glm-5.4 &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;glm-5.3-flash &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;deepseek-v4.1-flash &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;deepseek-v4.1-flash-economy &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;kimi-k3.1-pro &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;kimi-k3 `即将下线` &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;kimi-k2.8-preview &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \</li><li>&#124;doubao-embedding-vision &#124;* 上下文窗口：128K &#124;文本、图片、视频 &#124;</li></ul></details> |
| excerpt | 新增 | 未记录 | # 套餐概览<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>方舟 Coding Plan 是为开发者量身定制的订阅服务，助力高效编码开发。<br>&lt;span id="core-advantages"&gt;&lt;/span&gt;<br>## 核心优势<br>* **支持主流模型**：不仅支持主流大语言模型，还支持 Embedding 向量化模型，涵盖 Doubao Seed Evolving、Doubao Seed 2.0 系列、GLM 系列、Kimi 系列、DeepSeek 系列、Doubao Embedding Vision 等模型。<br>* **兼容主流 AI 编程工具**：支持 Claude Code、OpenCode、OpenClaw、TraeCode、Cline、Cursor、Roo Code、Kilo Code 等主流编程工具，套餐额度共享，适配多种开发场景。<br>* **多种套餐适配不同场景**：提供 Lite 与 Pro 套餐，适应普通与高强度编程场景。<br>* **稳定平稳运行**：平台具有多租户隔离能力，调用高峰不会明显降速，TPM 满足正常开发需求。<br>方舟 Coding 开发者交流群<br>飞书扫码进群，交流 AI Coding 实践与心得<br>![20260706-141656.jpeg](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/20260706-141656.jpeg)<br>方舟 Agent 开发者交流群<br>飞书扫码进群，交流 Agent 开发与应用(如 OpenClaw)<br>![img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg](https://arkdocs.tos-cn-beijing.volces.com/images/agent-plan/img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg)<br>&lt;span id="quick-start"&gt;&lt;/span&gt;<br>## 快速开始<br>已了解方舟 Coding Plan 的用户，可以访问 [方舟 Coding Plan 活动](https://www.volcengine.com/activity/codingplan) 按需订阅套餐，参见 [快速开始](/docs/coding-plan-personal-get-started) 开启 AI 编程之旅。<br>&lt;span id="plan-details"&gt;&lt;/span&gt;<br>## 套餐权益<br>&lt;span id="supported-models"&gt;&lt;/span&gt;<br>### 支持模型<br>支持主流模型：不仅支持主流大语言模型，还支持 Embedding 向量化模型。不同区域可选择的模型请以控制台为准。<br>&gt; **注意**<br>&gt;<br>&gt; * Coding Plan 针对指定模型提供限时优惠，当前进行中的活动覆盖 Auto 模式、glm-5.4、deepseek-v4.1-flash、deepseek-v4.1-flash-economy、kimi-k2.8-preview、kimi-k3.1-pro。具体活动时间、活动状态与优惠规则请以 [Agent/Coding Plan 指定模型抵扣系数限时折扣活动](/docs/coding-plan-personal-model-discount) 为准。<br>&gt; * 在控制台可以查看模型在编码工具中默认的 thinking 行为，真实使用时可由编码工具通过指定参数修改思考行为。<br>模型配置支持以下两种方式：<br>* 配置 Model Name，实时切换模型。<br>* 配置 `ark-code-latest`，在控制台切换模型。<br>&#124;模型名称 &#124;长度限制(token) &#124;输入模态 &#124;<br>&#124;---&#124;---&#124;---&#124;<br>&#124;ark-code-latest &#124;以实际调用模型为准 &#124;以实际调用模型为准 &#124; \<br>&#124;&gt; 对应 Auto 模型 &#124; &#124; &#124;<br>&#124;doubao-seed-evolving &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：256K &#124; &#124;<br>&#124;doubao-seed-2.1-pro &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：256K &#124; &#124;<br>&#124;doubao-seed-2.1-lite &#124;* 上下文窗口：1024K &#124;文本、图片、视频、音频 &#124; \<br>&#124; &#124;* 最大输出：256K &#124; &#124;<br>&#124;doubao-seed-2.0-mini &#124;* 上下文窗口：256K &#124;文本、图片、视频、音频 &#124; \<br>&#124; &#124;* 最大输出：128K &#124; &#124;<br>&#124;glm-5.4 &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：128K &#124; &#124;<br>&#124;glm-5.3-flash &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：128K &#124; &#124;<br>&#124;glm-5.3 &#124;* 上下文窗口：1024K &#124;文本 &#124; \<br>&#124; &#124;* 最大输出：128K &#124; &#124;<br>&#124;deepseek-v4.1-flash &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：384K &#124; &#124;<br>&#124;deepseek-v4.1-flash-economy &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：384K &#124; &#124;<br>&#124;deepseek-v4-flash &#124;* 上下文窗口：1024K &#124;文本 &#124; \<br>&#124; &#124;* 最大输出：384K &#124; &#124;<br>&#124;deepseek-v4-pro &#124;* 上下文窗口：1024K &#124;文本 &#124; \<br>&#124; &#124;* 最大输出：384K &#124; &#124;<br>&#124;kimi-k3.1-pro &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：1024K &#124; &#124;<br>&#124;kimi-k3 `即将下线` &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：128K &#124; &#124;<br>&#124;kimi-k2.8-preview &#124;* 上下文窗口：1024K &#124;文本、图片、视频 &#124; \<br>&#124; &#124;* 最大输出：128k &#124; &#124;<br>&#124;doubao-embedding-vision &#124;* 上下文窗口：128K &#124;文本、图片、视频 &#124;<br>&lt;span id="usage-estimation"&gt;&lt;/span&gt;<br>### 用量预估说明<br>&gt; **注意**<br>&gt;<br>&gt; 方舟已推出 Agent Plan 套餐，新增支持全模态模型及专属 Harness，采用精细化 AFP 抵扣规则，用量清晰可查。如需使用，请前往 [方舟 Agent Plan 活动](https://ai.volcengine.com/activity/agentplan?_vtm_=a441938.b656048.0_0.0_0.0.2709_7612576610202109478) 订阅套餐。<br>资源消耗因请求上下文长度和模型差异巨大，实际可用次数会因此有较大波动。<br>例如 OpenClaw、Claude Code 开启 Agent Team 模式资源消耗会显著增加，建议仅在复杂多任务开发场景下使用，避免额度快速消耗。<br>&#124;套餐 &#124;适用场景 &#124;<br>&#124;---&#124;---&#124;<br>&#124;Lite 套餐 &#124;中等强度的开发任务，适合大多数开发者。 &#124;<br>&#124;Pro 套餐 &#124;复杂项目开发，适合高强度工作的开发者。 &#124;<br>实际可用量会因项目复杂度、代码库规模、是否启用自动接受、是否开启 thinking 等因素而有所不同。套餐用量信息可在 [开通管理页面](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 查看。<br>&lt;span id="plan-validity"&gt;&lt;/span&gt;<br>### 有效期<br>套餐有效期以自然月为单位，自购买成功当日开始计算。1 个月套餐有效期示例：01.31日订购成功，02.28日 23:59 到期（非闰年）。<br>&lt;span id="quota-refresh-rules"&gt;&lt;/span&gt;<br>### 额度刷新规则<br>套餐额度在时间周期内耗尽后，需要等待下一个周期自动恢复额度，不会消耗其他资源包或账户余额。<br>* 每5小时限额：根据首次请求发生时间，以 5 小时为周期定时刷新限额。<br>* 周限额：每周一 00:00:00 重置周限额。<br>* 月限额：每订阅月第 1 日 00:00:00 重置月限额。<br>&lt;span id="quota-limit"&gt;&lt;/span&gt;<br>### 额度使用限制<br>* 同一订阅套餐可在所有支持的工具中使用，额度共享。<br>* 套餐额度仅在 AI 编程或 AI 智能体等工具中生效，不可用于 API 调用。在非本服务支持的工具或场景中使用方舟 Coding Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。<br>&lt;span id="connect-ai-tools"&gt;&lt;/span&gt;<br>## 接入 AI 工具<br>使用 Coding Plan 套餐时遇到报错，可查看对应的报错场景并定位问题，具体可参考[错误码](/docs/error-codes)。<br>**[Claude Code](/docs/coding-plan-personal-ai-claude-code)**<br>AI 终端编程助手，自然语言编程<br>**[TraeCode](/docs/coding-plan-personal-ai-trae)**<br>智能 IDE，构建新一代编程工作流<br>**[Roo Code](/docs/coding-plan-personal-ai-other-tools)**<br>轻量级编程助手<br>**[Codex CLI](/docs/coding-plan-personal-ai-codex)**<br>OpenAI 推出的命令行编程工具<br>**[Pi](/docs/coding-plan-personal-ai-pi)** |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | 列表（25 项）<details><summary>展开完整内容</summary><ul><li>方舟 Coding Plan 是为开发者量身定制的订阅服务，助力高效编码开发。</li><li>![20260706-141656.jpeg](https://arkdocs.tos-cn-beijing.volces.com/images/CodingPlan/20260706-141656.jpeg)</li><li>![img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg](https://arkdocs.tos-cn-beijing.volces.com/images/agent-plan/img_v3_02175_9708a358-657b-4000-9ab9-86b1e45843ag.jpg)</li><li>已了解方舟 Coding Plan 的用户，可以访问 [方舟 Coding Plan 活动](https://www.volcengine.com/activity/codingplan) 按需订阅套餐，参见 [快速开始](/docs/coding-plan-personal-get-started) 开启 AI 编程之旅。</li><li>&lt;span id="plan-details"&gt;&lt;/span&gt;</li><li>&gt; * Coding Plan 针对指定模型提供限时优惠，当前进行中的活动覆盖 Auto 模式、glm-5.4、deepseek-v4.1-flash、deepseek-v4.1-flash-economy、kimi-k2.8-preview、kimi-k3.1-pro。具体活动时间、活动状态与优惠规则请以 [Agent/Coding Plan 指定模型抵扣系数限时折扣活动](/docs/coding-plan-personal-model-discount) 为准。</li><li>&gt; 方舟已推出 Agent Plan 套餐，新增支持全模态模型及专属 Harness，采用精细化 AFP 抵扣规则，用量清晰可查。如需使用，请前往 [方舟 Agent Plan 活动](https://ai.volcengine.com/activity/agentplan?_vtm_=a441938.b656048.0_0.0_0.0.2709_7612576610202109478) 订阅套餐。</li><li>&lt;span id="plan-validity"&gt;&lt;/span&gt;</li><li>* 套餐额度仅在 AI 编程或 AI 智能体等工具中生效，不可用于 API 调用。在非本服务支持的工具或场景中使用方舟 Coding Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。</li><li>使用 Coding Plan 套餐时遇到报错，可查看对应的报错场景并定位问题，具体可参考[错误码](/docs/error-codes)。</li><li>**[Claude Code](/docs/coding-plan-personal-ai-claude-code)**</li><li>**[TraeCode](/docs/coding-plan-personal-ai-trae)**</li><li>**[Roo Code](/docs/coding-plan-personal-ai-other-tools)**</li><li>**[Codex CLI](/docs/coding-plan-personal-ai-codex)**</li><li>**[Pi](/docs/coding-plan-personal-ai-pi)**</li><li>**[OpenCode](/docs/coding-plan-personal-ai-opencode)**</li><li>**[Cline](/docs/coding-plan-personal-ai-other-tools)**</li><li>**[Kilo Code](/docs/coding-plan-personal-ai-other-tools)**</li><li>**[WorkBuddy](/docs/coding-plan-personal-ai-workbuddy)**</li><li>**[ZCode](/docs/coding-plan-personal-ai-zcode)**</li><li>**[OpenClaw](/docs/coding-plan-personal-ai-openclaw)**</li><li>**[Cursor](/docs/coding-plan-personal-ai-other-tools)**</li><li>**[Hermes Agent](/docs/coding-plan-personal-ai-hermes-agent)**</li><li>**[DeepSeek Harness](/docs/coding-plan-personal-ai-deepseek-harness)**</li><li>[常见问题](/docs/coding-plan-personal-faq)</li></ul></details> |
| scope | 新增 | 未记录 | plan |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-coding-plan-overview |
| source ref | 新增 | 未记录 | volcengine-coding-plan-overview |
| structured records › 第 1 项 › coding plan evidence | 新增 | 未记录 | # 套餐概览 |
| structured records › 第 2 项 › coding plan evidence | 新增 | 未记录 | * **支持主流模型**：不仅支持主流大语言模型，还支持 Embedding 向量化模型，涵盖 Doubao Seed Evolving、Doubao Seed 2.0 系列、GLM 系列、Kimi 系列、DeepSeek 系列、Doubao Embedding Vision 等模型。 |
| structured records › 第 3 项 › coding plan evidence | 新增 | 未记录 | * **兼容主流 AI 编程工具**：支持 Claude Code、OpenCode、OpenClaw、TraeCode、Cline、Cursor、Roo Code、Kilo Code 等主流编程工具，套餐额度共享，适配多种开发场景。 |
| structured records › 第 4 项 › coding plan evidence | 新增 | 未记录 | * **多种套餐适配不同场景**：提供 Lite 与 Pro 套餐，适应普通与高强度编程场景。 |
| structured records › 第 5 项 › coding plan evidence | 新增 | 未记录 | 已了解方舟 Coding Plan 的用户，可以访问 [方舟 Coding Plan 活动](https://www.volcengine.com/activity/codingplan) 按需订阅套餐，参见 [快速开始](/docs/coding-plan-personal-get-started) 开启 AI 编程之旅。 |
| structured records › 第 6 项 › coding plan evidence | 新增 | 未记录 | ## 套餐权益 |
| structured records › 第 7 项 › coding plan evidence | 新增 | 未记录 | ### 支持模型 |
| structured records › 第 8 项 › coding plan evidence | 新增 | 未记录 | 支持主流模型：不仅支持主流大语言模型，还支持 Embedding 向量化模型。不同区域可选择的模型请以控制台为准。 |
| structured records › 第 9 项 › coding plan evidence | 新增 | 未记录 | &gt; * Coding Plan 针对指定模型提供限时优惠，当前进行中的活动覆盖 Auto 模式、glm-5.4、deepseek-v4.1-flash、deepseek-v4.1-flash-economy、kimi-k2.8-preview、kimi-k3.1-pro。具体活动时间、活动状态与优惠规则请以 [Agent/Coding Plan 指定模型抵扣系数限时折扣活动](/docs/coding-plan-personal-model-discount) 为准。 |
| structured records › 第 10 项 › coding plan evidence | 新增 | 未记录 | &gt; * 在控制台可以查看模型在编码工具中默认的 thinking 行为，真实使用时可由编码工具通过指定参数修改思考行为。 |
| structured records › 第 11 项 › coding plan evidence | 新增 | 未记录 | 模型配置支持以下两种方式： |
| structured records › 第 12 项 › coding plan evidence | 新增 | 未记录 | * 配置 Model Name，实时切换模型。 |
| structured records › 第 13 项 › coding plan evidence | 新增 | 未记录 | * 配置 `ark-code-latest`，在控制台切换模型。 |
| structured records › 第 14 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;长度限制(token) &#124;输入模态 &#124; |
| structured records › 第 15 项 › coding plan evidence | 新增 | 未记录 | &#124;ark-code-latest &#124;以实际调用模型为准 &#124;以实际调用模型为准 &#124; \ |
| structured records › 第 16 项 › coding plan evidence | 新增 | 未记录 | &#124;&gt; 对应 Auto 模型 &#124; &#124; &#124; |
| structured records › 第 17 项 › coding plan evidence | 新增 | 未记录 | ### 用量预估说明 |
| structured records › 第 18 项 › coding plan evidence | 新增 | 未记录 | &gt; 方舟已推出 Agent Plan 套餐，新增支持全模态模型及专属 Harness，采用精细化 AFP 抵扣规则，用量清晰可查。如需使用，请前往 [方舟 Agent Plan 活动](https://ai.volcengine.com/activity/agentplan?_vtm_=a441938.b656048.0_0.0_0.0.2709_7612576610202109478) 订阅套餐。 |
| structured records › 第 19 项 › coding plan evidence | 新增 | 未记录 | 资源消耗因请求上下文长度和模型差异巨大，实际可用次数会因此有较大波动。 |
| structured records › 第 20 项 › coding plan evidence | 新增 | 未记录 | 例如 OpenClaw、Claude Code 开启 Agent Team 模式资源消耗会显著增加，建议仅在复杂多任务开发场景下使用，避免额度快速消耗。 |
| structured records › 第 21 项 › coding plan evidence | 新增 | 未记录 | &#124;套餐 &#124;适用场景 &#124; |
| structured records › 第 22 项 › coding plan evidence | 新增 | 未记录 | &#124;Lite 套餐 &#124;中等强度的开发任务，适合大多数开发者。 &#124; |
| structured records › 第 23 项 › coding plan evidence | 新增 | 未记录 | &#124;Pro 套餐 &#124;复杂项目开发，适合高强度工作的开发者。 &#124; |
| structured records › 第 24 项 › coding plan evidence | 新增 | 未记录 | 实际可用量会因项目复杂度、代码库规模、是否启用自动接受、是否开启 thinking 等因素而有所不同。套餐用量信息可在 [开通管理页面](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;advancedActiveKey=subscribe) 查看。 |
| structured records › 第 25 项 › coding plan evidence | 新增 | 未记录 | 套餐有效期以自然月为单位，自购买成功当日开始计算。1 个月套餐有效期示例：01.31日订购成功，02.28日 23:59 到期（非闰年）。 |
| structured records › 第 26 项 › coding plan evidence | 新增 | 未记录 | ### 额度刷新规则 |
| structured records › 第 27 项 › coding plan evidence | 新增 | 未记录 | 套餐额度在时间周期内耗尽后，需要等待下一个周期自动恢复额度，不会消耗其他资源包或账户余额。 |
| structured records › 第 28 项 › coding plan evidence | 新增 | 未记录 | ### 额度使用限制 |
| structured records › 第 29 项 › coding plan evidence | 新增 | 未记录 | * 同一订阅套餐可在所有支持的工具中使用，额度共享。 |
| structured records › 第 30 项 › coding plan evidence | 新增 | 未记录 | * 套餐额度仅在 AI 编程或 AI 智能体等工具中生效，不可用于 API 调用。在非本服务支持的工具或场景中使用方舟 Coding Plan 权益对应的 Base URL 和 API Key 有可能被识别为滥用/违规，会导致订阅停用或账号封禁。 |
| structured records › 第 31 项 › coding plan evidence | 新增 | 未记录 | 使用 Coding Plan 套餐时遇到报错，可查看对应的报错场景并定位问题，具体可参考[错误码](/docs/error-codes)。 |
| tables › 记录 支持模型 › headers | 新增 | 未记录 | • 模型名称<br>• 长度限制(token)<br>• 输入模态 |
| tables › 记录 支持模型 › heading | 新增 | 未记录 | 支持模型 |
| tables › 记录 支持模型 › rows › 第 1 项 | 新增 | 未记录 | • ark-code-latest<br>• 以实际调用模型为准<br>• 以实际调用模型为准<br>• \ |
| tables › 记录 支持模型 › rows › 第 2 项 | 新增 | 未记录 | • &gt; 对应 Auto 模型<br>• 空字符串<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 3 项 | 新增 | 未记录 | • doubao-seed-evolving<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：256K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 5 项 | 新增 | 未记录 | • doubao-seed-2.1-pro<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：256K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 7 项 | 新增 | 未记录 | • doubao-seed-2.1-lite<br>• * 上下文窗口：1024K<br>• 文本、图片、视频、音频<br>• \ |
| tables › 记录 支持模型 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：256K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 9 项 | 新增 | 未记录 | • doubao-seed-2.0-mini<br>• * 上下文窗口：256K<br>• 文本、图片、视频、音频<br>• \ |
| tables › 记录 支持模型 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：128K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 11 项 | 新增 | 未记录 | • glm-5.4<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：128K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 13 项 | 新增 | 未记录 | • glm-5.3-flash<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：128K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 15 项 | 新增 | 未记录 | • glm-5.3<br>• * 上下文窗口：1024K<br>• 文本<br>• \ |
| tables › 记录 支持模型 › rows › 第 16 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：128K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 17 项 | 新增 | 未记录 | • deepseek-v4.1-flash<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 18 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：384K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 19 项 | 新增 | 未记录 | • deepseek-v4.1-flash-economy<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 20 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：384K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 21 项 | 新增 | 未记录 | • deepseek-v4-flash<br>• * 上下文窗口：1024K<br>• 文本<br>• \ |
| tables › 记录 支持模型 › rows › 第 22 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：384K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 23 项 | 新增 | 未记录 | • deepseek-v4-pro<br>• * 上下文窗口：1024K<br>• 文本<br>• \ |
| tables › 记录 支持模型 › rows › 第 24 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：384K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 25 项 | 新增 | 未记录 | • kimi-k3.1-pro<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 26 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：1024K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 27 项 | 新增 | 未记录 | • kimi-k3 `即将下线`<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 28 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：128K<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 29 项 | 新增 | 未记录 | • kimi-k2.8-preview<br>• * 上下文窗口：1024K<br>• 文本、图片、视频<br>• \ |
| tables › 记录 支持模型 › rows › 第 30 项 | 新增 | 未记录 | • 空字符串<br>• * 最大输出：128k<br>• 空字符串 |
| tables › 记录 支持模型 › rows › 第 31 项 | 新增 | 未记录 | • doubao-embedding-vision<br>• * 上下文窗口：128K<br>• 文本、图片、视频 |
| tables › 记录 用量预估说明 › headers | 新增 | 未记录 | • 套餐<br>• 适用场景 |
| tables › 记录 用量预估说明 › heading | 新增 | 未记录 | 用量预估说明 |
| tables › 记录 用量预估说明 › rows › 记录 Lite 套餐 | 新增 | 未记录 | • Lite 套餐<br>• 中等强度的开发任务，适合大多数开发者。 |
| tables › 记录 用量预估说明 › rows › 记录 Pro 套餐 | 新增 | 未记录 | • Pro 套餐<br>• 复杂项目开发，适合高强度工作的开发者。 |
| title | 新增 | 未记录 | 套餐概览 |

#### 来源 / volcengine-create-model-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • `POST https://ark.cn-beijing.volces.com/api/v3/responses`<br>• base_url='https://ark.cn-beijing.volces.com/api/v3', |
| capability mentions | 新增 | 未记录 | 列表（120 项）<details><summary>展开完整内容</summary><ul><li>是否开启数据上报。设置为 `true` 时，Responses API 会将请求数据上报至方舟平台，用于统计分析。开启后，可在推理接入点的**分析统计**页面查看 Trace 列表与 Trace 详情，用于快速排查与定位问题。</li><li>用于生成回复的文本、图片、视频或文件输入，也可以包含先前助手的回复内容。</li><li>内容元素列表，可包含文本、图片、视频、文件和音频等多种模态输入。</li><li>输入给模型的图片内容。支持通过 file_id、image_url 或 Base64 编码传入。</li><li>取值固定为 `input_image`。</li><li>&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。</li><li>**image_pixel_limit** `object` `默认值 null` &#124; 像素限制</li><li>`input.content.image_pixel_limit`</li><li>&gt; * 生效优先级：高于 `detail` 字段，即同时配置 `detail` 与 `image_pixel_limit` 字段时，生效 `image_pixel_limit` 字段配置。</li><li>&gt; * 默认生效规则：若未设置 `image_pixel_limit`，则使用 `detail` 配置的值对应的 `min_pixels` / `max_pixels` 值。</li><li>`input.content.image_pixel_limit.max_pixels`</li><li>`input.content.image_pixel_limit.min_pixels`</li><li>**image_url** `string` &#124; 图片地址</li><li>`input.content.image_url`</li><li>图片 URL 或 Base64 编码（格式 `data:image/{格式};base64,{编码}`）</li><li>输入模型的音频 `object`</li><li>输入给模型的音频内容。支持通过 file_id 或 audio_url 传入。</li><li>取值固定为 `input_audio`。</li><li>**audio_url** `string` &#124; 音频地址</li><li>`input.content.audio_url`</li><li>音频 URL 或 Base64 编码。</li><li>音频分段策略配置。</li><li>语音前置静音填充时长（毫秒）</li><li>输入模型的视频 `object`</li><li>输入给模型的视频内容。支持通过 file_id、video_url 或 Base64 编码传入。</li><li>内容类型标识，用于标记该 ContentItem 为视频输入变体。</li><li>取值固定为 `input_video`。</li><li>**video_url** `string` `必选` &#124; 视频地址</li><li>`input.content.video_url`</li><li>视频内容来源。可传完整的 HTTP(S) URL，或 data URL 形式的 Base64 编码视频。</li><li>视频抽帧频率，指定每秒从视频中提取的图像帧数。</li><li>&gt; 使用 `file_id` 传入视频时，`fps` 参数失效。</li><li>**cover_image** `object` &#124; 封面图</li><li>`input.content.annotations.cover_image`</li><li>`input.content.annotations.cover_image.height`</li><li>`input.content.annotations.cover_image.url`</li><li>`input.content.annotations.cover_image.width`</li><li>取值固定为 `reasoning_text`。</li><li>函数工具调用的唯一标识 ID，与之前模型输出的 function_call.call_id 对应，用于在多轮回传中关联同一次调用及其结果。</li><li>函数工具调用的唯一标识 ID（与对应 function_call 的 call_id 一致）</li><li>内容元素列表，可包含文本、图片、文件和音频等多种模态输入。</li><li>`input.output.image_pixel_limit`</li><li>`input.output.image_pixel_limit.max_pixels`</li><li>`input.output.image_pixel_limit.min_pixels`</li><li>`input.output.image_url`</li><li>`input.output.audio_url`</li><li>`input.output.annotations.cover_image`</li><li>`input.output.annotations.cover_image.height`</li><li>`input.output.annotations.cover_image.url`</li><li>`input.output.annotations.cover_image.width`</li><li>推理内容的状态。可选值：`in_progress`、`completed`、`incomplete`。</li><li>取值固定为 `reasoning`。</li><li>**content** `object[]` &#124; 推理内容</li><li>推理过程的内容元素列表。</li><li>在 Agent 场景下如果不采用 `previous_response_id` 方式进行多轮对话，则必须回传思考内容加密原文，保证模型推理效果。</li><li>**id** `string` &#124; 推理 ID</li><li>推理内容的唯一标识 ID。</li><li>**summary** `object[]` &#124; 推理摘要</li><li>模型推理过程的分段摘要，每项对应一段摘要文本，用于多轮对话回传管理思维链上下文。</li><li>工具调用参数的 JSON 字符串。</li><li>是否批准该工具调用请求。</li><li>MCP 工具调用 `object`</li><li>历史 MCP 工具调用记录，用于多轮对话上下文回传。</li><li>输入元素类型判别标签，标识该条目为 MCP 工具调用记录。</li><li>工具调用失败时的错误信息。</li><li>工具调用的唯一 ID。</li><li>工具调用的返回结果。</li><li>&gt; - 若需要多个应用分别调用模型服务或做更细粒度的权限管理，可改传 Endpoint ID（在线推理接入点的 ID）。</li><li>清理工具调用 `object`</li><li>清理工具调用记录的编辑策略。</li><li>是否清理全部工具调用记录。</li><li>仅清理指定名称的工具调用记录。</li><li>保留最近若干次工具调用。</li><li>保留的最近工具调用次数。</li><li>累计工具调用次数达到该阈值时触发清理。</li><li>**max_tool_calls** `integer` &#124; 最大调用轮次</li><li>最大工具调用轮次（一轮里不限制次数），在工具调用达到此限制次数后，提示模型停止更多工具调用并进行回答。</li><li>&gt; * 该参数为尽力而为（best effort）机制，不保证成功，最终调用次数会受模型推理效果、工具返回结果有效性等因素影响。</li><li>&gt;   * `image_process` 图像处理工具默认值 `10`，不支持修改。</li><li>**reasoning** `object` &#124; 思考工作量</li><li>`reasoning.effort`</li><li>* `max`：最高程度思考，适配高难度推理任务。</li><li>**service_tier** `string` &#124; 推理模式</li><li>指定本次请求使用的在线推理模式。</li><li>未指定 `service_tier` 时，使用已配置的推理模式；若未配置，则默认使用 `default` 模式。</li><li>* `default`：本次请求只使用 [在线推理（常规）](/docs/online-inference-standard) 模式，维持常规的服务等级。</li><li>* 即使调用的推理接入点有低延迟限流额度，也只使用在线推理（常规）模式。</li><li>* `fast`：本次请求优先使用 [在线推理（低延迟）](/docs/online-inference-low-latency) 模式。</li><li>* 推理接入点（`model` 字段指定）有低延迟限流配额，本次请求将会优先使用低延迟限流配额，获得更高的服务等级（延迟、可用性等）。</li><li>* 推理接入点无低延迟限流配额，或者限流配额已满，降级至 **在线推理（常规）** 模式，维持常规的服务等级。</li><li>* `flex`：本次请求使用 [在线推理（低优）](/docs/online-inference-flex) 模式。</li><li>模型文本输出的格式定义，可以是自然语言，也可以是结构化的 JSON 数据。</li><li>**tool_choice** `string / object` &#124; 工具调用策略</li><li>直接传入字符串 `none`、`auto` 或 `required`，控制工具调用整体策略。</li><li>* `image_process`</li><li>自定义函数调用（Function Calling），让模型生成结构化的函数参数。</li><li>联网搜索工具，让模型在需要时自动进行网页搜索获取实时信息。</li><li>图像处理 `object`</li><li>图像处理工具，让模型对图片进行画点、选区、缩放、旋转等操作。</li><li>取值固定为 `image_process`。</li><li>选区/裁切功能配置，启用后模型可返回图像中目标的检测框或裁切区域坐标。</li><li>缩放功能开关，启用后模型可对图像目标区域执行缩放操作。</li><li>MCP Server 的唯一标识标签。模型在工具调用输出中通过该标签指向对应 Server，便于在多个 MCP Server 场景下区分调用来源。</li><li>MCP Server 的 HTTP(S) 访问地址，模型通过该地址向 Server 发起工具调用请求。</li><li>MCP 工具调用前的审批策略；支持简单模式（字符串）或按工具粒度控制（过滤器对象）。</li><li>混合检索中稠密向量（语义）检索的权重，值越大越偏向语义匹配，越小越偏向关键词匹配。</li><li>* 对于非结构化文件，可开启文本聚合以更好保留原文档内容语序。</li><li>**rerank_model** `string` `默认值 base-multilingual-rerank` &#124; Rerank 模型</li><li>`tools.ranking_options.rerank_model`</li><li>rerank 模型选择。可选值：`base-multilingual-rerank`、`m3-v2-rerank`。</li><li>&gt; * 仅在 `rerank_switch` 为 `true` 时生效。</li><li>&gt; * `base-multilingual-rerank`（推荐）：速度快、长文本、支持 70+ 种语言。</li><li>&gt; * `m3-v2-rerank`：常规文本、支持 100+ 种语言。</li><li>**rerank_only_chunk** `boolean` `默认值 false` &#124; 仅切片重排</li><li>`tools.ranking_options.rerank_only_chunk`</li><li>是否仅根据 chunk 内容计算重排分数。`true` 只根据 chunk 内容计算分；`false` 根据 chunk title + 内容一起计算排序分。</li><li>**rerank_switch** `boolean` `默认值 false` &#124; 开启重排</li><li>`tools.ranking_options.rerank_switch`</li><li>是否自动对检索结果做 rerank。若设置为 `true`，则会自动请求 rerank 模型排序。</li><li>**retrieve_count** `integer` `默认值 25` &#124; 重排切片数</li></ul></details> |
| excerpt | 新增 | 未记录 | # 创建 Response<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>`POST https://ark.cn-beijing.volces.com/api/v3/responses`<br>通过 Responses API 创建一个 Response，本文介绍接口的输入输出参数。<br>## 鉴权<br>本接口支持鉴权方式如下，详情请参见 [Base URL 及鉴权](/docs/base-url-and-authentication)。<br>* API Key 鉴权，请在 [API Key 管理](https://ark.volcengine.com/region:cn-beijing/apiKey) 页面，获取长效 API Key。<br>---<br>&lt;span id="request-parameters"&gt;&lt;/span&gt;<br>## 请求参数<br>### Header 参数<br>&gt; 在 HTTP 请求头中传入。<br>**X-Fornax-Trace** `string` &#124; 开启数据上报<br>是否开启数据上报。设置为 `true` 时，Responses API 会将请求数据上报至方舟平台，用于统计分析。开启后，可在推理接入点的**分析统计**页面查看 Trace 列表与 Trace 详情，用于快速排查与定位问题。<br>&gt; **说明**<br>&gt;<br>&gt; - 当前仅 Responses API 支持通过该 header 开启数据上报。<br>&gt; - SDK 设置 header 的示例参见 [开启数据上报](/docs/sdk-common-examples#d5f5495b)。<br>&gt; - 支持统计分析的数据范围参见 [分析统计](/docs/manage-inference-endpoints#db0a7d46)。<br>### Body 参数<br>**input** `string / object[]` `必选` &#124; 输入内容<br>模型需要处理的输入内容。可为文本字符串（等同于 `user` 角色的单条文本输入），或输入元素列表（支持消息、函数调用、思考等多种类型）。<br>文本输入 `string`<br>输入给模型的文本类型信息，等同于使用 user 角色输入的文本信息。<br>输入的元素列表 `object[]`<br>输入给模型的信息元素，可以包括不同的信息类型。<br>输入的消息 `object`<br>发送给模型的消息，其中角色用于指示指令遵循的优先级层级。由 developer 或 system 角色给出的指令优先于 user 角色给出的指令。assistant 角色的消息通常被认为是模型在先前交互中生成的回复。<br>**content** `string / object[]` `必选` &#124; 消息内容<br>`input.content`<br>用于生成回复的文本、图片、视频或文件输入，也可以包含先前助手的回复内容。<br>文本输入 `string`<br>文本类型的消息内容，直接传入字符串。<br>输入的内容列表 `object[]`<br>内容元素列表，可包含文本、图片、视频、文件和音频等多种模态输入。<br>输入模型的文本 `object`<br>输入给模型的文本内容。<br>**text** `string` `必选` &#124; 文本<br>`input.content.text`<br>文本内容。<br>**type** `string` `必选` &#124; 类型<br>`input.content.type`<br>内容类型标识。<br>取值固定为 `input_text`。<br>**translation_options** `object` &#124; 翻译选项<br>`input.content.translation_options`<br>文本翻译选项，指定源语言与目标语言以启用翻译。<br>输入模型的图片 `object`<br>输入给模型的图片内容。支持通过 file_id、image_url 或 Base64 编码传入。<br>**type** `string` `必选` &#124; 类型<br>`input.content.type`<br>内容类型标识。<br>取值固定为 `input_image`。<br>**detail** `string` &#124; 精度<br>`input.content.detail`<br>图片解析精度，控制模型处理图片的清晰度与细节层级。可选值：`auto`、`low`、`high`、`xhigh`。<br>&gt; **说明**<br>&gt;<br>&gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。<br>**file_id** `string` &#124; 文件 ID<br>`input.content.file_id`<br>文件 ID。<br>* 文件 ID 是通过 [Files API](/docs/upload-files-api)上传文件后返回的 id。<br>* **file_id** 对应的文件类型需要和 **type** 保持一致，且文件状态需要为**active**。<br>* **API Key** 所属项目与 **file_id** 上传时所属项目需保持一致<br>**image_pixel_limit** `object` `默认值 null` &#124; 像素限制<br>`input.content.image_pixel_limit`<br>输入给模型的图片的像素范围，如不在此范围，图片会被等比例缩放至该范围。<br>&gt; **注意**<br>&gt;<br>&gt; 图片像素范围需在 `[196, 36000000]`，否则会直接报错。<br>&gt;<br>&gt; * 生效优先级：高于 `detail` 字段，即同时配置 `detail` 与 `image_pixel_limit` 字段时，生效 `image_pixel_limit` 字段配置。<br>&gt; * 默认生效规则：若未设置 `image_pixel_limit`，则使用 `detail` 配置的值对应的 `min_pixels` / `max_pixels` 值。<br>**max_pixels** `integer` &#124; 最大像素<br>`input.content.image_pixel_limit.max_pixels`<br>传入图片最大像素限制，大于此像素则等比例缩小至 `max_pixels` 字段取值以下。若未设置，则取值为 `detail` 配置的值对应的 `max_pixels` 值。<br>**最大值**：`9031680`<br>**min_pixels** `integer` &#124; 最小像素<br>`input.content.image_pixel_limit.min_pixels`<br>传入图片最小像素限制，小于此像素则等比例放大至 `min_pixels` 字段取值以上。若未设置，则取值为 `detail` 配置的值对应的 `min_pixels` 值。<br>**最小值**：`1764`<br>**image_url** `string` &#124; 图片地址<br>`input.content.image_url`<br>图片 URL 或 Base64 编码（格式 `data:image/{格式};base64,{编码}`）<br>输入模型的音频 `object`<br>输入给模型的音频内容。支持通过 file_id 或 audio_url 传入。<br>**type** `string` `必选` &#124; 类型<br>`input.content.type`<br>内容类型标识，用于区分 ContentItem 变体。<br>取值固定为 `input_audio`。<br>**audio_url** `string` &#124; 音频地址<br>`input.content.audio_url`<br>音频 URL 或 Base64 编码。<br>**chunking_strategy** `object` &#124; 分段策略<br>`input.content.chunking_strategy`<br>音频分段策略配置。<br>**type** `string` `必选` &#124; 类型<br>`input.content.chunking_strategy.type`<br>分段策略的类型标识。 |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • &gt; 不同模型默认取值及对应的具体像素区间，参见 [控制图片理解的精细度](/docs/image-understanding#bf4d9224)。<br>• * 同一取值对应的请求总流量建议控制在每分钟 15 个请求以内。超过该范围时，部分请求可能回退到常规路由。<br>• -H "Authorization: Bearer $ARK_API_KEY" \ |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-create-model-responses-api |
| source ref | 新增 | 未记录 | volcengine-create-model-responses-api |
| structured records › 第 1 项 › api evidence | 新增 | 未记录 | `POST https://ark.cn-beijing.volces.com/api/v3/responses` |
| structured records › 第 2 项 › api evidence | 新增 | 未记录 | 通过 Responses API 创建一个 Response，本文介绍接口的输入输出参数。 |
| structured records › 第 3 项 › api evidence | 新增 | 未记录 | 是否开启数据上报。设置为 `true` 时，Responses API 会将请求数据上报至方舟平台，用于统计分析。开启后，可在推理接入点的**分析统计**页面查看 Trace 列表与 Trace 详情，用于快速排查与定位问题。 |
| structured records › 第 4 项 › api evidence | 新增 | 未记录 | &gt; - 当前仅 Responses API 支持通过该 header 开启数据上报。 |
| structured records › 第 5 项 › api evidence | 新增 | 未记录 | &gt; * `web_search` 基础联网搜索工具默认值 `3`。 |
| structured records › 第 6 项 › api evidence | 新增 | 未记录 | * `web_search` |
| structured records › 第 7 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search`。 |
| structured records › 第 8 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_call`。 |
| structured records › 第 9 项 › api evidence | 新增 | 未记录 | * `web_search` |
| structured records › 第 10 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search`。 |
| structured records › 第 11 项 › api evidence | 新增 | 未记录 | **web_search** `integer` &#124; 搜索次数 |
| structured records › 第 12 项 › api evidence | 新增 | 未记录 | `usage.tool_usage.web_search` |
| structured records › 第 13 项 › api evidence | 新增 | 未记录 | **web_search** `object` &#124; 搜索明细 |
| structured records › 第 14 项 › api evidence | 新增 | 未记录 | `usage.tool_usage_details.web_search` |
| structured records › 第 15 项 › api evidence | 新增 | 未记录 | curl "https://ark.cn-beijing.volces.com/api/v3/responses" \ |
| structured records › 第 16 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 17 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 18 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 19 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 20 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 21 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 22 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 23 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 24 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 25 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 26 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 27 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 28 项 › api evidence | 新增 | 未记录 | curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \ |
| structured records › 第 29 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 30 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 31 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 32 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| tables | 新增 | 未记录 | 空列表 |
| title | 新增 | 未记录 | 创建 Response |

#### 来源 / volcengine-integrate-third-party-tools

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • * **API Host**：`https://ark.cn-beijing.volces.com/api/v3`<br>• * **Base URL**：`https://ark.cn-beijing.volces.com/api/v3`<br>• * **Override OpenAI Base URL**：`https://ark.cn-beijing.volces.com/api/v3` |
| capability mentions | 新增 | 未记录 | • ![图片](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/dd47c5150044469cb4e95b8de067d817~tplv-goo7wpa0wc-image.image)<br>• ![图片](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/3e991c168c0c49bc9449f6f6efc29bd7~tplv-goo7wpa0wc-image.image) |
| excerpt | 新增 | 未记录 | 方舟 API 支持 OpenAI 和 Anthropic 接口协议，配置对应协议的 Base URL、API Key 和模型后，即可在兼容的工具中使用。<br># 前提条件<br>在配置工具前，需要 [开通所需的模型服务](https://ark.volcengine.com/region:cn-beijing/openManagement?LLM=%7B%7D&amp;OpenTokenDrawer=false)。<br># 适用工具<br>&#124;接口协议 &#124;Base URL &#124;适用工具 &#124;<br>&#124;---&#124;---&#124;---&#124;<br>&#124;兼容 Anthropic 接口协议 &#124;`https://ark.cn-beijing.volces.com/api/compatible` &#124;Claude Code 等 &#124;<br>&#124;兼容 OpenAI 接口协议 &#124;`https://ark.cn-beijing.volces.com/api/v3` &#124;Chatbox、Cherry Studio、Codex CLI、OpenCode、OpenClaw、TraeCode、Hermes Agent、WorkBuddy、ZCode、DeepSeek Harness、Pi、Cline、Cursor、Roo Code、Kilo Code 等 &#124;<br># 获取 MCP Server<br>* **二方**：访问 [智能体工具商店](https://www.volcengine.com/mcp-marketplace)，获取火山引擎生态内的 MCP 工具，在 MCP 详情页获取服务地址与鉴权信息。<br>* **三方**：接入其他 MCP 市场提供的 MCP Server，或自行部署开源 MCP Server。<br>&gt; **注意**<br>&gt; 从可信来源获取 MCP Server。接入前，确认其权限范围符合预期。<br># Chatbox<br>## 安装 Chatbox<br>访问 [Chatbox 官网](https://chatboxai.app/zh)，下载并安装适合您操作系统的版本，或直接启动网页版。<br>## 配置 Chatbox<br>1. 打开 Chatbox，进入 **Settings** 页面。<br>2. 在 **Model Provider** 中单击添加提供商，将 **API Mode** 设置为 `OpenAI API Compatible`。<br>3. 配置以下信息。<br>* **API Key**：[获取API Key](https://ark.volcengine.com/region:cn-beijing/apikey)。<br>* **API Host**：`https://ark.cn-beijing.volces.com/api/v3`<br>* **API Path**：`/chat/completions`<br>* **Model**：填写要使用的 Model ID，模型列表参见 [模型列表](https://ark.volcengine.com/region:cn-beijing/docs/model-list)。<br>配置完成后，即可在输入框中输入需求，与模型进行交互。<br># Cherry Studio<br>## 安装 Cherry Studio<br>访问 [Cherry Studio 官网](https://www.cherry-ai.com/)，下载并安装 Cherry Studio 客户端。<br>## 配置 Cherry Studio<br>1. 打开 Cherry Studio，进入设置页面。<br>2. 在模型服务中单击添加提供商，将**提供商类型**设置为 `OpenAI`。<br>3. 配置以下信息。<br>* **API 密钥**：[获取API Key](https://ark.volcengine.com/region:cn-beijing/apikey)。<br>* **API 地址**：`https://ark.cn-beijing.volces.com/api/v3`<br>* **模型**：单击添加模型，填写要使用的 Model ID，模型列表参见 [模型列表](https://ark.volcengine.com/region:cn-beijing/docs/model-list)。<br>配置完成后，即可在输入框中输入需求，与模型进行交互。<br># Cline<br>## 安装 Cline<br>打开 VSCode，在扩展市场搜索 `Cline` 并安装。<br>## 配置 Cline<br>Cline 安装完成后，配置以下信息。<br>* **API Provider**：`OpenAI Compatible`<br>* **Base URL**：`https://ark.cn-beijing.volces.com/api/v3`<br>* **API Key**：[获取API Key](https://ark.volcengine.com/region:cn-beijing/apikey)<br>* **Model ID**：填写要使用的 Model ID，模型列表参见 [模型列表](https://ark.volcengine.com/region:cn-beijing/docs/model-list)。<br>配置完成后，即可在输入框中输入需求，与模型进行交互。<br>## 接入 MCP Server<br>若内置工具未覆盖您的使用场景，可在 Cline 设置中配置二方、三方 MCP Server。获取方式参见 [获取 MCP Server](https://ark.volcengine.com/region:cn-beijing/docs/ai-tools-other-tools#get-mcp-server)，配置方法参见 Cline 官方文档。<br># Cursor<br>## 安装 Cursor<br>访问 [Cursor 官网](https://cursor.com/)，下载并安装 Cursor。<br>## 配置 Cursor<br>&gt; **说明**<br>&gt; 由于 Cursor 的限制，只有订阅 Cursor Pro 及以上套餐的用户才支持自定义配置模型。<br>Cursor 安装完成后，在 **Models** 模块配置以下信息。<br>* **OpenAI API Key**：[获取API Key](https://ark.volcengine.com/region:cn-beijing/apikey)<br>* **Override OpenAI Base URL**：`https://ark.cn-beijing.volces.com/api/v3`<br>* **Add Custom Model**：填写要使用的 Model ID，模型列表参见 [模型列表](https://ark.volcengine.com/region:cn-beijing/docs/model-list)。<br>配置完成后，即可在聊天面板中选择配置的模型进行交互。<br># Roo Code<br>## 安装 Roo Code<br>&gt; **说明**<br>&gt; 若模型表现异常，将 Roo Code 更新到 3.43.0 或更新版本。<br>打开 VSCode，在扩展市场搜索 `Roo Code` 并安装，安装完成后选择信任发布者。<br>![图片](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/dd47c5150044469cb4e95b8de067d817~tplv-goo7wpa0wc-image.image)<br>## 配置 Roo Code<br>Roo Code 安装完成后，配置以下信息。<br>* **API Provider**：`OpenAI Compatible`<br>* **Base URL**：`https://ark.cn-beijing.volces.com/api/v3`<br>* **API Key**：[获取API Key](https://ark.volcengine.com/region:cn-beijing/apikey)<br>* **Model**：填写要使用的 Model ID，模型列表参见 [模型列表](https://ark.volcengine.com/region:cn-beijing/docs/model-list)。<br>配置完成后，即可在输入框中输入需求，与模型进行交互。<br>## 接入 MCP Server<br>若内置工具未覆盖您的使用场景，可在 Roo Code 设置中配置二方、三方 MCP Server。获取方式参见 [获取 MCP Server](https://ark.volcengine.com/region:cn-beijing/docs/ai-tools-other-tools#get-mcp-server)，配置方法参见 Roo Code 官方文档。<br># Kilo Code<br>## 安装 Kilo Code<br>打开 VSCode，在扩展市场搜索 `Kilo Code` 并安装，安装完成后选择信任发布者。<br>![图片](https://p9-arcosite.byteimg.com/tos-cn-i-goo7wpa0wc/3e991c168c0c49bc9449f6f6efc29bd7~tplv-goo7wpa0wc-image.image)<br>## 配置 Kilo Code<br>选择 **Use your own API Key**，配置以下信息。<br>* **API Provider**：`OpenAI Compatible`<br>* **Base URL**：`https://ark.cn-beijing.volces.com/api/v3`<br>* **API Key**：[获取API Key](https://ark.volcengine.com/region:cn-beijing/apikey)<br>* **Model**：填写要使用的 Model ID，模型列表参见 [模型列表](https://ark.volcengine.com/region:cn-beijing/docs/model-list)。<br>&gt; **注意**<br>&gt; Kilo Code 客户端 UI 迭代较为频繁，字段名称、顺序或数量可能随版本变化。若本文与客户端界面存在差异，以客户端实际提示为准。<br>配置完成后，即可在输入框中输入需求，与模型进行交互。<br>## 接入 MCP Server<br>若内置工具未覆盖您的使用场景，可在 Kilo Code 设置中配置二方、三方 MCP Server。获取方式参见 [获取 MCP Server](https://ark.volcengine.com/region:cn-beijing/docs/ai-tools-other-tools#get-mcp-server)，配置方法参见 Kilo Code 官方文档。 |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | 空列表 |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-integrate-third-party-tools |
| source ref | 新增 | 未记录 | volcengine-integrate-third-party-tools |
| structured records › 第 1 项 › api evidence | 新增 | 未记录 | &#124;兼容 Anthropic 接口协议 &#124;`https://ark.cn-beijing.volces.com/api/compatible` &#124;Claude Code 等 &#124; |
| structured records › 第 2 项 › api evidence | 新增 | 未记录 | &#124;兼容 OpenAI 接口协议 &#124;`https://ark.cn-beijing.volces.com/api/v3` &#124;Chatbox、Cherry Studio、Codex CLI、OpenCode、OpenClaw、TraeCode、Hermes Agent、WorkBuddy、ZCode、DeepSeek Harness、Pi、Cline、Cursor、Roo Code、Kilo Code 等 &#124; |
| structured records › 第 3 项 › api evidence | 新增 | 未记录 | * **API Host**：`https://ark.cn-beijing.volces.com/api/v3` |
| structured records › 第 4 项 › api evidence | 新增 | 未记录 | * **API 地址**：`https://ark.cn-beijing.volces.com/api/v3` |
| structured records › 第 5 项 › api evidence | 新增 | 未记录 | * **Base URL**：`https://ark.cn-beijing.volces.com/api/v3` |
| structured records › 第 6 项 › api evidence | 新增 | 未记录 | * **Override OpenAI Base URL**：`https://ark.cn-beijing.volces.com/api/v3` |
| structured records › 第 7 项 › api evidence | 新增 | 未记录 | * **Base URL**：`https://ark.cn-beijing.volces.com/api/v3` |
| structured records › 第 8 项 › api evidence | 新增 | 未记录 | * **Base URL**：`https://ark.cn-beijing.volces.com/api/v3` |
| tables › 记录 适用工具 › headers | 新增 | 未记录 | • 接口协议<br>• Base URL<br>• 适用工具 |
| tables › 记录 适用工具 › heading | 新增 | 未记录 | 适用工具 |
| tables › 记录 适用工具 › rows › 记录 兼容 Anthropic 接口协议 | 新增 | 未记录 | • 兼容 Anthropic 接口协议<br>• `https://ark.cn-beijing.volces.com/api/compatible`<br>• Claude Code 等 |
| tables › 记录 适用工具 › rows › 记录 兼容 OpenAI 接口协议 | 新增 | 未记录 | • 兼容 OpenAI 接口协议<br>• `https://ark.cn-beijing.volces.com/api/v3`<br>• Chatbox、Cherry Studio、Codex CLI、OpenCode、OpenClaw、TraeCode、Hermes Agent、WorkBuddy、ZCode、DeepSeek Harness、Pi、Cline、Cursor、Roo Code、Kilo Code 等 |
| title | 新增 | 未记录 | 前提条件 |

#### 来源 / volcengine-messages-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • `POST https://ark.cn-beijing.volces.com/api/compatible/v1/messages` |
| capability mentions | 新增 | 未记录 | 列表（31 项）<details><summary>展开完整内容</summary><ul><li>结构化消息内容 `object[]`</li><li>取值固定为 `image`。</li><li>工具调用内容块 `object`</li><li>**id** `string / null` &#124; 工具调用的 ID</li><li>结构化工具结果 `object[]`</li><li>**tool_use_id** `string / null` &#124; 该结果所对应的工具调用 ID</li><li>服务端工具调用内容块 `object`</li><li>**id** `string` `必选` &#124; 服务端托管工具调用的公开 ID</li><li>**tool_use_id** `string` `必选` &#124; 该结果所对应的服务端工具调用 ID</li><li>&gt; - 若需要多个应用分别调用模型服务或做更细粒度的权限管理，可改传 Endpoint ID（在线推理接入点的 ID），详细请参考 [获取 Endpoint ID](/docs/online-inference-standard)。</li><li>* `max`：最高程度思考，适配高难度推理任务。</li><li>**format** `object` &#124; 结构化输出格式</li><li>**service_tier** `string` `默认值 default` &#124; 推理模式</li><li>控制使用的在线推理模式。</li><li>- `default`：使用 [在线推理（常规）](/docs/online-inference-standard)。</li><li>- `flex`：使用 [在线推理（低优）](/docs/online-inference-flex)。</li><li>结构化系统提示词 `object[]`</li><li>**tool_choice** `object` &#124; 工具调用策略</li><li>**disable_parallel_tool_use** `boolean` &#124; 是否禁用并行工具调用</li><li>**id** `string` &#124; 工具调用 ID</li><li>**id** `string` &#124; 服务端工具调用 ID</li><li>**tool_use_id** `string` &#124; 对应的工具调用 ID</li><li>"content": "请用一句中文解释什么是向量数据库。"</li><li>"text": "向量数据库是一类专门存储、索引并检索向量嵌入的数据系统，常用于语义检索、RAG 和相似度匹配。"</li><li>"content": "请用一句中文介绍什么是向量数据库。"</li><li>data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"向量数据库是一类用于存储、索引和检索向量嵌入的数据系统。"}}</li><li>"content": "请比较向量数据库和关系型数据库各自更适合哪些场景。"</li><li>"text": "向量数据库更适合语义检索、RAG 和相似度匹配；关系型数据库更适合结构化数据存储、事务处理和精确条件查询。"</li><li>"type": "image",</li><li>"url": "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/view.jpeg"</li><li>## 结构化输出</li></ul></details> |
| excerpt | 新增 | 未记录 | # 创建 Message<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>`POST https://ark.cn-beijing.volces.com/api/compatible/v1/messages`<br>根据输入的消息列表创建一条新的 Message，返回模型生成的下一条消息。本接口为无状态接口，多轮对话时每次请求都需传入完整的消息历史。<br>## 鉴权<br>本接口支持鉴权方式如下，详情请参见 [Base URL 及鉴权](/docs/base-url-and-authentication)。<br>* API Key 鉴权，请在 [API Key 管理](https://ark.volcengine.com/region:cn-beijing/apiKey) 页面，获取长效 API Key。<br>---<br>&lt;span id="request-parameters"&gt;&lt;/span&gt;<br>## 请求参数<br>### Body 参数<br>**messages** `object[]` `必选` &#124; 消息列表<br>最后一条消息为 `assistant` 时，是否将该消息的 `content` 作为续写预填取决于模型：部分模型会从预填内容之后继续生成，返回的新增片段不含预填内容；部分模型会忽略预填并返回完整回答。调用方应校验返回内容是否从预填开头重新生成，再决定是否拼接。<br>**role** `string` `必选` &#124; 角色<br>`messages.role`<br>输入消息的角色，决定指令的优先级层级。可选值：`user`、`system`、`assistant`、`developer`。<br>**content** `string / object[] / null` &#124; 消息内容<br>`messages.content`<br>对于 `user` 和 `assistant` 角色，省略、传入 `null` 或传入空数组时，服务端会按空字符串处理。对于其他角色，服务端要求传入该字段，但可以传入 `null`。<br>纯文本消息内容 `string`<br>结构化消息内容 `object[]`<br>文本内容块 `object`<br>**text** `string` `必选` &#124; 文本内容<br>`messages.content.text`<br>**type** `string` `必选` &#124; 内容块类型<br>`messages.content.type`<br>取值固定为 `text`。<br>思考内容块 `object`<br>**type** `string` `必选` &#124; 内容块类型<br>`messages.content.type`<br>取值固定为 `thinking`。<br>**signature** `string` &#124; 用于回放思考内容的不透明签名<br>`messages.content.signature`<br>当 `type=thinking` 时必填，用于标识并校验该思考内容块。需将该字段与 `thinking` 字段一起完整回传，并保持字段值及内容块顺序不变。<br>**thinking** `string` &#124; 模型的思考内容<br>`messages.content.thinking`<br>图片内容块 `object`<br>**source** `object` `必选` &#124; 图片来源<br>`messages.content.source`<br>**type** `string` `必选` &#124; 图片传入方式<br>`messages.content.source.type`<br>* `type=url`：`url` 为必填。<br>* `type=base64`：`data` 和 `media_type` 为必填。<br>**data** `string` &#124; 图片数据<br>`messages.content.source.data`<br>当 `type=base64` 时传入。<br>**media_type** `string` &#124; 媒体类型<br>`messages.content.source.media_type`<br>当 `type=base64` 时，与 `data` 一起传入。<br>**url** `string` &#124; 图片 URL<br>`messages.content.source.url`<br>当 `type=url` 时传入。<br>**type** `string` `必选` &#124; 内容块类型<br>`messages.content.type`<br>取值固定为 `image`。<br>文档内容块 `object`<br>**source** `object` `必选` &#124; 文档来源<br>`messages.content.source`<br>**type** `string` `必选` &#124; 文档传入方式<br>`messages.content.source.type`<br>支持通过 `url`、`base64`、`text` 或 `content` 四种方式传入文档。<br>* `type=url`：`url` 为必填。<br>* `type=base64` 或 `type=text`：`data` 为必填。<br>* `type=content`：`content` 为必填。<br>**content** `string / object[]` &#124; 文档内容<br>`messages.content.source.content`<br>当 `type=content` 时传入。<br>该字段支持递归嵌套。为避免重复展示，此处不再继续展开。<br>**data** `string` &#124; 文档数据<br>`messages.content.source.data`<br>当 `type` 为 `base64` 或 `text` 时传入。<br>**url** `string` &#124; 文档 URL<br>`messages.content.source.url`<br>当 `type=url` 时传入。<br>**type** `string` `必选` &#124; 内容块类型<br>`messages.content.type`<br>取值固定为 `document`。<br>工具调用内容块 `object`<br>**input** `object` `必选` &#124; 模型为该工具生成的输入参数<br>`messages.content.input`<br>**name** `string` `必选` &#124; 被调用的工具名称<br>`messages.content.name`<br>**type** `string` `必选` &#124; 内容块类型<br>`messages.content.type`<br>取值固定为 `tool_use`。<br>**id** `string / null` &#124; 工具调用的 ID<br>`messages.content.id`<br>省略、传入 `null` 或传入空字符串时，服务端会兼容处理。<br>工具结果内容块 `object`<br>**type** `string` `必选` &#124; 内容块类型<br>`messages.content.type`<br>取值固定为 `tool_result`。<br>**content** `string / object[] / null` &#124; 工具返回的内容<br>`messages.content.content`<br>省略或传入 `null` 时，服务端会按空字符串处理。<br>纯文本工具结果 `string`<br>结构化工具结果 `object[]`<br>文本内容块 `object`<br>**text** `string` `必选` &#124; 文本内容<br>`messages.content.content.text` |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • -H "x-api-key: $ARK_API_KEY" \<br>• "url": "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/view.jpeg" |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-messages-api |
| source ref | 新增 | 未记录 | volcengine-messages-api |
| structured records › 第 1 项 › api evidence | 新增 | 未记录 | `POST https://ark.cn-beijing.volces.com/api/compatible/v1/messages` |
| structured records › 第 2 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_result`。 |
| structured records › 第 3 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_tool_result_error`。 |
| structured records › 第 4 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_tool_result`。 |
| structured records › 第 5 项 › api evidence | 新增 | 未记录 | 当前仅支持原生联网搜索 `web_search`。 |
| structured records › 第 6 项 › api evidence | 新增 | 未记录 | 兼容 Anthropic 原生 Web Search 工具的版本化类型值。例如：`web_search_20250305`。 |
| structured records › 第 7 项 › api evidence | 新增 | 未记录 | 当前服务端工具可填写 `web_search`。 |
| structured records › 第 8 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_result`。 |
| structured records › 第 9 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_tool_result_error`。 |
| structured records › 第 10 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_tool_result`。 |
| structured records › 第 11 项 › api evidence | 新增 | 未记录 | **web_search_requests** `integer` &#124; 服务端托管工具发起的联网搜索请求次数 |
| structured records › 第 12 项 › api evidence | 新增 | 未记录 | `usage.server_tool_use.web_search_requests` |
| structured records › 第 13 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_result`。 |
| structured records › 第 14 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_tool_result_error`。 |
| structured records › 第 15 项 › api evidence | 新增 | 未记录 | 取值固定为 `web_search_tool_result`。 |
| structured records › 第 16 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| structured records › 第 17 项 › api evidence | 新增 | 未记录 | curl -N https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| structured records › 第 18 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| structured records › 第 19 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| structured records › 第 20 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| structured records › 第 21 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| tables | 新增 | 未记录 | 空列表 |
| title | 新增 | 未记录 | 创建 Message |

#### 来源 / volcengine-model-billing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | 空列表 |
| capability mentions | 新增 | 未记录 | 列表（27 项）<details><summary>展开完整内容</summary><ul><li># 在线推理计费</li><li>下表对比在线推理的两种计费方式，包括适用场景、功能、模型和主要优势。</li><li>&#124;**简介** &#124;根据模型推理时消耗的 token 数量进行后付费。 &#124;模型单元提供专属算力，对精调后模型表现更优。 &#124;</li><li>&#124; &#124;* 可接受偶发资源紧张报错的业务，或无法预估准确流量的业务。 &#124;* Lora 精调后的模型，期望在推理时获得更低延迟。 &#124; \</li><li>&#124; &#124;* 业务并发度低于平台提供的默认限流值。 &#124;* 使用全量精调后的模型推理。 &#124; \</li><li>&#124;**适用功能** &#124;基础模型在线推理 &#124;基础模型在线推理 &#124; \</li><li>&#124; &#124;Lora 精调后模型在线推理 &#124;全量/Lora 精调后模型在线推理 &#124;</li><li>按 token 后付费，统计模型进行实时推理服务时消耗的 token 数量，按量后付费。</li><li>* **推理输入**：将推理输入的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`prompt_token`**。**</li><li>* **推理输出**：将推理输出的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`completion_token`**。**</li><li>* **免费额度**：用于抵扣按 token 后付费场景下，在线推理服务消耗的 token。在免费额度内，实时调用不收费。可在 [开通管理页](https://ark.volcengine.com/region:cn-beijing/openManagement) 查看每个模型的剩余额度。</li><li>* **如何付费**：出具账单后实时结算扣款 [充值入口](https://console.volcengine.com/finance/fund/recharge)</li><li># 批量推理计费</li><li>按 token 后付费，统计模型进行批量推理服务时消耗的 token 数量，按量后付费。</li><li>* **推理输入**：将推理输入的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`prompt_token`。</li><li>* **推理输出**：将推理输出的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`completion_token`。</li><li>* **免费额度**：批量推理功能不支持免费额度抵扣。</li><li>* **如何付费**：出具账单后实时结算扣款</li><li>火山方舟模型服务提供按小时计费出账与准实时计费出账两种模式，不同功能支持的模式不同。本章为您介绍两种模式的区别以及不同功能支持的出账周期。</li><li>&#124;**按小时计费出账** &#124;**准实时计费出账** &#124;</li><li>&gt; 火山引擎为您提供按小时计费出账与准实时计费出账两种模式，该等计费及出账方式旨在协助您更高效、及时地查看账单信息。</li><li>&#124;在线推理（包括精调后推理） &#124;按 token 后付费 &#124;推理输入 &#124;准实时计费出账 &#124;</li><li>&#124;^^&#124;^^&#124;推理输出 &#124;准实时计费出账 &#124;</li><li>&#124;^^&#124;^^&#124;缓存命中 &#124;准实时计费出账 &#124;</li><li>&#124;批量推理 &#124;按 token 后付费 &#124;推理输入 &#124;准实时计费出账 &#124;</li><li>后付费账单按小时结算，出具账单后实时结算扣款。如果您账户中的可用额度（含账户余额和代金券）小于待结算的账单，会被认为欠费。</li><li>[模型推理请求报错或者中断会计费么？](/docs/modelark-faq#9ed23b1e)</li></ul></details> |
| excerpt | 新增 | 未记录 | # 模型服务计费说明<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>本文为您介绍火山方舟平台模型服务不同功能的计费方式、计费逻辑、计费项等内容。如需查询各模型的计费公式及单价请参考 [模型服务价格](/docs/model-pricing)。<br># 在线推理计费<br>下表对比在线推理的两种计费方式，包括适用场景、功能、模型和主要优势。<br>## 计费方式选择<br>&#124;**对比项** &#124;[按 token 后付费](/docs/model-service-pricing#9be44658) &#124;**[模型单元（邀测）](/docs/model-unit-overview)** &#124; \<br>&#124; &#124; &#124; &#124;<br>&#124;---&#124;---&#124;---&#124;<br>&#124;**简介** &#124;根据模型推理时消耗的 token 数量进行后付费。 &#124;模型单元提供专属算力，对精调后模型表现更优。 &#124;<br>&#124;**适用场景** &#124; &#124; &#124; \<br>&#124; &#124;SLA（Service Level Agreement，服务等级协议）和延迟要求相对低 &#124;精调后模型的高保障方案 &#124; \<br>&#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124; \<br>&#124; &#124;* 新用户开始使用方舟。 &#124;* 适合生产级别业务，对算力资源确定性要求非常高。 &#124; \<br>&#124; &#124;* 可接受偶发资源紧张报错的业务，或无法预估准确流量的业务。 &#124;* Lora 精调后的模型，期望在推理时获得更低延迟。 &#124; \<br>&#124; &#124;* 业务并发度低于平台提供的默认限流值。 &#124;* 使用全量精调后的模型推理。 &#124; \<br>&#124; &#124; &#124;* 有特殊的延时、并发需求。 &#124;<br>&#124;**适用功能** &#124;基础模型在线推理 &#124;基础模型在线推理 &#124; \<br>&#124; &#124;Lora 精调后模型在线推理 &#124;全量/Lora 精调后模型在线推理 &#124;<br>&#124;**主要优势** &#124;购买非常灵活，按 token 消耗量后付费。 &#124;* 独占算力，算力资源确定性强 &#124; \<br>&#124; &#124; &#124;* 灵活度高，可支持更多复杂场景，满足更多特殊延迟、并发需求。 &#124; \<br>&#124; &#124; &#124;* 购买方式一般灵活：支持按月预付费，按小时后付费。 &#124;<br>&#124;**支持模型** &#124;* 方舟平台所有模型 &#124;* 部分豆包模型 &#124; \<br>&#124; &#124;* 基于豆包系列模型 Lora 精调后的模型 &#124;* 基于部分豆包模型精调后的模型 &#124;<br>&#124;**价格比较** &#124;低 &#124;高 &#124;<br>&#124;**服务承诺** &#124;不对并发能力（TPM）进行承诺 &#124;平台提供的算力，可以保障平台预置数据集在相同配置下压测得出低于一定延时的并发 &#124;<br>&#124;**计费特点** &#124;计算 token 使用量 &#124;购买 “个”模型单元 &#124; \<br>&#124; &#124;按量后付费：不调用不计费 &#124; &#124; \<br>&#124; &#124; &#124;* 按月预付费 &#124; \<br>&#124; &#124; &#124;* 按小时后付费：**根据购买时长计费，不调用也会收费**。 &#124;<br>&#124;**起购时长** &#124;\- &#124;预付费 1 个月起购 &#124;<br>## 按 token 后付费<br>按 token 后付费，统计模型进行实时推理服务时消耗的 token 数量，按量后付费。<br>&gt; **说明**<br>&gt;<br>&gt; 本篇主要介绍按 token 后付费。另一种计费方式请参见 [模型单元（邀测）](/docs/model-unit-overview)。<br>## 计费项<br>不同模型服务的计费项不同，具体请参考 [模型服务价格](/docs/model-pricing)。<br>* **推理输入**：将推理输入的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`prompt_token`**。**<br>* **推理输出**：将推理输出的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`completion_token`**。**<br>&gt; 开启上下文缓存功能后，会增加以下计费项。更多信息请参见 [上下文缓存](/docs/context-cache)。<br>* **缓存命中**：若您的请求被系统判断命中了 Cache，被命中的 token 会按照 cached_token 来计费，价格低于`prompt_token`单价；未被命中的 token 仍按照`prompt_token`计费。<br>* **缓存存储**：缓存上下文信息产生的存储费用。存储按小时计费，基于每个自然小时内存储的最大 token 数。<br>## 计费说明<br>* **免费额度**：用于抵扣按 token 后付费场景下，在线推理服务消耗的 token。在免费额度内，实时调用不收费。可在 [开通管理页](https://ark.volcengine.com/region:cn-beijing/openManagement) 查看每个模型的剩余额度。<br>* **计费单价**：[查看价格](/docs/model-pricing)<br>* **如何付费**：出具账单后实时结算扣款 [充值入口](https://console.volcengine.com/finance/fund/recharge)<br># 批量推理计费<br>## 计费方式<br>按 token 后付费，统计模型进行批量推理服务时消耗的 token 数量，按量后付费。<br>## 计费项<br>不同模型服务的计费项不同，具体请参考 [模型服务价格](/docs/model-pricing)。<br>* **推理输入**：将推理输入的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`prompt_token`。<br>* **推理输出**：将推理输出的内容（包括但不限于文字、图片）转化为 token 数进行计费，对应`completion_token`。<br>&gt; 部分模型在2025年4月14日21:00开始支持透明前缀缓存能力，您无需任何配置，即可享受前缀缓存技术应用带来的费用降低。<br>* **缓存命中**：若您的请求被系统判断命中了 Cache，被命中的 token 会按照 cached_token 来计费，价格是`prompt_token`单价的 4 折；未被命中的 token 仍按照`prompt_token`计费。<br>## 计费说明<br>* **免费额度**：批量推理功能不支持免费额度抵扣。<br>* **计费单价**：[查看价格](/docs/model-pricing)<br>* **如何付费**：出具账单后实时结算扣款<br># 精调计费<br>## 计费方式<br>模型训练一般包括以下两种计费模式，不同模型在不同训练方法下支持其中一种或两种计费模式，具体支持情况以控制台显示为准。<br>* **按 token 后付费**：统计模型进行训练时消耗的 token 数量，根据实际 token 数按量后付费。<br>* 训练费用 = 总 token 数 x 精调单价 =（用户训练集 token 数+混入 token 数+验证集 token 数）x 迭代轮次 x 精调 token 单价<br>* 若 token 数小于 1000，将会上取整为 1000 tokens 计算。<br>* **按算力付费**：根据模型训练所使用的算力资源，按训练过程中实际消耗的模型单元计费小时数计费（每种型号的模型单元对应特定的算力资源）。<br>* 平台会根据精调任务的模型、训练方法、训练配置推荐对应的训练部署模板。每个部署模板包含若干台指定型号的模型单元，在精调任务创建页展示的价格为使用每个部署模板训练一小时所耗费的价格。<br>* 训练费用 = 部署模板小时单价*计费小时数 = 模型单元数*模型单元小时单价*计费小时数<br>* 按算力付费时仅对“有效训练”计费，计费小时数 为 任务有效训练的时长，一般来说“计费小时数”小于“训练小时数”。可在 精调任务详情页-费用详情 查看任务训练费用、实际计费时长、训练时长等信息。<br>&gt; **说明**<br>&gt;<br>&gt; 按算力付费时仅对“有效训练”计费，即 数据预处理、训练排队、训练完成、失败阶段不计费，因“系统原因造成失败”或“任务抢占”造成的进度损失不计费，训练中的 服务部署、模型加载、服务退出 等过程时长不计费，仅对「训练中」状态下的部分时长计费（如强化学习的 rollout、reward 计算、 train 等环节耗时）。<br>## 计费项<br>* **按 token 后付费**：模型训练消耗的总 token 数。<br>* **按算力付费**：模型训练占用模型单元的有效时长，以小时为单位精确到秒。<br>## 计费说明<br>* **免费额度**：精调不支持免费额度抵扣。<br>* **计费单价**：[查看价格](/docs/model-pricing#model-fine-tuning)<br>* **如何付费**：出具账单后实时结算扣款 [充值入口](https://console.volcengine.com/finance/fund/recharge)<br># **出账周期**<br>火山方舟模型服务提供按小时计费出账与准实时计费出账两种模式，不同功能支持的模式不同。本章为您介绍两种模式的区别以及不同功能支持的出账周期。<br>## 出账周期模式比对<br>&#124;**按小时计费出账** &#124;**准实时计费出账** &#124;<br>&#124;---&#124;---&#124;<br>&#124;每小时出具上一小时费用账单。 &#124;每5分钟出具上一计费周期费用账单。 &#124; \<br>&#124;账单出账时间通常在当前计费周期结束后的1-2小时左右，具体以系统实际出账时间为准。 &#124;账单出账时间通常在当前计费周期结束后的5-10分钟左右，具体以系统实际出账时间为准。 &#124; \<br>&#124;例如：16:00-17:00 的账单预计在 18:00-19:00 出账。 &#124;例如：16:00–16:05 的账单预计在 16:10–16:15出账。 &#124; \<br>&#124; &#124; &#124; \<br>&#124; &#124;为进一步提升费用结算的时效性与用户体验，2026年07月01日起，**Doubao-Seedance-2.0 及 2.5 系列模型（包括后续版本）的出账周期由 5 分钟缩短为 30 秒**。&#124; \<br>&#124; &#124; &#124;<br>&gt; **说明**<br>&gt;<br>&gt; 火山引擎为您提供按小时计费出账与准实时计费出账两种模式，该等计费及出账方式旨在协助您更高效、及时地查看账单信息。<br>&gt; 如因技术原因导致出账时间延迟，敬请谅解，出账时间和周期均以平台实际执行为准。如您因使用该计费出账模式而造成损失，火山引擎免责。<br>## 模型服务不同功能的出账周期<br>&#124;**模型服务功能** &#124;**计费方式** &#124;**计费项** &#124;**出账周期模式** &#124;<br>&#124;---&#124;---&#124;---&#124;---&#124; |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • &#124; &#124;* 如果账号下有可用节省计划，且该节省计划覆盖了某模型的所有计费项，则在节省计划有余额的情况下，该模型可继续使用。[费用中心 &gt; 节省计划](https://console.volcengine.com/finance/saving-plan) 查看可用节省计划。 &#124; |
| scope | 新增 | 未记录 | pricing |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-model-billing |
| source ref | 新增 | 未记录 | volcengine-model-billing |
| structured records | 新增 | 未记录 | 空列表 |
| tables › 记录 出账周期模式比对 › headers | 新增 | 未记录 | • **按小时计费出账**<br>• **准实时计费出账** |
| tables › 记录 出账周期模式比对 › heading | 新增 | 未记录 | 出账周期模式比对 |
| tables › 记录 出账周期模式比对 › rows › 第 1 项 | 新增 | 未记录 | • 每小时出具上一小时费用账单。<br>• 每5分钟出具上一计费周期费用账单。<br>• \ |
| tables › 记录 出账周期模式比对 › rows › 第 2 项 | 新增 | 未记录 | • 账单出账时间通常在当前计费周期结束后的1-2小时左右，具体以系统实际出账时间为准。<br>• 账单出账时间通常在当前计费周期结束后的5-10分钟左右，具体以系统实际出账时间为准。<br>• \ |
| tables › 记录 出账周期模式比对 › rows › 第 3 项 | 新增 | 未记录 | • 例如：16:00-17:00 的账单预计在 18:00-19:00 出账。<br>• 例如：16:00–16:05 的账单预计在 16:10–16:15出账。<br>• \ |
| tables › 记录 出账周期模式比对 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 出账周期模式比对 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 为进一步提升费用结算的时效性与用户体验，2026年07月01日起，**Doubao-Seedance-2.0 及 2.5 系列模型（包括后续版本）的出账周期由 5 分钟缩短为 30 秒**。<br>• \ |
| tables › 记录 出账周期模式比对 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串 |
| tables › 记录 模型服务不同功能的出账周期 › headers | 新增 | 未记录 | • **模型服务功能**<br>• **计费方式**<br>• **计费项**<br>• **出账周期模式** |
| tables › 记录 模型服务不同功能的出账周期 › heading | 新增 | 未记录 | 模型服务不同功能的出账周期 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 1 项 | 新增 | 未记录 | • 在线推理（包括精调后推理）<br>• 按 token 后付费<br>• 推理输入<br>• 准实时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• ^^<br>• 推理输出<br>• 准实时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 3 项 | 新增 | 未记录 | • ^^<br>• ^^<br>• 缓存命中<br>• 准实时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• ^^<br>• 缓存存储<br>• 按小时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 5 项 | 新增 | 未记录 | • ^^<br>• 模型单元<br>• [参考模型单元计费说明](/docs/model-unit-overview)<br>• [参考模型单元计费说明](/docs/model-unit-overview) |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 6 项 | 新增 | 未记录 | • 批量推理<br>• 按 token 后付费<br>• 推理输入<br>• 准实时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• ^^<br>• 推理输出<br>• 准实时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 8 项 | 新增 | 未记录 | • ^^<br>• ^^<br>• 缓存命中<br>• 准实时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 9 项 | 新增 | 未记录 | • 精调<br>• 按 token 后付费<br>• 按 token 后付费<br>• 按小时计费出账 |
| tables › 记录 模型服务不同功能的出账周期 › rows › 第 10 项 | 新增 | 未记录 | • ^^<br>• 按算力付费<br>• 按算力付费<br>• 按小时计费出账 |
| tables › 记录 欠费说明 › headers | 新增 | 未记录 | • 条件<br>• 说明 |
| tables › 记录 欠费说明 › heading | 新增 | 未记录 | 欠费说明 |
| tables › 记录 欠费说明 › rows › 第 1 项 | 新增 | 未记录 | • 欠费时长 ≤ 1 分钟<br>• 您可以正常使用火山方舟模型服务，火山方舟按照您的具体使用量出具账单。<br>• \ |
| tables › 记录 欠费说明 › rows › 第 2 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 欠费说明 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• :::tip<br>• \ |
| tables › 记录 欠费说明 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 如需延长免停时长，可参考 [延期免停权益说明](https://docs.volcengine.com/docs/6269/202201?lang=zh)。<br>• \ |
| tables › 记录 欠费说明 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 如果希望严格控制费用预期，避免推账、关停延迟带来的额外花销，可为模型设置用量上限。当调用量达到模型用量上限后，平台会为您自动关停对应的模型服务。详情可参考 [用量上限设置](/docs/activation-management#405e7d60)。<br>• \ |
| tables › 记录 欠费说明 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• ::: |
| tables › 记录 欠费说明 › rows › 第 7 项 | 新增 | 未记录 | • 欠费时长 ＞ 1 分钟<br>• 平台会给您发送相关通知，并关停服务。账号下的所有火山方舟相关模型服务将无法正常使用。<br>• \ |
| tables › 记录 欠费说明 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 特殊地：<br>• \ |
| tables › 记录 欠费说明 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 欠费说明 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• * 如果账号下有可用资源包，且该资源包覆盖了某模型的所有计费项，则在资源包有余额的情况下，该模型可继续使用。[费用中心 &gt; 资源包管理](https://console.volcengine.com/finance/resource-package) 查看可用资源包。<br>• \ |
| tables › 记录 欠费说明 › rows › 第 11 项 | 新增 | 未记录 | • 空字符串<br>• * 如果账号下有可用节省计划，且该节省计划覆盖了某模型的所有计费项，则在节省计划有余额的情况下，该模型可继续使用。[费用中心 &gt; 节省计划](https://console.volcengine.com/finance/saving-plan) 查看可用节省计划。 |
| tables › 记录 计费方式选择 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 计费方式选择 › heading | 新增 | 未记录 | 计费方式选择 |
| tables › 记录 计费方式选择 › rows › 第 1 项 | 新增 | 未记录 | • **简介**<br>• 根据模型推理时消耗的 token 数量进行后付费。<br>• 模型单元提供专属算力，对精调后模型表现更优。 |
| tables › 记录 计费方式选择 › rows › 第 2 项 | 新增 | 未记录 | • **适用场景**<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• SLA（Service Level Agreement，服务等级协议）和延迟要求相对低<br>• 精调后模型的高保障方案<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 7 项 | 新增 | 未记录 | • 空字符串<br>• * 新用户开始使用方舟。<br>• * 适合生产级别业务，对算力资源确定性要求非常高。<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• * 可接受偶发资源紧张报错的业务，或无法预估准确流量的业务。<br>• * Lora 精调后的模型，期望在推理时获得更低延迟。<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• * 业务并发度低于平台提供的默认限流值。<br>• * 使用全量精调后的模型推理。<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 有特殊的延时、并发需求。 |
| tables › 记录 计费方式选择 › rows › 第 11 项 | 新增 | 未记录 | • **适用功能**<br>• 基础模型在线推理<br>• 基础模型在线推理<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• Lora 精调后模型在线推理<br>• 全量/Lora 精调后模型在线推理 |
| tables › 记录 计费方式选择 › rows › 第 13 项 | 新增 | 未记录 | • **主要优势**<br>• 购买非常灵活，按 token 消耗量后付费。<br>• * 独占算力，算力资源确定性强<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 灵活度高，可支持更多复杂场景，满足更多特殊延迟、并发需求。<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 购买方式一般灵活：支持按月预付费，按小时后付费。 |
| tables › 记录 计费方式选择 › rows › 第 16 项 | 新增 | 未记录 | • **支持模型**<br>• * 方舟平台所有模型<br>• * 部分豆包模型<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• * 基于豆包系列模型 Lora 精调后的模型<br>• * 基于部分豆包模型精调后的模型 |
| tables › 记录 计费方式选择 › rows › 第 18 项 | 新增 | 未记录 | • **价格比较**<br>• 低<br>• 高 |
| tables › 记录 计费方式选择 › rows › 第 19 项 | 新增 | 未记录 | • **服务承诺**<br>• 不对并发能力（TPM）进行承诺<br>• 平台提供的算力，可以保障平台预置数据集在相同配置下压测得出低于一定延时的并发 |
| tables › 记录 计费方式选择 › rows › 第 20 项 | 新增 | 未记录 | • **计费特点**<br>• 计算 token 使用量<br>• 购买 “个”模型单元<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 21 项 | 新增 | 未记录 | • 空字符串<br>• 按量后付费：不调用不计费<br>• 空字符串<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 22 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 按月预付费<br>• \ |
| tables › 记录 计费方式选择 › rows › 第 23 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 按小时后付费：**根据购买时长计费，不调用也会收费**。 |
| tables › 记录 计费方式选择 › rows › 第 24 项 | 新增 | 未记录 | • **起购时长**<br>• \-<br>• 预付费 1 个月起购 |
| title | 新增 | 未记录 | 模型服务计费说明 |

#### 来源 / volcengine-model-list

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | 空列表 |
| capability mentions | 新增 | 未记录 | 空列表 |
| excerpt | 新增 | 未记录 | 空字符串 |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 列表（35 项）<details><summary>展开完整内容</summary><ul><li>doubao-seed-evolving</li><li>doubao-seed-2-1-pro-260915</li><li>doubao-seed-2-1-lite-260915</li><li>doubao-seed-2-1-turbo-260628</li><li>doubao-seed-2-1-pro-260628</li><li>doubao-seed-2-0-lite-260428</li><li>doubao-seed-2-0-mini-260428</li><li>doubao-seed-2-0-pro-260215</li><li>doubao-seed-character-260628</li><li>doubao-seed-character-251128</li><li>doubao-seed-translation-250915</li><li>glm-5-4-261123</li><li>glm-5-3-flash-260828</li><li>glm-5-2-260617</li><li>kimi-k3-1-pro-261024</li><li>deepseek-v4-1-flash-261017</li><li>deepseek-v4-1-flash-260910</li><li>deepseek-v4-1-flash-economy-261017</li><li>deepseek-v4-pro-ga-260813</li><li>deepseek-v4-flash-ga-260731</li><li>doubao-seedance-2-5-260628</li><li>doubao-seedance-2-5-flash-261115</li><li>doubao-seedance-2-0-260128</li><li>doubao-seedance-2-0-fast-260128</li><li>doubao-seedance-2-0-mini-260615</li><li>doubao-seedream-5-5-261028</li><li>doubao-seedream-5-0-pro-260628</li><li>doubao-seedream-5-0-flash-260915</li><li>doubao-seedream-4-0-260415</li><li>doubao-seed-audio-1-5-261128</li><li>doubao-seed3d-2-0-260328</li><li>hyper3d-gen2-260112</li><li>hitem3d-2-0-251223</li><li>doubao-embedding-vision-251215</li><li>doubao-embedding-vision-250615</li></ul></details> |
| plan or price mentions | 新增 | 未记录 | 空列表 |
| scope | 新增 | 未记录 | model_catalog |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-model-list |
| source ref | 新增 | 未记录 | volcengine-model-list |
| structured records | 新增 | 未记录 | 空列表 |
| tables | 新增 | 未记录 | 空列表 |
| title | 新增 | 未记录 | 模型列表 |

#### 来源 / volcengine-model-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | 空列表 |
| capability mentions | 新增 | 未记录 | 列表（89 项）<details><summary>展开完整内容</summary><ul><li>## 在线推理（常规）</li><li>&#124;模型名称 &#124;条件 &#124;输入(非音频) &#124;输入(音频) &#124;缓存存储 &#124;缓存命中(非音频) &#124;缓存命中(音频) &#124;输出 &#124; \</li><li>&gt;   * `在线推理费用 = 输入(非音频)单价 × 输入(非音频)token + 输入(音频)单价 × 输入(音频)token + 缓存命中(非音频)单价 × 缓存命中(非音频)token + 缓存命中(音频)单价 × 缓存命中(音频)token + 缓存存储单价 × 缓存存储token × 时长 + 输出单价 × 输出token`</li><li>## 在线推理（低延迟）</li><li>&#124;模型名称 &#124;条件 &#124;输入(非音频) &#124;输入(音频) &#124;缓存命中(非音频) &#124;缓存命中(音频) &#124;输出 &#124; \</li><li>## 在线推理（低优）</li><li>&#124;模型名称 &#124;条件 &#124;输入（非音频） &#124;输入（音频） &#124;缓存命中（非音频） &#124;缓存命中（音频） &#124;输出 &#124; \</li><li>&gt; * 在线推理（低优）的输入和输出 token 单价约为在线推理（常规）的 50%，缓存命中单价与在线推理（常规）相同。</li><li>&gt; * 同时适用高峰 / 空闲时段计价的模型，空闲时段按该模型在线推理（常规）的空闲时段单价计费，不区分是否使用在线推理（低优）；高峰时段使用在线推理（低优）时，按低优单价计费。</li><li>&gt; * 在线推理（低优）仅支持隐式缓存，无额外缓存存储费用。</li><li>## 批量推理</li><li>&gt; * 按 token 后付费，计算公式：`批量推理费用 = 输入单价 × 输入token + 缓存命中单价 × 缓存命中token + 输出单价 × 输出token`</li><li>&lt;span id="video-generation-models"&gt;&lt;/span&gt;</li><li># 视频生成模型</li><li>&gt; 视频价格由 **token 单价** 和 **token 用量** 共同决定。一般来说同等条件下：</li><li>&gt; * 高分辨率的单条视频价格 &gt; 低分辨率</li><li>&gt; * 含输入视频的单条视频价格 &gt; 不含输入视频</li><li>&gt; 每条视频的价格可使用 [Doubao-Seedance-2.0 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnP1Bl0mqCP9OHCbjpe1oBkf) 、[Doubao-Seedance-2.5 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnhVCMxKxcwW1QML5r9u8nvh) 估算，也可参考下方 [价格示例](#video-generation-price-examples) 了解典型场景的视频价格。</li><li>&#124;模型 &#124;输出视频分辨率 &#124;在线推理单价（元/M token） &#124;&#124;</li><li>&#124;^^ &#124;^^ &#124;输入不含视频 &#124;输入包含视频 &#124;</li><li>&gt; * 仅对成功生成的视频计费。因审核等原因导致生成失败的，不收取费用。</li><li>&gt; * 视频价格估算公式：`token 单价 × token 用量`</li><li>&gt; * token 用量估算公式：`(输入视频时长+输出视频时长) × 输出视频的宽 × 输出视频的高 × 输出视频的帧率/1024`，该计算结果为估算值，准确 token 用量以调用 API 后返回的 usage.**completion_tokens** 字段为准。</li><li>&gt;   * Step 1：生成 Draft 视频，按 480p 视频计费。</li><li>&gt;   * Step 2：基于 Draft 生成正式视频，按目标分辨率计费：</li><li>&gt;       * token 单价**根据 Step 1 是否包含输入视频确定**。</li><li>&gt;       * 计算 token 用量时，**输入视频时长按 Step 1 的输入视频计算，Draft 视频不计入**。</li><li>&lt;span id="video-generation-price-examples"&gt;&lt;/span&gt;</li><li>基于 token 用量公式估算的视频单价，方便您直观了解不同规格的视频成本。更多价格示例请参见 [火山方舟视频生成模型价格快查表](https://bytedance.larkoffice.com/wiki/FXaYwxzJ5i5Zdik32ipcWzt7nxd?table=tblns3WjGMNbR8sL&amp;view=vewPa39Do4#CategoryScheduledTask)。</li><li>&gt; 对于 Doubao-Seedance-2.0 系列、Doubao-Seedance-2.5 系列模型，当输入包含视频时，存在最低 token 用量限制：</li><li>&gt; * 如果估算 token 用量 ＜ 最低 token 用量，则按最低 token 用量计算视频价格。</li><li>&gt; * 最低 token 用量与分辨率、宽高比、视频输出时长有关，可查询 [Doubao-Seedance-2.0 系列最低 token 用量表格（估算值）](https://bytedance.larkoffice.com/wiki/FXaYwxzJ5i5Zdik32ipcWzt7nxd?table=tblheIYDXXwYM43b&amp;view=vew2CR2JYM#CategoryScheduledTask) 、[Doubao-Seedance-2.5 系列最低 token 用量表格（估算值）](https://bytedance.larkoffice.com/wiki/FXaYwxzJ5i5Zdik32ipcWzt7nxd?table=tblheIYDXXwYM43b&amp;view=vew2CR2JYM#CategoryScheduledTask) 或使用 [Doubao-Seedance-2.0 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnP1Bl0mqCP9OHCbjpe1oBkf) 、[Doubao</li><li>**选项：输入不含视频**</li><li>以下价格均按 16:9、输出视频时长 5 秒估算。</li><li>&#124;Doubao-Seedance-2.5 &#124;视频单价（元/个） &#124;3.36 &#124;7.56 &#124;18.71 &#124;30.13 &#124;</li><li>&#124;Doubao-Seedance-2.5-flash &#124;视频单价（元/个） &#124;2.21 &#124;4.97 &#124;不支持 &#124;不支持 &#124;</li><li>**选项：输入包含视频**</li><li>&lt;span id="seedance-2-5-with-video-price-examples"&gt;&lt;/span&gt;</li><li>以下价格均按 16:9、输入视频时长 2～30 秒、输出视频时长 5 秒估算。价格下限对应输入 2～4 秒，价格上限对应输入 30 秒。</li><li>&#124;模型 &#124;视频价格范围（元/个） &#124;&#124;&#124;&#124;</li><li>&#124;Doubao-Seedance-2.0 &#124;视频单价（元/个） &#124;2.31 &#124;4.97 &#124;12.39 &#124;25.27 &#124;</li><li>&#124;Doubao-Seedance-2.0-fast &#124;视频单价（元/个） &#124;1.86 &#124;4.00 &#124;不支持 &#124;不支持 &#124;</li><li>&#124;Doubao-Seedance-2.0-mini &#124;视频单价（元/个） &#124;1.16 &#124;2.48 &#124;不支持 &#124;不支持 &#124;</li><li>以下价格均按 16:9、输入视频时长 2～15 秒、输出视频时长 5 秒估算。价格下限对应输入 2～4 秒，价格上限对应输入 15 秒。</li><li>&lt;span id="image-generation-models"&gt;&lt;/span&gt;</li><li>&lt;span id="audio_price"&gt;&lt;/span&gt;</li><li># 音频生成模型</li><li>&#124;doubao-seed-audio-1-5 &#124;文生音频 &#124;1.00 &#124;</li><li>&#124;^^ &#124;多模态参考生音频（输入不含视频） &#124;1.00 &#124;</li><li>&#124;^^ &#124;多模态参考生音频（输入包含视频） &#124;6.00 &#124;</li><li>&#124;^^ &#124;视频翻配 &#124;4.00 &#124;</li><li>&#124;^^ &#124;音频分轨 &#124;0.35 &#124;</li><li>&gt; * 音频计费用量以响应中的 `usage.duration_ms` 为准，该字段表示模型原始输出的音频时长。倍速不影响计费时长，例如模型原始生成 1 分钟音频，调用时配置 2 倍速，实际输出音频为 0.5 分钟，仍按 1 分钟计费。</li><li>&gt; * 音频分轨按每条实际输出音轨分别计费；复合轨视为 1 条输出音轨，不按其包含的音频类别数重复计费。</li><li>&gt; * 因审核等原因未成功输出的音频不计费。</li><li>&lt;span id="embedding-models"&gt;&lt;/span&gt;</li><li># 向量模型</li><li>&#124;Doubao-embedding-vision &#124;0.70 &#124;1.80 &#124;</li><li>## 推理-在线推理</li><li>&#124;精调模型对应的基础模型 &#124;条件（K token） &#124;输入（非音频） &#124;输入（音频） &#124;输出 &#124; \</li><li>## 推理-批量推理</li><li>&#124;精调模型对应的基础模型 &#124;条件（K token） &#124;输入（非音频） &#124;输入（音频） &#124;缓存命中（非音频） &#124;缓存命中（音频） &#124;输出 &#124; \</li><li>&gt; 按 token 后付费，相比在线推理，价格低至50%。</li><li>按照 Agent 运行过程中实际产生的模型用量、Agent 运行时时长和工具调用次数三项累加计费。</li><li>Seedance Managed Agent 不新增独立计费项。图片和视频生成归入模型调用费用，搜索和视频合成归入工具调用费用。</li><li>&#124;模型调用 &#124;Agent 调用模型产生的费用。 &#124;按 token 后付费，单价以实际调用的模型为准；仅支持常规在线推理；按小时出账。 &#124;参见 [在线推理（常规）](#standard-online-inference) &#124;</li><li>&#124;^^ &#124;Seedance Managed Agent 通过 `image_generate`、`video_generate` 调用绑定的图片或视频生成模型产生的费用。 &#124;按实际调用的模型、生成规格和对应模型的计费规则结算。 &#124;* [图片生成模型](#image-generation-models) &#124; \</li><li>&#124; &#124; &#124; &#124;* [视频生成模型](#video-generation-models) &#124;</li><li>&#124;工具调用 &#124;Agent 调用工具产生的费用，当前支持 `web_search`（实时联网搜索，返回网页标题、摘要与链接）与 `web_fetch`（网页内容抓取，返回正文 Markdown 或提炼文本）。 &#124;按 Agent 实际调用次数计费，按小时出账。 &#124;* web_search：0.02 元/次&#124; \</li><li>&#124;^^ &#124;Seedance Managed Agent 调用搜索和视频合成工具产生的费用。 &#124;按 Agent 实际调用次数计费，按小时出账。 &#124;* `general_search`：0.02 元/次 &#124; \</li><li>&#124; &#124; &#124; &#124;* `compose_video`：限时免费 &#124;</li><li>&gt; 计费公式：`Managed Agents 费用 = 模型调用费用 + Agent 运行时费用 + 工具调用费用`</li><li>&#124;联网资源 &#124;4 &#124;实时搜索互联网公开域内容，每月提供 20K 次免费额度。 &#124;</li><li>&#124;头条资源 &#124;6 &#124;实时搜索今日头条图文内容，并提供内容详情信息供展示交互卡片。 &#124;</li><li>&#124;抖音资源 &#124;6 &#124;实时搜索抖音百科内容，并提供内容详情信息供展示交互卡片。 &#124;</li><li>&#124;墨迹天气 &#124;6 &#124;实时搜索墨迹天气内容资源。 &#124;</li><li>&#124;联网搜索 &#124;0.2 &#124;全网搜索，信源丰富，无需费力找资料，一键搜索实时资讯。 &#124;</li><li>&#124;文本向量模型-知识库【通用】 &#124;0.5 元/M token &#124;</li><li>&#124;文本向量模型（多功能版）-知识库【通用】 &#124;0.5 元/M token &#124;</li><li>&#124;文本向量模型（Doubao-embedding）-知识库【通用】 &#124;0.5 元/M token &#124;</li><li>&#124;文本向量模型（Doubao-embedding-large）-知识库【通用】 &#124;0.7 元/M token &#124;</li><li>&#124;多模态向量模型（Doubao-embedding-vision-text）-知识库【通用】 &#124;0.7 元/M token &#124;</li><li>&#124;多模态向量模型（Doubao-embedding-vision-image）-知识库【通用】 &#124;1.8 元/M token &#124;</li><li>&#124;重排模型-知识库【通用】 &#124;0.5 元/M token &#124;</li><li>使用版权 IP 生成视频时，不同版权单价不同。具体价格信息请在 [体验中心](https://ark.volcengine.com/region:cn-beijing/experience/gen_video?model=doubao-seedance-2-0-260128) 查看。</li><li>版权视频生成费用按各输入 IP 的单价和视频时长（秒）求和：</li><li>`单条视频版权费用 = Σ（每个输入 IP 的单价 × 视频时长（秒））`</li><li>- 视频生成模型价格信息请参考 [视频生成模型](#video-generation-models)。</li><li>- 版权视频生成教程请参考 [使用版权内容生成视频](/docs/generate-copyright-video)。</li></ul></details> |
| excerpt | 新增 | 未记录 | # 模型价格<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>不同模型服务支持的能力及单价各不相同，本文为您介绍各模型的计费公式及单价，方便您进行模型价格查阅和比较。<br>&gt; **说明**<br>&gt;<br>&gt; * 如需了解计费方式及详细计费逻辑，请参见 [模型服务计费说明](/docs/model-service-pricing)。<br>&gt;<br>&gt; * 支持通过 [价格计算器](https://www.volcengine.com/pricing?product=ark_bd&amp;tab=2) **预估** 满足业务需求所需的费用。<br>&gt; * 本文价格和 [定价详情页](https://www.volcengine.com/pricing?product=ark_bd&amp;tab=1) 仅作为商品规格和价格的参考，具体可购买的商品规格及费用请以实际下单结果为准。<br>&lt;span id="large-language-models"&gt;&lt;/span&gt;<br># 大语言模型<br>&lt;span id="standard-online-inference"&gt;&lt;/span&gt;<br>## 在线推理（常规）<br>&gt; **注意**<br>&gt;<br>&gt; DeepSeek-V4.1-Flash 模型高峰、空闲时段如下。实际费用以**请求完成时间**对应的计费时段为准。<br>&gt;   - 高峰时段：**北京时间周一至周五 09:00–12:00、14:00–18:00**。<br>&gt;   - 空闲时段：除上述高峰时段外，其余均为空闲时段。<br>&#124;模型名称 &#124;条件 &#124;输入(非音频) &#124;输入(音频) &#124;缓存存储 &#124;缓存命中(非音频) &#124;缓存命中(音频) &#124;输出 &#124; \<br>&#124; &#124;输入长度：K token &#124;元/M token &#124;元/M token &#124;元/M token/小时 &#124;元/M token &#124;元/M token &#124;元/M token &#124;<br>&#124;:---&#124;:---&#124;---:&#124;---:&#124;---:&#124;---:&#124;---:&#124;---:&#124;<br>&#124;Doubao-Seed-Evolving &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124;<br>&#124;Doubao-Seed-2.1-pro &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124;<br>&#124;Doubao-Seed-2.1-lite &#124;输入长度 [0, 1024] &#124;0.80 &#124;12.00 &#124;0.017 &#124;0.16 &#124;2.40 &#124;2.70 &#124;<br>&#124;Doubao-Seed-2.1-turbo &#124;输入长度 [0, 256] &#124;3.00 &#124;\- &#124;0.017 &#124;0.60 &#124;\- &#124;15.00 &#124;<br>&#124;Doubao-Seed-2.0-pro &#124;输入长度 [0, 32] &#124;3.2 &#124;\- &#124;0.017 &#124;0.64 &#124;\- &#124;16.0 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;4.8 &#124;\- &#124;0.017 &#124;0.96 &#124;\- &#124;24.0 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;9.6 &#124;\- &#124;0.017 &#124;1.92 &#124;\- &#124;48.0 &#124;<br>&#124;Doubao-Seed-2.0-lite &#124;输入长度 [0, 32] &#124;0.6 &#124;9.0 &#124;0.017 &#124;0.12 &#124;1.8 &#124;3.6 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;0.9 &#124;13.5 &#124;0.017 &#124;0.18 &#124;2.7 &#124;5.4 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;1.8 &#124;27.0 &#124;0.017 &#124;0.36 &#124;5.4 &#124;10.8 &#124;<br>&#124;Doubao-Seed-2.0-mini &#124;输入长度 [0, 32] &#124;0.2 &#124;3.0 &#124;0.017 &#124;0.04 &#124;0.6 &#124;2.0 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;0.4 &#124;6.0 &#124;0.017 &#124;0.08 &#124;1.2 &#124;4.0 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;0.8 &#124;12.0 &#124;0.017 &#124;0.16 &#124;2.4 &#124;8.0 &#124;<br>&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124;<br>&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124;<br>&#124;GLM-5.4 &#124;\- &#124;8.00 &#124;\- &#124;0.017 &#124;2.00 &#124;\- &#124;28.00 &#124;<br>&#124;GLM-5.3-Flash &#124;\- &#124;0.80 &#124;\- &#124;0.017 &#124;0.23 &#124;\- &#124;2.80 &#124;<br>&#124;GLM-5.2 &#124;\- &#124;8.00 &#124;\- &#124;0.017 &#124;2.00 &#124;\- &#124;28.00 &#124;<br>&#124;Kimi-K3.1-Pro &#124;\- &#124;13.00 &#124;\- &#124;0.017 &#124;1.30 &#124;\- &#124;68.00 &#124;<br>&#124;DeepSeek-V4.1-Flash &#124;空闲时段 &#124;1.00 &#124;\- &#124;0.017 &#124;0.02 &#124;\- &#124;4.00 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;高峰时段 &#124;2.00 &#124;\- &#124;0.017 &#124;0.04 &#124;\- &#124;8.00 &#124;<br>&#124;DeepSeek-V4.1-Flash经济版 &#124;空闲时段 &#124;0.80 &#124;\- &#124;0.017 &#124;0.016 &#124;\- &#124;3.20 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;高峰时段 &#124;1.60 &#124;\- &#124;0.017 &#124;0.032 &#124;\- &#124;6.40 &#124;<br>&#124;DeepSeek-V4-Pro正式版 &#124;\- &#124;9.00 &#124;\- &#124;0.017 &#124;0.30 &#124;\- &#124;27.00 &#124;<br>&#124;DeepSeek-V4-Flash正式版 &#124;\- &#124;3.00 &#124;\- &#124;0.017 &#124;0.10 &#124;\- &#124;9.00 &#124;<br>&gt; * 按 token 后付费，计算公式：<br>&gt;   * `在线推理费用 = 输入(非音频)单价 × 输入(非音频)token + 输入(音频)单价 × 输入(音频)token + 缓存命中(非音频)单价 × 缓存命中(非音频)token + 缓存命中(音频)单价 × 缓存命中(音频)token + 缓存存储单价 × 缓存存储token × 时长 + 输出单价 × 输出token`<br>&gt; * 分段计费：部分模型适用，不同输入长度（和输出长度），token 单价不同：<br>&gt;   * 举例：请求输入 200K tokens，输出 14K tokens，满足 **输入长度 (128, 256]** 条件，模型输入输出 token 按照：输入 2.4 元/M token，输出 24 元/M token 单价计费。<br>&gt; * 常见问题： [如何查看历史调用的输入输出长度的区间分布？](/docs/modelark-faq#fba666f2)<br>&lt;span id="low-latency-inference"&gt;&lt;/span&gt;<br>## 在线推理（低延迟）<br>&#124;模型名称 &#124;条件 &#124;输入(非音频) &#124;输入(音频) &#124;缓存命中(非音频) &#124;缓存命中(音频) &#124;输出 &#124; \<br>&#124; &#124;K token &#124;元/M token &#124;元/M token &#124;元/M token &#124;元/M token &#124;元/M token &#124;<br>&#124;:---&#124;:---&#124;---:&#124;---:&#124;---:&#124;---:&#124;---:&#124;<br>&#124;Doubao-Seed-2.1-lite &#124;输入长度 [0, 1024] &#124;1.60 &#124;24.00 &#124;0.32 &#124;4.80 &#124;5.40 &#124;<br>&#124;Doubao-Seed-2.1-turbo &#124;输入长度 [0, 256] &#124;6.00 &#124;\- &#124;1.20 &#124;\- &#124;30.00 &#124;<br>&#124;Doubao-Seed-2.0-pro &#124;输入长度 [0, 32] &#124;9.6 &#124;\- &#124;1.92 &#124;\- &#124;48.0 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;14.4 &#124;\- &#124;2.88 &#124;\- &#124;72.0 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;28.8 &#124;\- &#124;5.76 &#124;\- &#124;144.0 &#124;<br>&#124;Doubao-Seed-2.0-lite &#124;输入长度 [0, 32] &#124;1.2 &#124;18.0 &#124;0.24 &#124;3.6 &#124;7.2 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;1.8 &#124;27.0 &#124;0.36 &#124;5.4 &#124;10.8 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;3.6 &#124;54.0 &#124;0.72 &#124;10.8 &#124;21.6 &#124;<br>&#124;Doubao-Seed-2.0-mini &#124;输入长度 [0, 32] &#124;0.4 &#124;6.0 &#124;0.08 &#124;1.2 &#124;4.0 &#124;<br>&#124;^^ &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;0.8 &#124;12.0 &#124;0.16 &#124;2.4 &#124;8.0 &#124;<br>&#124;^^ &#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;1.6 &#124;24.0 &#124;0.32 &#124;4.8 &#124;16.0 &#124;<br>&lt;span id="flex"&gt;&lt;/span&gt;<br>## 在线推理（低优）<br>&#124;模型名称 &#124;条件 &#124;输入（非音频） &#124;输入（音频） &#124;缓存命中（非音频） &#124;缓存命中（音频） &#124;输出 &#124; \<br>&#124; &#124;K token &#124;元/M token &#124;元/M token &#124;元/M token &#124;元/M token &#124;元/M token &#124;<br>&#124;:---&#124;:---&#124;---:&#124;---:&#124;---:&#124;---:&#124;---:&#124;<br>&#124;Doubao-Seed-2.1-pro &#124;输入长度 [0, 1024] &#124;3.00 &#124;\- &#124;1.20 &#124;\- &#124;15.00 &#124;<br>&#124;Doubao-Seed-2.1-lite &#124;输入长度 [0, 1024] &#124;0.40 &#124;6.00 &#124;0.16 &#124;2.40 &#124;1.35 &#124;<br>&#124;Doubao-Seed-2.1-turbo &#124;输入长度 [0, 256] &#124;1.50 &#124;\- &#124;0.60 &#124;\- &#124;7.50 &#124;<br>&#124;Doubao-Seed-2.0-pro &#124;输入长度 [0, 32] &#124;1.60 &#124;\- &#124;0.64 &#124;\- &#124;8.00 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;2.40 &#124;\- &#124;0.96 &#124;\- &#124;12.00 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (128, 256] &#124;4.80 &#124;\- &#124;1.92 &#124;\- &#124;24.00 &#124;<br>&#124;Doubao-Seed-2.0-lite &#124;输入长度 [0, 32] &#124;0.30 &#124;4.50 &#124;0.12 &#124;1.80 &#124;1.80 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124;输入长度 (32, 128] &#124;0.45 &#124;6.75 &#124;0.18 &#124;2.70 &#124;2.70 &#124;<br>&#124;^^&#124; &#124; &#124; &#124; &#124; &#124; &#124; \ |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • &gt; 计费公式：`单次请求费用 = Σ（每张输入图片 × 输入图单价）+ Σ（每张输出图片 × 对应档位的输出图单价）`<br>• # Coding Plan 个人版<br>• &gt; 套餐信息及特惠活动参见 [套餐概览](/docs/coding-plan-personal-plan-overview)。<br>• # Agent Plan 个人版<br>• &gt; 套餐信息参见 [套餐概览](/docs/agent-plan-personal-plan-overview)。 |
| scope | 新增 | 未记录 | pricing |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-model-pricing |
| source ref | 新增 | 未记录 | volcengine-model-pricing |
| structured records › 第 1 项 › coding plan evidence | 新增 | 未记录 | # 模型价格 |
| structured records › 第 2 项 › coding plan evidence | 新增 | 未记录 | 不同模型服务支持的能力及单价各不相同，本文为您介绍各模型的计费公式及单价，方便您进行模型价格查阅和比较。 |
| structured records › 第 3 项 › coding plan evidence | 新增 | 未记录 | &gt; * 如需了解计费方式及详细计费逻辑，请参见 [模型服务计费说明](/docs/model-service-pricing)。 |
| structured records › 第 4 项 › coding plan evidence | 新增 | 未记录 | &gt; * 支持通过 [价格计算器](https://www.volcengine.com/pricing?product=ark_bd&amp;tab=2) **预估** 满足业务需求所需的费用。 |
| structured records › 第 5 项 › coding plan evidence | 新增 | 未记录 | &gt; * 本文价格和 [定价详情页](https://www.volcengine.com/pricing?product=ark_bd&amp;tab=1) 仅作为商品规格和价格的参考，具体可购买的商品规格及费用请以实际下单结果为准。 |
| structured records › 第 6 项 › coding plan evidence | 新增 | 未记录 | # 大语言模型 |
| structured records › 第 7 项 › coding plan evidence | 新增 | 未记录 | &gt; DeepSeek-V4.1-Flash 模型高峰、空闲时段如下。实际费用以**请求完成时间**对应的计费时段为准。 |
| structured records › 第 8 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;条件 &#124;输入(非音频) &#124;输入(音频) &#124;缓存存储 &#124;缓存命中(非音频) &#124;缓存命中(音频) &#124;输出 &#124; \ |
| structured records › 第 9 项 › coding plan evidence | 新增 | 未记录 | &gt; * 分段计费：部分模型适用，不同输入长度（和输出长度），token 单价不同： |
| structured records › 第 10 项 › coding plan evidence | 新增 | 未记录 | &gt; * 举例：请求输入 200K tokens，输出 14K tokens，满足 **输入长度 (128, 256]** 条件，模型输入输出 token 按照：输入 2.4 元/M token，输出 24 元/M token 单价计费。 |
| structured records › 第 11 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;条件 &#124;输入(非音频) &#124;输入(音频) &#124;缓存命中(非音频) &#124;缓存命中(音频) &#124;输出 &#124; \ |
| structured records › 第 12 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;条件 &#124;输入（非音频） &#124;输入（音频） &#124;缓存命中（非音频） &#124;缓存命中（音频） &#124;输出 &#124; \ |
| structured records › 第 13 项 › coding plan evidence | 新增 | 未记录 | &gt; * 同时适用高峰 / 空闲时段计价的模型，空闲时段按该模型在线推理（常规）的空闲时段单价计费，不区分是否使用在线推理（低优）；高峰时段使用在线推理（低优）时，按低优单价计费。 |
| structured records › 第 14 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;条件 &#124;输入（非音频） &#124;输入（音频） &#124;缓存命中（非音频） &#124;缓存命中（音频） &#124;输出 &#124; \ |
| structured records › 第 15 项 › coding plan evidence | 新增 | 未记录 | &gt; * 部分模型已支持透明前缀缓存能力，无需任何配置，享受命中缓存后的更低单价。 |
| structured records › 第 16 项 › coding plan evidence | 新增 | 未记录 | &gt; * 举例：当某次请求的输入长度为 200K，输出长度为 14K 时，满足 **输入长度 (128, 256]** 条件，模型产生的所有 token 按照：输入4.8 元/M token，输出 24.0 元/M token 单价计费。 |
| structured records › 第 17 项 › coding plan evidence | 新增 | 未记录 | # 视频生成模型 |
| structured records › 第 18 项 › coding plan evidence | 新增 | 未记录 | &gt; **说明：价格说明** |
| structured records › 第 19 项 › coding plan evidence | 新增 | 未记录 | &gt; 视频价格由 **token 单价** 和 **token 用量** 共同决定。一般来说同等条件下： |
| structured records › 第 20 项 › coding plan evidence | 新增 | 未记录 | &gt; * 高分辨率的单条视频价格 &gt; 低分辨率 |
| structured records › 第 21 项 › coding plan evidence | 新增 | 未记录 | &gt; * 含输入视频的单条视频价格 &gt; 不含输入视频 |
| structured records › 第 22 项 › coding plan evidence | 新增 | 未记录 | &gt; 每条视频的价格可使用 [Doubao-Seedance-2.0 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnP1Bl0mqCP9OHCbjpe1oBkf) 、[Doubao-Seedance-2.5 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnhVCMxKxcwW1QML5r9u8nvh) 估算，也可参考下方 [价格示例](#video-generation-price-examples) 了解典型场景的视频价格。 |
| structured records › 第 23 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;输出视频分辨率 &#124;在线推理单价（元/M token） &#124;&#124; |
| structured records › 第 24 项 › coding plan evidence | 新增 | 未记录 | &gt; * 视频价格估算公式：`token 单价 × token 用量` |
| structured records › 第 25 项 › coding plan evidence | 新增 | 未记录 | &gt; * token 用量估算公式：`(输入视频时长+输出视频时长) × 输出视频的宽 × 输出视频的高 × 输出视频的帧率/1024`，该计算结果为估算值，准确 token 用量以调用 API 后返回的 usage.**completion_tokens** 字段为准。 |
| structured records › 第 26 项 › coding plan evidence | 新增 | 未记录 | &gt; * 计算 token 用量时，**输入视频时长按 Step 1 的输入视频计算，Draft 视频不计入**。 |
| structured records › 第 27 项 › coding plan evidence | 新增 | 未记录 | ## 价格示例 |
| structured records › 第 28 项 › coding plan evidence | 新增 | 未记录 | 基于 token 用量公式估算的视频单价，方便您直观了解不同规格的视频成本。更多价格示例请参见 [火山方舟视频生成模型价格快查表](https://bytedance.larkoffice.com/wiki/FXaYwxzJ5i5Zdik32ipcWzt7nxd?table=tblns3WjGMNbR8sL&amp;view=vewPa39Do4#CategoryScheduledTask)。 |
| structured records › 第 29 项 › coding plan evidence | 新增 | 未记录 | &gt; **说明：最低 token 用量限制说明** |
| structured records › 第 30 项 › coding plan evidence | 新增 | 未记录 | &gt; 对于 Doubao-Seedance-2.0 系列、Doubao-Seedance-2.5 系列模型，当输入包含视频时，存在最低 token 用量限制： |
| structured records › 第 31 项 › coding plan evidence | 新增 | 未记录 | &gt; * 如果估算 token 用量 ＜ 最低 token 用量，则按最低 token 用量计算视频价格。 |
| structured records › 第 32 项 › coding plan evidence | 新增 | 未记录 | &gt; * 最低 token 用量与分辨率、宽高比、视频输出时长有关，可查询 [Doubao-Seedance-2.0 系列最低 token 用量表格（估算值）](https://bytedance.larkoffice.com/wiki/FXaYwxzJ5i5Zdik32ipcWzt7nxd?table=tblheIYDXXwYM43b&amp;view=vew2CR2JYM#CategoryScheduledTask) 、[Doubao-Seedance-2.5 系列最低 token 用量表格（估算值）](https://bytedance.larkoffice.com/wiki/FXaYwxzJ5i5Zdik32ipcWzt7nxd?table=tblheIYDXXwYM43b&amp;view=vew2CR2JYM#CategoryScheduledTask) 或使用 [Doubao-Seedance-2.0 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnP1Bl0mqCP9OHCbjpe1oBkf) 、[Doubao-Seedance-2.5 系列价格计算器](https://bytedance.larkoffice.com/share/base/form/shrcnhVCMxKxcwW1QML5r9u8nvh) 估算视频任务的最低 token 用量，准确用量以调用 API 后返回的 usage.**completion_tokens** 字段为准。 |
| structured records › 第 33 项 › coding plan evidence | 新增 | 未记录 | 以下价格均按 16:9、输出视频时长 5 秒估算。 |
| structured records › 第 34 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;价格口径 &#124;480p &#124;720p &#124;1080p &#124;4K &#124; |
| structured records › 第 35 项 › coding plan evidence | 新增 | 未记录 | &#124;^^ &#124;折合价格（元/秒） &#124;0.67 &#124;1.51 &#124;3.74 &#124;6.03 &#124; |
| structured records › 第 36 项 › coding plan evidence | 新增 | 未记录 | &#124;^^ &#124;折合价格（元/秒） &#124;0.44 &#124;0.99 &#124;不支持 &#124;不支持 &#124; |
| structured records › 第 37 项 › coding plan evidence | 新增 | 未记录 | 以下价格均按 16:9、输入视频时长 2～30 秒、输出视频时长 5 秒估算。价格下限对应输入 2～4 秒，价格上限对应输入 30 秒。 |
| structured records › 第 38 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;视频价格范围（元/个） &#124;&#124;&#124;&#124; |
| structured records › 第 39 项 › coding plan evidence | 新增 | 未记录 | 以下价格均按 16:9、输出视频时长 5 秒估算。 |
| structured records › 第 40 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;价格口径 &#124;480p &#124;720p &#124;1080p &#124;4K &#124; |
| structured records › 第 41 项 › coding plan evidence | 新增 | 未记录 | &#124;^^ &#124;折合价格（元/秒） &#124;0.46 &#124;0.99 &#124;2.48 &#124;5.05 &#124; |
| structured records › 第 42 项 › coding plan evidence | 新增 | 未记录 | &#124;^^ &#124;折合价格（元/秒） &#124;0.37 &#124;0.80 &#124;不支持 &#124;不支持 &#124; |
| structured records › 第 43 项 › coding plan evidence | 新增 | 未记录 | &#124;^^ &#124;折合价格（元/秒） &#124;0.23 &#124;0.50 &#124;不支持 &#124;不支持 &#124; |
| structured records › 第 44 项 › coding plan evidence | 新增 | 未记录 | 以下价格均按 16:9、输入视频时长 2～15 秒、输出视频时长 5 秒估算。价格下限对应输入 2～4 秒，价格上限对应输入 15 秒。 |
| structured records › 第 45 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;视频价格范围（元/个） &#124;&#124;&#124;&#124; |
| structured records › 第 46 项 › coding plan evidence | 新增 | 未记录 | # 图片生成模型 |
| structured records › 第 47 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;输入图单价（元/张） &#124;输出图单价（元/张） &#124; \ |
| structured records › 第 48 项 › coding plan evidence | 新增 | 未记录 | # 音频生成模型 |
| structured records › 第 49 项 › coding plan evidence | 新增 | 未记录 | &#124;模型名称 &#124;任务类型 &#124;输出单价（元/分钟） &#124; |
| structured records › 第 50 项 › coding plan evidence | 新增 | 未记录 | &gt; * 音频计费用量以响应中的 `usage.duration_ms` 为准，该字段表示模型原始输出的音频时长。倍速不影响计费时长，例如模型原始生成 1 分钟音频，调用时配置 2 倍速，实际输出音频为 0.5 分钟，仍按 1 分钟计费。 |
| structured records › 第 51 项 › coding plan evidence | 新增 | 未记录 | # 3D 生成模型 |
| structured records › 第 52 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;产物（3D 文件） &#124;输出单价 &#124; \ |
| structured records › 第 53 项 › coding plan evidence | 新增 | 未记录 | &#124;Doubao-Seed3D-2.0 &#124;带纹理和 PBR 材质的 3D 模型文件 &#124;2.40 &#124; \ |
| structured records › 第 54 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124;* 带纹理模型 &#124;&gt; `30K token / 次` * `60 元/M token` &#124; \ |
| structured records › 第 55 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124;* PBR 材质模型 &#124; &#124; \ |
| structured records › 第 56 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124;* 带纹理 + PBR 材质模型 &#124; &#124; |
| structured records › 第 57 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124;标准纹理模型 &#124;10.15 &#124; \ |
| structured records › 第 58 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124;高精纹理模型 &#124;13.05 &#124; \ |
| structured records › 第 59 项 › coding plan evidence | 新增 | 未记录 | &gt; * Hyper3D-Gen2 模型提供优惠资源包，购买链接：[影眸大模型服务资源包](https://console.volcengine.com/common-buy/ark_ym_sanfang%7C%7C7291580783171506476) |
| structured records › 第 60 项 › coding plan evidence | 新增 | 未记录 | # 向量模型 |
| structured records › 第 61 项 › coding plan evidence | 新增 | 未记录 | &#124;模型 &#124;文本输入 &#124;图片输入 &#124; \ |
| structured records › 第 62 项 › coding plan evidence | 新增 | 未记录 | # 模型精调 |
| structured records › 第 63 项 › coding plan evidence | 新增 | 未记录 | &#124;基础模型 ID &#124;LoRA 精调 &#124;全量精调 &#124; \ |
| structured records › 第 64 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 A 型模型单元 &#124;按量后付费 &#124;25 &#124; |
| structured records › 第 65 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 B 型模型单元 &#124;按量后付费 &#124;15 &#124; |
| structured records › 第 66 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 C 型模型单元 &#124;按量后付费 &#124;10 &#124; |
| structured records › 第 67 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 D 型模型单元 &#124;按量后付费 &#124;20 &#124; |
| structured records › 第 68 项 › coding plan evidence | 新增 | 未记录 | &gt; 训练费用=训练计费时长\*使用的模型单元单价=训练计费时长\*模型单元数\*模型单元单价。 |
| structured records › 第 69 项 › coding plan evidence | 新增 | 未记录 | &#124;精调模型对应的基础模型 &#124;条件（K token） &#124;输入（非音频） &#124;输入（音频） &#124;输出 &#124; \ |
| structured records › 第 70 项 › coding plan evidence | 新增 | 未记录 | &gt; 按 token 后付费价格，仅部分 doubao 模型在精调后支持按 token 付费，以 [接入点创建页](https://ark.volcengine.com/region:cn-beijing/endpoint/create) 可选的付费方式为准。 |
| structured records › 第 71 项 › coding plan evidence | 新增 | 未记录 | &#124;精调模型对应的基础模型 &#124;条件（K token） &#124;输入（非音频） &#124;输入（音频） &#124;缓存命中（非音频） &#124;缓存命中（音频） &#124;输出 &#124; \ |
| structured records › 第 72 项 › coding plan evidence | 新增 | 未记录 | &gt; 按 token 后付费，相比在线推理，价格低至50%。 |
| structured records › 第 73 项 › coding plan evidence | 新增 | 未记录 | # 模型单元 |
| structured records › 第 74 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 A 型模型单元 &#124;按购买时长后付费 &#124;25.00 &#124; |
| structured records › 第 75 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 B 型模型单元 &#124;按购买时长后付费 &#124;15.00 &#124; |
| structured records › 第 76 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 C 型模型单元 &#124;按购买时长后付费 &#124;10.00 &#124; |
| structured records › 第 77 项 › coding plan evidence | 新增 | 未记录 | &#124;方舟 D 型模型单元 &#124;按购买时长后付费 &#124;20.00 &#124; |
| structured records › 第 78 项 › coding plan evidence | 新增 | 未记录 | 按照 Agent 运行过程中实际产生的模型用量、Agent 运行时时长和工具调用次数三项累加计费。 |
| structured records › 第 79 项 › coding plan evidence | 新增 | 未记录 | Seedance Managed Agent 不新增独立计费项。图片和视频生成归入模型调用费用，搜索和视频合成归入工具调用费用。 |
| structured records › 第 80 项 › coding plan evidence | 新增 | 未记录 | &gt; Managed Agents 首次开通即赠送免费额度包:**30 小时 Agent 运行时** + **500 次 `web_search` 调用**。 |
| structured records › 第 81 项 › coding plan evidence | 新增 | 未记录 | &gt; - 免费额度可抵扣 Managed Agents 后付费费用，调用时优先消耗剩余免费额度。 |
| structured records › 第 82 项 › coding plan evidence | 新增 | 未记录 | &gt; - 可在 [费用中心](https://console.volcengine.com/finance/resource-package) 查看免费额度使用情况;请注意费用中心数据更新与实际调用存在小时级延迟。 |
| structured records › 第 83 项 › coding plan evidence | 新增 | 未记录 | &#124;模型调用 &#124;Agent 调用模型产生的费用。 &#124;按 token 后付费，单价以实际调用的模型为准；仅支持常规在线推理；按小时出账。 &#124;参见 [在线推理（常规）](#standard-online-inference) &#124; |
| structured records › 第 84 项 › coding plan evidence | 新增 | 未记录 | &#124;^^ &#124;Seedance Managed Agent 通过 `image_generate`、`video_generate` 调用绑定的图片或视频生成模型产生的费用。 &#124;按实际调用的模型、生成规格和对应模型的计费规则结算。 &#124;* [图片生成模型](#image-generation-models) &#124; \ |
| structured records › 第 85 项 › coding plan evidence | 新增 | 未记录 | &#124; &#124; &#124; &#124;* [视频生成模型](#video-generation-models) &#124; |
| structured records › 第 86 项 › coding plan evidence | 新增 | 未记录 | &gt; 计费公式：`Managed Agents 费用 = 模型调用费用 + Agent 运行时费用 + 工具调用费用` |
| structured records › 第 87 项 › coding plan evidence | 新增 | 未记录 | &#124;服务项 &#124;价格 &#124;说明 &#124; \ |
| structured records › 第 88 项 › coding plan evidence | 新增 | 未记录 | &#124;联网资源 &#124;4 &#124;实时搜索互联网公开域内容，每月提供 20K 次免费额度。 &#124; |
| structured records › 第 89 项 › coding plan evidence | 新增 | 未记录 | &gt; * 用量：每次请求产生的调用次数，可返回结构体的 **source_type** 字段计算得到。 |
| structured records › 第 90 项 › coding plan evidence | 新增 | 未记录 | &#124;服务项 &#124;价格 &#124;说明 &#124; \ |
| structured records › 第 91 项 › coding plan evidence | 新增 | 未记录 | &gt; * 用量：每次请求产生的调用次数，可返回结构体的 **source_type** 字段计算得到。 |
| structured records › 第 92 项 › coding plan evidence | 新增 | 未记录 | &#124;服务项 &#124;价格 &#124; |
| structured records › 第 93 项 › coding plan evidence | 新增 | 未记录 | &#124;文本向量模型-知识库【通用】 &#124;0.5 元/M token &#124; |
| structured records › 第 94 项 › coding plan evidence | 新增 | 未记录 | &#124;文本向量模型（多功能版）-知识库【通用】 &#124;0.5 元/M token &#124; |
| structured records › 第 95 项 › coding plan evidence | 新增 | 未记录 | &#124;文本向量模型（Doubao-embedding）-知识库【通用】 &#124;0.5 元/M token &#124; |
| structured records › 第 96 项 › coding plan evidence | 新增 | 未记录 | &#124;文本向量模型（Doubao-embedding-large）-知识库【通用】 &#124;0.7 元/M token &#124; |
| structured records › 第 97 项 › coding plan evidence | 新增 | 未记录 | &#124;多模态向量模型（Doubao-embedding-vision-text）-知识库【通用】 &#124;0.7 元/M token &#124; |
| structured records › 第 98 项 › coding plan evidence | 新增 | 未记录 | &#124;多模态向量模型（Doubao-embedding-vision-image）-知识库【通用】 &#124;1.8 元/M token &#124; |
| structured records › 第 99 项 › coding plan evidence | 新增 | 未记录 | &#124;重排模型-知识库【通用】 &#124;0.5 元/M token &#124; |
| structured records › 第 100 项 › coding plan evidence | 新增 | 未记录 | 使用版权 IP 生成视频时，不同版权单价不同。具体价格信息请在 [体验中心](https://ark.volcengine.com/region:cn-beijing/experience/gen_video?model=doubao-seedance-2-0-260128) 查看。 |
| structured records › 第 101 项 › coding plan evidence | 新增 | 未记录 | - 视频生成模型价格信息请参考 [视频生成模型](#video-generation-models)。 |
| structured records › 第 102 项 › coding plan evidence | 新增 | 未记录 | &#124;套餐类型 &#124;订阅时长 &#124;价格 &#124; |
| structured records › 第 103 项 › coding plan evidence | 新增 | 未记录 | &#124;Lite 套餐 &#124;1 个月 &#124;40 元/月 &#124; |
| structured records › 第 104 项 › coding plan evidence | 新增 | 未记录 | &#124;Pro 套餐 &#124;1 个月 &#124;200 元/月 &#124; |
| structured records › 第 105 项 › coding plan evidence | 新增 | 未记录 | &gt; 套餐信息及特惠活动参见 [套餐概览](/docs/coding-plan-personal-plan-overview)。 |
| structured records › 第 106 项 › coding plan evidence | 新增 | 未记录 | &#124;套餐类型 &#124;价格 &#124; |
| structured records › 第 107 项 › coding plan evidence | 新增 | 未记录 | &#124;Small 套餐 &#124;40 元/月 &#124; |
| structured records › 第 108 项 › coding plan evidence | 新增 | 未记录 | &#124;Medium 套餐 &#124;200 元/月 &#124; |
| structured records › 第 109 项 › coding plan evidence | 新增 | 未记录 | &#124;Large 套餐 &#124;500 元/月 &#124; |
| structured records › 第 110 项 › coding plan evidence | 新增 | 未记录 | &#124;Max 套餐 &#124;1000 元/月 &#124; |
| structured records › 第 111 项 › coding plan evidence | 新增 | 未记录 | &gt; 套餐信息参见 [套餐概览](/docs/agent-plan-personal-plan-overview)。 |
| tables › 第 1 项 › headers | 新增 | 未记录 | • 空字符串<br>• 输入长度：K token<br>• 元/M token<br>• 元/M token<br>• 元/M token/小时<br>• 元/M token<br>• 元/M token<br>• 元/M token |
| tables › 第 1 项 › heading | 新增 | 未记录 | 在线推理（常规） |
| tables › 第 1 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed-Evolving<br>• 输入长度 [0, 1024]<br>• 6.00<br>• \-<br>• 0.017<br>• 1.20<br>• \-<br>• 30.00 |
| tables › 第 1 项 › rows › 第 2 项 | 新增 | 未记录 | • Doubao-Seed-2.1-pro<br>• 输入长度 [0, 1024]<br>• 6.00<br>• \-<br>• 0.017<br>• 1.20<br>• \-<br>• 30.00 |
| tables › 第 1 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seed-2.1-lite<br>• 输入长度 [0, 1024]<br>• 0.80<br>• 12.00<br>• 0.017<br>• 0.16<br>• 2.40<br>• 2.70 |
| tables › 第 1 项 › rows › 第 4 项 | 新增 | 未记录 | • Doubao-Seed-2.1-turbo<br>• 输入长度 [0, 256]<br>• 3.00<br>• \-<br>• 0.017<br>• 0.60<br>• \-<br>• 15.00 |
| tables › 第 1 项 › rows › 第 5 项 | 新增 | 未记录 | • Doubao-Seed-2.0-pro<br>• 输入长度 [0, 32]<br>• 3.2<br>• \-<br>• 0.017<br>• 0.64<br>• \-<br>• 16.0 |
| tables › 第 1 项 › rows › 第 6 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 7 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 4.8<br>• \-<br>• 0.017<br>• 0.96<br>• \-<br>• 24.0 |
| tables › 第 1 项 › rows › 第 8 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 9.6<br>• \-<br>• 0.017<br>• 1.92<br>• \-<br>• 48.0 |
| tables › 第 1 项 › rows › 第 10 项 | 新增 | 未记录 | • Doubao-Seed-2.0-lite<br>• 输入长度 [0, 32]<br>• 0.6<br>• 9.0<br>• 0.017<br>• 0.12<br>• 1.8<br>• 3.6 |
| tables › 第 1 项 › rows › 第 11 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.9<br>• 13.5<br>• 0.017<br>• 0.18<br>• 2.7<br>• 5.4 |
| tables › 第 1 项 › rows › 第 13 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 1.8<br>• 27.0<br>• 0.017<br>• 0.36<br>• 5.4<br>• 10.8 |
| tables › 第 1 项 › rows › 第 15 项 | 新增 | 未记录 | • Doubao-Seed-2.0-mini<br>• 输入长度 [0, 32]<br>• 0.2<br>• 3.0<br>• 0.017<br>• 0.04<br>• 0.6<br>• 2.0 |
| tables › 第 1 项 › rows › 第 16 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.4<br>• 6.0<br>• 0.017<br>• 0.08<br>• 1.2<br>• 4.0 |
| tables › 第 1 项 › rows › 第 18 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 19 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 0.8<br>• 12.0<br>• 0.017<br>• 0.16<br>• 2.4<br>• 8.0 |
| tables › 第 1 项 › rows › 第 20 项 | 新增 | 未记录 | • Doubao-Seed-Character<br>• 输入长度 [0, 32]<br>• 0.80<br>• \-<br>• 0.017<br>• 0.16<br>• \-<br>• 2.00 |
| tables › 第 1 项 › rows › 第 21 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 22 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 1.20<br>• \-<br>• 0.017<br>• 0.16<br>• \-<br>• 6.00 |
| tables › 第 1 项 › rows › 第 23 项 | 新增 | 未记录 | • Doubao-Seed-Translation<br>• \-<br>• 1.20<br>• \-<br>• \-<br>• \-<br>• \-<br>• 3.60 |
| tables › 第 1 项 › rows › 第 24 项 | 新增 | 未记录 | • GLM-5.4<br>• \-<br>• 8.00<br>• \-<br>• 0.017<br>• 2.00<br>• \-<br>• 28.00 |
| tables › 第 1 项 › rows › 第 25 项 | 新增 | 未记录 | • GLM-5.3-Flash<br>• \-<br>• 0.80<br>• \-<br>• 0.017<br>• 0.23<br>• \-<br>• 2.80 |
| tables › 第 1 项 › rows › 第 26 项 | 新增 | 未记录 | • GLM-5.2<br>• \-<br>• 8.00<br>• \-<br>• 0.017<br>• 2.00<br>• \-<br>• 28.00 |
| tables › 第 1 项 › rows › 第 27 项 | 新增 | 未记录 | • Kimi-K3.1-Pro<br>• \-<br>• 13.00<br>• \-<br>• 0.017<br>• 1.30<br>• \-<br>• 68.00 |
| tables › 第 1 项 › rows › 第 28 项 | 新增 | 未记录 | • DeepSeek-V4.1-Flash<br>• 空闲时段<br>• 1.00<br>• \-<br>• 0.017<br>• 0.02<br>• \-<br>• 4.00 |
| tables › 第 1 项 › rows › 第 29 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 30 项 | 新增 | 未记录 | • 空字符串<br>• 高峰时段<br>• 2.00<br>• \-<br>• 0.017<br>• 0.04<br>• \-<br>• 8.00 |
| tables › 第 1 项 › rows › 第 31 项 | 新增 | 未记录 | • DeepSeek-V4.1-Flash经济版<br>• 空闲时段<br>• 0.80<br>• \-<br>• 0.017<br>• 0.016<br>• \-<br>• 3.20 |
| tables › 第 1 项 › rows › 第 32 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 1 项 › rows › 第 33 项 | 新增 | 未记录 | • 空字符串<br>• 高峰时段<br>• 1.60<br>• \-<br>• 0.017<br>• 0.032<br>• \-<br>• 6.40 |
| tables › 第 1 项 › rows › 第 34 项 | 新增 | 未记录 | • DeepSeek-V4-Pro正式版<br>• \-<br>• 9.00<br>• \-<br>• 0.017<br>• 0.30<br>• \-<br>• 27.00 |
| tables › 第 1 项 › rows › 第 35 项 | 新增 | 未记录 | • DeepSeek-V4-Flash正式版<br>• \-<br>• 3.00<br>• \-<br>• 0.017<br>• 0.10<br>• \-<br>• 9.00 |
| tables › 第 2 项 › headers | 新增 | 未记录 | • 空字符串<br>• K token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token |
| tables › 第 2 项 › heading | 新增 | 未记录 | 在线推理（低延迟） |
| tables › 第 2 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed-2.1-lite<br>• 输入长度 [0, 1024]<br>• 1.60<br>• 24.00<br>• 0.32<br>• 4.80<br>• 5.40 |
| tables › 第 2 项 › rows › 第 2 项 | 新增 | 未记录 | • Doubao-Seed-2.1-turbo<br>• 输入长度 [0, 256]<br>• 6.00<br>• \-<br>• 1.20<br>• \-<br>• 30.00 |
| tables › 第 2 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seed-2.0-pro<br>• 输入长度 [0, 32]<br>• 9.6<br>• \-<br>• 1.92<br>• \-<br>• 48.0 |
| tables › 第 2 项 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 2 项 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 14.4<br>• \-<br>• 2.88<br>• \-<br>• 72.0 |
| tables › 第 2 项 › rows › 第 6 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 2 项 › rows › 第 7 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 28.8<br>• \-<br>• 5.76<br>• \-<br>• 144.0 |
| tables › 第 2 项 › rows › 第 8 项 | 新增 | 未记录 | • Doubao-Seed-2.0-lite<br>• 输入长度 [0, 32]<br>• 1.2<br>• 18.0<br>• 0.24<br>• 3.6<br>• 7.2 |
| tables › 第 2 项 › rows › 第 9 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 2 项 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 1.8<br>• 27.0<br>• 0.36<br>• 5.4<br>• 10.8 |
| tables › 第 2 项 › rows › 第 11 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 2 项 › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 3.6<br>• 54.0<br>• 0.72<br>• 10.8<br>• 21.6 |
| tables › 第 2 项 › rows › 第 13 项 | 新增 | 未记录 | • Doubao-Seed-2.0-mini<br>• 输入长度 [0, 32]<br>• 0.4<br>• 6.0<br>• 0.08<br>• 1.2<br>• 4.0 |
| tables › 第 2 项 › rows › 第 14 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 2 项 › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.8<br>• 12.0<br>• 0.16<br>• 2.4<br>• 8.0 |
| tables › 第 2 项 › rows › 第 16 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 2 项 › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 1.6<br>• 24.0<br>• 0.32<br>• 4.8<br>• 16.0 |
| tables › 第 3 项 › headers | 新增 | 未记录 | • 空字符串<br>• K token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token |
| tables › 第 3 项 › heading | 新增 | 未记录 | 在线推理（低优） |
| tables › 第 3 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed-2.1-pro<br>• 输入长度 [0, 1024]<br>• 3.00<br>• \-<br>• 1.20<br>• \-<br>• 15.00 |
| tables › 第 3 项 › rows › 第 2 项 | 新增 | 未记录 | • Doubao-Seed-2.1-lite<br>• 输入长度 [0, 1024]<br>• 0.40<br>• 6.00<br>• 0.16<br>• 2.40<br>• 1.35 |
| tables › 第 3 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seed-2.1-turbo<br>• 输入长度 [0, 256]<br>• 1.50<br>• \-<br>• 0.60<br>• \-<br>• 7.50 |
| tables › 第 3 项 › rows › 第 4 项 | 新增 | 未记录 | • Doubao-Seed-2.0-pro<br>• 输入长度 [0, 32]<br>• 1.60<br>• \-<br>• 0.64<br>• \-<br>• 8.00 |
| tables › 第 3 项 › rows › 第 5 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 3 项 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 2.40<br>• \-<br>• 0.96<br>• \-<br>• 12.00 |
| tables › 第 3 项 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 3 项 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 4.80<br>• \-<br>• 1.92<br>• \-<br>• 24.00 |
| tables › 第 3 项 › rows › 第 9 项 | 新增 | 未记录 | • Doubao-Seed-2.0-lite<br>• 输入长度 [0, 32]<br>• 0.30<br>• 4.50<br>• 0.12<br>• 1.80<br>• 1.80 |
| tables › 第 3 项 › rows › 第 10 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 3 项 › rows › 第 11 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.45<br>• 6.75<br>• 0.18<br>• 2.70<br>• 2.70 |
| tables › 第 3 项 › rows › 第 12 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 3 项 › rows › 第 13 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 0.90<br>• 13.50<br>• 0.36<br>• 5.40<br>• 5.40 |
| tables › 第 3 项 › rows › 第 14 项 | 新增 | 未记录 | • Doubao-Seed-2.0-mini<br>• 输入长度 [0, 32]<br>• 0.10<br>• 1.50<br>• 0.04<br>• 0.60<br>• 1.00 |
| tables › 第 3 项 › rows › 第 15 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 3 项 › rows › 第 16 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.20<br>• 3.00<br>• 0.08<br>• 1.20<br>• 2.00 |
| tables › 第 3 项 › rows › 第 17 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 3 项 › rows › 第 18 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 0.40<br>• 6.00<br>• 0.16<br>• 2.40<br>• 4.00 |
| tables › 第 3 项 › rows › 第 19 项 | 新增 | 未记录 | • DeepSeek-V4.1-Flash<br>• \-<br>• 1.00<br>• \-<br>• 0.02<br>• \-<br>• 4.00 |
| tables › 第 3 项 › rows › 第 20 项 | 新增 | 未记录 | • DeepSeek-V4-Pro正式版<br>• \-<br>• 4.50<br>• \-<br>• 0.30<br>• \-<br>• 13.50 |
| tables › 第 3 项 › rows › 第 21 项 | 新增 | 未记录 | • DeepSeek-V4-Flash正式版<br>• \-<br>• 1.50<br>• \-<br>• 0.10<br>• \-<br>• 4.50 |
| tables › 第 4 项 › headers | 新增 | 未记录 | • 空字符串<br>• K token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token |
| tables › 第 4 项 › heading | 新增 | 未记录 | 批量推理 |
| tables › 第 4 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed-2.1-pro<br>• 输入长度 [0, 1024]<br>• 3.00<br>• \-<br>• 1.20<br>• \-<br>• 15.00 |
| tables › 第 4 项 › rows › 第 2 项 | 新增 | 未记录 | • Doubao-Seed-2.1-lite<br>• 输入长度 [0, 1024]<br>• 0.40<br>• 6.00<br>• 0.16<br>• 2.40<br>• 1.35 |
| tables › 第 4 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seed-2.1-turbo<br>• 输入长度 [0, 256]<br>• 1.50<br>• \-<br>• 0.60<br>• \-<br>• 7.50 |
| tables › 第 4 项 › rows › 第 4 项 | 新增 | 未记录 | • Doubao-Seed-2.0-pro<br>• 输入长度 [0, 32]<br>• 1.6<br>• \-<br>• 0.64<br>• \-<br>• 8.0 |
| tables › 第 4 项 › rows › 第 5 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 4 项 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 2.4<br>• \-<br>• 0.96<br>• \-<br>• 12.0 |
| tables › 第 4 项 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 4 项 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 4.8<br>• \-<br>• 1.92<br>• \-<br>• 24.0 |
| tables › 第 4 项 › rows › 第 9 项 | 新增 | 未记录 | • Doubao-Seed-2.0-lite<br>• 输入长度 [0, 32]<br>• 0.3<br>• 4.5<br>• 0.12<br>• 1.8<br>• 1.8 |
| tables › 第 4 项 › rows › 第 10 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 4 项 › rows › 第 11 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.45<br>• 6.75<br>• 0.18<br>• 2.7<br>• 2.7 |
| tables › 第 4 项 › rows › 第 12 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 4 项 › rows › 第 13 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 0.9<br>• 13.5<br>• 0.36<br>• 5.4<br>• 5.4 |
| tables › 第 4 项 › rows › 第 14 项 | 新增 | 未记录 | • Doubao-Seed-2.0-mini<br>• 输入长度 [0, 32]<br>• 0.1<br>• 1.5<br>• 0.04<br>• 0.6<br>• 1.0 |
| tables › 第 4 项 › rows › 第 15 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 4 项 › rows › 第 16 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.2<br>• 3.0<br>• 0.08<br>• 1.2<br>• 2.0 |
| tables › 第 4 项 › rows › 第 17 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 4 项 › rows › 第 18 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 0.4<br>• 6.0<br>• 0.16<br>• 2.4<br>• 4.0 |
| tables › 第 4 项 › rows › 第 19 项 | 新增 | 未记录 | • Doubao-Seed-Translation<br>• \-<br>• 0.60<br>• \-<br>• 0.24<br>• \-<br>• 1.80 |
| tables › 第 4 项 › rows › 第 20 项 | 新增 | 未记录 | • DeepSeek-V4.1-Flash<br>• \-<br>• 1.00<br>• \-<br>• 0.02<br>• \-<br>• 4.00 |
| tables › 第 4 项 › rows › 第 21 项 | 新增 | 未记录 | • DeepSeek-V4-Pro正式版<br>• \-<br>• 4.50<br>• \-<br>• 0.30<br>• \-<br>• 13.50 |
| tables › 第 4 项 › rows › 第 22 项 | 新增 | 未记录 | • DeepSeek-V4-Flash正式版<br>• \-<br>• 1.50<br>• \-<br>• 0.10<br>• \-<br>• 4.50 |
| tables › 第 5 项 › headers | 新增 | 未记录 | • ^^<br>• ^^<br>• 输入不含视频<br>• 输入包含视频 |
| tables › 第 5 项 › heading | 新增 | 未记录 | 按 token 单价 |
| tables › 第 5 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seedance-2.5<br>• 480p、720p<br>• 70.00<br>• 42.00 |
| tables › 第 5 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 1080p<br>• 77.00<br>• 46.00 |
| tables › 第 5 项 › rows › 第 3 项 | 新增 | 未记录 | • ^^<br>• 4K<br>• 31.00<br>• 19.00 |
| tables › 第 5 项 › rows › 第 4 项 | 新增 | 未记录 | • Doubao-Seedance-2.5-flash<br>• 480p、720p<br>• 46.00<br>• 28.00 |
| tables › 第 5 项 › rows › 第 5 项 | 新增 | 未记录 | • Doubao-Seedance-2.0<br>• 480p、720p<br>• 46.00<br>• 28.00 |
| tables › 第 5 项 › rows › 第 6 项 | 新增 | 未记录 | • ^^<br>• 1080p<br>• 51.00<br>• 31.00 |
| tables › 第 5 项 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 4K<br>• 26.00<br>• 16.00 |
| tables › 第 5 项 › rows › 第 8 项 | 新增 | 未记录 | • Doubao-Seedance-2.0-fast<br>• 480p、720p<br>• 37.00<br>• 22.00 |
| tables › 第 5 项 › rows › 第 9 项 | 新增 | 未记录 | • Doubao-Seedance-2.0-mini<br>• 480p、720p<br>• 23.00<br>• 14.00 |
| tables › 第 6 项 › headers | 新增 | 未记录 | • 模型<br>• 价格口径<br>• 480p<br>• 720p<br>• 1080p<br>• 4K |
| tables › 第 6 项 › heading | 新增 | 未记录 | Doubao-Seedance-2.5 系列 |
| tables › 第 6 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seedance-2.5<br>• 视频单价（元/个）<br>• 3.36<br>• 7.56<br>• 18.71<br>• 30.13 |
| tables › 第 6 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 折合价格（元/秒）<br>• 0.67<br>• 1.51<br>• 3.74<br>• 6.03 |
| tables › 第 6 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seedance-2.5-flash<br>• 视频单价（元/个）<br>• 2.21<br>• 4.97<br>• 不支持<br>• 不支持 |
| tables › 第 6 项 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• 折合价格（元/秒）<br>• 0.44<br>• 0.99<br>• 不支持<br>• 不支持 |
| tables › 第 7 项 › headers | 新增 | 未记录 | • ^^<br>• 480p<br>• 720p<br>• 1080p<br>• 4K |
| tables › 第 7 项 › heading | 新增 | 未记录 | Doubao-Seedance-2.5 系列 |
| tables › 第 7 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seedance-2.5<br>• 3.63～14.12<br>• 8.16～31.75<br>• 20.12～78.25<br>• 33.24～129.28 |
| tables › 第 7 项 › rows › 第 2 项 | 新增 | 未记录 | • Doubao-Seedance-2.5-flash<br>• 2.42～9.42<br>• 5.44～21.17<br>• 不支持<br>• 不支持 |
| tables › 第 8 项 › headers | 新增 | 未记录 | • 模型<br>• 价格口径<br>• 480p<br>• 720p<br>• 1080p<br>• 4K |
| tables › 第 8 项 › heading | 新增 | 未记录 | Doubao-Seedance-2.0 系列 |
| tables › 第 8 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seedance-2.0<br>• 视频单价（元/个）<br>• 2.31<br>• 4.97<br>• 12.39<br>• 25.27 |
| tables › 第 8 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 折合价格（元/秒）<br>• 0.46<br>• 0.99<br>• 2.48<br>• 5.05 |
| tables › 第 8 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seedance-2.0-fast<br>• 视频单价（元/个）<br>• 1.86<br>• 4.00<br>• 不支持<br>• 不支持 |
| tables › 第 8 项 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• 折合价格（元/秒）<br>• 0.37<br>• 0.80<br>• 不支持<br>• 不支持 |
| tables › 第 8 项 › rows › 第 5 项 | 新增 | 未记录 | • Doubao-Seedance-2.0-mini<br>• 视频单价（元/个）<br>• 1.16<br>• 2.48<br>• 不支持<br>• 不支持 |
| tables › 第 8 项 › rows › 第 6 项 | 新增 | 未记录 | • ^^<br>• 折合价格（元/秒）<br>• 0.23<br>• 0.50<br>• 不支持<br>• 不支持 |
| tables › 第 9 项 › headers | 新增 | 未记录 | • ^^<br>• 480p<br>• 720p<br>• 1080p<br>• 4K |
| tables › 第 9 项 › heading | 新增 | 未记录 | Doubao-Seedance-2.0 系列 |
| tables › 第 9 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seedance-2.0<br>• 2.53～5.62<br>• 5.44～12.10<br>• 13.56～30.13<br>• 27.99～62.21 |
| tables › 第 9 项 › rows › 第 2 项 | 新增 | 未记录 | • Doubao-Seedance-2.0-fast<br>• 1.99～4.42<br>• 4.28～9.50<br>• 不支持<br>• 不支持 |
| tables › 第 9 项 › rows › 第 3 项 | 新增 | 未记录 | • Doubao-Seedance-2.0-mini<br>• 1.27～2.81<br>• 2.72～6.05<br>• 不支持<br>• 不支持 |
| tables › 第 10 项 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; P 为单张输出图的总像素 |
| tables › 第 10 项 › heading | 新增 | 未记录 | 图片生成模型 |
| tables › 第 10 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seedream-5.5<br>• 0.05<br>• * P ≤ 2.61M：0.13<br>• \ |
| tables › 第 10 项 › rows › 第 2 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 2.61M &lt; P ≤ 4.63M：0.23<br>• \ |
| tables › 第 10 项 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * 4.63M &lt; P ≤ 8.30M：0.52 |
| tables › 第 10 项 › rows › 第 4 项 | 新增 | 未记录 | • Doubao-Seedream-5.0-pro<br>• * 首张免费<br>• **单图生成场景：**<br>• \ |
| tables › 第 10 项 › rows › 第 5 项 | 新增 | 未记录 | • &gt; 按生图场景区分定价<br>• * 第 2 张起：0.02<br>• * P ≤ 2.61M：0.30<br>• \ |
| tables › 第 10 项 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * P &gt; 2.61M：0.60<br>• \ |
| tables › 第 10 项 › rows › 第 7 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 10 项 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• **图层拆分场景：**<br>• \ |
| tables › 第 10 项 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * P ≤ 2.61M：0.15<br>• \ |
| tables › 第 10 项 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• * P &gt; 2.61M：0.30 |
| tables › 第 10 项 › rows › 第 11 项 | 新增 | 未记录 | • Doubao-Seedream-5.0-flash<br>• 免费<br>• 0.12 |
| tables › 第 10 项 › rows › 第 12 项 | 新增 | 未记录 | • Doubao-Seedream-4.0<br>• 免费<br>• 0.20 |
| tables › 第 11 项 › headers | 新增 | 未记录 | • 模型名称<br>• 任务类型<br>• 输出单价（元/分钟） |
| tables › 第 11 项 › heading | 新增 | 未记录 | 音频生成模型 |
| tables › 第 11 项 › rows › 第 1 项 | 新增 | 未记录 | • doubao-seed-audio-1-5<br>• 文生音频<br>• 1.00 |
| tables › 第 11 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 多模态参考生音频（输入不含视频）<br>• 1.00 |
| tables › 第 11 项 › rows › 第 3 项 | 新增 | 未记录 | • ^^<br>• 多模态参考生音频（输入包含视频）<br>• 6.00 |
| tables › 第 11 项 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• 视频翻配<br>• 4.00 |
| tables › 第 11 项 › rows › 第 5 项 | 新增 | 未记录 | • ^^<br>• 音频分轨<br>• 0.35 |
| tables › 第 12 项 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 元/次 |
| tables › 第 12 项 › heading | 新增 | 未记录 | 3D 生成模型 |
| tables › 第 12 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed3D-2.0<br>• 带纹理和 PBR 材质的 3D 模型文件<br>• 2.40<br>• \ |
| tables › 第 12 项 › rows › 第 2 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; `30K token / 次` * `80 元/M token` |
| tables › 第 12 项 › rows › 第 3 项 | 新增 | 未记录 | • Hyper3D-Gen2<br>• * 白模<br>• 1.80<br>• \ |
| tables › 第 12 项 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• * 带纹理模型<br>• &gt; `30K token / 次` * `60 元/M token`<br>• \ |
| tables › 第 12 项 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• * PBR 材质模型<br>• 空字符串<br>• \ |
| tables › 第 12 项 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• * 带纹理 + PBR 材质模型<br>• 空字符串 |
| tables › 第 12 项 › rows › 第 7 项 | 新增 | 未记录 | • Hitem3D-2.0<br>• 标准白模<br>• 5.80<br>• \ |
| tables › 第 12 项 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; `72.5K token / 次` * `80 元/M token` |
| tables › 第 12 项 › rows › 第 9 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 12 项 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 标准纹理模型<br>• 10.15<br>• \ |
| tables › 第 12 项 › rows › 第 11 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; `126.875K token / 次` * `80 元/M token` |
| tables › 第 12 项 › rows › 第 12 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 12 项 › rows › 第 13 项 | 新增 | 未记录 | • 空字符串<br>• 高精白模<br>• 8.70<br>• \ |
| tables › 第 12 项 › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; `108.75K token / 次` * `80 元/M token` |
| tables › 第 12 项 › rows › 第 15 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 12 项 › rows › 第 16 项 | 新增 | 未记录 | • 空字符串<br>• 高精纹理模型<br>• 13.05<br>• \ |
| tables › 第 12 项 › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• &gt; `163.125K token / 次` * `80 元/M token` |
| tables › 第 13 项 › headers | 新增 | 未记录 | • 空字符串<br>• 元/M token<br>• 元/M token |
| tables › 第 13 项 › heading | 新增 | 未记录 | 向量模型 |
| tables › 第 13 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-embedding-vision<br>• 0.70<br>• 1.80 |
| tables › 第 14 项 › headers | 新增 | 未记录 | • 空字符串<br>• 元/M token<br>• 元/M token |
| tables › 第 14 项 › heading | 新增 | 未记录 | 精调-按 token 后付费 |
| tables › 第 14 项 › rows › 第 1 项 | 新增 | 未记录 | • doubao-seed-2.0-lite<br>• 40<br>• 80 |
| tables › 第 14 项 › rows › 第 2 项 | 新增 | 未记录 | • doubao-seed-2.0-mini<br>• 10<br>• 20 |
| tables › 第 15 项 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 元/小时 |
| tables › 第 15 项 › heading | 新增 | 未记录 | 精调-按算力付费 |
| tables › 第 15 项 › rows › 第 1 项 | 新增 | 未记录 | • 方舟 A 型模型单元<br>• 按量后付费<br>• 25 |
| tables › 第 15 项 › rows › 第 2 项 | 新增 | 未记录 | • 方舟 B 型模型单元<br>• 按量后付费<br>• 15 |
| tables › 第 15 项 › rows › 第 3 项 | 新增 | 未记录 | • 方舟 C 型模型单元<br>• 按量后付费<br>• 10 |
| tables › 第 15 项 › rows › 第 4 项 | 新增 | 未记录 | • 方舟 D 型模型单元<br>• 按量后付费<br>• 20 |
| tables › 第 16 项 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 元/M token<br>• 元/M token<br>• 元/M token |
| tables › 第 16 项 › heading | 新增 | 未记录 | 推理-在线推理 |
| tables › 第 16 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed-2.0-lite<br>• 输入长度 [0, 32]<br>• 1.20<br>• 18.00<br>• 7.20 |
| tables › 第 16 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 16 项 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 1.80<br>• 27.00<br>• 10.80 |
| tables › 第 16 项 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 16 项 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 3.60<br>• 54.00<br>• 21.60 |
| tables › 第 16 项 › rows › 第 6 项 | 新增 | 未记录 | • Doubao-Seed-2.0-mini<br>• 输入长度 [0, 32]<br>• 0.40<br>• 6.00<br>• 4.00 |
| tables › 第 16 项 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 16 项 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.80<br>• 12.00<br>• 8.00 |
| tables › 第 16 项 › rows › 第 9 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 16 项 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 1.60<br>• 24.00<br>• 16.00 |
| tables › 第 17 项 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token<br>• 元/M token |
| tables › 第 17 项 › heading | 新增 | 未记录 | 推理-批量推理 |
| tables › 第 17 项 › rows › 第 1 项 | 新增 | 未记录 | • Doubao-Seed-2.0-lite<br>• 输入长度 [0, 32]<br>• 1.20<br>• 18.00<br>• 0.24<br>• 3.60<br>• 7.20 |
| tables › 第 17 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 17 项 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 1.80<br>• 27.00<br>• 0.36<br>• 5.40<br>• 10.80 |
| tables › 第 17 项 › rows › 第 4 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 17 项 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 3.60<br>• 54.00<br>• 0.72<br>• 10.80<br>• 21.60 |
| tables › 第 17 项 › rows › 第 6 项 | 新增 | 未记录 | • Doubao-Seed-2.0-mini<br>• 输入长度 [0, 32]<br>• 0.40<br>• 6.00<br>• 0.08<br>• 1.20<br>• 4.00 |
| tables › 第 17 项 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 17 项 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (32, 128]<br>• 0.80<br>• 12.00<br>• 0.16<br>• 2.40<br>• 8.00 |
| tables › 第 17 项 › rows › 第 9 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 17 项 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 输入长度 (128, 256]<br>• 1.60<br>• 24.00<br>• 0.32<br>• 4.80<br>• 16.00 |
| tables › 第 18 项 › headers | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 元/个 |
| tables › 第 18 项 › heading | 新增 | 未记录 | 模型单元 |
| tables › 第 18 项 › rows › 第 1 项 | 新增 | 未记录 | • 方舟 A 型模型单元<br>• 按购买时长后付费<br>• 25.00 |
| tables › 第 18 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 18 项 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 包月预付费<br>• 16700.00 |
| tables › 第 18 项 › rows › 第 4 项 | 新增 | 未记录 | • 方舟 B 型模型单元<br>• 按购买时长后付费<br>• 15.00 |
| tables › 第 18 项 › rows › 第 5 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 18 项 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 包月预付费<br>• 10400.00 |
| tables › 第 18 项 › rows › 第 7 项 | 新增 | 未记录 | • 方舟 C 型模型单元<br>• 按购买时长后付费<br>• 10.00 |
| tables › 第 18 项 › rows › 第 8 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 18 项 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 包月预付费<br>• 7100.00 |
| tables › 第 18 项 › rows › 第 10 项 | 新增 | 未记录 | • 方舟 D 型模型单元<br>• 按购买时长后付费<br>• 20.00 |
| tables › 第 18 项 › rows › 第 11 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 18 项 › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• 包月预付费<br>• 12800.00 |
| tables › 第 19 项 › headers | 新增 | 未记录 | • 计费项<br>• 含义<br>• 计费规则<br>• 单价 |
| tables › 第 19 项 › heading | 新增 | 未记录 | Managed Agents |
| tables › 第 19 项 › rows › 第 1 项 | 新增 | 未记录 | • 模型调用<br>• Agent 调用模型产生的费用。<br>• 按 token 后付费，单价以实际调用的模型为准；仅支持常规在线推理；按小时出账。<br>• 参见 [在线推理（常规）](#standard-online-inference) |
| tables › 第 19 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• Seedance Managed Agent 通过 `image_generate`、`video_generate` 调用绑定的图片或视频生成模型产生的费用。<br>• 按实际调用的模型、生成规格和对应模型的计费规则结算。<br>• * [图片生成模型](#image-generation-models)<br>• \ |
| tables › 第 19 项 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * [视频生成模型](#video-generation-models) |
| tables › 第 19 项 › rows › 第 4 项 | 新增 | 未记录 | • Agent 运行时<br>• Agent 的云端隔离沙箱，用于在会话内执行代码、读写文件、运行命令行工具，会话结束后自动回收。<br>• 仅在 Session 状态为 `running` 时计费；处于 `idle`（等待用户下一条消息或工具确认）、`rescheduling`、`terminated` 状态时不计费；运行时长精确到秒，按小时出账。<br>• 0.5 元/小时<br>• \ |
| tables › 第 19 项 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 第 19 项 › rows › 第 6 项 | 新增 | 未记录 | • 工具调用<br>• Agent 调用工具产生的费用，当前支持 `web_search`（实时联网搜索，返回网页标题、摘要与链接）与 `web_fetch`（网页内容抓取，返回正文 Markdown 或提炼文本）。<br>• 按 Agent 实际调用次数计费，按小时出账。<br>• * web_search：0.02 元/次<br>• \ |
| tables › 第 19 项 › rows › 第 7 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * web_fetch：限时免费 |
| tables › 第 19 项 › rows › 第 8 项 | 新增 | 未记录 | • ^^<br>• Seedance Managed Agent 调用搜索和视频合成工具产生的费用。<br>• 按 Agent 实际调用次数计费，按小时出账。<br>• * `general_search`：0.02 元/次<br>• \ |
| tables › 第 19 项 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * `visual_search`：0.02 元/次<br>• \ |
| tables › 第 19 项 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• * `compose_video`：限时免费 |
| tables › 第 20 项 › headers | 新增 | 未记录 | • 空字符串<br>• 元/K 次<br>• 空字符串 |
| tables › 第 20 项 › heading | 新增 | 未记录 | 联网内容插件 |
| tables › 第 20 项 › rows › 第 1 项 | 新增 | 未记录 | • 联网资源<br>• 4<br>• 实时搜索互联网公开域内容，每月提供 20K 次免费额度。 |
| tables › 第 20 项 › rows › 第 2 项 | 新增 | 未记录 | • 头条资源<br>• 6<br>• 实时搜索今日头条图文内容，并提供内容详情信息供展示交互卡片。 |
| tables › 第 20 项 › rows › 第 3 项 | 新增 | 未记录 | • 抖音资源<br>• 6<br>• 实时搜索抖音百科内容，并提供内容详情信息供展示交互卡片。 |
| tables › 第 20 项 › rows › 第 4 项 | 新增 | 未记录 | • 墨迹天气<br>• 6<br>• 实时搜索墨迹天气内容资源。 |
| tables › 第 21 项 › headers | 新增 | 未记录 | • 空字符串<br>• 元/次<br>• 空字符串 |
| tables › 第 21 项 › heading | 新增 | 未记录 | 豆包助手 |
| tables › 第 21 项 › rows › 第 1 项 | 新增 | 未记录 | • 日常沟通<br>• 0.1<br>• 全能助手，自然交流，多轮对话，高情商人格化聊天。 |
| tables › 第 21 项 › rows › 第 2 项 | 新增 | 未记录 | • 深度沟通<br>• 0.2<br>• 深度理解，精准解析，先思考再回答，复杂问题尽在掌握。 |
| tables › 第 21 项 › rows › 第 3 项 | 新增 | 未记录 | • 联网搜索<br>• 0.2<br>• 全网搜索，信源丰富，无需费力找资料，一键搜索实时资讯。 |
| tables › 第 21 项 › rows › 第 4 项 | 新增 | 未记录 | • 边想边搜<br>• 0.5<br>• 逻辑缜密，深度洞察，遇难题问豆包，想得更深，答得更准。 |
| tables › 第 22 项 › headers | 新增 | 未记录 | • 服务项<br>• 价格 |
| tables › 第 22 项 › heading | 新增 | 未记录 | 知识库 |
| tables › 第 22 项 › rows › 第 1 项 | 新增 | 未记录 | • 计算资源-知识库【旗舰版】<br>• 0.45 元/CU/小时 |
| tables › 第 22 项 › rows › 第 2 项 | 新增 | 未记录 | • 离线存储资源-知识库【旗舰版】<br>• 0.0015 元/GB/小时 |
| tables › 第 22 项 › rows › 第 3 项 | 新增 | 未记录 | • 标准计算资源-知识库【标准版】<br>• 0.0416 元/知识库/小时 |
| tables › 第 22 项 › rows › 第 4 项 | 新增 | 未记录 | • 文本向量模型-知识库【通用】<br>• 0.5 元/M token |
| tables › 第 22 项 › rows › 第 5 项 | 新增 | 未记录 | • 文本向量模型（多功能版）-知识库【通用】<br>• 0.5 元/M token |
| tables › 第 22 项 › rows › 第 6 项 | 新增 | 未记录 | • 文本向量模型（Doubao-embedding）-知识库【通用】<br>• 0.5 元/M token |
| tables › 第 22 项 › rows › 第 7 项 | 新增 | 未记录 | • 文本向量模型（Doubao-embedding-large）-知识库【通用】<br>• 0.7 元/M token |
| tables › 第 22 项 › rows › 第 8 项 | 新增 | 未记录 | • 多模态向量模型（Doubao-embedding-vision-text）-知识库【通用】<br>• 0.7 元/M token |
| tables › 第 22 项 › rows › 第 9 项 | 新增 | 未记录 | • 多模态向量模型（Doubao-embedding-vision-image）-知识库【通用】<br>• 1.8 元/M token |
| tables › 第 22 项 › rows › 第 10 项 | 新增 | 未记录 | • 重排模型-知识库【通用】<br>• 0.5 元/M token |
| tables › 第 23 项 › headers | 新增 | 未记录 | • 套餐类型<br>• 订阅时长<br>• 价格 |
| tables › 第 23 项 › heading | 新增 | 未记录 | Coding Plan 个人版 |
| tables › 第 23 项 › rows › 第 1 项 | 新增 | 未记录 | • Lite 套餐<br>• 1 个月<br>• 40 元/月 |
| tables › 第 23 项 › rows › 第 2 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 23 项 › rows › 第 3 项 | 新增 | 未记录 | • 空字符串<br>• 3 个月<br>• 120 元/季 |
| tables › 第 23 项 › rows › 第 4 项 | 新增 | 未记录 | • Pro 套餐<br>• 1 个月<br>• 200 元/月 |
| tables › 第 23 项 › rows › 第 5 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 第 23 项 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 3 个月<br>• 600 元/季 |
| tables › 第 24 项 › headers | 新增 | 未记录 | • 套餐类型<br>• 价格 |
| tables › 第 24 项 › heading | 新增 | 未记录 | Agent Plan 个人版 |
| tables › 第 24 项 › rows › 第 1 项 | 新增 | 未记录 | • Small 套餐<br>• 40 元/月 |
| tables › 第 24 项 › rows › 第 2 项 | 新增 | 未记录 | • Medium 套餐<br>• 200 元/月 |
| tables › 第 24 项 › rows › 第 3 项 | 新增 | 未记录 | • Large 套餐<br>• 500 元/月 |
| tables › 第 24 项 › rows › 第 4 项 | 新增 | 未记录 | • Max 套餐<br>• 1000 元/月 |
| title | 新增 | 未记录 | 模型价格 |

#### 来源 / volcengine-responses-api-migration

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • &#124;    base_url="https://ark.cn-beijing.volces.com/api/v3",  &#124;    base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \<br>• &#124;    base_url="https://ark.cn-beijing.volces.com/api/v3",     &#124;    base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \<br>• &#124;client = Ark( &#124;    base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \<br>• &#124;    base_url='https://ark.cn-beijing.volces.com/api/v3', &#124;    api_key=os.getenv('ARK_API_KEY'), &#124; \<br>• base_url='https://ark.cn-beijing.volces.com/api/v3', |
| capability mentions | 新增 | 未记录 | 列表（31 项）<details><summary>展开完整内容</summary><ul><li>Responses API 是火山方舟最新推出的 API 接口，原生支持高效的上下文管理，支持更简洁的输入输出格式，并且工具调用方式也更加便捷，不仅延续了 Chat API 的易用性，还结合了更强的智能代理能力。</li><li>随着大模型技术不断升级，Responses API 为开发各类面向实际行动的应用提供了更灵活的基础，并且支持工具调用多种扩展能力，非常适合搭建智能助手、自动化工具等场景。</li><li>* 便捷的工具调用：支持多种工具调用方式，如内置工具联网搜索、图像处理、私域知识库搜索、云部署 MCP 等，提升开发和集成效率。</li><li>&#124;视觉理解 &#124;&#124;● &#124;● &#124;</li><li>&#124;结构化输出 &#124;&#124;○（beta 阶段） &#124;○（beta 阶段） &#124;</li><li>&#124;工具调用 &#124;函数调用 Function Calling &#124;● &#124;● &#124;</li><li>&#124; &#124;图像处理 Image Process &#124;\- &#124;● &#124;</li><li>&gt; * 不支持精调后模型的在线推理。</li><li>&gt; * 不支持在线推理服务的模型版本切换。</li><li>&#124;                "reasoning_content": "\nGot it, let's see. The user just said \"Hello.\" I need to respond in a friendly way. Since the system prompt mentions I'm an AI assistant who can answer questions, chat, and provide information, I should keep it open-ended to encourage them to share what they need help with. Maybe something like \"Hello! How can I assist you today? Whether you have a question, want to chat about something, or need help with a task, feel free to let me know.\" That sounds</li><li>&#124;                "role": "assistant" &#124;            "type": "reasoning", &#124; \</li><li>&#124;            "reasoning_tokens": 114 &#124;            ], &#124; \</li><li>&#124; &#124;            "reasoning_tokens": 82 &#124; \</li><li>### 更新结构化输出定义</li><li>定义结构化输出的方式：</li><li>* Chat API：**response_format**，具体使用参见 [结构化输出(beta)](/docs/structured-output-beta)。</li><li>* Responses API：**text.format**，具体使用参见 [结构化输出(beta)](/docs/responses-api-structured-output)。</li><li>其中，`&lt;YOUR_ENDPOINT_ID&gt;` 请替换为您的推理接入点 ID。</li><li>### 使用工具调用</li><li>Chat API 当前不支持使用方舟大模型内置工具（联网搜索、图像处理、私域知识库搜索）、云部署 MCP 等能力，可以通过 Responses API 使用，具体教程参见 [联网搜索工具](/docs/web-search)、[图像处理 Image Process](/docs/image-process)、[Knowledge Search（私域知识库搜索工具）](/docs/knowledge-search)、[云部署 MCP / Remote MCP](/docs/mcp-remote-mcp)。</li><li>通过 Web Search 工具可以获取实时公开网络信息（如新闻、商品、天气等），解决数据时效性、知识盲区、信息同步等核心问题，并且无需自行开发搜索引擎或维护数据资源。</li><li>**选项：图像处理**</li><li>Image Process 图像处理工具支持通过 Responses API 调用对输入图片执行画点、画线、旋转、缩放、框选/裁剪关键区域等基础操作，适用于需模型通过视觉处理提升图片理解的场景（如图文内容分析、物体定位标注、多轮视觉推理等）。工具通过模型自动判断图像处理逻辑，支持与自定义 Function 混合使用，且可处理多轮视觉输入（上一轮输出图片作为下一轮输入）。</li><li># Initialize the client and configure the API address and tool call headers.</li><li>default_headers={"ark-beta-image-process": "true"}</li><li># Initiate an image processing request.</li><li>"type": "image_process",</li><li>"type": "input_image",</li><li>"image_url": "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/image_process_1.jpg"  # Enter the image URL.</li><li>"text": "应用实验室里有类似实时视频理解的agent demo么？"</li><li>当前新模型会在 Chat API 和 Responses API 上同步适配，无需担心后续的维护问题。建议根据需求逐步采用 Responses API，可以先在工具调用及缓存等部分业务场景中使用，待使用稳定后再全面替换 Chat API，以实现平滑过渡。</li></ul></details> |
| excerpt | 新增 | 未记录 | # 迁移至 Responses API<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>Responses API 是火山方舟最新推出的 API 接口，原生支持高效的上下文管理，支持更简洁的输入输出格式，并且工具调用方式也更加便捷，不仅延续了 Chat API 的易用性，还结合了更强的智能代理能力。<br>随着大模型技术不断升级，Responses API 为开发各类面向实际行动的应用提供了更灵活的基础，并且支持工具调用多种扩展能力，非常适合搭建智能助手、自动化工具等场景。<br>&lt;span id="24944445"&gt;&lt;/span&gt;<br>## Responses API 核心优势<br>与 Chat API 相比，Responses API 在能力上具备多方面优势。<br>* 简洁的输入输出格式：输入为字符串或数组格式，输出为包含自身 ID 的 Response 对象且默认会被存储。<br>* 高效的上下文管理：默认开启存储功能，在多轮对话模式下能够自动管理上下文，避免了手动维护上下文的繁琐过程，提升智能交互体验。<br>* 低成本的上下文缓存：通过缓存常用上下文信息，减少每次请求重复处理加载开销，降低成本。<br>* 便捷的工具调用：支持多种工具调用方式，如内置工具联网搜索、图像处理、私域知识库搜索、云部署 MCP 等，提升开发和集成效率。<br>* 良好的扩展性：未来将陆续支持更多内置工具，为开发者提供更丰富、更灵活的智能应用开发能力。<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;能力 &#124;&#124;Chat API &#124;Responses API &#124;<br>&#124;---&#124;---&#124;---&#124;---&#124;<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;文本生成 &#124;&#124;● &#124;● &#124;<br>&#124;视觉理解 &#124;&#124;● &#124;● &#124;<br>&#124;结构化输出 &#124;&#124;○（beta 阶段） &#124;○（beta 阶段） &#124;<br>&#124;工具调用 &#124;函数调用 Function Calling &#124;● &#124;● &#124;<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124; &#124; &#124; &#124; \<br>&#124; &#124;联网搜索 Web Search &#124;\- &#124;● &#124;<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124; &#124; &#124; &#124; \<br>&#124; &#124;图像处理 Image Process &#124;\- &#124;● &#124;<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124; &#124; &#124; &#124; \<br>&#124; &#124;私域知识库搜索 Knowledge Search &#124;\- &#124;● &#124;<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;^^&#124; &#124; &#124; &#124; \<br>&#124; &#124;云部署 MCP &#124;\- &#124;● &#124;<br>&#124; &#124; &#124; &#124; &#124;<br>&#124;上下文缓存 &#124;&#124;\- &#124;● &#124; \<br>&#124; &#124; &#124; &#124; &#124; \<br>&#124; &#124; &#124; &#124;&gt; 250615之后的模型版本支持 &#124;<br>&gt; **说明**<br>&gt;<br>&gt; Responses API 不支持的场景如下：<br>&gt; * 不支持精调后模型的在线推理。<br>&gt;<br>&gt; * 不支持智能模型路由。<br>&gt; * 不支持在线推理服务的模型版本切换。<br>&lt;span id="28dfc4e3"&gt;&lt;/span&gt;<br>## 支持模型<br>250615及之后版本的大语言模型，如无特殊说明，默认支持 Responses API，方舟平台大语言模型列表，请参见：[文本生成能力](/docs/model-list#text-and-code)。<br>&lt;span id="fd5fe98e"&gt;&lt;/span&gt;<br>## 基础差异<br>Chat API (`/chat/completions`) 与 Responses API (`/responses`) 输入和输出格式略有不同。<br>* 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](/docs/responses-api-text-generation#6855e23d)。<br>* 输出：Chat API 返回 message，而 Responses API 返回一个包含自身 ID 的 response 对象。<br>通过以下示例快速体验两个 API 使用上的差异。<br>&#124;Chat API &#124;Responses API &#124;<br>&#124;---&#124;---&#124;<br>&#124;输入示例 &#124;输入示例 &#124; \<br>&#124; &#124; &#124; \<br>&#124;```Python &#124;```Python &#124; \<br>&#124;import os &#124;import os &#124; \<br>&#124;from arkruntime import Ark  &#124;from arkruntime import Ark &#124; \<br>&#124; &#124; &#124; \<br>&#124;client = Ark( &#124;client = Ark( &#124; \<br>&#124;    base_url="https://ark.cn-beijing.volces.com/api/v3",  &#124;    base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \<br>&#124;    api_key=os.getenv('ARK_API_KEY'),  &#124;    api_key=os.getenv('ARK_API_KEY'), &#124; \<br>&#124;) &#124;) &#124; \<br>&#124; &#124; &#124; \<br>&#124;completion = client.chat.completions.create( &#124;response = client.responses.create( &#124; \<br>&#124;    model = "doubao-seed-2-1-pro-260915", &#124;    model="doubao-seed-2-1-pro-260915", &#124; \<br>&#124;    messages=[ &#124;    input="Hello.", &#124; \<br>&#124;        {"role": "user", "content": "Hello."}, &#124;) &#124; \<br>&#124;    ], &#124; &#124; \<br>&#124;) &#124;print(response) &#124; \<br>&#124;print(completion) &#124;``` &#124; \<br>&#124;``` &#124; &#124;<br>&#124;输出示例 &#124;输出示例 &#124; \<br>&#124; &#124; &#124; \<br>&#124;```JSON &#124;```JSON &#124; \<br>&#124;{ &#124;{ &#124; \<br>&#124;    "choices": [ &#124;    "created_at": 1765193461, &#124; \<br>&#124;        { &#124;    "id": "resp_0217651934613099e1bacc68b98f823c2af95ea68bff0aec36f83", &#124; \<br>&#124;            "finish_reason": "stop", &#124;    "max_output_tokens": 32768, &#124; \<br>&#124;            "index": 0, &#124;    "model": "doubao-seed-2-1-pro-260915", &#124; \<br>&#124;            "logprobs": null, &#124;    "object": "response", &#124; \<br>&#124;            "message": { &#124;    "output": [ &#124; \<br>&#124;                "content": "Hello! How can I assist you today? Whether you have a question you'd like answered, want to chat about something that's on your mind, or need help with a specific task, feel free to share—I'm here to help. 😊", &#124;        { &#124; \<br>&#124;                "reasoning_content": "\nGot it, let's see. The user just said \"Hello.\" I need to respond in a friendly way. Since the system prompt mentions I'm an AI assistant who can answer questions, chat, and provide information, I should keep it open-ended to encourage them to share what they need help with. Maybe something like \"Hello! How can I assist you today? Whether you have a question, want to chat about something, or need help with a task, feel free to let me know.\" That sounds natural and covers the points from the system prompt.", &#124;            "id": "rs_02176519346192100000000000000000000ffffac15322033925d", &#124; \<br>&#124;                "role": "assistant" &#124;            "type": "reasoning", &#124; \<br>&#124;            } &#124;            "summary": [ &#124; \<br>&#124;        } &#124;                { &#124; \<br>&#124;    ], &#124;                    "type": "summary_text", &#124; \<br>&#124;    "created": 1765193367, &#124;                    "text": "\nGot it, let's see. The user said \"hello.\" First, I need to respond in a friendly way. Since the system prompt mentions being a helpful assistant, I should greet back and maybe invite them to ask whatever they need help with. Let me make it natural. Like, \"Hello! How can I assist you today?\" That's simple and open-ended. Yeah, that works." &#124; \<br>&#124;    "id": "0217651933631536335e3dfd75940b9979797202ce7ea2a894823", &#124;                } &#124; \<br>&#124;    "model": "doubao-seed-2-1-pro-260915", &#124;            ], &#124; \<br>&#124;    "service_tier": "default", &#124;            "status": "completed" &#124; \<br>&#124;    "object": "chat.completion", &#124;        }, &#124; \<br>&#124;    "usage": { &#124;        { &#124; \<br>&#124;        "completion_tokens": 164, &#124;            "type": "message", &#124; \<br>&#124;        "prompt_tokens": 35, &#124;            "role": "assistant", &#124; \<br>&#124;        "total_tokens": 199, &#124;            "content": [ &#124; \<br>&#124;        "prompt_tokens_details": { &#124;                { &#124; \<br>&#124;            "cached_tokens": 0 &#124;                    "type": "output_text", &#124; \ |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • Chat API 当前不支持使用方舟大模型内置工具（联网搜索、图像处理、私域知识库搜索）、云部署 MCP 等能力，可以通过 Responses API 使用，具体教程参见 [联网搜索工具](/docs/web-search)、[图像处理 Image Process](/docs/image-process)、[Knowledge Search（私域知识库搜索工具）](/docs/knowledge-search)、[云部署 MCP / Remote MCP](/docs/mcp-remote-mcp)。<br>• "image_url": "https://arkdocs.tos-cn-beijing.volces.com/images/advanced-usage/image_process_1.jpg"  # Enter the image URL. |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-responses-api-migration |
| source ref | 新增 | 未记录 | volcengine-responses-api-migration |
| structured records › 第 1 项 › api evidence | 新增 | 未记录 | # 迁移至 Responses API |
| structured records › 第 2 项 › api evidence | 新增 | 未记录 | Responses API 是火山方舟最新推出的 API 接口，原生支持高效的上下文管理，支持更简洁的输入输出格式，并且工具调用方式也更加便捷，不仅延续了 Chat API 的易用性，还结合了更强的智能代理能力。 |
| structured records › 第 3 项 › api evidence | 新增 | 未记录 | 随着大模型技术不断升级，Responses API 为开发各类面向实际行动的应用提供了更灵活的基础，并且支持工具调用多种扩展能力，非常适合搭建智能助手、自动化工具等场景。 |
| structured records › 第 4 项 › api evidence | 新增 | 未记录 | ## Responses API 核心优势 |
| structured records › 第 5 项 › api evidence | 新增 | 未记录 | 与 Chat API 相比，Responses API 在能力上具备多方面优势。 |
| structured records › 第 6 项 › api evidence | 新增 | 未记录 | &#124;能力 &#124;&#124;Chat API &#124;Responses API &#124; |
| structured records › 第 7 项 › api evidence | 新增 | 未记录 | &gt; Responses API 不支持的场景如下： |
| structured records › 第 8 项 › api evidence | 新增 | 未记录 | 250615及之后版本的大语言模型，如无特殊说明，默认支持 Responses API，方舟平台大语言模型列表，请参见：[文本生成能力](/docs/model-list#text-and-code)。 |
| structured records › 第 9 项 › api evidence | 新增 | 未记录 | Chat API (`/chat/completions`) 与 Responses API (`/responses`) 输入和输出格式略有不同。 |
| structured records › 第 10 项 › api evidence | 新增 | 未记录 | * 输入：Chat API 需要传入一个消息（messages）数组，而 Responses API 则接受字符串或数组格式的输入。同时，在 Responses API 中，支持使用 **instructions** 字段在特定轮次中补充系统提示词，使用方式请参见 [补充系统提示词](/docs/responses-api-text-generation#6855e23d)。 |
| structured records › 第 11 项 › api evidence | 新增 | 未记录 | * 输出：Chat API 返回 message，而 Responses API 返回一个包含自身 ID 的 response 对象。 |
| structured records › 第 12 项 › api evidence | 新增 | 未记录 | &#124;Chat API &#124;Responses API &#124; |
| structured records › 第 13 项 › api evidence | 新增 | 未记录 | &#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \ |
| structured records › 第 14 项 › api evidence | 新增 | 未记录 | 在多轮对话场景中，使用 Responses API 能够更高效的管理上下文，避免了手动维护上下文的繁琐过程。 |
| structured records › 第 15 项 › api evidence | 新增 | 未记录 | * Responses API 默认开启存储功能，方便进行上下文管理，通过 **previous_response_id** 引入对应请求的输入和回复，实现智能交互体验。具体使用参见 [上下文管理](/docs/responses-api-text-generation#6d3df616)。 |
| structured records › 第 16 项 › api evidence | 新增 | 未记录 | &#124;Chat API &#124;Responses API &#124; |
| structured records › 第 17 项 › api evidence | 新增 | 未记录 | &#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \ |
| structured records › 第 18 项 › api evidence | 新增 | 未记录 | * Responses API：**text.format**，具体使用参见 [结构化输出(beta)](/docs/responses-api-structured-output)。 |
| structured records › 第 19 项 › api evidence | 新增 | 未记录 | &#124;Chat API &#124;Responses API &#124; |
| structured records › 第 20 项 › api evidence | 新增 | 未记录 | &#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \ |
| structured records › 第 21 项 › api evidence | 新增 | 未记录 | * Responses API：通过参数 **max_output_tokens** 控制模型最大输出长度，具体教程参见 [设置最大输出长度](/docs/responses-api-deep-thinking#1460ba95)。 |
| structured records › 第 22 项 › api evidence | 新增 | 未记录 | &#124;Chat API &#124;Responses API &#124; |
| structured records › 第 23 项 › api evidence | 新增 | 未记录 | &#124; base_url="https://ark.cn-beijing.volces.com/api/v3", &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \ |
| structured records › 第 24 项 › api evidence | 新增 | 未记录 | Context API 支持上下文缓存能力，而 Responses API 在缓存操控方面更加灵活，支持进行 ID 粒度的使用及变更。关于两种使用方式，参见 [上下文缓存](/docs/context-cache)。 |
| structured records › 第 25 项 › api evidence | 新增 | 未记录 | &#124;Context API &#124;Responses API &#124; |
| structured records › 第 26 项 › api evidence | 新增 | 未记录 | &#124;client = Ark( &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; \ |
| structured records › 第 27 项 › api evidence | 新增 | 未记录 | &#124; base_url='https://ark.cn-beijing.volces.com/api/v3', &#124; api_key=os.getenv('ARK_API_KEY'), &#124; \ |
| structured records › 第 28 项 › api evidence | 新增 | 未记录 | Responses API 和 Chat API 在定义 function 函数方面有细微区别，具体使用教程参见 [Function Calling（函数调用）](/docs/function-calling)。 |
| structured records › 第 29 项 › api evidence | 新增 | 未记录 | &#124;Chat API &#124;Responses API &#124; |
| structured records › 第 30 项 › api evidence | 新增 | 未记录 | Chat API 当前不支持使用方舟大模型内置工具（联网搜索、图像处理、私域知识库搜索）、云部署 MCP 等能力，可以通过 Responses API 使用，具体教程参见 [联网搜索工具](/docs/web-search)、[图像处理 Image Process](/docs/image-process)、[Knowledge Search（私域知识库搜索工具）](/docs/knowledge-search)、[云部署 MCP / Remote MCP](/docs/mcp-remote-mcp)。 |
| structured records › 第 31 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 32 项 › api evidence | 新增 | 未记录 | "type": "web_search", |
| structured records › 第 33 项 › api evidence | 新增 | 未记录 | Image Process 图像处理工具支持通过 Responses API 调用对输入图片执行画点、画线、旋转、缩放、框选/裁剪关键区域等基础操作，适用于需模型通过视觉处理提升图片理解的场景（如图文内容分析、物体定位标注、多轮视觉推理等）。工具通过模型自动判断图像处理逻辑，支持与自定义 Function 混合使用，且可处理多轮视觉输入（上一轮输出图片作为下一轮输入）。 |
| structured records › 第 34 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 35 项 › api evidence | 新增 | 未记录 | 私域知识库搜索工具 Knowledge Search 支持通过 Responses API 调用直接获取企业私域知识库中的信息（如内部文档、产品手册、行业资料等），适用于需基于企业专属数据解答问题的场景（如内部培训问答、产品功能咨询、行业方案查询等）。工具通过模型自动判断是否需要调用私域知识库，支持与自定义 Function、MCP 等工具混合使用，目前仅支持旗舰版知识库。 |
| structured records › 第 36 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 37 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 38 项 › api evidence | 新增 | 未记录 | 当前新模型会在 Chat API 和 Responses API 上同步适配，无需担心后续的维护问题。建议根据需求逐步采用 Responses API，可以先在工具调用及缓存等部分业务场景中使用，待使用稳定后再全面替换 Chat API，以实现平滑过渡。 |
| tables › 记录 Responses API 核心优势 › headers | 新增 | 未记录 | • 能力<br>• 空字符串<br>• Chat API<br>• Responses API |
| tables › 记录 Responses API 核心优势 › heading | 新增 | 未记录 | Responses API 核心优势 |
| tables › 记录 Responses API 核心优势 › rows › 第 1 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 Responses API 核心优势 › rows › 第 2 项 | 新增 | 未记录 | • 文本生成<br>• 空字符串<br>• ●<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 3 项 | 新增 | 未记录 | • 视觉理解<br>• 空字符串<br>• ●<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 4 项 | 新增 | 未记录 | • 结构化输出<br>• 空字符串<br>• ○（beta 阶段）<br>• ○（beta 阶段） |
| tables › 记录 Responses API 核心优势 › rows › 第 5 项 | 新增 | 未记录 | • 工具调用<br>• 函数调用 Function Calling<br>• ●<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 Responses API 核心优势 › rows › 第 7 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 Responses API 核心优势 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• 联网搜索 Web Search<br>• \-<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 Responses API 核心优势 › rows › 第 10 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 Responses API 核心优势 › rows › 第 11 项 | 新增 | 未记录 | • 空字符串<br>• 图像处理 Image Process<br>• \-<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 12 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 Responses API 核心优势 › rows › 第 13 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 Responses API 核心优势 › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• 私域知识库搜索 Knowledge Search<br>• \-<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 Responses API 核心优势 › rows › 第 16 项 | 新增 | 未记录 | • ^^<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 Responses API 核心优势 › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• 云部署 MCP<br>• \-<br>• ● |
| tables › 记录 Responses API 核心优势 › rows › 第 18 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串 |
| tables › 记录 Responses API 核心优势 › rows › 第 19 项 | 新增 | 未记录 | • 上下文缓存<br>• 空字符串<br>• \-<br>• ●<br>• \ |
| tables › 记录 Responses API 核心优势 › rows › 第 20 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 Responses API 核心优势 › rows › 第 21 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• 空字符串<br>• &gt; 250615之后的模型版本支持 |
| tables › 记录 使用上下文缓存能力 › headers | 新增 | 未记录 | • Context API<br>• Responses API |
| tables › 记录 使用上下文缓存能力 › heading | 新增 | 未记录 | 使用上下文缓存能力 |
| tables › 记录 使用上下文缓存能力 › rows › 第 1 项 | 新增 | 未记录 | • ```Python<br>• ```Python<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 2 项 | 新增 | 未记录 | • import datetime<br>• import os<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 3 项 | 新增 | 未记录 | • import os<br>• from arkruntime import Ark<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 4 项 | 新增 | 未记录 | • from arkruntime import Ark<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• client = Ark(<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 6 项 | 新增 | 未记录 | • client = Ark(<br>• base_url='https://ark.cn-beijing.volces.com/api/v3',<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 7 项 | 新增 | 未记录 | • base_url='https://ark.cn-beijing.volces.com/api/v3',<br>• api_key=os.getenv('ARK_API_KEY'),<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 8 项 | 新增 | 未记录 | • api_key=os.environ.get("ARK_API_KEY"),<br>• )<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 9 项 | 新增 | 未记录 | • )<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 10 项 | 新增 | 未记录 | • 空字符串<br>• response = client.responses.create(<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 11 项 | 新增 | 未记录 | • response = client.context.create(<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 12 项 | 新增 | 未记录 | • model=" ",<br>• input=[<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 13 项 | 新增 | 未记录 | • mode="session",<br>• {"role": "system", "content": "你是李雷"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 14 项 | 新增 | 未记录 | • messages=[<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 15 项 | 新增 | 未记录 | • {"role": "system", "content": "你是李雷"},<br>• ],<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 16 项 | 新增 | 未记录 | • 空字符串<br>• caching={"type": "enabled"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 17 项 | 新增 | 未记录 | • ],<br>• thinking={"type": "disabled"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 18 项 | 新增 | 未记录 | • ttl=datetime.timedelta(minutes=60),<br>• )<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 19 项 | 新增 | 未记录 | • )<br>• print(response.output[0].content[0].text)<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 20 项 | 新增 | 未记录 | • print(response)<br>• print("----- chat round 1 -----")<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 21 项 | 新增 | 未记录 | • 空字符串<br>• first_response = client.responses.create(<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 22 项 | 新增 | 未记录 | • print("----- chat round 1 -----")<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 23 项 | 新增 | 未记录 | • first_response = client.context.completions.create(<br>• previous_response_id=response.id,<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 24 项 | 新增 | 未记录 | • context_id=response.id,<br>• input=[{"role": "user", "content": "我是方方"}],<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 25 项 | 新增 | 未记录 | • model=" ",<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 26 项 | 新增 | 未记录 | • messages=[<br>• caching={"type": "enabled"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 27 项 | 新增 | 未记录 | • {"role": "user", "content": "我是方方"},<br>• thinking={"type": "disabled"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 28 项 | 新增 | 未记录 | • 空字符串<br>• )<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 29 项 | 新增 | 未记录 | • ]<br>• print(first_response.output[0].content[0].text)<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 30 项 | 新增 | 未记录 | • )<br>• print("----- chat round 2 -----")<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 31 项 | 新增 | 未记录 | • print(first_response.choices[0].message.content)<br>• second_response = client.responses.create(<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 32 项 | 新增 | 未记录 | • 空字符串<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 33 项 | 新增 | 未记录 | • print("----- chat round 2 -----")<br>• previous_response_id=first_response.id,<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 34 项 | 新增 | 未记录 | • second_response = client.context.completions.create(<br>• input=[{"role": "user", "content": "你是谁，我是谁？"}],<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 35 项 | 新增 | 未记录 | • context_id=response.id,<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 36 项 | 新增 | 未记录 | • model=" ",<br>• caching={"type": "enabled"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 37 项 | 新增 | 未记录 | • messages=[<br>• thinking={"type": "disabled"},<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 38 项 | 新增 | 未记录 | • {"role": "user", "content": "你是谁，我是谁？"},<br>• )<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 39 项 | 新增 | 未记录 | • 空字符串<br>• print(second_response.output[0].content[0].text)<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 40 项 | 新增 | 未记录 | • ]<br>• ```<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 41 项 | 新增 | 未记录 | • )<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 42 项 | 新增 | 未记录 | • print(second_response.choices[0].message.content)<br>• 空字符串<br>• \ |
| tables › 记录 使用上下文缓存能力 › rows › 第 43 项 | 新增 | 未记录 | • ```<br>• 空字符串 |
| tables › 记录 基础差异 › headers | 新增 | 未记录 | • Chat API<br>• Responses API |
| tables › 记录 基础差异 › heading | 新增 | 未记录 | 基础差异 |
| tables › 记录 基础差异 › rows › 第 1 项 | 新增 | 未记录 | • 输入示例<br>• 输入示例<br>• \ |
| tables › 记录 基础差异 › rows › 第 2 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 基础差异 › rows › 第 3 项 | 新增 | 未记录 | • ```Python<br>• ```Python<br>• \ |
| tables › 记录 基础差异 › rows › 第 4 项 | 新增 | 未记录 | • import os<br>• import os<br>• \ |
| tables › 记录 基础差异 › rows › 第 5 项 | 新增 | 未记录 | • from arkruntime import Ark<br>• from arkruntime import Ark<br>• \ |
| tables › 记录 基础差异 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 基础差异 › rows › 第 7 项 | 新增 | 未记录 | • client = Ark(<br>• client = Ark(<br>• \ |
| tables › 记录 基础差异 › rows › 第 8 项 | 新增 | 未记录 | • base_url="https://ark.cn-beijing.volces.com/api/v3",<br>• base_url='https://ark.cn-beijing.volces.com/api/v3',<br>• \ |
| tables › 记录 基础差异 › rows › 第 9 项 | 新增 | 未记录 | • api_key=os.getenv('ARK_API_KEY'),<br>• api_key=os.getenv('ARK_API_KEY'),<br>• \ |
| tables › 记录 基础差异 › rows › 第 10 项 | 新增 | 未记录 | • )<br>• )<br>• \ |
| tables › 记录 基础差异 › rows › 第 11 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 基础差异 › rows › 第 12 项 | 新增 | 未记录 | • completion = client.chat.completions.create(<br>• response = client.responses.create(<br>• \ |
| tables › 记录 基础差异 › rows › 第 13 项 | 新增 | 未记录 | • model = "doubao-seed-2-1-pro-260915",<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 基础差异 › rows › 第 14 项 | 新增 | 未记录 | • messages=[<br>• input="Hello.",<br>• \ |
| tables › 记录 基础差异 › rows › 第 15 项 | 新增 | 未记录 | • {"role": "user", "content": "Hello."},<br>• )<br>• \ |
| tables › 记录 基础差异 › rows › 第 16 项 | 新增 | 未记录 | • ],<br>• 空字符串<br>• \ |
| tables › 记录 基础差异 › rows › 第 17 项 | 新增 | 未记录 | • )<br>• print(response)<br>• \ |
| tables › 记录 基础差异 › rows › 第 18 项 | 新增 | 未记录 | • print(completion)<br>• ```<br>• \ |
| tables › 记录 基础差异 › rows › 第 19 项 | 新增 | 未记录 | • ```<br>• 空字符串 |
| tables › 记录 基础差异 › rows › 第 20 项 | 新增 | 未记录 | • 输出示例<br>• 输出示例<br>• \ |
| tables › 记录 基础差异 › rows › 第 21 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 基础差异 › rows › 第 22 项 | 新增 | 未记录 | • ```JSON<br>• ```JSON<br>• \ |
| tables › 记录 基础差异 › rows › 第 23 项 | 新增 | 未记录 | • {<br>• {<br>• \ |
| tables › 记录 基础差异 › rows › 第 24 项 | 新增 | 未记录 | • "choices": [<br>• "created_at": 1765193461,<br>• \ |
| tables › 记录 基础差异 › rows › 第 25 项 | 新增 | 未记录 | • {<br>• "id": "resp_0217651934613099e1bacc68b98f823c2af95ea68bff0aec36f83",<br>• \ |
| tables › 记录 基础差异 › rows › 第 26 项 | 新增 | 未记录 | • "finish_reason": "stop",<br>• "max_output_tokens": 32768,<br>• \ |
| tables › 记录 基础差异 › rows › 第 27 项 | 新增 | 未记录 | • "index": 0,<br>• "model": "doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 基础差异 › rows › 第 28 项 | 新增 | 未记录 | • "logprobs": null,<br>• "object": "response",<br>• \ |
| tables › 记录 基础差异 › rows › 第 29 项 | 新增 | 未记录 | • "message": {<br>• "output": [<br>• \ |
| tables › 记录 基础差异 › rows › 第 30 项 | 新增 | 未记录 | • "content": "Hello! How can I assist you today? Whether you have a question you'd like answered, want to chat about something that's on your mind, or need help with a specific task, feel free to share—I'm here to help. 😊",<br>• {<br>• \ |
| tables › 记录 基础差异 › rows › 第 31 项 | 新增 | 未记录 | • "reasoning_content": "\nGot it, let's see. The user just said \"Hello.\" I need to respond in a friendly way. Since the system prompt mentions I'm an AI assistant who can answer questions, chat, and provide information, I should keep it open-ended to encourage them to share what they need help with. Maybe something like \"Hello! How can I assist you today? Whether you have a question, want to chat about something, or need help with a task, feel free to let me know.\" That sounds natural and covers the points from the system prompt.",<br>• "id": "rs_02176519346192100000000000000000000ffffac15322033925d",<br>• \ |
| tables › 记录 基础差异 › rows › 第 32 项 | 新增 | 未记录 | • "role": "assistant"<br>• "type": "reasoning",<br>• \ |
| tables › 记录 基础差异 › rows › 第 33 项 | 新增 | 未记录 | • }<br>• "summary": [<br>• \ |
| tables › 记录 基础差异 › rows › 第 34 项 | 新增 | 未记录 | • }<br>• {<br>• \ |
| tables › 记录 基础差异 › rows › 第 35 项 | 新增 | 未记录 | • ],<br>• "type": "summary_text",<br>• \ |
| tables › 记录 基础差异 › rows › 第 36 项 | 新增 | 未记录 | • "created": 1765193367,<br>• "text": "\nGot it, let's see. The user said \"hello.\" First, I need to respond in a friendly way. Since the system prompt mentions being a helpful assistant, I should greet back and maybe invite them to ask whatever they need help with. Let me make it natural. Like, \"Hello! How can I assist you today?\" That's simple and open-ended. Yeah, that works."<br>• \ |
| tables › 记录 基础差异 › rows › 第 37 项 | 新增 | 未记录 | • "id": "0217651933631536335e3dfd75940b9979797202ce7ea2a894823",<br>• }<br>• \ |
| tables › 记录 基础差异 › rows › 第 38 项 | 新增 | 未记录 | • "model": "doubao-seed-2-1-pro-260915",<br>• ],<br>• \ |
| tables › 记录 基础差异 › rows › 第 39 项 | 新增 | 未记录 | • "service_tier": "default",<br>• "status": "completed"<br>• \ |
| tables › 记录 基础差异 › rows › 第 40 项 | 新增 | 未记录 | • "object": "chat.completion",<br>• },<br>• \ |
| tables › 记录 基础差异 › rows › 第 41 项 | 新增 | 未记录 | • "usage": {<br>• {<br>• \ |
| tables › 记录 基础差异 › rows › 第 42 项 | 新增 | 未记录 | • "completion_tokens": 164,<br>• "type": "message",<br>• \ |
| tables › 记录 基础差异 › rows › 第 43 项 | 新增 | 未记录 | • "prompt_tokens": 35,<br>• "role": "assistant",<br>• \ |
| tables › 记录 基础差异 › rows › 第 44 项 | 新增 | 未记录 | • "total_tokens": 199,<br>• "content": [<br>• \ |
| tables › 记录 基础差异 › rows › 第 45 项 | 新增 | 未记录 | • "prompt_tokens_details": {<br>• {<br>• \ |
| tables › 记录 基础差异 › rows › 第 46 项 | 新增 | 未记录 | • "cached_tokens": 0<br>• "type": "output_text",<br>• \ |
| tables › 记录 基础差异 › rows › 第 47 项 | 新增 | 未记录 | • },<br>• "text": "Hello! How can I assist you today? Whether you have a question, need help with a task, or just want to chat, feel free to let me know. 😊"<br>• \ |
| tables › 记录 基础差异 › rows › 第 48 项 | 新增 | 未记录 | • "completion_tokens_details": {<br>• }<br>• \ |
| tables › 记录 基础差异 › rows › 第 49 项 | 新增 | 未记录 | • "reasoning_tokens": 114<br>• ],<br>• \ |
| tables › 记录 基础差异 › rows › 第 50 项 | 新增 | 未记录 | • }<br>• "status": "completed",<br>• \ |
| tables › 记录 基础差异 › rows › 第 51 项 | 新增 | 未记录 | • }<br>• "id": "msg_02176519346378200000000000000000000ffffac153220cfab51"<br>• \ |
| tables › 记录 基础差异 › rows › 第 52 项 | 新增 | 未记录 | • }<br>• }<br>• \ |
| tables › 记录 基础差异 › rows › 第 53 项 | 新增 | 未记录 | • ```<br>• ],<br>• \ |
| tables › 记录 基础差异 › rows › 第 54 项 | 新增 | 未记录 | • 空字符串<br>• "service_tier": "default",<br>• \ |
| tables › 记录 基础差异 › rows › 第 55 项 | 新增 | 未记录 | • 空字符串<br>• "status": "completed",<br>• \ |
| tables › 记录 基础差异 › rows › 第 56 项 | 新增 | 未记录 | • 空字符串<br>• "usage": {<br>• \ |
| tables › 记录 基础差异 › rows › 第 57 项 | 新增 | 未记录 | • 空字符串<br>• "input_tokens": 35,<br>• \ |
| tables › 记录 基础差异 › rows › 第 58 项 | 新增 | 未记录 | • 空字符串<br>• "output_tokens": 118,<br>• \ |
| tables › 记录 基础差异 › rows › 第 59 项 | 新增 | 未记录 | • 空字符串<br>• "total_tokens": 153,<br>• \ |
| tables › 记录 基础差异 › rows › 第 60 项 | 新增 | 未记录 | • 空字符串<br>• "input_tokens_details": {<br>• \ |
| tables › 记录 基础差异 › rows › 第 61 项 | 新增 | 未记录 | • 空字符串<br>• "cached_tokens": 0<br>• \ |
| tables › 记录 基础差异 › rows › 第 62 项 | 新增 | 未记录 | • 空字符串<br>• },<br>• \ |
| tables › 记录 基础差异 › rows › 第 63 项 | 新增 | 未记录 | • 空字符串<br>• "output_tokens_details": {<br>• \ |
| tables › 记录 基础差异 › rows › 第 64 项 | 新增 | 未记录 | • 空字符串<br>• "reasoning_tokens": 82<br>• \ |
| tables › 记录 基础差异 › rows › 第 65 项 | 新增 | 未记录 | • 空字符串<br>• }<br>• \ |
| tables › 记录 基础差异 › rows › 第 66 项 | 新增 | 未记录 | • 空字符串<br>• },<br>• \ |
| tables › 记录 基础差异 › rows › 第 67 项 | 新增 | 未记录 | • 空字符串<br>• "caching": {<br>• \ |
| tables › 记录 基础差异 › rows › 第 68 项 | 新增 | 未记录 | • 空字符串<br>• "type": "disabled"<br>• \ |
| tables › 记录 基础差异 › rows › 第 69 项 | 新增 | 未记录 | • 空字符串<br>• },<br>• \ |
| tables › 记录 基础差异 › rows › 第 70 项 | 新增 | 未记录 | • 空字符串<br>• "store": true,<br>• \ |
| tables › 记录 基础差异 › rows › 第 71 项 | 新增 | 未记录 | • 空字符串<br>• "expire_at": 1765452661<br>• \ |
| tables › 记录 基础差异 › rows › 第 72 项 | 新增 | 未记录 | • 空字符串<br>• }<br>• \ |
| tables › 记录 基础差异 › rows › 第 73 项 | 新增 | 未记录 | • 空字符串<br>• ``` |
| tables › 记录 更新函数定义 › headers | 新增 | 未记录 | • Chat API<br>• Responses API |
| tables › 记录 更新函数定义 › heading | 新增 | 未记录 | 更新函数定义 |
| tables › 记录 更新函数定义 › rows › 第 1 项 | 新增 | 未记录 | • ```JSON<br>• ```JSON<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 2 项 | 新增 | 未记录 | • [<br>• [<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 3 项 | 新增 | 未记录 | • {<br>• {<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 4 项 | 新增 | 未记录 | • "type": "function",<br>• "type": "function",<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 5 项 | 新增 | 未记录 | • "function": {<br>• "name": "get_weather",<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 6 项 | 新增 | 未记录 | • "name": "get_weather",<br>• "description": "根据城市名称查询该城市当日天气（含温度、天气状况）",<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 7 项 | 新增 | 未记录 | • "description": "根据城市名称查询该城市当日天气（含温度、天气状况）",<br>• 空字符串<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 8 项 | 新增 | 未记录 | • 空字符串<br>• "parameters": {<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 9 项 | 新增 | 未记录 | • "parameters": {<br>• "type": "object",<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 10 项 | 新增 | 未记录 | • "type": "object",<br>• "properties": {<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 11 项 | 新增 | 未记录 | • "properties": {<br>• "location": {<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 12 项 | 新增 | 未记录 | • "location": {<br>• "type": "string",<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 13 项 | 新增 | 未记录 | • "type": "string",<br>• "description": "城市名称，如北京、上海（仅支持国内地级市）"<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 14 项 | 新增 | 未记录 | • "description": "城市名称，如北京、上海（仅支持国内地级市）"<br>• 空字符串<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• }<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 16 项 | 新增 | 未记录 | • }<br>• },<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 17 项 | 新增 | 未记录 | • },<br>• "required": [<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 18 项 | 新增 | 未记录 | • "required": [<br>• "location"<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 19 项 | 新增 | 未记录 | • "location"<br>• ]<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 20 项 | 新增 | 未记录 | • ]<br>• }<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 21 项 | 新增 | 未记录 | • }<br>• }<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 22 项 | 新增 | 未记录 | • }<br>• ]<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 23 项 | 新增 | 未记录 | • }<br>• ```<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 24 项 | 新增 | 未记录 | • ]<br>• 空字符串<br>• \ |
| tables › 记录 更新函数定义 › rows › 第 25 项 | 新增 | 未记录 | • ```<br>• 空字符串 |
| tables › 记录 更新多轮对话 › headers | 新增 | 未记录 | • Chat API<br>• Responses API |
| tables › 记录 更新多轮对话 › heading | 新增 | 未记录 | 更新多轮对话 |
| tables › 记录 更新多轮对话 › rows › 第 1 项 | 新增 | 未记录 | • ```Python<br>• ```Python<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 2 项 | 新增 | 未记录 | • import os<br>• import os<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 3 项 | 新增 | 未记录 | • from arkruntime import Ark<br>• from arkruntime import Ark<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 5 项 | 新增 | 未记录 | • client = Ark(<br>• client = Ark(<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 6 项 | 新增 | 未记录 | • base_url="https://ark.cn-beijing.volces.com/api/v3",<br>• base_url='https://ark.cn-beijing.volces.com/api/v3',<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 7 项 | 新增 | 未记录 | • api_key=os.getenv('ARK_API_KEY'),<br>• api_key=os.getenv('ARK_API_KEY'),<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 8 项 | 新增 | 未记录 | • )<br>• )<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 10 项 | 新增 | 未记录 | • completion = client.chat.completions.create(<br>• # Create the first-round conversation request<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 11 项 | 新增 | 未记录 | • # Replace with Model ID<br>• response = client.responses.create(<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 12 项 | 新增 | 未记录 | • model = "doubao-seed-2-1-pro-260915",<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 13 项 | 新增 | 未记录 | • messages=[<br>• input=[{"role": "user", "content": "Hi，帮我讲个笑话。"}],<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 14 项 | 新增 | 未记录 | • {"role": "user","content": "Hi，帮我讲个笑话。"},<br>• 空字符串<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• )<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 16 项 | 新增 | 未记录 | • {"role": "assistant","content":"我把洗面奶当牙膏挤，刷完牙才发现味道不对。"},<br>• print(response)<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 17 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 18 项 | 新增 | 未记录 | • {"role": "user","content": "这个笑话的笑点在哪？"}<br>• # Create the second-round conversation request<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 19 项 | 新增 | 未记录 | • 空字符串<br>• second_response = client.responses.create(<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 20 项 | 新增 | 未记录 | • ]<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 21 项 | 新增 | 未记录 | • )<br>• previous_response_id=response.id,<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 22 项 | 新增 | 未记录 | • print(completion.choices[0].message.content)<br>• input=[{"role": "user", "content": "这个笑话的笑点在哪？"}],<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 23 项 | 新增 | 未记录 | • ```<br>• 空字符串<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 24 项 | 新增 | 未记录 | • 空字符串<br>• )<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 25 项 | 新增 | 未记录 | • 空字符串<br>• print(second_response)<br>• \ |
| tables › 记录 更新多轮对话 › rows › 第 26 项 | 新增 | 未记录 | • 空字符串<br>• ``` |
| tables › 记录 更新最大输出长度参数 › headers | 新增 | 未记录 | • Chat API<br>• Responses API |
| tables › 记录 更新最大输出长度参数 › heading | 新增 | 未记录 | 更新最大输出长度参数 |
| tables › 记录 更新最大输出长度参数 › rows › 第 1 项 | 新增 | 未记录 | • ```Python<br>• ```Python<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 2 项 | 新增 | 未记录 | • import os<br>• import os<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 3 项 | 新增 | 未记录 | • from arkruntime import Ark<br>• from arkruntime import Ark<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 5 项 | 新增 | 未记录 | • client = Ark(<br>• client = Ark(<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 6 项 | 新增 | 未记录 | • base_url="https://ark.cn-beijing.volces.com/api/v3",<br>• base_url='https://ark.cn-beijing.volces.com/api/v3',<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 7 项 | 新增 | 未记录 | • api_key=os.getenv('ARK_API_KEY'),<br>• api_key=os.getenv('ARK_API_KEY'),<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 8 项 | 新增 | 未记录 | • )<br>• )<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 10 项 | 新增 | 未记录 | • completion = client.chat.completions.create(<br>• response = client.responses.create(<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 11 项 | 新增 | 未记录 | • model = "doubao-seed-2-1-pro-260915",<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 12 项 | 新增 | 未记录 | • messages=[<br>• input=[<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 13 项 | 新增 | 未记录 | • {"role": "system", "content": "你是 AI 人工智能助手"},<br>• {"role": "system", "content": "你是 AI 人工智能助手"},<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 14 项 | 新增 | 未记录 | • {"role": "user", "content": "常见的十字花科植物有哪些？"},<br>• {"role": "user", "content": "常见的十字花科植物有哪些？"},<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 15 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 16 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 17 项 | 新增 | 未记录 | • ],<br>• ],<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 18 项 | 新增 | 未记录 | • max_completion_tokens = 1024,<br>• max_output_tokens = 1024,<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 19 项 | 新增 | 未记录 | • )<br>• )<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 20 项 | 新增 | 未记录 | • print(completion.choices[0].message.content)<br>• print(response)<br>• \ |
| tables › 记录 更新最大输出长度参数 › rows › 第 21 项 | 新增 | 未记录 | • ```<br>• ``` |
| tables › 记录 更新结构化输出定义 › headers | 新增 | 未记录 | • Chat API<br>• Responses API |
| tables › 记录 更新结构化输出定义 › heading | 新增 | 未记录 | 更新结构化输出定义 |
| tables › 记录 更新结构化输出定义 › rows › 第 1 项 | 新增 | 未记录 | • ```Python<br>• ```Python<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 2 项 | 新增 | 未记录 | • import os<br>• import os<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 3 项 | 新增 | 未记录 | • from arkruntime import Ark<br>• from arkruntime import Ark<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 4 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 5 项 | 新增 | 未记录 | • client = Ark(<br>• client = Ark(<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 6 项 | 新增 | 未记录 | • base_url="https://ark.cn-beijing.volces.com/api/v3",<br>• base_url='https://ark.cn-beijing.volces.com/api/v3',<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 7 项 | 新增 | 未记录 | • api_key=os.getenv('ARK_API_KEY'),<br>• api_key=os.getenv('ARK_API_KEY'),<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 8 项 | 新增 | 未记录 | • )<br>• )<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 9 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 10 项 | 新增 | 未记录 | • completion = client.chat.completions.create(<br>• response = client.responses.create(<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 11 项 | 新增 | 未记录 | • model = "doubao-seed-2-1-pro-260915",<br>• model="doubao-seed-2-1-pro-260915",<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 12 项 | 新增 | 未记录 | • messages=[<br>• input=[<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 13 项 | 新增 | 未记录 | • {"role": "user", "content": "常见的十字花科植物有哪些？json 输出"},<br>• {"role": "user", "content": "常见的十字花科植物有哪些？json 输出"},<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 14 项 | 新增 | 未记录 | • 空字符串<br>• 空字符串<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 15 项 | 新增 | 未记录 | • ],<br>• ],<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 16 项 | 新增 | 未记录 | • response_format={"type":"json_object"},<br>• text={"format":{"type": "json_object"}},<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 17 项 | 新增 | 未记录 | • thinking={"type": "disabled"},# 不使用深度思考能力<br>• thinking={"type": "disabled"},# 不使用深度思考能力<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 18 项 | 新增 | 未记录 | • )<br>• )<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 19 项 | 新增 | 未记录 | • print(completion.choices[0].message.content)<br>• print(response)<br>• \ |
| tables › 记录 更新结构化输出定义 › rows › 第 20 项 | 新增 | 未记录 | • ```<br>• ``` |
| title | 新增 | 未记录 | 迁移至 Responses API |

#### 来源 / volcengine-web-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | public |
| api mentions | 新增 | 未记录 | • base_url='https://ark.cn-beijing.volces.com/api/v3', |
| capability mentions | 新增 | 未记录 | 列表（13 项）<details><summary>展开完整内容</summary><ul><li>联网搜索工具可以为大模型获取实时的公开网络信息，适用于新闻、商品、天气、行业动态和事实核验等场景。您可以根据接口协议、搜索来源和搜索控制需求选择合适的工具。</li><li>&#124; 支持的模型 &#124; 参见 [工具调用能力](/docs/model-list#text-code-tool-use) &#124; 参见 [工具调用能力](/docs/model-list#text-code-tool-use) &#124;</li><li>&#124; 核心功能 &#124; 支持多垂类、多信源的实时公开信息，搜索时延低、控制更灵活；支持与函数调用、MCP 等工具组合使用。 &#124; 支持多轮自动搜索、图文输入和多工具混合调用；支持同步和流式响应。 &#124;</li><li>"type": "reasoning",</li><li>MaxToolCalls: responses.NewOptInt64(1),</li><li>* `max_tool_calls`：限制一次模型响应中可执行工具调用的最大轮次。</li><li>![claude-code-web-search-example.png](https://arkdocs.tos-cn-beijing.volces.com/images/tool-calling/claude-code-web-search-example.png)</li><li>在 response 中设置 `stream=True`，即可开启流式调用，使响应以流式方式返回，从而更快地获取部分结果，同时可实时查看模型判断是否调用搜索的思考过程。</li><li>stream=True,  # 启用流式响应（实时返回结果，而非等待全部完成）</li><li>* **`max_tool_calls`**</li><li>* 作用：限制在一次完整的模型响应中可以执行工具调用的最大轮次。</li><li>max_tool_calls = 3</li><li>- **时效性**：问题需要最新或实时的信息。</li></ul></details> |
| excerpt | 新增 | 未记录 | # 联网搜索工具<br>&gt; 全部文档的索引见 [llms.txt](https://ark.volcengine.com/llms.txt)；在任一文档页面地址后追加 `.md` 可获取该页的 Markdown 版本。<br>联网搜索工具可以为大模型获取实时的公开网络信息，适用于新闻、商品、天气、行业动态和事实核验等场景。您可以根据接口协议、搜索来源和搜索控制需求选择合适的工具。<br>---<br>&lt;span id="supported-tools"&gt;&lt;/span&gt;<br>## 支持的工具<br>联网搜索场景支持以下工具：<br>&#124; 对比项 &#124; 豆包搜索 Custom 版（推荐） &#124; 联网内容插件 &#124;<br>&#124; --- &#124; --- &#124; --- &#124;<br>&#124; 支持的 API &#124; Responses API（兼容 OpenAI Responses 接口协议）、Chat API（兼容 OpenAI Chat Completions 接口协议）、Messages API（兼容 Anthropic Messages 接口协议） &#124; Responses API（兼容 OpenAI Responses 接口协议） &#124;<br>&#124; 支持的模型 &#124; 参见 [工具调用能力](/docs/model-list#text-code-tool-use) &#124; 参见 [工具调用能力](/docs/model-list#text-code-tool-use) &#124;<br>&#124; 核心功能 &#124; 支持多垂类、多信源的实时公开信息，搜索时延低、控制更灵活；支持与函数调用、MCP 等工具组合使用。 &#124; 支持多轮自动搜索、图文输入和多工具混合调用；支持同步和流式响应。 &#124;<br>&#124; 计费说明 &#124; * Agent Plan 场景：参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)、[超额后付费规则](/docs/agent-plan-personal-over-quota-postpaid-rules)。 &#124; 按联网内容插件实际使用次数计费。具体收费标准详见 [联网内容插件产品计费](/docs/online-content-plugin-pricing)。 &#124; \<br>&#124; &#124; * Coding Plan 场景：参见 [套餐概览](/docs/coding-plan-personal-plan-overview)。 &#124; &#124; \<br>&#124; &#124; * 普通 API 调用场景：参见 [豆包搜索产品计费](https://docs.volcengine.com/docs/87772/2272951?lang=zh#yQ0Kqmsy)。 &#124; &#124;<br>&lt;span id="enable-component"&gt;&lt;/span&gt;<br>## 准备工作<br>无论您选择使用哪一种联网搜索工具，都必须先开通相应的组件。<br>**选项：豆包搜索 Custom 版**<br>1. 登录方舟控制台，打开 [应用组件库 &gt; 豆包搜索](https://ark.volcengine.com/region:cn-beijing/openManagement?advancedActiveKey=component&amp;tab=DoubaoSearch) 标签页。<br>2. 在**豆包搜索 Custom 版**的**操作**列中点击**开通服务**。<br>**选项：联网内容插件**<br>1. 登录方舟控制台，打开 [应用组件库 &gt; 应用组件](https://ark.volcengine.com/region:cn-beijing/openManagement?advancedActiveKey=component&amp;tab=DoubaoSearch) 标签页。<br>2. 在**联网内容插件**的**操作**列中点击**开通服务**。<br>&lt;span id="examples"&gt;&lt;/span&gt;<br>## 示例代码<br>&gt; **说明**<br>&gt;<br>&gt; 方舟平台的新用户？获取 API Key 及 开通模型等准备工作，请参见 [快速入门](/docs/quick-start)。<br>&gt; **注意**<br>&gt;<br>&gt; 调用工具之前，请确认您已经按照本文说明开通相应的组件，否则调用时将会产生错误。<br>### 豆包搜索 Custom 版<br>请求示例：<br>**选项：Responses API（OpenAI Responses 协议）**<br>```Bash<br>curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \<br>-H "Authorization: Bearer $ARK_API_KEY" \<br>-H 'Content-Type: application/json' \<br>-d '{<br>"model": "doubao-seed-2-1-pro-260915",<br>"stream": true,<br>"tools": [<br>{<br>"type": "web_search",<br>"sources": ["doubao"]<br>}<br>],<br>"input": [<br>{<br>"role": "user",<br>"content": [<br>{<br>"type": "input_text",<br>"text": "今天有什么 AI 领域的热点新闻？"<br>}<br>]<br>}<br>]<br>}'<br>```<br>**选项：Chat API（OpenAI Chat Completions 协议）**<br>```Bash<br># web_search_options 传入空对象即可启用 Chat API 内置联网搜索，模型会按用户问题自行判断是否搜索。<br># search_context_size 和 user_location 当前不生效，传入的值会被忽略。<br>curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \<br>-H "Content-Type: application/json" \<br>-H "Authorization: Bearer $ARK_API_KEY" \<br>-d '{<br>"model": "doubao-seed-2-1-pro-260915",<br>"temperature": 0,<br>"max_completion_tokens": 320,<br>"messages": [<br>{<br>"role": "user",<br>"content": "请搜索今天 AI 领域的一条热点新闻。只返回一行：标题 &#124; 来源 URL"<br>}<br>],<br>"web_search_options": {}<br>}'<br>```<br>**选项：Messages API（Anthropic Messages 协议）**<br>```Bash<br>curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \<br>-H "Content-Type: application/json" \<br>-H "x-api-key: $ARK_API_KEY" \<br>-d '{<br>"model": "doubao-seed-2-1-pro-260915",<br>"max_tokens": 1024,<br>"tools": [<br>{<br>"type": "web_search_20250305",<br>"name": "web_search",<br>"max_uses": 5<br>}<br>],<br>"messages": [<br>{<br>"role": "user",<br>"content": "今天有什么 AI 领域的热点新闻？" |
| extraction | 新增 | 未记录 | docs |
| model id mentions | 新增 | 未记录 | 空列表 |
| plan or price mentions | 新增 | 未记录 | • &#124; 计费说明 &#124; * Agent Plan 场景：参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)、[超额后付费规则](/docs/agent-plan-personal-over-quota-postpaid-rules)。 &#124; 按联网内容插件实际使用次数计费。具体收费标准详见 [联网内容插件产品计费](/docs/online-content-plugin-pricing)。 &#124; \<br>• &#124; &#124; * Coding Plan 场景：参见 [套餐概览](/docs/coding-plan-personal-plan-overview)。 &#124; &#124; \<br>• -H "Authorization: Bearer $ARK_API_KEY" \<br>• -H "x-api-key: $ARK_API_KEY" \<br>• ![claude-code-web-search-example.png](https://arkdocs.tos-cn-beijing.volces.com/images/tool-calling/claude-code-web-search-example.png)<br>• * Agent Plan 场景：[套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)、[超额后付费规则](/docs/agent-plan-personal-over-quota-postpaid-rules)<br>• * Coding Plan 场景：[套餐概览](/docs/coding-plan-personal-plan-overview) |
| scope | 新增 | 未记录 | documentation |
| 来源 ID（source_id） | 新增 | 未记录 | volcengine-web-search |
| source ref | 新增 | 未记录 | volcengine-web-search |
| structured records › 第 1 项 › api evidence | 新增 | 未记录 | &#124; 支持的 API &#124; Responses API（兼容 OpenAI Responses 接口协议）、Chat API（兼容 OpenAI Chat Completions 接口协议）、Messages API（兼容 Anthropic Messages 接口协议） &#124; Responses API（兼容 OpenAI Responses 接口协议） &#124; |
| structured records › 第 2 项 › api evidence | 新增 | 未记录 | &#124; 支持的模型 &#124; 参见 [工具调用能力](/docs/model-list#text-code-tool-use) &#124; 参见 [工具调用能力](/docs/model-list#text-code-tool-use) &#124; |
| structured records › 第 3 项 › api evidence | 新增 | 未记录 | **选项：Responses API（OpenAI Responses 协议）** |
| structured records › 第 4 项 › api evidence | 新增 | 未记录 | curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \ |
| structured records › 第 5 项 › api evidence | 新增 | 未记录 | "type": "web_search", |
| structured records › 第 6 项 › api evidence | 新增 | 未记录 | # web_search_options 传入空对象即可启用 Chat API 内置联网搜索，模型会按用户问题自行判断是否搜索。 |
| structured records › 第 7 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 8 项 › api evidence | 新增 | 未记录 | "web_search_options": {} |
| structured records › 第 9 项 › api evidence | 新增 | 未记录 | **选项：Messages API（Anthropic Messages 协议）** |
| structured records › 第 10 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/compatible/v1/messages \ |
| structured records › 第 11 项 › api evidence | 新增 | 未记录 | "type": "web_search_20250305", |
| structured records › 第 12 项 › api evidence | 新增 | 未记录 | "name": "web_search", |
| structured records › 第 13 项 › api evidence | 新增 | 未记录 | **选项：Responses API** |
| structured records › 第 14 项 › api evidence | 新增 | 未记录 | "type": "web_search_call", |
| structured records › 第 15 项 › api evidence | 新增 | 未记录 | "web_search": 1 |
| structured records › 第 16 项 › api evidence | 新增 | 未记录 | "web_search": { |
| structured records › 第 17 项 › api evidence | 新增 | 未记录 | "web_search": 1 |
| structured records › 第 18 项 › api evidence | 新增 | 未记录 | **选项：Messages API** |
| structured records › 第 19 项 › api evidence | 新增 | 未记录 | "name": "web_search", |
| structured records › 第 20 项 › api evidence | 新增 | 未记录 | "type": "web_search_tool_result", |
| structured records › 第 21 项 › api evidence | 新增 | 未记录 | "type": "web_search_result", |
| structured records › 第 22 项 › api evidence | 新增 | 未记录 | "type": "web_search_result", |
| structured records › 第 23 项 › api evidence | 新增 | 未记录 | "web_search_requests": 1, |
| structured records › 第 24 项 › api evidence | 新增 | 未记录 | curl 'https://ark.cn-beijing.volces.com/api/v3/responses' \ |
| structured records › 第 25 项 › api evidence | 新增 | 未记录 | "type": "web_search", |
| structured records › 第 26 项 › api evidence | 新增 | 未记录 | base_url='https://ark.cn-beijing.volces.com/api/v3', |
| structured records › 第 27 项 › api evidence | 新增 | 未记录 | "type": "web_search", |
| structured records › 第 28 项 › api evidence | 新增 | 未记录 | .baseUrl("https://ark.cn-beijing.volces.com/api/v3") |
| structured records › 第 29 项 › api evidence | 新增 | 未记录 | arkruntime.WithBaseUrl("https://ark.cn-beijing.volces.com/api/v3"), |
| structured records › 第 30 项 › api evidence | 新增 | 未记录 | **Responses API（兼容 OpenAI Responses 接口协议）** |
| structured records › 第 31 项 › api evidence | 新增 | 未记录 | 通过 Responses API 调用豆包搜索 Custom 版时，工具类型仍为 `web_search`，并需要将 `sources` 显式设置为 `["doubao"]`。`doubao` 不能与其他搜索来源同时配置。 |
| structured records › 第 32 项 › api evidence | 新增 | 未记录 | * `tools.type`：固定为 `web_search`。 |
| structured records › 第 33 项 › api evidence | 新增 | 未记录 | **Chat API（兼容 OpenAI Chat Completions 接口协议）** |
| structured records › 第 34 项 › api evidence | 新增 | 未记录 | 通过 Chat API 调用豆包搜索 Custom 版时，使用顶层字段 `web_search_options` 启用和配置联网搜索。 |
| structured records › 第 35 项 › api evidence | 新增 | 未记录 | * `web_search_options`：联网搜索开关。传入 `{}` 或包含任意子字段的 object 都会触发搜索准入判定。 |
| structured records › 第 36 项 › api evidence | 新增 | 未记录 | * `web_search_options.search_context_size`：参数不生效。 |
| structured records › 第 37 项 › api evidence | 新增 | 未记录 | * `web_search_options.user_location`：参数不生效，传入的值将被忽略。 |
| structured records › 第 38 项 › api evidence | 新增 | 未记录 | * `tools` 与 `web_search_options` 同时传入时，系统会优先保留自定义工具，联网搜索不会生效。 |
| structured records › 第 39 项 › api evidence | 新增 | 未记录 | **Messages API（兼容 Anthropic Messages 接口协议）** |
| structured records › 第 40 项 › api evidence | 新增 | 未记录 | 通过 Messages API 调用豆包搜索 Custom 版时，使用兼容 Anthropic Messages 接口协议的服务端工具配置： |
| structured records › 第 41 项 › api evidence | 新增 | 未记录 | * `tools.name`：工具名称。本文示例固定为 `web_search`。 |
| structured records › 第 42 项 › api evidence | 新增 | 未记录 | * `tools.type`：工具类型或版本标识。本文示例使用 `web_search_20250305`。 |
| structured records › 第 43 项 › api evidence | 新增 | 未记录 | 您可以在 Claude Code 或 Codex 中调用豆包搜索 Custom 版工具，该工具兼容 Anthropic Messages 接口协议和 OpenAI Responses API 接口协议。 |
| structured records › 第 44 项 › api evidence | 新增 | 未记录 | Claude Code 通过兼容 Anthropic Messages 接口协议的服务调用豆包搜索能力。完成接入配置后，在 Claude Code 中对话时，如果模型判断您的问题需要通过搜索功能才能回答，那么模型会调用 Web Search 工具进行搜索。完整的配置和使用方法参见 [Claude Code](/docs/ai-tools-claude-code)。 |
| structured records › 第 45 项 › api evidence | 新增 | 未记录 | Codex 通过兼容 OpenAI Responses API 接口协议的服务调用豆包搜索能力。完成接入配置后，在 Codex 中对话时，如果模型判断您的问题需要通过搜索功能才能回答，那么模型会调用 Web Search 工具进行搜索。完整的配置和使用方法参见 [Codex](/docs/ai-tools-codex)。 |
| structured records › 第 46 项 › api evidence | 新增 | 未记录 | &gt; 以下内容主要介绍 Responses API 与 Chat API 的常用配置。Messages API 的参数差异请以上文“参数说明”为准。 |
| structured records › 第 47 项 › api evidence | 新增 | 未记录 | 通过 Chat API 调用豆包搜索 Custom 版时，使用顶层字段 `web_search_options` 作为联网搜索开关。系统会在一次请求内由模型自行判断是否发起搜索，并在拿到搜索结果后继续生成最终回答。 |
| structured records › 第 48 项 › api evidence | 新增 | 未记录 | # web_search_options 传入空对象即可启用 Chat API 内置联网搜索，模型会按用户问题自行判断是否搜索。 |
| structured records › 第 49 项 › api evidence | 新增 | 未记录 | curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \ |
| structured records › 第 50 项 › api evidence | 新增 | 未记录 | "web_search_options": {} |
| structured records › 第 51 项 › api evidence | 新增 | 未记录 | * `web_search_options` 缺省、传入 `null` 或传入非 object 时，系统会静默忽略该字段，不会新增报错。 |
| structured records › 第 52 项 › api evidence | 新增 | 未记录 | * `web_search_options.search_context_size` 参数不生效。 |
| structured records › 第 53 项 › api evidence | 新增 | 未记录 | * `usage.tool_usage.web_search` 返回本次请求内实际执行的联网搜索次数。 |
| structured records › 第 54 项 › api evidence | 新增 | 未记录 | * 通过 Responses API 调用时，工具类型仍为 `web_search`，并需要将 `sources` 显式设置为 `["doubao"]`。`doubao` 不能与其他搜索来源同时配置。 |
| structured records › 第 55 项 › api evidence | 新增 | 未记录 | * 通过 Messages API 调用时，使用的是兼容 Anthropic Messages 接口协议的服务端工具配置。本文示例中 `tools.type` 使用 `web_search_20250305`。 |
| structured records › 第 56 项 › api evidence | 新增 | 未记录 | "type": "web_search", # 配置工具类型为联网内容插件 |
| structured records › 第 57 项 › api evidence | 新增 | 未记录 | "type": "web_search", # 配置工具类型为联网内容插件 |
| structured records › 第 58 项 › api evidence | 新增 | 未记录 | "type": "web_search", |
| structured records › 第 59 项 › api evidence | 新增 | 未记录 | * `usage.tool_usage`：显示 Responses API 或 Chat API 中工具的总调用次数。 |
| structured records › 第 60 项 › api evidence | 新增 | 未记录 | * `usage.tool_usage_details`：显示 Responses API 中每个搜索源的详细调用次数，例如 `search_engine`、`toutiao` 或 `doubao`。 |
| structured records › 第 61 项 › api evidence | 新增 | 未记录 | * Chat API：通过 `usage.tool_usage.web_search` 查看一次请求内实际执行的联网搜索次数；如回答引用了搜索结果，还会在 `choices[].message.annotations` 中返回引用链接。 |
| structured records › 第 62 项 › api evidence | 新增 | 未记录 | * Messages API：通过 `usage.server_tool_use.web_search_requests` 查看服务端工具发起的联网搜索请求次数。 |
| structured records › 第 63 项 › api evidence | 新增 | 未记录 | 关于 Responses API 用量参数的详细信息，请参见 [创建 Response](/docs/create-model-responses-api)。 |
| structured records › 第 64 项 › api evidence | 新增 | 未记录 | 当用户提出的问题涉及以下情况时，需使用 `web_search` 进行联网搜索： |
| structured records › 第 65 项 › api evidence | 新增 | 未记录 | 当用户提出的问题涉及以下情况时，需使用 `web_search` 进行联网搜索： |
| structured records › 第 66 项 › api evidence | 新增 | 未记录 | * 自定义函数名称应避免使用 `web_search`，否则模型可能按内置工具优先级判断调用逻辑。 |
| structured records › 第 67 项 › api evidence | 新增 | 未记录 | * 使用 Chat API 时，如果同时传入自定义工具和 `web_search_options`，系统只会执行自定义工具，联网搜索不会生效。 |
| structured records › 第 68 项 › api evidence | 新增 | 未记录 | * 豆包搜索 Custom 版支持 Responses API、Chat API 和 Messages API；联网内容插件仅支持 Responses API。 |
| tables › 记录 支持的工具 › headers | 新增 | 未记录 | • 对比项<br>• 豆包搜索 Custom 版（推荐）<br>• 联网内容插件 |
| tables › 记录 支持的工具 › heading | 新增 | 未记录 | 支持的工具 |
| tables › 记录 支持的工具 › rows › 第 1 项 | 新增 | 未记录 | • 支持的 API<br>• Responses API（兼容 OpenAI Responses 接口协议）、Chat API（兼容 OpenAI Chat Completions 接口协议）、Messages API（兼容 Anthropic Messages 接口协议）<br>• Responses API（兼容 OpenAI Responses 接口协议） |
| tables › 记录 支持的工具 › rows › 第 2 项 | 新增 | 未记录 | • 支持的模型<br>• 参见 [工具调用能力](/docs/model-list#text-code-tool-use)<br>• 参见 [工具调用能力](/docs/model-list#text-code-tool-use) |
| tables › 记录 支持的工具 › rows › 第 3 项 | 新增 | 未记录 | • 核心功能<br>• 支持多垂类、多信源的实时公开信息，搜索时延低、控制更灵活；支持与函数调用、MCP 等工具组合使用。<br>• 支持多轮自动搜索、图文输入和多工具混合调用；支持同步和流式响应。 |
| tables › 记录 支持的工具 › rows › 第 4 项 | 新增 | 未记录 | • 计费说明<br>• * Agent Plan 场景：参见 [套餐内 AFP 抵扣规则](/docs/agent-plan-personal-afp-credits-billing-rules)、[超额后付费规则](/docs/agent-plan-personal-over-quota-postpaid-rules)。<br>• 按联网内容插件实际使用次数计费。具体收费标准详见 [联网内容插件产品计费](/docs/online-content-plugin-pricing)。<br>• \ |
| tables › 记录 支持的工具 › rows › 第 5 项 | 新增 | 未记录 | • 空字符串<br>• * Coding Plan 场景：参见 [套餐概览](/docs/coding-plan-personal-plan-overview)。<br>• 空字符串<br>• \ |
| tables › 记录 支持的工具 › rows › 第 6 项 | 新增 | 未记录 | • 空字符串<br>• * 普通 API 调用场景：参见 [豆包搜索产品计费](https://docs.volcengine.com/docs/87772/2272951?lang=zh#yQ0Kqmsy)。<br>• 空字符串 |
| title | 新增 | 未记录 | 联网搜索工具 |

### Provider / volcengine

#### 档案

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| profile › 类别（kind） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 官方文档站点与标题均标识火山引擎，产品由其云平台提供。 |
| profile › 类别（kind） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| profile › 类别（kind） | 新增 | 未记录 | cloud_platform |
| profile › 名称（name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山引擎官方模型列表页面以火山方舟标识产品。 |
| profile › 名称（name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| profile › 名称（name） | 新增 | 未记录 | 火山方舟 |

### 待核对项目

#### 项目 / ark-domain-mapping-incomplete

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 35 个精确模型 ID 已映射到中国市场 Service。 |
| evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 7 条 Token 与 3D PriceFact 已结构化；其他计价章节仍需逐类归一。 |
| evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| ID（id） | 新增 | 未记录 | ark-domain-mapping-incomplete |
| 类别（kind） | 新增 | 未记录 | incomplete_coverage |
| message | 新增 | 未记录 | 中国区目录、Token 在线与批量价格、3D 价格及联网搜索输入输出已映射；其他价格、API Route、其余能力与套餐仍有待领域映射。 |

#### 项目 / plans-not-payg-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| evidence › 记录 volcengine-agent-plan-faq › source ref | 新增 | 未记录 | volcengine-agent-plan-faq |
| evidence › 记录 volcengine-agent-plan-overview › source ref | 新增 | 未记录 | volcengine-agent-plan-overview |
| evidence › 记录 volcengine-coding-plan-faq › source ref | 新增 | 未记录 | volcengine-coding-plan-faq |
| evidence › 记录 volcengine-coding-plan-overview › source ref | 新增 | 未记录 | volcengine-coding-plan-overview |
| evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| ID（id） | 新增 | 未记录 | plans-not-payg-pricing |
| 类别（kind） | 新增 | 未记录 | unsupported_mapping |
| message | 新增 | 未记录 | Coding Plan 与 Agent Plan 套餐和按量价格属于不同计费事实；当前仅保留套餐来源原文，不合并或折算为按量价格。 |

### 市场 / cn

#### Capability / web_search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| ID（id） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 官方文档将该能力登记为联网搜索工具。 |
| ID（id） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| ID（id） | 新增 | 未记录 | web_search |
| 类别（kind） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 官方文档将该能力登记为联网搜索工具。 |
| 类别（kind） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 类别（kind） | 新增 | 未记录 | web_search |
| links › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 火山方舟联网搜索官方说明。 |
| links › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| links › documentation | 新增 | 未记录 | https://ark.volcengine.com/region:cn-beijing/docs/web-search |

#### Capability / web_search › Operation / chat_completions

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| ID（id） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 接口协议由官方联网搜索工具请求示例中的标题确认。 |
| ID（id） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| ID（id） | 新增 | 未记录 | chat_completions |
| 输入（input） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 输入项从对应官方 API 请求示例中的必需用户消息字段提取。 |
| 输入（input） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 输入（input） › 记录 messages › 类别（kind） | 新增 | 未记录 | structured |
| 输入（input） › 记录 messages › 名称（name） | 新增 | 未记录 | messages |
| 输入（input） › 记录 messages › 是否必填（required） | 新增 | 未记录 | 是 |
| 类别（kind） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 该请求示例将联网搜索作为 Provider 提供的 API 工具使用。 |
| 类别（kind） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 类别（kind） | 新增 | 未记录 | web_search |
| 输出（output） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 输出字段从对应官方返回示例中的搜索调用与引用结构提取。 |
| 输出（output） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 输出（output） › 记录 0 › fields | 新增 | 未记录 | • choices[].message.content<br>• choices[].message.annotations[].type=url_citation<br>• choices[].message.annotations[].url_citation.title<br>• choices[].message.annotations[].url_citation.url<br>• usage.tool_usage.web_search |
| 输出（output） › 记录 0 › 类别（kind） | 新增 | 未记录 | structured |
| routes | 新增 | 未记录 | 空列表 |

#### Capability / web_search › Operation / messages

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| ID（id） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 接口协议由官方联网搜索工具请求示例中的标题确认。 |
| ID（id） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| ID（id） | 新增 | 未记录 | messages |
| 输入（input） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 输入项从对应官方 API 请求示例中的必需用户消息字段提取。 |
| 输入（input） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 输入（input） › 记录 messages › 类别（kind） | 新增 | 未记录 | structured |
| 输入（input） › 记录 messages › 名称（name） | 新增 | 未记录 | messages |
| 输入（input） › 记录 messages › 是否必填（required） | 新增 | 未记录 | 是 |
| 类别（kind） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 该请求示例将联网搜索作为 Provider 提供的 API 工具使用。 |
| 类别（kind） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 类别（kind） | 新增 | 未记录 | web_search |
| 输出（output） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 输出字段从对应官方返回示例中的搜索调用与引用结构提取。 |
| 输出（output） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 输出（output） › 记录 0 › fields | 新增 | 未记录 | 列表（14 项）<details><summary>展开完整内容</summary><ul><li>content[].type</li><li>content[].thinking</li><li>content[].signature</li><li>content[].id</li><li>content[].name</li><li>content[].input.query</li><li>content[].tool_use_id</li><li>content[].content[].type</li><li>content[].content[].title</li><li>content[].content[].url</li><li>content[].content[].page_age</li><li>content[].content[].encrypted_content</li><li>content[].text</li><li>usage.server_tool_use.web_search_requests</li></ul></details> |
| 输出（output） › 记录 0 › 类别（kind） | 新增 | 未记录 | structured |
| routes | 新增 | 未记录 | 空列表 |

#### Capability / web_search › Operation / responses

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| ID（id） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 接口协议由官方联网搜索工具请求示例中的标题确认。 |
| ID（id） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| ID（id） | 新增 | 未记录 | responses |
| 输入（input） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 输入项从对应官方 API 请求示例中的必需用户消息字段提取。 |
| 输入（input） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 输入（input） › 记录 input › 类别（kind） | 新增 | 未记录 | structured |
| 输入（input） › 记录 input › 名称（name） | 新增 | 未记录 | input |
| 输入（input） › 记录 input › 是否必填（required） | 新增 | 未记录 | 是 |
| 类别（kind） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 该请求示例将联网搜索作为 Provider 提供的 API 工具使用。 |
| 类别（kind） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 类别（kind） | 新增 | 未记录 | web_search |
| 输出（output） › evidence › 记录 volcengine-web-search › assertion | 新增 | 未记录 | 输出字段从对应官方返回示例中的搜索调用与引用结构提取。 |
| 输出（output） › evidence › 记录 volcengine-web-search › source ref | 新增 | 未记录 | volcengine-web-search |
| 输出（output） › 记录 0 › fields | 新增 | 未记录 | 列表（15 项）<details><summary>展开完整内容</summary><ul><li>output[].encrypted_content</li><li>output[].type=web_search_call</li><li>output[].action.type</li><li>output[].action.query</li><li>output[].action.queries[]</li><li>output[].content[].type=output_text</li><li>output[].content[].text</li><li>output[].content[].annotations[].type=url_citation</li><li>output[].content[].annotations[].title</li><li>output[].content[].annotations[].url</li><li>output[].content[].annotations[].site_name</li><li>output[].content[].annotations[].publish_time</li><li>output[].content[].annotations[].summary</li><li>usage.tool_usage.web_search</li><li>usage.tool_usage_details.web_search.doubao</li></ul></details> |
| 输出（output） › 记录 0 › 类别（kind） | 新增 | 未记录 | structured |
| routes | 新增 | 未记录 | 空列表 |

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| endpoints | 新增 | 未记录 | 空列表 |
| ID（id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 中国区模型目录属于火山方舟中国市场服务。 |
| ID（id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| ID（id） | 新增 | 未记录 | cn |
| 名称（name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 中国区模型目录归属火山方舟中国市场。 |
| 名称（name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 名称（name） | 新增 | 未记录 | 中国区 |
| plans | 新增 | 未记录 | 空列表 |

#### Model / deepseek-v4-1-flash-260910

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4-1-flash-260910 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4-1-flash-260910 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-260910。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / deepseek-v4-1-flash-261017

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4-1-flash-261017 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4-1-flash-261017 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-261017。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / deepseek-v4-1-flash-economy-261017

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4-1-flash-economy-261017 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4-1-flash-economy-261017 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-1-flash-economy-261017。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / deepseek-v4-flash-ga-260731

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-flash-ga-260731。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4-flash-ga-260731 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-flash-ga-260731。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4-flash-ga-260731 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-flash-ga-260731。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-flash-ga-260731。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-flash-ga-260731。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-flash-ga-260731。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / deepseek-v4-pro-ga-260813

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-pro-ga-260813。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | deepseek-v4-pro-ga-260813 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-pro-ga-260813。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | deepseek-v4-pro-ga-260813 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-pro-ga-260813。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-pro-ga-260813。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-pro-ga-260813。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID deepseek-v4-pro-ga-260813。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-embedding-vision-250615

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-embedding-vision-250615。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-embedding-vision-250615 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-embedding-vision-250615。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-embedding-vision-250615 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-embedding-vision-250615。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-embedding-vision-251215

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-embedding-vision-251215。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-embedding-vision-251215 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-embedding-vision-251215。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-embedding-vision-251215 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-embedding-vision-251215。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-0-lite-260428

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-0-lite-260428 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-0-lite-260428 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 7 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-lite-260428。 |
| supply observations › 记录 0 › evidence › 第 7 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 7 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-0-mini-260428

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-0-mini-260428 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-0-mini-260428 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 7 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-mini-260428。 |
| supply observations › 记录 0 › evidence › 第 7 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 7 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-0-pro-260215

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-0-pro-260215 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-0-pro-260215 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-0-pro-260215。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-1-lite-260915

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-1-lite-260915 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-1-lite-260915 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 7 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 7 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 7 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 8 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-lite-260915。 |
| supply observations › 记录 0 › evidence › 第 8 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 8 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-1-pro-260628

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-1-pro-260628 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-1-pro-260628 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260628。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-1-pro-260915

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-1-pro-260915 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-1-pro-260915 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-pro-260915。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-2-1-turbo-260628

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-2-1-turbo-260628 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-2-1-turbo-260628 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-2-1-turbo-260628。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-audio-1-5-261128

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-audio-1-5-261128。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-audio-1-5-261128 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-audio-1-5-261128。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-audio-1-5-261128 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-audio-1-5-261128。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-character-251128

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-251128。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-character-251128 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 doubao-seed-character-251128 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-character-251128 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 | 新增 | 未记录 | 0.80 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | cache_storage |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens_per_hour |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 | 新增 | 未记录 | 0.017 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 3 项 › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 3 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 3 项 | 新增 | 未记录 | 0.16 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 4 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 4 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 1 项 › rates › 第 4 项 | 新增 | 未记录 | 2.00 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 | 新增 | 未记录 | 1.20 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | cache_storage |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens_per_hour |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 | 新增 | 未记录 | 0.017 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 | 新增 | 未记录 | 0.16 |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 4 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 4 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-251128 › 价格信息（pricing） › 第 2 项 › rates › 第 4 项 | 新增 | 未记录 | 6.00 |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-251128 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-character-251128 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-251128。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-character-251128 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-251128。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-251128。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-251128。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-character-260628

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-character-260628 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 doubao-seed-character-260628 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-character-260628 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 | 新增 | 未记录 | 0.80 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | cache_storage |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens_per_hour |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 | 新增 | 未记录 | 0.017 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 3 项 › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 3 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 3 项 | 新增 | 未记录 | 0.16 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 4 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 4 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 1 项 › rates › 第 4 项 | 新增 | 未记录 | 2.00 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 | 新增 | 未记录 | 1.20 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | cache_storage |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens_per_hour |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 | 新增 | 未记录 | 0.017 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 | 新增 | 未记录 | 0.16 |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 4 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 4 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-character-260628 › 价格信息（pricing） › 第 2 项 › rates › 第 4 项 | 新增 | 未记录 | 6.00 |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124;Doubao-Seed-Character &#124;输入长度 [0, 32] &#124;0.80 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;2.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Character：&#124; &#124;输入长度 (32, 128] &#124;1.20 &#124;\- &#124;0.017 &#124;0.16 &#124;\- &#124;6.00 &#124; |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Character |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-character-260628 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-character-260628 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-character-260628 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-character-260628。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-evolving

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-evolving |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 doubao-seed-evolving › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-evolving › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Evolving：&#124;Doubao-Seed-Evolving &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124; |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Evolving：&#124;Doubao-Seed-Evolving &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124; |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Evolving：&#124;Doubao-Seed-Evolving &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124; |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Evolving：&#124;Doubao-Seed-Evolving &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124; |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 cache_read | 新增 | 未记录 | 1.20 |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 cache_storage › 计费指标（metric） | 新增 | 未记录 | cache_storage |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 cache_storage › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens_per_hour |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 cache_storage | 新增 | 未记录 | 0.017 |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 input › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 input | 新增 | 未记录 | 6.00 |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 output › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-evolving › 价格信息（pricing） › 记录 0 › rates › 记录 output | 新增 | 未记录 | 30.00 |
| prices › 记录 doubao-seed-evolving › 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Evolving：&#124;Doubao-Seed-Evolving &#124;输入长度 [0, 1024] &#124;6.00 &#124;\- &#124;0.017 &#124;1.20 &#124;\- &#124;30.00 &#124; |
| prices › 记录 doubao-seed-evolving › 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-evolving › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-evolving |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-evolving |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-evolving。 |
| supply observations › 记录 0 › evidence › 第 6 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 6 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed-translation-250915

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-translation-250915。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed-translation-250915 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 doubao-seed-translation-250915 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-translation-250915 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“批量推理”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;0.60 &#124;\- &#124;0.24 &#124;\- &#124;1.80 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/批量推理/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“批量推理”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;0.60 &#124;\- &#124;0.24 &#124;\- &#124;1.80 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/批量推理/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › 第 1 项 | 新增 | 未记录 | 1.20 |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 1 项 › rates › 第 2 项 | 新增 | 未记录 | 3.60 |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 适用条件（conditions） › 第 1 项 › field | 新增 | 未记录 | request.mode |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 适用条件（conditions） › 第 1 项 › operator | 新增 | 未记录 | eq |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 适用条件（conditions） › 第 1 项 | 新增 | 未记录 | batch_inference |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“批量推理”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;0.60 &#124;\- &#124;0.24 &#124;\- &#124;1.80 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/批量推理/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“批量推理”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;0.60 &#124;\- &#124;0.24 &#124;\- &#124;1.80 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/批量推理/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“批量推理”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;0.60 &#124;\- &#124;0.24 &#124;\- &#124;1.80 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/批量推理/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计费指标（metric） | 新增 | 未记录 | input |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 1 项 | 新增 | 未记录 | 0.60 |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计费指标（metric） | 新增 | 未记录 | cache_read |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 2 项 | 新增 | 未记录 | 0.24 |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 › 计费指标（metric） | 新增 | 未记录 | output |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 › 计量单位（unit） | 新增 | 未记录 | per_1m_tokens |
| prices › 记录 doubao-seed-translation-250915 › 价格信息（pricing） › 第 2 项 › rates › 第 3 项 | 新增 | 未记录 | 1.80 |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“在线推理（常规）”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;1.20 &#124;\- &#124;\- &#124;\- &#124;\- &#124;3.60 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/在线推理（常规）/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方价格表“批量推理”列出 Doubao-Seed-Translation：&#124;Doubao-Seed-Translation &#124;\- &#124;0.60 &#124;\- &#124;0.24 &#124;\- &#124;1.80 &#124; |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/批量推理/Doubao-Seed-Translation |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed-translation-250915 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-translation-250915 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-translation-250915。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed-translation-250915 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed-translation-250915。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seed3d-2-0-260328

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed3d-2-0-260328。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seed3d-2-0-260328 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 doubao-seed3d-2-0-260328 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed3d-2-0-260328 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 doubao-seed3d-2.0：&#124;Doubao-Seed3D-2.0 &#124;带纹理和 PBR 材质的 3D 模型文件 &#124;2.40 &#124; \ |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 doubao-seed3d-2.0：&#124;Doubao-Seed3D-2.0 &#124;带纹理和 PBR 材质的 3D 模型文件 &#124;2.40 &#124; \ |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 doubao-seed3d-2.0：&#124;Doubao-Seed3D-2.0 &#124;带纹理和 PBR 材质的 3D 模型文件 &#124;2.40 &#124; \ |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 doubao-seed3d-2.0：&#124;Doubao-Seed3D-2.0 &#124;带纹理和 PBR 材质的 3D 模型文件 &#124;2.40 &#124; \ |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset › 计费指标（metric） | 新增 | 未记录 | generated_3d_asset |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset › 计量单位（unit） | 新增 | 未记录 | per_request |
| prices › 记录 doubao-seed3d-2-0-260328 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset | 新增 | 未记录 | 2.40 |
| prices › 记录 doubao-seed3d-2-0-260328 › 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 doubao-seed3d-2.0：&#124;Doubao-Seed3D-2.0 &#124;带纹理和 PBR 材质的 3D 模型文件 &#124;2.40 &#124; \ |
| prices › 记录 doubao-seed3d-2-0-260328 › 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 doubao-seed3d-2-0-260328 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed3d-2-0-260328 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed3d-2-0-260328。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seed3d-2-0-260328 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seed3d-2-0-260328。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedance-2-0-260128

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-260128。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedance-2-0-260128 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-260128。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedance-2-0-260128 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-260128。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedance-2-0-fast-260128

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-fast-260128。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedance-2-0-fast-260128 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-fast-260128。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedance-2-0-fast-260128 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-fast-260128。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedance-2-0-mini-260615

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-mini-260615。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedance-2-0-mini-260615 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-mini-260615。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedance-2-0-mini-260615 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-0-mini-260615。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedance-2-5-260628

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-5-260628。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedance-2-5-260628 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-5-260628。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedance-2-5-260628 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-5-260628。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedance-2-5-flash-261115

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-5-flash-261115。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedance-2-5-flash-261115 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-5-flash-261115。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedance-2-5-flash-261115 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedance-2-5-flash-261115。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedream-4-0-260415

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-4-0-260415。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedream-4-0-260415 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-4-0-260415。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedream-4-0-260415 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-4-0-260415。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedream-5-0-flash-260915

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-0-flash-260915。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedream-5-0-flash-260915 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-0-flash-260915。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedream-5-0-flash-260915 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-0-flash-260915。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedream-5-0-pro-260628

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-0-pro-260628。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedream-5-0-pro-260628 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-0-pro-260628。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedream-5-0-pro-260628 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-0-pro-260628。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / doubao-seedream-5-5-261028

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-5-261028。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | doubao-seedream-5-5-261028 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-5-261028。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | doubao-seedream-5-5-261028 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID doubao-seedream-5-5-261028。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / glm-5-2-260617

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-2-260617。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | glm-5-2-260617 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-2-260617。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | glm-5-2-260617 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-2-260617。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-2-260617。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-2-260617。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / glm-5-3-flash-260828

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | glm-5-3-flash-260828 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | glm-5-3-flash-260828 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-3-flash-260828。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / glm-5-4-261123

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | glm-5-4-261123 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | glm-5-4-261123 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID glm-5-4-261123。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / hitem3d-2-0-251223

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID hitem3d-2-0-251223。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | hitem3d-2-0-251223 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 hitem3d-2-0-251223 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 hitem3d-2-0-251223 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hitem3d-2.0：&#124;Hitem3D-2.0 &#124;标准白模 &#124;5.80 &#124; \ |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › 适用条件（conditions） › 记录 0 › field | 新增 | 未记录 | output_mode |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › 适用条件（conditions） › 记录 0 | 新增 | 未记录 | standard_white |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hitem3d-2.0：&#124;Hitem3D-2.0 &#124;标准白模 &#124;5.80 &#124; \ |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hitem3d-2.0：&#124;Hitem3D-2.0 &#124;标准白模 &#124;5.80 &#124; \ |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hitem3d-2.0：&#124;Hitem3D-2.0 &#124;标准白模 &#124;5.80 &#124; \ |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset › 计费指标（metric） | 新增 | 未记录 | generated_3d_asset |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset › 计量单位（unit） | 新增 | 未记录 | per_request |
| prices › 记录 hitem3d-2-0-251223 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset | 新增 | 未记录 | 5.80 |
| prices › 记录 hitem3d-2-0-251223 › 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hitem3d-2.0：&#124;Hitem3D-2.0 &#124;标准白模 &#124;5.80 &#124; \ |
| prices › 记录 hitem3d-2-0-251223 › 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hitem3d-2-0-251223 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | hitem3d-2-0-251223 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID hitem3d-2-0-251223。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | hitem3d-2-0-251223 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID hitem3d-2-0-251223。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / hyper3d-gen2-260112

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID hyper3d-gen2-260112。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | hyper3d-gen2-260112 |
| operations | 新增 | 未记录 | 空列表 |
| prices › 记录 hyper3d-gen2-260112 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 hyper3d-gen2-260112 › operation ref | 新增 | 未记录 | 未记录 |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&#124;Hyper3D-Gen2 &#124;* 白模 &#124;1.80 &#124; \ |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/3d/Hyper3d-Gen2 |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&gt; * Hyper3D-Gen2 模型提供优惠资源包，购买链接：[影眸大模型服务资源包](https://console.volcengine.com/common-buy/ark_ym_sanfang%7C%7C7291580783171506476) |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/3d/Hyper3d-Gen2 |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&#124;Hyper3D-Gen2 &#124;* 白模 &#124;1.80 &#124; \ |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/3d/Hyper3d-Gen2 |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&gt; * Hyper3D-Gen2 模型提供优惠资源包，购买链接：[影眸大模型服务资源包](https://console.volcengine.com/common-buy/ark_ym_sanfang%7C%7C7291580783171506476) |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/3d/Hyper3d-Gen2 |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › 币种（currency） | 新增 | 未记录 | CNY |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&#124;Hyper3D-Gen2 &#124;* 白模 &#124;1.80 &#124; \ |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&#124;Hyper3D-Gen2 &#124;* 白模 &#124;1.80 &#124; \ |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › rates › evidence › 记录 volcengine-model-pricing › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset › 计费指标（metric） | 新增 | 未记录 | generated_3d_asset |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset › 计量单位（unit） | 新增 | 未记录 | per_request |
| prices › 记录 hyper3d-gen2-260112 › 价格信息（pricing） › 记录 0 › rates › 记录 generated_3d_asset | 新增 | 未记录 | 1.80 |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&#124;Hyper3D-Gen2 &#124;* 白模 &#124;1.80 &#124; \ |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › locator | 新增 | 未记录 | pricing/3d/Hyper3d-Gen2 |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方 3D 生成价格表列出 Hyper3d-Gen2：&gt; * Hyper3D-Gen2 模型提供优惠资源包，购买链接：[影眸大模型服务资源包](https://console.volcengine.com/common-buy/ark_ym_sanfang%7C%7C7291580783171506476) |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › locator | 新增 | 未记录 | pricing/3d/Hyper3d-Gen2 |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-pricing |
| prices › 记录 hyper3d-gen2-260112 › 服务商模型 ID（provider_model_id） | 新增 | 未记录 | hyper3d-gen2-260112 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID hyper3d-gen2-260112。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | hyper3d-gen2-260112 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID hyper3d-gen2-260112。 |
| supply observations › 记录 0 › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

#### Model / kimi-k3-1-pro-261024

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| 展示名称（display_name） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 展示名称（display_name） | 新增 | 未记录 | kimi-k3-1-pro-261024 |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | kimi-k3-1-pro-261024 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › assertion | 新增 | 未记录 | 该模型来自中国区火山方舟目录。 |
| 服务线 ID（service_id） › evidence › 记录 volcengine-model-list › source ref | 新增 | 未记录 | volcengine-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 第 1 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| supply observations › 记录 0 › evidence › 第 1 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 1 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| supply observations › 记录 0 › evidence › 第 2 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 2 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| supply observations › 记录 0 › evidence › 第 3 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 3 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| supply observations › 记录 0 › evidence › 第 4 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 4 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › assertion | 新增 | 未记录 | 火山方舟官方当前模型目录列出精确模型 ID kimi-k3-1-pro-261024。 |
| supply observations › 记录 0 › evidence › 第 5 项 › locator | 新增 | 未记录 | #model-list |
| supply observations › 记录 0 › evidence › 第 5 项 › source ref | 新增 | 未记录 | volcengine-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `volcengine-model-list` · 火山方舟 模型列表与能力/长度规格 | https://ark.volcengine.com/region:cn-beijing/docs/model-list.md | 2026-12-05T13:21:12.112Z | 200 | `sha256:9369f30aa5e8fa3f9a69e336a180fceb67bcd22e08ec312a50efe4f9d3958677` |
| cn | `volcengine-model-pricing` · 火山方舟 模型服务价格 | https://ark.volcengine.com/region:cn-beijing/docs/model-pricing.md | 2026-12-05T13:21:12.658Z | 200 | `sha256:0bac673354e75f93fac6fc39f15d80d3fef3db9f86f05f89a76ac66afc71731f` |
| cn | `volcengine-model-billing` · 火山方舟 模型服务计费说明 | https://ark.volcengine.com/region:cn-beijing/docs/model-service-pricing.md | 2026-12-05T13:21:13.784Z | 200 | `sha256:c1cd824a77dec4af3bf1476a23355b677624d0d6064628fff40c58aa6074df07` |
| cn | `volcengine-chat-api` · 火山方舟 Chat API | https://ark.volcengine.com/region:cn-beijing/docs/chat-api.md | 2026-12-05T13:21:15.032Z | 200 | `sha256:7a79f885598e5adf04577a13731b33a6d636fcda18c5968526a11bad6f1239e0` |
| cn | `volcengine-create-model-responses-api` · 火山方舟 创建 Response API | https://ark.volcengine.com/region:cn-beijing/docs/create-model-responses-api.md | 2026-12-05T13:21:16.697Z | 200 | `sha256:69953220e80a2a86c3f4d96799a7ad71cb0b63acee6b14c365d2f7a1faaf61d9` |
| cn | `volcengine-messages-api` · 火山方舟 Messages API | https://ark.volcengine.com/region:cn-beijing/docs/messages-api.md | 2026-12-05T13:21:16.865Z | 200 | `sha256:182af270cec576bb536550de658e0ba4109c53ef502627d80e3ffe6435691e16` |
| cn | `volcengine-web-search` · 火山方舟 联网搜索工具 | https://ark.volcengine.com/region:cn-beijing/docs/web-search.md | 2026-12-05T13:21:18.879Z | 200 | `sha256:f85146a2a401a3372359cac746e590adaec0bf1cfdc6c3ed28e0be5cb59df67b` |
| cn | `volcengine-responses-api-migration` · 火山方舟 Responses API 支持范围与兼容说明 | https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md | 2026-12-05T13:21:17.224Z | 200 | `sha256:dd190ea8705a0689849900142328ec6672fdf08537111d918c08de2570a4fa3a` |
| cn | `volcengine-integrate-third-party-tools` · 火山方舟 OpenAI / Anthropic 兼容接入 | https://docs.volcengine.com/docs/ark/ai-tools-other-tools?lang=zh | 2026-12-05T13:21:20.011Z | 200 | `sha256:d847b3c9f093f0aa63a5b4e0e7a8f3c046bd95d0bfae507eb351958f44d1b235` |
| cn | `volcengine-coding-plan-overview` · 火山方舟 Coding Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-plan-overview.md | 2026-12-05T13:21:22.377Z | 200 | `sha256:5fdb3f6c1738b9c6dc6d52b435ee484f586ce2f36a826442669aa828988c188e` |
| cn | `volcengine-coding-plan-faq` · 火山方舟 Coding Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-faq.md | 2026-12-05T13:21:24.123Z | 200 | `sha256:81c513a05de6f95043a7767761bafdfcee99fc2bd7c04887f40f995a505bf39b` |
| cn | `volcengine-agent-plan-overview` · 火山方舟 Agent Plan 个人版套餐概览 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-plan-overview.md | 2026-12-05T13:21:24.754Z | 200 | `sha256:230efcf79614e99668232762587f1cc49700bc0eac2d44b2162099cf77fa505c` |
| cn | `volcengine-agent-plan-faq` · 火山方舟 Agent Plan 个人版常见问题 | https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-faq.md | 2026-12-05T13:21:25.110Z | 200 | `sha256:8a82ad1d998bf1aa96089b36b94df0439e5e0a04fb7093f30a99a2c5872f000e` |

## volcengine 专属证据与核对说明

### 火山方舟 IR 观察候选

- IR 指纹：`sha256:71a2167eda017fe4f806a5f9c1260722fa967c7faa09529d669ba1e78b473889`
- 文档观察：13 份；目录 Model ID 提及：35 个
- 中国区目录供应、Token 在线常规/低优先级/批量价格（含峰谷时段）、3D PriceFact 和联网搜索请求输入/响应字段已映射；图片/向量价格、API Route、其他独立能力和 PlanFact 尚有待映射事实。

#### 待人工核对

- 中国区目录、Token 在线与批量价格、3D 价格及联网搜索输入输出已映射；其他价格、API Route、其余能力与套餐仍有待领域映射。
- Coding Plan 与 Agent Plan 套餐和按量价格属于不同计费事实；当前仅保留套餐来源原文，不合并或折算为按量价格。

#### 来源快照

- `volcengine-model-list`：https://ark.volcengine.com/region:cn-beijing/docs/model-list.md
- `volcengine-model-pricing`：https://ark.volcengine.com/region:cn-beijing/docs/model-pricing.md
- `volcengine-model-billing`：https://ark.volcengine.com/region:cn-beijing/docs/model-service-pricing.md
- `volcengine-chat-api`：https://ark.volcengine.com/region:cn-beijing/docs/chat-api.md
- `volcengine-create-model-responses-api`：https://ark.volcengine.com/region:cn-beijing/docs/create-model-responses-api.md
- `volcengine-messages-api`：https://ark.volcengine.com/region:cn-beijing/docs/messages-api.md
- `volcengine-web-search`：https://ark.volcengine.com/region:cn-beijing/docs/web-search.md
- `volcengine-responses-api-migration`：https://ark.volcengine.com/region:cn-beijing/docs/responses-api-migration.md
- `volcengine-integrate-third-party-tools`：https://docs.volcengine.com/docs/ark/ai-tools-other-tools?lang=zh
- `volcengine-coding-plan-overview`：https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-plan-overview.md
- `volcengine-coding-plan-faq`：https://ark.volcengine.com/region:cn-beijing/docs/coding-plan-personal-faq.md
- `volcengine-agent-plan-overview`：https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-plan-overview.md
- `volcengine-agent-plan-faq`：https://ark.volcengine.com/region:cn-beijing/docs/agent-plan-personal-faq.md
