# zhipu 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `zhipu` |
| 候选类型 | `regional_model_and_api_observation` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-03T07:50:29.489Z |
| 前一候选指纹 | `sha256:4c0398b24dae4846d09b15d58e9e815f24ebb641acb337c12b77e8755e51b0ff` |
| 本次候选指纹 | `sha256:d75f26e2be94fbdd0d79d4c206228dab428c2b710a8acd0eafa25259109f9167` |
| 来源快照 | 54 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 10 项，更新 2 项，缺席待核实 2 项。

## 字段变化

### 记录 cn

#### Record / cn

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） | 缺席待核实 | 空列表 | 未记录 |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-cn-pricing › cells | 新增 | 未记录 | • GLM-5.4<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>• 图片、视频、文件、文本 |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-cn-pricing › headers | 新增 | 未记录 | • 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态 |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-cn-pricing › section | 新增 | 未记录 | 最新模型 |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-cn-pricing › 来源 ID（source_id） | 新增 | 未记录 | zhipu-cn-pricing |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-cn-pricing › text | 新增 | 未记录 | &#124; GLM-5.4 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124; 图片、视频、文件、文本 &#124; |

### 记录 global

#### Record / global

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| models › 记录 GLM-5.4 › 目录记录（catalog_rows） › 记录 zhipu-global-model-catalog › cells | 更新 | 差异项（删除；相同内容已省略）：[Guide](https://docs.z.ai/guides/llm/glm-5.4.md) | 差异项（新增；相同内容已省略）：[Guide](https://docs.z.ai/guides/llm/glm-5.4.md) [API Reference](https://docs.z.ai/api-reference/llm/chat-completion.md) |
| models › 记录 GLM-5.4 › 目录记录（catalog_rows） › 记录 zhipu-global-model-catalog › text | 更新 | &#124; GLM-5.4 &#124; Advanced generalized coding with loop transformer &#124; English &amp; Chinese &#124; 1M &#124; [Guide](https://docs.z.ai/guides/llm/glm-5.4.md) &#124; | &#124; GLM-5.4 &#124; Advanced generalized coding with loop transformer &#124; English &amp; Chinese &#124; 1M &#124; [Guide](https://docs.z.ai/guides/llm/glm-5.4.md) [API Reference](https://docs.z.ai/api-reference/llm/chat-completion.md) &#124; |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） | 缺席待核实 | 空列表 | 未记录 |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-global-pricing › cells | 新增 | 未记录 | • GLM-5.4<br>• \$1.4<br>• \$0.26<br>• Limited-time Free<br>• \$4.4 |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-global-pricing › headers | 新增 | 未记录 | • Model<br>• Input<br>• Cached Input<br>• Cached Input Storage<br>• Output |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-global-pricing › section | 新增 | 未记录 | Latest Models |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-global-pricing › 来源 ID（source_id） | 新增 | 未记录 | zhipu-global-pricing |
| models › 记录 GLM-5.4 › 价格记录（pricing_rows） › 记录 zhipu-global-pricing › text | 新增 | 未记录 | &#124; GLM-5.4 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124; |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `zhipu-cn-model-catalog` · 智谱中国站模型概览 | https://docs.bigmodel.cn/cn/guide/start/model-overview.md | 2026-12-03T07:50:29.320Z | 200 | `sha256:348c644c0643eb5b58139952c584606d36bf4b0bf2bcd365eb76c59b59cb7477` |
| cn | `zhipu-cn-pricing` · 智谱中国站API 定价 | https://docs.bigmodel.cn/cn/guide/start/pricing.md | 2026-12-03T07:50:29.321Z | 200 | `sha256:6efd5be84d93d3c38ec48bc18907d0d478d6ab1899c6382d32037165291f035b` |
| cn | `zhipu-cn-api-overview` · 智谱中国站HTTP API 与区域入口 | https://docs.bigmodel.cn/cn/guide/develop/http/introduction.md | 2026-12-03T07:50:29.350Z | 200 | `sha256:6e5685f2a02436c771685024c98debdb1b20949d2cf93df63ca09ce3f0478158` |
| cn | `zhipu-cn-openai-api` · 智谱中国站OpenAI API 兼容 | https://docs.bigmodel.cn/cn/guide/develop/openai/introduction.md | 2026-12-03T07:50:29.401Z | 200 | `sha256:e34f5e5e944249197aece6b05fd65b1bf0b1668a9823a907929c98b033c60e43` |
| cn | `zhipu-cn-claude-api` · 智谱中国站Claude API 兼容 | https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md | 2026-12-03T07:50:29.383Z | 200 | `sha256:02a183d0688b8d46b2692d2011b0c6deb74bc0638a934e260f6f8cf0633b0f9e` |
| cn | `zhipu-cn-responses-api` · 智谱中国站Response API 兼容 | https://docs.bigmodel.cn/cn/guide/develop/responses/introduction.md | 2026-12-03T07:50:29.476Z | 200 | `sha256:0c69b83d9be25700efac7b1e9cc784ff5bc5d2595827f15d5711b65f7159a362` |
| cn | `zhipu-cn-chat-api` · 智谱中国站对话补全 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md | 2026-12-03T07:50:29.379Z | 200 | `sha256:4102405c9434417b95d4ca42887187026a9626cedec14b77ff8e113acbcdca39` |
| cn | `zhipu-cn-image-api` · 智谱中国站图像生成 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%9B%BE%E5%83%8F%E7%94%9F%E6%88%90.md | 2026-12-03T07:50:29.350Z | 200 | `sha256:9e70e1fb7b4c4b162f12835f5dd49960393d54fc24464c553d445aa6af514166` |
| cn | `zhipu-cn-video-api` · 智谱中国站视频生成 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E8%A7%86%E9%A2%91%E7%94%9F%E6%88%90%E5%BC%82%E6%AD%A5.md | 2026-12-03T07:50:29.409Z | 200 | `sha256:03ed4a4e78b259cdda87a509a45051f90f2e440c5c4ff12dd690a8aaed148c09` |
| cn | `zhipu-cn-speech-api` · 智谱中国站语音转文本 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E8%AF%AD%E9%9F%B3%E8%BD%AC%E6%96%87%E6%9C%AC.md | 2026-12-03T07:50:29.395Z | 200 | `sha256:8c496eed38c3ae9c46ab9ef26f5ad6c4391575bdb4fb901b5f9873ca1025a767` |
| cn | `zhipu-cn-tts-api` · 智谱中国站文本转语音 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E8%BD%AC%E8%AF%AD%E9%9F%B3.md | 2026-12-03T07:50:29.407Z | 200 | `sha256:fe86be78170aa73ba08cf96824f4d8aecf1149fb6d6e7879866da00a358affad` |
| cn | `zhipu-cn-embedding-api` · 智谱中国站文本嵌入 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%B5%8C%E5%85%A5.md | 2026-12-03T07:50:29.378Z | 200 | `sha256:390972f1e47fb262f297a754b061ab88cd1aaf8cf34625e3da560d7a2878aca4` |
| cn | `zhipu-cn-rerank-api` · 智谱中国站文本重排序 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E9%87%8D%E6%8E%92%E5%BA%8F.md | 2026-12-03T07:50:29.444Z | 200 | `sha256:faf10cb273956a7b4dae3c1f7ee502d082fb85888b4e4e0d08b72ae99b975494` |
| cn | `zhipu-cn-ocr-api` · 智谱中国站文档解析 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%A1%A3%E8%A7%A3%E6%9E%90.md | 2026-12-03T07:50:29.364Z | 200 | `sha256:9bab240d8f58ab1d4b6b41ec49b875be4ec572e1fb277ea7ddb72bb1eb94b46c` |
| cn | `zhipu-cn-tokenizer-api` · 智谱中国站文本分词器 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%88%86%E8%AF%8D%E5%99%A8.md | 2026-12-03T07:50:29.414Z | 200 | `sha256:7a938d9ef32e7b92bce34d19b1875b5aa094e424f547adfa64da38c04ea6ba43` |
| cn | `zhipu-cn-web-search-api` · 智谱中国站网络搜索 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E7%BD%91%E7%BB%9C%E6%90%9C%E7%B4%A2.md | 2026-12-03T07:50:29.395Z | 200 | `sha256:79a7cddfe7b8bfc2ead333c8903283c3ca199b4a1198a06544a91acc6a589721` |
| cn | `zhipu-cn-web-reader-api` · 智谱中国站网页阅读 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E7%BD%91%E9%A1%B5%E9%98%85%E8%AF%BB.md | 2026-12-03T07:50:29.351Z | 200 | `sha256:8fb79b82bf211288e910f898949d2c81362d5fd0d6524ca21584d2a51c2ecbfb` |
| cn | `zhipu-cn-content-safety-api` · 智谱中国站内容安全 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E5%86%85%E5%AE%B9%E5%AE%89%E5%85%A8.md | 2026-12-03T07:50:29.414Z | 200 | `sha256:f4eb2017112ecbbfde8b604d046f829de6e7bde5d6de08b087b9370179d47c73` |
| cn | `zhipu-cn-file-parser-sync-api` · 智谱中国站文件解析同步 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E6%96%87%E4%BB%B6%E8%A7%A3%E6%9E%90%E5%90%8C%E6%AD%A5.md | 2026-12-03T07:50:29.396Z | 200 | `sha256:eecbdb1dc9e9143c20ae899602038061051a5937a7bf6e36ad0f0f246843ec24` |
| cn | `zhipu-cn-file-parser-result-api` · 智谱中国站文件解析结果 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E8%A7%A3%E6%9E%90%E7%BB%93%E6%9E%9C.md | 2026-12-03T07:50:29.361Z | 200 | `sha256:297480c75f794de44d0abe056d8dc3d82773d9687a901119ac213ca85710f3df` |
| cn | `zhipu-cn-ocr-service-api` · 智谱中国站OCR 服务 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/ocr-%E6%9C%8D%E5%8A%A1.md | 2026-12-03T07:50:29.465Z | 200 | `sha256:7d8dd05e30e96c5e9988fe070af3d1f1cfc6d9e9cfb107ef9f563bcf1aeedd03` |
| cn | `zhipu-cn-file-api` · 智谱中国站文件上传 API | https://docs.bigmodel.cn/api-reference/%E6%96%87%E4%BB%B6-api/%E4%B8%8A%E4%BC%A0%E6%96%87%E4%BB%B6.md | 2026-12-03T07:50:29.382Z | 200 | `sha256:acd4b4bb64e2c78df748fbd6d09beb940a5f80ac3d49068f1238a86b5501bcb6` |
| cn | `zhipu-cn-tool-calling` · 智谱中国站工具调用 | https://docs.bigmodel.cn/cn/guide/capabilities/function-calling.md | 2026-12-03T07:50:29.387Z | 200 | `sha256:5b306371565c5b4d9003548a5ffe8a88c33c3b0ae6102535413ff2025ace9790` |
| cn | `zhipu-cn-structured-output` · 智谱中国站结构化输出 | https://docs.bigmodel.cn/cn/guide/capabilities/struct-output.md | 2026-12-03T07:50:29.418Z | 200 | `sha256:513ca0d08a34b983374ea07ee40bc75ec8001b8988fa74b692f77fd209f02d10` |
| cn | `zhipu-cn-web-search` · 智谱中国站联网搜索 | https://docs.bigmodel.cn/cn/guide/tools/web-search.md | 2026-12-03T07:50:29.376Z | 200 | `sha256:c30ac57caa2333c7db26dea381c084dc7bd728d17d107ee1b8b938b93dd4d118` |
| cn | `zhipu-cn-file-parser` · 智谱中国站文件解析 | https://docs.bigmodel.cn/cn/guide/tools/file-parser.md | 2026-12-03T07:50:29.407Z | 200 | `sha256:f84759137eabffe417f02bc51aee8462461f825df8f0a880a1b3aeb3a310225a` |
| cn | `zhipu-cn-batch-api` · 智谱中国站批量处理 API | https://docs.bigmodel.cn/cn/guide/tools/batch.md | 2026-12-03T07:50:29.457Z | 200 | `sha256:ad90e54b312bfee111cc3c7108ac68cd444b869bbecf4d5bbf9a989eaccdefb9` |
| cn | `zhipu-cn-managed-agents-overview` · 智谱中国站托管 Agent 服务 | https://docs.bigmodel.cn/cn/managed-agents/overview.md | 2026-12-03T07:50:29.383Z | 200 | `sha256:716e719ae13ca2c4f4c0c5ba6e47073012a087189e2b49c9fd437b65ee8762ff` |
| cn | `zhipu-cn-managed-agents-api` · 智谱中国站托管 Agent API 参考 | https://docs.bigmodel.cn/cn/managed-agents/api-reference.md | 2026-12-03T07:50:29.421Z | 200 | `sha256:a97486a3c7b3f909e91a73ea6b988c57dd3e9958814c833f000f6a0d47f97a0d` |
| cn | `zhipu-cn-coding-plan` · 智谱中国站GLM Coding Plan 套餐 | https://docs.bigmodel.cn/cn/coding-plan/overview.md | 2026-12-03T07:50:29.392Z | 200 | `sha256:52ded9af59b002fe5c87e7d7406f04182a0517d9518c92792376d42d586f2f6e` |
| cn | `zhipu-cn-coding-plan-quick-start` · 智谱中国站GLM Coding Plan API 接入端点 | https://docs.bigmodel.cn/cn/coding-plan/quick-start.md | 2026-12-03T07:50:29.391Z | 200 | `sha256:35e19cbd3c42ebede08eab0bbee776be3738f32cf6fcf1dd45dd5f3145b2a608` |
| global | `zhipu-global-model-catalog` · Z.AI Model Overview | https://docs.z.ai/guides/overview/overview.md | 2026-12-03T07:50:29.288Z | 200 | `sha256:fa63640d9c4fea861cd860801e2a13aad0cc3aa4eb8c0e212b0ab48d3d4ba716` |
| global | `zhipu-global-pricing` · Z.AI API Pricing | https://docs.z.ai/guides/overview/pricing.md | 2026-12-03T07:50:29.293Z | 200 | `sha256:47d99134e4ff677af65c5a24cbf2f0d86f726ab7d25df098e9866269e3972c6f` |
| global | `zhipu-global-api-overview` · Z.AI HTTP API and regional endpoint | https://docs.z.ai/guides/develop/http/introduction.md | 2026-12-03T07:50:29.304Z | 200 | `sha256:bf93a781fd2430f87a857f6b6847dd6b6f3925d7e7ab55f45adcc096c45817bd` |
| global | `zhipu-global-chat-api` · Z.AI Chat Completion API reference | https://docs.z.ai/api-reference/llm/chat-completion.md | 2026-12-03T07:50:29.307Z | 200 | `sha256:e7d934a503b38665232690a42a292e35ceda1f30c49eac87f22b3255ab439deb` |
| global | `zhipu-global-image-api` · Z.AI Image Generation API | https://docs.z.ai/api-reference/image/generate-image.md | 2026-12-03T07:50:29.304Z | 200 | `sha256:49735a8b4b1731eb6f330cb3ce5b539ebdf43ae109a000d0d8b0b29757dd1214` |
| global | `zhipu-global-image-async-api` · Z.AI Asynchronous Image Generation API | https://docs.z.ai/api-reference/image/generate-image-async.md | 2026-12-03T07:50:29.293Z | 200 | `sha256:049b1db2b4fbd2b90e2c66d4ad582cd5dd9c50aa75398da56370c44118f8abb2` |
| global | `zhipu-global-image-result-api` · Z.AI Asynchronous Image Result API | https://docs.z.ai/api-reference/image/get-image-status.md | 2026-12-03T07:50:29.352Z | 200 | `sha256:3477068ea4d31eb233008c40e7786e80104690b2a9aec925e591af73cbd36a49` |
| global | `zhipu-global-video-api` · Z.AI Video Generation API | https://docs.z.ai/api-reference/video/generate-video.md | 2026-12-03T07:50:29.376Z | 200 | `sha256:37858eaa9a2f11009c66347145fd97b5fc8918634e2823feee7d0eaee9d0d92e` |
| global | `zhipu-global-video-result-api` · Z.AI Asynchronous Video Result API | https://docs.z.ai/api-reference/video/get-video-status.md | 2026-12-03T07:50:29.355Z | 200 | `sha256:3477068ea4d31eb233008c40e7786e80104690b2a9aec925e591af73cbd36a49` |
| global | `zhipu-global-speech-api` · Z.AI Audio Transcriptions API | https://docs.z.ai/api-reference/audio/audio-transcriptions.md | 2026-12-03T07:50:29.388Z | 200 | `sha256:7b85cd2bb0a692102608aceb490258ca550ec9a559214f592b7eb746057047f0` |
| global | `zhipu-global-tokenizer-api` · Z.AI Tokenizer API | https://docs.z.ai/api-reference/tools/tokenizer.md | 2026-12-03T07:50:29.368Z | 200 | `sha256:e1eaf1b7ef7949f6ac36046b6b6b873f0728caf8bec10caabbb756f42c0c1d63` |
| global | `zhipu-global-ocr-api` · Z.AI Layout Parsing API | https://docs.z.ai/api-reference/tools/layout-parsing.md | 2026-12-03T07:50:29.361Z | 200 | `sha256:b12e2601a6982eb4681c69ce2cb22043fd41a88aaf4cb55e7e38c2299bd9720c` |
| global | `zhipu-global-tool-calling` · Z.AI Function Calling | https://docs.z.ai/guides/capabilities/function-calling.md | 2026-12-03T07:50:29.413Z | 200 | `sha256:84d63e9dea58fac5cb01b0538fc3da773c96ba620f2e6e000820b47872fceb82` |
| global | `zhipu-global-structured-output` · Z.AI Structured Output | https://docs.z.ai/guides/capabilities/struct-output.md | 2026-12-03T07:50:29.414Z | 200 | `sha256:309d887bad4953579a0240465eeecbd2d6d7f6dfaa47096615dace7334957cff` |
| global | `zhipu-global-web-search` · Z.AI Web Search | https://docs.z.ai/api-reference/tools/web-search.md | 2026-12-03T07:50:29.460Z | 200 | `sha256:2ade723e8e4346a50ab46712d44a85515c5a4f74427a5b41fbc5c330e2478823` |
| global | `zhipu-global-web-reader` · Z.AI Web Reader | https://docs.z.ai/api-reference/tools/web-reader.md | 2026-12-03T07:50:29.445Z | 200 | `sha256:bf2b4609b55ffff3af7ade4798901a5bdf445d3297bb8d99e48a1d0886408776` |
| global | `zhipu-global-file-upload` · Z.AI File Upload | https://docs.z.ai/api-reference/agents/file-upload.md | 2026-12-03T07:50:29.460Z | 200 | `sha256:0ce323aaaba1bed7885a0ad4ee57bd9b97d2926295f9cf6c9aa91e0441be5d99` |
| global | `zhipu-global-agent-api` · Z.AI Agent API | https://docs.z.ai/api-reference/agents/agent.md | 2026-12-03T07:50:29.455Z | 200 | `sha256:9d707d34691cfdb85d504751a3a81a2cf79d429fad2d36c85b6b71f28aeba2c8` |
| global | `zhipu-global-agent-result-api` · Z.AI Asynchronous Agent Result API | https://docs.z.ai/api-reference/agents/get-async-result.md | 2026-12-03T07:50:29.439Z | 200 | `sha256:64adf7d5bbb9119a7209cb8ffd95335edcbc66f615a458d3b9a3dee78aaf4326` |
| global | `zhipu-global-agent-conversation-api` · Z.AI Agent Conversation History API | https://docs.z.ai/api-reference/agents/agent-conversation.md | 2026-12-03T07:50:29.469Z | 200 | `sha256:659741bbddea8361078f16ccc7c4e3f84ab40bf9acbe38ba794b79b8f39b9ad0` |
| global | `zhipu-global-coding-plan` · Z.AI GLM Coding Plan | https://docs.z.ai/devpack/overview.md | 2026-12-03T07:50:29.447Z | 200 | `sha256:8ca8b455c583a4dbee77851cabdafa43e352ee4e82f9a3aeb3a08ed0f87e5ec2` |
| global | `zhipu-global-coding-plan-quick-start` · Z.AI GLM Coding Plan API Endpoints | https://docs.z.ai/devpack/quick-start.md | 2026-12-03T07:50:29.489Z | 200 | `sha256:222252027a804c0e0f949b1e4b034ae329bd72505278535409123f911a4600f6` |
| global | `zhipu-global-coding-plan-key-management` · Z.AI Coding Plan and Standard API Key Management | https://docs.z.ai/devpack/notice/api-key-management.md | 2026-12-03T07:50:29.473Z | 200 | `sha256:5e487aa8e2f99171733f112c558610a0fbe0a24a101a9411453a6cd26eb866e7` |

## zhipu 专属证据与核对说明

#### 适配器核对边界

本节不重复展开当前目录、价格原文、模型清单或完整 API 路径。字段级新增、更新与缺席待核实项仅见上方变更摘要；来源快照与完整机器事实保存在候选 JSON。

候选仅表示官方来源观察，不代表字段已核验、供应已确认或数据已发布。目录缺席不单独构成退役结论。

---

# zhipu 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `zhipu` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-03T07:50:29.489Z |
| 前一候选指纹 | `sha256:4c4d4c7d2dac8b954d7daa00fc28622fafe3000824f4e808064cfe1dc82c12f4` |
| 本次候选指纹 | `sha256:e7e3fc401fdf7d0bd61e4b4e74237444d131f6d4560c556c1ca4f6e86d86fb23` |
| 来源快照 | 54 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 117 项，更新 24 项，缺席待核实 3 项。

## 字段变化

### 文档观察

#### 来源 / zhipu-cn-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt;     "model": "glm-5.3", | 差异片段（新增；相同内容已省略）：&gt;     "model": "glm-5.4", |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-batch-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionVisionRequest'<br>title: 视觉模型<br>description: 普通对话模型请求，支持纯文本对话和工具调用<br>description: 调用的模型代码。`GLM-5.3` 是最新的旗舰模型系列，提供了复杂推理、超长上下文、极致推理速度。<br>对话消息列表，包含当前对话的完整上下文信息。每条消息都有特定的角色和内容，模型会根据这些消息生成回复。消息按时间顺序排列，支持四种角色：`system`（系统消息，用于设定`AI`的行为和角色）、`user`（用户消息，来自用户的输入）、`assistant`（助手消息，来自`AI`的回复）、`tool`（工具消息，工具调用的结果）。普通对话模型主要支持纯文本内容。注意不能只包含系统消息或助手消息。<br>ChatCompletionVisionRequest:<br>description: 视觉模型请求，支持多模态内容（文本、图片、视频、文件）<br>description: 调用的视觉模型代码。`GLM-5.3-Flash` 系列支持视觉理解，具备卓越的多模态理解能力和工具调用能力。<br>对话消息列表，包含当前对话的完整上下文信息。每条消息都有特定的角色和内容，模型会根据这些消息生成回复。消息按时间顺序排列，支持角色：`system`（系统消息，用于设定`AI`的行为和角色）、`user`（用户消息，来自用户的输入）、`assistant`（助手消息，来自`AI`的回复）。视觉模型支持纯文本和多模态内容（文本、图片、视频、文件）。注意不能只包含系统或助手消息。<br>description: 多模态消息内容，支持文本、图片、文件、视频（可从上方切换至文本消息）<br>控制模型的推理程度，`thinking` 开启时生效，默认 `max`。`GLM-5.3-FLASH` 系列模型支持 low /<br>是否开启思维链(`GLM-5.3` `GLM-5.3-FLASH`系列限制只能开启，由 `reasoning_effort` | 差异项（新增；相同内容已省略）：description: 语言模型请求，支持纯文本对话、工具调用和多模态内容（文本、图片、视频、文件）<br>是最新的旗舰模型系列，提供了复杂推理、超长上下文、极致推理速度；`GLM-5.4`、`GLM-5.3-Flash`<br>系列支持视觉理解，具备卓越的多模态理解能力和工具调用能力。<br>对话消息列表，包含当前对话的完整上下文信息。每条消息都有特定的角色和内容，模型会根据这些消息生成回复。消息按时间顺序排列，支持四种角色：`system`（系统消息，用于设定`AI`的行为和角色）、`user`（用户消息，来自用户的输入）、`assistant`（助手消息，来自`AI`的回复）、`tool`（工具消息，工具调用的结果）。`user`<br>消息支持纯文本和多模态内容（文本、图片、视频、文件），其中图片、视频、文件输入仅 `GLM-5.4`、`GLM-5.3-Flash`<br>等支持视觉理解的模型支持。注意不能只包含系统消息或助手消息。<br>多模态消息内容，支持文本、图片、文件、视频（可从上方切换至文本消息）。图片、视频、文件类型仅<br>系列、`AutoGLM-Phone` 等支持视觉理解的模型支持。<br>`reasoning_effort` 控制思考强度。其它模型当开启后 `GLM-5.2` `GLM-5.1` `GLM-5` |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionTextRequest'<br>title: 文本模型<br>- $ref: '#/components/schemas/ChatCompletionVisionRequest'<br>title: 视觉模型<br>model: glm-5.3 | 差异片段（新增；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionLanguageRequest'<br>title: 语言模型<br>model: glm-5.4<br>temperature: 1<br>stream: false |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionTextRequest'<br>- $ref: '#/components/schemas/ChatCompletionVisionRequest' | 差异项（新增；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionLanguageRequest' |

#### 来源 / zhipu-cn-claude-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：model="glm-5.3",  # 使用智谱模型<br>&gt;     "model": "glm-5.3",<br>&gt;     model="glm-5.3", | 差异片段（新增；相同内容已省略）：model="glm-5.4",  # 使用智谱模型<br>&gt;     "model": "glm-5.4",<br>&gt;     model="glm-5.4", |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-coding-plan-quick-start

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-coding-plan

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：GLM-5.3-Flash（含视觉理解 MCP） | 差异项（新增；相同内容已省略）：（含视觉理解 MCP） |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：GLM-5.3-Flash（含视觉理解 MCP）<br>2.3<br>0.56<br>8<br>&#124; 95% &#124; GLM-5.3-Flash &#124; 1.46～2.92 &#124; 8.77～17.55 &#124; 20.47～40.95 &#124;<br>&#124; 96% &#124; GLM-5.3-Flash &#124; 1.50～3.00 &#124; 9.00～18.01 &#124; 21.01～42.02 &#124;<br>&#124; 98% &#124; GLM-5.3-Flash &#124; 1.58～3.17 &#124; 9.50～19.00 &#124; 22.17～44.33 &#124;<br>&gt;<br>&gt; * 入门指南<br>&gt; * 实战教程<br>&gt; * 应用案例 | 差异片段（新增；相同内容已省略）：GLM-5.3-Flash\<br>（含视觉理解 MCP）<br>~~2.3~~ 1.15<br>~~0.56~~ 0.28<br>~~8~~ 4<br>&gt; [!TIP]<br>&gt;<br>&gt; **限时活动**：11 月 24 日至 12 月 24 日，调用 GLM-5.3-Flash 所产生的消耗全部按原抵扣系数的 50% 结算，即可用额度为原来的 2 倍。[查看 Flash 模型搭配使用指南](https://docs.bigmodel.cn/cn/coding-plan/learning-resources/flash-and-glm-5-4.md)。<br>&#124; 95% &#124; GLM-5.3-Flash &#124; ~~1.46～2.92~~ 2.92～5.84 &#124; ~~8.77～17.55~~ 17.54～35.10 &#124; ~~20.47～40.95~~ 40.94～81.90 &#124;<br>&#124; 96% &#124; GLM-5.3-Flash &#124; ~~1.50～3.00~~ 3.00～6.00 &#124; ~~9.00～18.01~~ 18.00～36.02 &#124; ~~21.01～42.02~~ 42.02～84.04 &#124;<br>&#124; 98% &#124; GLM-5.3-Flash &#124; ~~1.58～3.17~~ 3.16～6.34 &#124; ~~9.50～19.00~~ 19.00～38.00 &#124; ~~22.17～44.33~~ 44.34～88.66 &#124; |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&gt; **限时活动**：11 月 24 日至 12 月 24 日，调用 GLM-5.3-Flash 所产生的消耗全部按原抵扣系数的 50% 结算，即可用额度为原来的 2 倍。[查看 Flash 模型搭配使用指南](https://docs.bigmodel.cn/cn/coding-plan/learning-resources/flash-and-glm-5-4.md)。 |
| tables › 记录 可用额度参考 › rows | 更新 | • • 95%<br>• GLM-5.4<br>• 0.72～1.46<br>• 4.4～8.70<br>• 10.14～20.28<br>• • 95%<br>• GLM-5.3<br>• 0.48～0.97<br>• 2.90～5.80<br>• 6.76～13.52<br>• • 95%<br>• GLM-5.3-Flash<br>• 1.46～2.92<br>• 8.77～17.55<br>• 20.47～40.95<br>• • 96%<br>• GLM-5.4<br>• 0.75～1.49<br>• 4.46～8.93<br>• 10.41～20.81<br>• • 96%<br>• GLM-5.3<br>• 0.50～0.99<br>• 2.97～5.95<br>• 6.94～13.87<br>• • 96%<br>• GLM-5.3-Flash<br>• 1.50～3.00<br>• 9.00～18.01<br>• 21.01～42.02<br>• • 98%<br>• GLM-5.4<br>• 0.78～1.56<br>• 4.7～9.41<br>• 10.97～21.95<br>• • 98%<br>• GLM-5.3<br>• 0.52～1.04<br>• 3.13～6.27<br>• 7.31～14.63<br>• • 98%<br>• GLM-5.3-Flash<br>• 1.58～3.17<br>• 9.50～19.00<br>• 22.17～44.33 | • • 95%<br>• GLM-5.4<br>• 0.72～1.46<br>• 4.4～8.70<br>• 10.14～20.28<br>• • 95%<br>• GLM-5.3<br>• 0.48～0.97<br>• 2.90～5.80<br>• 6.76～13.52<br>• • 95%<br>• GLM-5.3-Flash<br>• ~~1.46～2.92~~ 2.92～5.84<br>• ~~8.77～17.55~~ 17.54～35.10<br>• ~~20.47～40.95~~ 40.94～81.90<br>• • 96%<br>• GLM-5.4<br>• 0.75～1.49<br>• 4.46～8.93<br>• 10.41～20.81<br>• • 96%<br>• GLM-5.3<br>• 0.50～0.99<br>• 2.97～5.95<br>• 6.94～13.87<br>• • 96%<br>• GLM-5.3-Flash<br>• ~~1.50～3.00~~ 3.00～6.00<br>• ~~9.00～18.01~~ 18.00～36.02<br>• ~~21.01～42.02~~ 42.02～84.04<br>• • 98%<br>• GLM-5.4<br>• 0.78～1.56<br>• 4.7～9.41<br>• 10.97～21.95<br>• • 98%<br>• GLM-5.3<br>• 0.52～1.04<br>• 3.13～6.27<br>• 7.31～14.63<br>• • 98%<br>• GLM-5.3-Flash<br>• ~~1.58～3.17~~ 3.16～6.34<br>• ~~9.50～19.00~~ 19.00～38.00<br>• ~~22.17～44.33~~ 44.34～88.66 |

#### 来源 / zhipu-cn-content-safety-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-embedding-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-file-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-file-parser-result-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-file-parser-sync-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-file-parser

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-image-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-managed-agents-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-managed-agents-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-model-catalog

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-ocr-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-ocr-service-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-openai-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&#124; GLM-5.4 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124; 图片、视频、文件、文本 &#124; |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt; &#124; CogView-3-Flash &#124; 图像生成 &#124; 多分辨率 &#124; 免费 &#124; 不支持 &#124; | 差异片段（新增；相同内容已省略）：&#124; GLM-5.4 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124; 图片、视频、文件、文本 &#124; |
| extraction | 新增 | 未记录 | 未记录 |
| structured records | 更新 | 列表（57 项）<details><summary>展开完整内容</summary><ul><li>市场（market）：cn<br>模型 ID（model_id）：CogVideoX-2<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• CogVideoX-2<br>• 视频生成<br>• 多分辨率<br>• 0.5 元/次<br>• 0.25 元/次<br>text：&#124; CogVideoX-2 &#124; 视频生成 &#124; 多分辨率 &#124; 0.5 元/次 &#124; 0.25 元/次 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：CogVideoX-3<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• CogVideoX-3<br>• 视频生成<br>• 多分辨率<br>• 1 元/次<br>• 不支持<br>text：&#124; CogVideoX-3 &#124; 视频生成 &#124; 多分辨率 &#124; 1 元/次 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：CogVideoX-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• CogVideoX-Flash<br>• 视频生成<br>• 多分辨率<br>• 免费<br>• 不支持<br>text：&#124; CogVideoX-Flash &#124; 视频生成 &#124; 多分辨率 &#124; 免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：Embedding-2<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：向量模型<br>headers：• 模型名称<br>• 简介<br>• 上下文长度<br>• 单价（元/百万 Tokens）<br>• Batch API 定价（元/百万 Tokens）<br>cells：• Embedding-2<br>• V2<br>• 8K<br>• 0.5<br>• 0.25<br>text：&#124; Embedding-2 &#124; V2 &#124; 8K &#124; 0.5 &#124; 0.25 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：Embedding-3<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：向量模型<br>headers：• 模型名称<br>• 简介<br>• 上下文长度<br>• 单价（元/百万 Tokens）<br>• Batch API 定价（元/百万 Tokens）<br>cells：• Embedding-3<br>• V3<br>• 8K<br>• 0.5<br>• 0.25<br>text：&#124; Embedding-3 &#124; V3 &#124; 8K &#124; 0.5 &#124; 0.25 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Air-250414<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Air-250414<br>• 128K<br>• 0.5<br>• 0.5<br>• 限时免费<br>• 0.25<br>text：&#124; GLM-4-Air-250414 &#124; 128K &#124; 0.5 &#124; 0.5 &#124; 限时免费 &#124; 0.25 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-AirX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-AirX<br>• 8K<br>• 10<br>• 10<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4-AirX &#124; 8K &#124; 10 &#124; 10 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Assistant<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Assistant<br>• 128K<br>• 5<br>• 5<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4-Assistant &#124; 128K &#124; 5 &#124; 5 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Flash-250414<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Flash-250414<br>• 128K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4-Flash-250414 &#124; 128K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-FlashX-250414<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-FlashX-250414<br>• 128K<br>• 0.1<br>• 0.1<br>• 限时免费<br>• 0.05<br>text：&#124; GLM-4-FlashX-250414 &#124; 128K &#124; 0.1 &#124; 0.1 &#124; 限时免费 &#124; 0.05 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Long<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Long<br>• 1M<br>• 1<br>• 1<br>• 限时免费<br>• 0.5<br>text：&#124; GLM-4-Long &#124; 1M &#124; 1 &#124; 1 &#124; 限时免费 &#124; 0.5 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Plus<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Plus<br>• 128K<br>• 5<br>• 5<br>• 限时免费<br>• 2.5<br>text：&#124; GLM-4-Plus &#124; 128K &#124; 5 &#124; 5 &#124; 限时免费 &#124; 2.5 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Voice<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-4-Voice<br>• 语音模型<br>• 文本、音频<br>• 80 元/百万 Tokens<br>text：&#124; GLM-4-Voice &#124; 语音模型 &#124; 文本、音频 &#124; 80 元/百万 Tokens &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.1V-Thinking-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.1V-Thinking-Flash<br>• 64K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4.1V-Thinking-Flash &#124; 64K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.1V-Thinking-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.1V-Thinking-FlashX<br>• 64K<br>• 2<br>• 2<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4.1V-Thinking-FlashX &#124; 64K &#124; 2 &#124; 2 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5-Air<br>• 输入 \[0, 32K)，输出 \[0, 0.2K)<br>• 0.8<br>• 2<br>• 限时免费<br>• 0.16<br>text：&#124; GLM-4.5-Air &#124; 输入 \[0, 32K)，输出 \[0, 0.2K) &#124; 0.8 &#124; 2 &#124; 限时免费 &#124; 0.16 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5-Air<br>• 输入 \[0, 32K)，输出 ≥0.2K<br>• 0.8<br>• 6<br>• 限时免费<br>• 0.16<br>text：&#124; GLM-4.5-Air &#124; 输入 \[0, 32K)，输出 ≥0.2K &#124; 0.8 &#124; 6 &#124; 限时免费 &#124; 0.16 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5-Air<br>• 输入 \[32K, 128K)<br>• 1.2<br>• 8<br>• 限时免费<br>• 0.24<br>text：&#124; GLM-4.5-Air &#124; 输入 \[32K, 128K) &#124; 1.2 &#124; 8 &#124; 限时免费 &#124; 0.24 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5V<br>• 输入长度 \[0, 32K)<br>• 2<br>• 6<br>• 限时免费<br>• 0.4<br>text：&#124; GLM-4.5V &#124; 输入长度 \[0, 32K) &#124; 2 &#124; 6 &#124; 限时免费 &#124; 0.4 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5V<br>• 输入长度 \[32K, 64K)<br>• 4<br>• 12<br>• 限时免费<br>• 0.8<br>text：&#124; GLM-4.5V &#124; 输入长度 \[32K, 64K) &#124; 4 &#124; 12 &#124; 限时免费 &#124; 0.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V<br>• 输入长度 \[0, 32K)<br>• 1<br>• 3<br>• 限时免费<br>• 0.2<br>text：&#124; GLM-4.6V &#124; 输入长度 \[0, 32K) &#124; 1 &#124; 3 &#124; 限时免费 &#124; 0.2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V<br>• 输入长度 \[32K, 128K)<br>• 2<br>• 6<br>• 限时免费<br>• 0.4<br>text：&#124; GLM-4.6V &#124; 输入长度 \[32K, 128K) &#124; 2 &#124; 6 &#124; 限时免费 &#124; 0.4 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V-Flash<br>• —<br>• 免费<br>• 免费<br>• 限时免费<br>• 免费<br>text：&#124; GLM-4.6V-Flash &#124; — &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 免费 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V-FlashX<br>• 输入长度 \[0, 32K)<br>• 0.15<br>• 1.5<br>• 限时免费<br>• 0.03<br>text：&#124; GLM-4.6V-FlashX &#124; 输入长度 \[0, 32K) &#124; 0.15 &#124; 1.5 &#124; 限时免费 &#124; 0.03 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V-FlashX<br>• 输入长度 \[32K, 128K)<br>• 0.3<br>• 3<br>• 限时免费<br>• 0.03<br>text：&#124; GLM-4.6V-FlashX &#124; 输入长度 \[32K, 128K) &#124; 0.3 &#124; 3 &#124; 限时免费 &#124; 0.03 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7<br>• 输入 \[0, 32K)，输出 \[0, 0.2K)<br>• 2<br>• 8<br>• 限时免费<br>• 0.4<br>text：&#124; GLM-4.7 &#124; 输入 \[0, 32K)，输出 \[0, 0.2K) &#124; 2 &#124; 8 &#124; 限时免费 &#124; 0.4 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7<br>• 输入 \[0, 32K)，输出 ≥0.2K<br>• 3<br>• 14<br>• 限时免费<br>• 0.6<br>text：&#124; GLM-4.7 &#124; 输入 \[0, 32K)，输出 ≥0.2K &#124; 3 &#124; 14 &#124; 限时免费 &#124; 0.6 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7<br>• 输入 \[32K, 200K)<br>• 4<br>• 16<br>• 限时免费<br>• 0.8<br>text：&#124; GLM-4.7 &#124; 输入 \[32K, 200K) &#124; 4 &#124; 16 &#124; 限时免费 &#124; 0.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7-Flash<br>• 200K<br>• 免费<br>• 免费<br>• 限时免费<br>• 免费<br>text：&#124; GLM-4.7-Flash &#124; 200K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 免费 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7-FlashX<br>• 200K<br>• 0.5<br>• 3<br>• 限时免费<br>• 0.1<br>text：&#124; GLM-4.7-FlashX &#124; 200K &#124; 0.5 &#124; 3 &#124; 限时免费 &#124; 0.1 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4V-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4V-Flash<br>• 4K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4V-Flash &#124; 4K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4V-Plus-0111<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4V-Plus-0111<br>• 16K<br>• 4<br>• 4<br>• 限时免费<br>• 2<br>text：&#124; GLM-4V-Plus-0111 &#124; 16K &#124; 4 &#124; 4 &#124; 限时免费 &#124; 2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5<br>• 输入长度 \[0, 32K)<br>• 4<br>• 18<br>• 限时免费<br>• 1<br>text：&#124; GLM-5 &#124; 输入长度 \[0, 32K) &#124; 4 &#124; 18 &#124; 限时免费 &#124; 1 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5<br>• 输入长度 ≥32K<br>• 6<br>• 22<br>• 限时免费<br>• 1.5<br>text：&#124; GLM-5 &#124; 输入长度 ≥32K &#124; 6 &#124; 22 &#124; 限时免费 &#124; 1.5 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5-Turbo<br>• 输入长度 \[0, 32K)<br>• 5<br>• 22<br>• 限时免费<br>• 1.2<br>text：&#124; GLM-5-Turbo &#124; 输入长度 \[0, 32K) &#124; 5 &#124; 22 &#124; 限时免费 &#124; 1.2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5-Turbo<br>• 输入长度 ≥32K<br>• 7<br>• 26<br>• 限时免费<br>• 1.8<br>text：&#124; GLM-5-Turbo &#124; 输入长度 ≥32K &#124; 7 &#124; 26 &#124; 限时免费 &#124; 1.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.1<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.1<br>• 输入长度 \[0, 32K)<br>• 6<br>• 24<br>• 限时免费<br>• 1.3<br>text：&#124; GLM-5.1 &#124; 输入长度 \[0, 32K) &#124; 6 &#124; 24 &#124; 限时免费 &#124; 1.3 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.1<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.1<br>• 输入长度 ≥32K<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>text：&#124; GLM-5.1 &#124; 输入长度 ≥32K &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.2<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.2<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>text：&#124; GLM-5.2 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.3<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>• 文本<br>text：&#124; GLM-5.3 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124; 文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.3-Flash<br>• 1M<br>• 0.8<br>• 2.8<br>• 限时免费<br>• 0.23<br>• 图片、视频、文件、文本<br>text：&#124; GLM-5.3-Flash &#124; 1M &#124; 0.8 &#124; 2.8 &#124; 限时免费 &#124; 0.23 &#124; 图片、视频、文件、文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.3-FlashX<br>• 1M<br>• 2<br>• 7<br>• 限时免费<br>• 0.57<br>• 图片、视频、文件、文本<br>text：&#124; GLM-5.3-FlashX &#124; 1M &#124; 2 &#124; 7 &#124; 限时免费 &#124; 0.57 &#124; 图片、视频、文件、文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3-FlashX-Legal<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.3-FlashX-Legal<br>• 1M<br>• 2<br>• 7<br>• 限时免费<br>• 0.57<br>text：&#124; GLM-5.3-FlashX-Legal &#124; 1M &#124; 2 &#124; 7 &#124; 限时免费 &#124; 0.57 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5V-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5V-Turbo<br>• 输入长度 \[0, 32K)<br>• 5<br>• 22<br>• 限时免费<br>• 1.2<br>text：&#124; GLM-5V-Turbo &#124; 输入长度 \[0, 32K) &#124; 5 &#124; 22 &#124; 限时免费 &#124; 1.2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5V-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5V-Turbo<br>• 输入长度 ≥32K<br>• 7<br>• 26<br>• 限时免费<br>• 1.8<br>text：&#124; GLM-5V-Turbo &#124; 输入长度 ≥32K &#124; 7 &#124; 26 &#124; 限时免费 &#124; 1.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-ASR-2512<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-ASR-2512<br>• 语音识别<br>• 音频<br>• 输入：16 元/百万 Tokens（约 0.0002 元/秒）；输出：不计费<br>text：&#124; GLM-ASR-2512 &#124; 语音识别 &#124; 音频 &#124; 输入：16 元/百万 Tokens（约 0.0002 元/秒）；输出：不计费 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Image<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• GLM-Image<br>• 图像生成<br>• 多分辨率<br>• 0.1 元/次<br>• 不支持<br>text：&#124; GLM-Image &#124; 图像生成 &#124; 多分辨率 &#124; 0.1 元/次 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-OCR<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-OCR<br>• 32K<br>• 0.2<br>• 0.2<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-OCR &#124; 32K &#124; 0.2 &#124; 0.2 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Realtime-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-Realtime-Air<br>• 实时音视频<br>• 文本、音频、视频<br>• 音频：0.3 元/分钟；视频：2.1 元/分钟<br>text：&#124; GLM-Realtime-Air &#124; 实时音视频 &#124; 文本、音频、视频 &#124; 音频：0.3 元/分钟；视频：2.1 元/分钟 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Realtime-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-Realtime-Flash<br>• 实时音视频<br>• 文本、音频、视频<br>• 音频：0.18 元/分钟；视频：1.2 元/分钟<br>text：&#124; GLM-Realtime-Flash &#124; 实时音视频 &#124; 文本、音频、视频 &#124; 音频：0.18 元/分钟；视频：1.2 元/分钟 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-rerank-pro<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：功能计费<br>headers：• 功能名称<br>• 具体能力<br>• 支持范围<br>• 计费类型<br>• 价格<br>cells：• GLM-rerank-pro<br>• 多模态重排序<br>• 文本、图片、音频、视频<br>• 单价<br>• 0.8 元/百万 Tokens<br>text：&#124; GLM-rerank-pro &#124; 多模态重排序 &#124; 文本、图片、音频、视频 &#124; 单价 &#124; 0.8 元/百万 Tokens &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-TTS<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-TTS<br>• 语音生成<br>• 文本<br>• 2 元/万字符<br>text：&#124; GLM-TTS &#124; 语音生成 &#124; 文本 &#124; 2 元/万字符 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-TTS-Clone<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-TTS-Clone<br>• 音色克隆<br>• 文本、音频<br>• 6 元/次<br>text：&#124; GLM-TTS-Clone &#124; 音色克隆 &#124; 文本、音频 &#124; 6 元/次 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-Air<br>• 128K<br>• 0.5<br>• 0.5<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-Air &#124; 128K &#124; 0.5 &#124; 0.5 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-AirX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-AirX<br>• 32K<br>• 5<br>• 5<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-AirX &#124; 32K &#124; 5 &#124; 5 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-Flash<br>• 128K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-Flash &#124; 128K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-FlashX<br>• 128K<br>• 0.1<br>• 0.1<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-FlashX &#124; 128K &#124; 0.1 &#124; 0.1 &#124; 限时免费 &#124; 不支持 &#124;</li></ul></details> | 列表（58 项）<details><summary>展开完整内容</summary><ul><li>市场（market）：cn<br>模型 ID（model_id）：CogVideoX-2<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• CogVideoX-2<br>• 视频生成<br>• 多分辨率<br>• 0.5 元/次<br>• 0.25 元/次<br>text：&#124; CogVideoX-2 &#124; 视频生成 &#124; 多分辨率 &#124; 0.5 元/次 &#124; 0.25 元/次 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：CogVideoX-3<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• CogVideoX-3<br>• 视频生成<br>• 多分辨率<br>• 1 元/次<br>• 不支持<br>text：&#124; CogVideoX-3 &#124; 视频生成 &#124; 多分辨率 &#124; 1 元/次 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：CogVideoX-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• CogVideoX-Flash<br>• 视频生成<br>• 多分辨率<br>• 免费<br>• 不支持<br>text：&#124; CogVideoX-Flash &#124; 视频生成 &#124; 多分辨率 &#124; 免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：Embedding-2<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：向量模型<br>headers：• 模型名称<br>• 简介<br>• 上下文长度<br>• 单价（元/百万 Tokens）<br>• Batch API 定价（元/百万 Tokens）<br>cells：• Embedding-2<br>• V2<br>• 8K<br>• 0.5<br>• 0.25<br>text：&#124; Embedding-2 &#124; V2 &#124; 8K &#124; 0.5 &#124; 0.25 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：Embedding-3<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：向量模型<br>headers：• 模型名称<br>• 简介<br>• 上下文长度<br>• 单价（元/百万 Tokens）<br>• Batch API 定价（元/百万 Tokens）<br>cells：• Embedding-3<br>• V3<br>• 8K<br>• 0.5<br>• 0.25<br>text：&#124; Embedding-3 &#124; V3 &#124; 8K &#124; 0.5 &#124; 0.25 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Air-250414<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Air-250414<br>• 128K<br>• 0.5<br>• 0.5<br>• 限时免费<br>• 0.25<br>text：&#124; GLM-4-Air-250414 &#124; 128K &#124; 0.5 &#124; 0.5 &#124; 限时免费 &#124; 0.25 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-AirX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-AirX<br>• 8K<br>• 10<br>• 10<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4-AirX &#124; 8K &#124; 10 &#124; 10 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Assistant<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Assistant<br>• 128K<br>• 5<br>• 5<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4-Assistant &#124; 128K &#124; 5 &#124; 5 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Flash-250414<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Flash-250414<br>• 128K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4-Flash-250414 &#124; 128K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-FlashX-250414<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-FlashX-250414<br>• 128K<br>• 0.1<br>• 0.1<br>• 限时免费<br>• 0.05<br>text：&#124; GLM-4-FlashX-250414 &#124; 128K &#124; 0.1 &#124; 0.1 &#124; 限时免费 &#124; 0.05 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Long<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Long<br>• 1M<br>• 1<br>• 1<br>• 限时免费<br>• 0.5<br>text：&#124; GLM-4-Long &#124; 1M &#124; 1 &#124; 1 &#124; 限时免费 &#124; 0.5 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Plus<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4-Plus<br>• 128K<br>• 5<br>• 5<br>• 限时免费<br>• 2.5<br>text：&#124; GLM-4-Plus &#124; 128K &#124; 5 &#124; 5 &#124; 限时免费 &#124; 2.5 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4-Voice<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-4-Voice<br>• 语音模型<br>• 文本、音频<br>• 80 元/百万 Tokens<br>text：&#124; GLM-4-Voice &#124; 语音模型 &#124; 文本、音频 &#124; 80 元/百万 Tokens &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.1V-Thinking-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.1V-Thinking-Flash<br>• 64K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4.1V-Thinking-Flash &#124; 64K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.1V-Thinking-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.1V-Thinking-FlashX<br>• 64K<br>• 2<br>• 2<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4.1V-Thinking-FlashX &#124; 64K &#124; 2 &#124; 2 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5-Air<br>• 输入 \[0, 32K)，输出 \[0, 0.2K)<br>• 0.8<br>• 2<br>• 限时免费<br>• 0.16<br>text：&#124; GLM-4.5-Air &#124; 输入 \[0, 32K)，输出 \[0, 0.2K) &#124; 0.8 &#124; 2 &#124; 限时免费 &#124; 0.16 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5-Air<br>• 输入 \[0, 32K)，输出 ≥0.2K<br>• 0.8<br>• 6<br>• 限时免费<br>• 0.16<br>text：&#124; GLM-4.5-Air &#124; 输入 \[0, 32K)，输出 ≥0.2K &#124; 0.8 &#124; 6 &#124; 限时免费 &#124; 0.16 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5-Air<br>• 输入 \[32K, 128K)<br>• 1.2<br>• 8<br>• 限时免费<br>• 0.24<br>text：&#124; GLM-4.5-Air &#124; 输入 \[32K, 128K) &#124; 1.2 &#124; 8 &#124; 限时免费 &#124; 0.24 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5V<br>• 输入长度 \[0, 32K)<br>• 2<br>• 6<br>• 限时免费<br>• 0.4<br>text：&#124; GLM-4.5V &#124; 输入长度 \[0, 32K) &#124; 2 &#124; 6 &#124; 限时免费 &#124; 0.4 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.5V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.5V<br>• 输入长度 \[32K, 64K)<br>• 4<br>• 12<br>• 限时免费<br>• 0.8<br>text：&#124; GLM-4.5V &#124; 输入长度 \[32K, 64K) &#124; 4 &#124; 12 &#124; 限时免费 &#124; 0.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V<br>• 输入长度 \[0, 32K)<br>• 1<br>• 3<br>• 限时免费<br>• 0.2<br>text：&#124; GLM-4.6V &#124; 输入长度 \[0, 32K) &#124; 1 &#124; 3 &#124; 限时免费 &#124; 0.2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V<br>• 输入长度 \[32K, 128K)<br>• 2<br>• 6<br>• 限时免费<br>• 0.4<br>text：&#124; GLM-4.6V &#124; 输入长度 \[32K, 128K) &#124; 2 &#124; 6 &#124; 限时免费 &#124; 0.4 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V-Flash<br>• —<br>• 免费<br>• 免费<br>• 限时免费<br>• 免费<br>text：&#124; GLM-4.6V-Flash &#124; — &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 免费 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V-FlashX<br>• 输入长度 \[0, 32K)<br>• 0.15<br>• 1.5<br>• 限时免费<br>• 0.03<br>text：&#124; GLM-4.6V-FlashX &#124; 输入长度 \[0, 32K) &#124; 0.15 &#124; 1.5 &#124; 限时免费 &#124; 0.03 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.6V-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.6V-FlashX<br>• 输入长度 \[32K, 128K)<br>• 0.3<br>• 3<br>• 限时免费<br>• 0.03<br>text：&#124; GLM-4.6V-FlashX &#124; 输入长度 \[32K, 128K) &#124; 0.3 &#124; 3 &#124; 限时免费 &#124; 0.03 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7<br>• 输入 \[0, 32K)，输出 \[0, 0.2K)<br>• 2<br>• 8<br>• 限时免费<br>• 0.4<br>text：&#124; GLM-4.7 &#124; 输入 \[0, 32K)，输出 \[0, 0.2K) &#124; 2 &#124; 8 &#124; 限时免费 &#124; 0.4 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7<br>• 输入 \[0, 32K)，输出 ≥0.2K<br>• 3<br>• 14<br>• 限时免费<br>• 0.6<br>text：&#124; GLM-4.7 &#124; 输入 \[0, 32K)，输出 ≥0.2K &#124; 3 &#124; 14 &#124; 限时免费 &#124; 0.6 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7<br>• 输入 \[32K, 200K)<br>• 4<br>• 16<br>• 限时免费<br>• 0.8<br>text：&#124; GLM-4.7 &#124; 输入 \[32K, 200K) &#124; 4 &#124; 16 &#124; 限时免费 &#124; 0.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7-Flash<br>• 200K<br>• 免费<br>• 免费<br>• 限时免费<br>• 免费<br>text：&#124; GLM-4.7-Flash &#124; 200K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 免费 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4.7-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4.7-FlashX<br>• 200K<br>• 0.5<br>• 3<br>• 限时免费<br>• 0.1<br>text：&#124; GLM-4.7-FlashX &#124; 200K &#124; 0.5 &#124; 3 &#124; 限时免费 &#124; 0.1 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4V-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4V-Flash<br>• 4K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-4V-Flash &#124; 4K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-4V-Plus-0111<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-4V-Plus-0111<br>• 16K<br>• 4<br>• 4<br>• 限时免费<br>• 2<br>text：&#124; GLM-4V-Plus-0111 &#124; 16K &#124; 4 &#124; 4 &#124; 限时免费 &#124; 2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5<br>• 输入长度 \[0, 32K)<br>• 4<br>• 18<br>• 限时免费<br>• 1<br>text：&#124; GLM-5 &#124; 输入长度 \[0, 32K) &#124; 4 &#124; 18 &#124; 限时免费 &#124; 1 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5<br>• 输入长度 ≥32K<br>• 6<br>• 22<br>• 限时免费<br>• 1.5<br>text：&#124; GLM-5 &#124; 输入长度 ≥32K &#124; 6 &#124; 22 &#124; 限时免费 &#124; 1.5 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5-Turbo<br>• 输入长度 \[0, 32K)<br>• 5<br>• 22<br>• 限时免费<br>• 1.2<br>text：&#124; GLM-5-Turbo &#124; 输入长度 \[0, 32K) &#124; 5 &#124; 22 &#124; 限时免费 &#124; 1.2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5-Turbo<br>• 输入长度 ≥32K<br>• 7<br>• 26<br>• 限时免费<br>• 1.8<br>text：&#124; GLM-5-Turbo &#124; 输入长度 ≥32K &#124; 7 &#124; 26 &#124; 限时免费 &#124; 1.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.1<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.1<br>• 输入长度 \[0, 32K)<br>• 6<br>• 24<br>• 限时免费<br>• 1.3<br>text：&#124; GLM-5.1 &#124; 输入长度 \[0, 32K) &#124; 6 &#124; 24 &#124; 限时免费 &#124; 1.3 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.1<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.1<br>• 输入长度 ≥32K<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>text：&#124; GLM-5.1 &#124; 输入长度 ≥32K &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.2<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.2<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>text：&#124; GLM-5.2 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.3<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>• 文本<br>text：&#124; GLM-5.3 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124; 文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.3-Flash<br>• 1M<br>• 0.8<br>• 2.8<br>• 限时免费<br>• 0.23<br>• 图片、视频、文件、文本<br>text：&#124; GLM-5.3-Flash &#124; 1M &#124; 0.8 &#124; 2.8 &#124; 限时免费 &#124; 0.23 &#124; 图片、视频、文件、文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.3-FlashX<br>• 1M<br>• 2<br>• 7<br>• 限时免费<br>• 0.57<br>• 图片、视频、文件、文本<br>text：&#124; GLM-5.3-FlashX &#124; 1M &#124; 2 &#124; 7 &#124; 限时免费 &#124; 0.57 &#124; 图片、视频、文件、文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.3-FlashX-Legal<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5.3-FlashX-Legal<br>• 1M<br>• 2<br>• 7<br>• 限时免费<br>• 0.57<br>text：&#124; GLM-5.3-FlashX-Legal &#124; 1M &#124; 2 &#124; 7 &#124; 限时免费 &#124; 0.57 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5.4<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：最新模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>• 输入模态<br>cells：• GLM-5.4<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>• 图片、视频、文件、文本<br>text：&#124; GLM-5.4 &#124; 1M &#124; 8 &#124; 28 &#124; 限时免费 &#124; 2 &#124; 图片、视频、文件、文本 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5V-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5V-Turbo<br>• 输入长度 \[0, 32K)<br>• 5<br>• 22<br>• 限时免费<br>• 1.2<br>text：&#124; GLM-5V-Turbo &#124; 输入长度 \[0, 32K) &#124; 5 &#124; 22 &#124; 限时免费 &#124; 1.2 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-5V-Turbo<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-5V-Turbo<br>• 输入长度 ≥32K<br>• 7<br>• 26<br>• 限时免费<br>• 1.8<br>text：&#124; GLM-5V-Turbo &#124; 输入长度 ≥32K &#124; 7 &#124; 26 &#124; 限时免费 &#124; 1.8 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-ASR-2512<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-ASR-2512<br>• 语音识别<br>• 音频<br>• 输入：16 元/百万 Tokens（约 0.0002 元/秒）；输出：不计费<br>text：&#124; GLM-ASR-2512 &#124; 语音识别 &#124; 音频 &#124; 输入：16 元/百万 Tokens（约 0.0002 元/秒）；输出：不计费 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Image<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：多模态生成<br>headers：• 模型名称<br>• 简介<br>• 规格<br>• 单价<br>• Batch API 定价<br>cells：• GLM-Image<br>• 图像生成<br>• 多分辨率<br>• 0.1 元/次<br>• 不支持<br>text：&#124; GLM-Image &#124; 图像生成 &#124; 多分辨率 &#124; 0.1 元/次 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-OCR<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：视觉理解<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-OCR<br>• 32K<br>• 0.2<br>• 0.2<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-OCR &#124; 32K &#124; 0.2 &#124; 0.2 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Realtime-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-Realtime-Air<br>• 实时音视频<br>• 文本、音频、视频<br>• 音频：0.3 元/分钟；视频：2.1 元/分钟<br>text：&#124; GLM-Realtime-Air &#124; 实时音视频 &#124; 文本、音频、视频 &#124; 音频：0.3 元/分钟；视频：2.1 元/分钟 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Realtime-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-Realtime-Flash<br>• 实时音视频<br>• 文本、音频、视频<br>• 音频：0.18 元/分钟；视频：1.2 元/分钟<br>text：&#124; GLM-Realtime-Flash &#124; 实时音视频 &#124; 文本、音频、视频 &#124; 音频：0.18 元/分钟；视频：1.2 元/分钟 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-rerank-pro<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：功能计费<br>headers：• 功能名称<br>• 具体能力<br>• 支持范围<br>• 计费类型<br>• 价格<br>cells：• GLM-rerank-pro<br>• 多模态重排序<br>• 文本、图片、音频、视频<br>• 单价<br>• 0.8 元/百万 Tokens<br>text：&#124; GLM-rerank-pro &#124; 多模态重排序 &#124; 文本、图片、音频、视频 &#124; 单价 &#124; 0.8 元/百万 Tokens &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-TTS<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-TTS<br>• 语音生成<br>• 文本<br>• 2 元/万字符<br>text：&#124; GLM-TTS &#124; 语音生成 &#124; 文本 &#124; 2 元/万字符 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-TTS-Clone<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：语音模型<br>headers：• 模型名称<br>• 简介<br>• 支持模态<br>• 单价<br>cells：• GLM-TTS-Clone<br>• 音色克隆<br>• 文本、音频<br>• 6 元/次<br>text：&#124; GLM-TTS-Clone &#124; 音色克隆 &#124; 文本、音频 &#124; 6 元/次 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-Air<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-Air<br>• 128K<br>• 0.5<br>• 0.5<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-Air &#124; 128K &#124; 0.5 &#124; 0.5 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-AirX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-AirX<br>• 32K<br>• 5<br>• 5<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-AirX &#124; 32K &#124; 5 &#124; 5 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-Flash<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-Flash<br>• 128K<br>• 免费<br>• 免费<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-Flash &#124; 128K &#124; 免费 &#124; 免费 &#124; 限时免费 &#124; 不支持 &#124;</li><li>市场（market）：cn<br>模型 ID（model_id）：GLM-Z1-FlashX<br>pricing row：来源 ID（source_id）：zhipu-cn-pricing<br>section：文本模型<br>headers：• 模型名称<br>• 上下文<br>• 输入单价（元/百万 Tokens）<br>• 输出单价（元/百万 Tokens）<br>• 缓存存储（元/百万 Tokens/小时）<br>• 缓存命中（元/百万 Tokens）<br>cells：• GLM-Z1-FlashX<br>• 128K<br>• 0.1<br>• 0.1<br>• 限时免费<br>• 不支持<br>text：&#124; GLM-Z1-FlashX &#124; 128K &#124; 0.1 &#124; 0.1 &#124; 限时免费 &#124; 不支持 &#124;</li></ul></details> |
| tables › 记录 最新模型 › rows › 记录 GLM-5.4 | 新增 | 未记录 | • GLM-5.4<br>• 1M<br>• 8<br>• 28<br>• 限时免费<br>• 2<br>• 图片、视频、文件、文本 |

#### 来源 / zhipu-cn-rerank-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-responses-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |
| tables › 记录 常用参数说明 › rows › 记录 model | 更新 | 差异项（删除；相同内容已省略）：模型编码，例如 `glm-5.3` | 差异项（新增；相同内容已省略）：模型编码，例如 `glm-5.4` |

#### 来源 / zhipu-cn-speech-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-structured-output

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：model="glm-5.2",<br>&gt;     model="glm-5.2",<br>&gt;     model="glm-5.2", | 差异片段（新增；相同内容已省略）：model="glm-5.4",<br>&gt;     model="glm-5.4",<br>&gt;     model="glm-5.4", |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-tokenizer-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：model: glm-5.3 | 差异片段（新增；相同内容已省略）：model: glm-5.4 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-tool-calling

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt;     model="glm-5.3",  # 使用支持函数调用的模型 | 差异片段（新增；相同内容已省略）：&gt;     model="glm-5.4",  # 使用支持函数调用的模型 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-tts-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-video-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-web-reader-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-web-search-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-cn-web-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-agent-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-agent-conversation-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-agent-result-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-api-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt;     "model": "glm-5.3",<br>"model": "glm-5.3", | 差异片段（新增；相同内容已省略）：&gt;     "model": "glm-5.4",<br>"model": "glm-5.4", |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-chat-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionVisionRequest'<br>title: Vision Model<br>ChatCompletionVisionRequest:<br>and tool calling capabilities. The `glm-5.3-flashx-legal` variant is<br>video, file<br>`reasoning_effort`; for other models, when enabled, GLM-5.2 GLM-5.1 | 差异项（新增；相同内容已省略）：video, file. Only supported by the `GLM-5.4` and<br>Tool Call](/guides/tools/stream-tool)<br>is controlled by `reasoning_effort`; for other models, when enabled, |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：oneOf:<br>- $ref: '#/components/schemas/ChatCompletionTextRequest'<br>title: Text Model<br>- $ref: '#/components/schemas/ChatCompletionVisionRequest'<br>title: Vision Model<br>model: glm-5.3<br>model: glm-5.3<br>model: glm-5.3<br>model: glm-5.3 | 差异片段（新增；相同内容已省略）：$ref: '#/components/schemas/ChatCompletionLanguageRequest'<br>model: glm-5.4<br>model: glm-5.4<br>model: glm-5.4<br>model: glm-5.4<br>messages:<br>- role: user<br>content:<br>- type: image_url |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：- $ref: '#/components/schemas/ChatCompletionTextRequest'<br>- $ref: '#/components/schemas/ChatCompletionVisionRequest' | 差异项（新增；相同内容已省略）：$ref: '#/components/schemas/ChatCompletionLanguageRequest' |

#### 来源 / zhipu-global-coding-plan-key-management

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-coding-plan-quick-start

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-coding-plan

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：2.3<br>0.56<br>8 | 差异片段（新增；相同内容已省略）：~~2.3~~ 1.15<br>~~0.56~~ 0.28<br>~~8~~ 4 |
| extraction | 新增 | 未记录 | 未记录 |
| tables › 记录 Estimated Token Allowance › headers | 缺席待核实 | • Cache Hit Rate<br>• Model<br>• Lite (M Tokens/week)<br>• Pro (M Tokens/week)<br>• Max (M Tokens/week) | 未记录 |
| tables › 记录 Estimated Token Allowance › heading | 缺席待核实 | Estimated Token Allowance | 未记录 |
| tables › 记录 Estimated Token Allowance › rows | 缺席待核实 | • • 95%<br>• GLM‑5.4<br>• 72–146<br>• 440–870<br>• 1,014–2,028<br>• • 95%<br>• GLM‑5.3<br>• 48–97<br>• 290–580<br>• 676–1,352<br>• • 95%<br>• GLM‑5.3‑Flash<br>• 146～292<br>• 877–1,755<br>• 2,047–4,095<br>• • 96%<br>• GLM‑5.4<br>• 75–149<br>• 446–893<br>• 1,041–2,081<br>• • 96%<br>• GLM‑5.3<br>• 50–99<br>• 297–595<br>• 694–1,387<br>• • 96%<br>• GLM‑5.3‑Flash<br>• 150–300<br>• 900–1,801<br>• 2,101–4,202<br>• • 98%<br>• GLM‑5.4<br>• 78–156<br>• 470–941<br>• 1,097–2,195<br>• • 98%<br>• GLM‑5.3<br>• 52–104<br>• 313–627<br>• 731–1,463<br>• • 98%<br>• GLM‑5.3‑Flash<br>• 158–317<br>• 950–1,900<br>• 2,217–4,433 | 未记录 |

#### 来源 / zhipu-global-file-upload

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-image-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-image-async-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-image-result-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-model-catalog

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-ocr-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | &gt; ## Documentation Index<br>&gt; Fetch the complete documentation index at: https://docs.z.ai/llms.txt<br>&gt; Use this file to discover all available pages before exploring further.<br># Pricing<br>&gt; This page provides pricing information for Z.AI’s models and tools. All prices are in USD.<br>## Models<br>### Latest Models<br>Prices per 1M tokens.<br>&#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&#124; GLM-5.3 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5.3-Flash &#124; \$0.15 &#124; \$0.03 &#124; Limited-time Free &#124; \$0.50 &#124;<br>&#124; GLM-5.3-FlashX &#124; \$0.37 &#124; \$0.075 &#124; Limited-time Free &#124; \$1.25 &#124;<br>### Text Models<br>Prices per 1M tokens.<br>&#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&#124; GLM-5.3-FlashX-Legal &#124; \$0.37 &#124; \$0.075 &#124; Limited-time Free &#124; \$1.25 &#124;<br>&#124; GLM-5.2 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5.1 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5 &#124; \$1 &#124; \$0.2 &#124; Limited-time Free &#124; \$3.2 &#124;<br>&#124; GLM-4.7 &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$2.2 &#124;<br>&#124; GLM-4.6 &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$2.2 &#124;<br>### Built-in Tools<br>&#124; Tool &#124; Cost &#124;<br>&#124; :- &#124; :- &#124;<br>&#124; Web Search &#124; \$0.01 / use &#124;<br>### Image Generation Models<br>Prices per image.<br>&#124; Model &#124; Price &#124;<br>&#124; :- &#124; :- &#124;<br>&#124; GLM-Image &#124; \$0.015 &#124;<br>### Agents<br>&#124; Agent &#124; Price &#124;<br>&#124; :- &#124; :- &#124;<br>&#124; GLM Slide/Poster Agent(beta) &#124; \$0.7 / MTok &#124;<br>&#124; General-Purpose Translation &#124; \$3 / MTok &#124;<br>&#124; Popular Special Effects Video Templates &#124; \$0.2 / video &#124;<br>&gt; [accordion] Other Pricing<br>&gt;<br>&gt; ### Text Models<br>&gt;<br>&gt; Prices per 1M tokens.<br>&gt;<br>&gt; &#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&gt; &#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&gt; &#124; GLM-4.7-FlashX &#124; \$0.07 &#124; \$0.01 &#124; Limited-time Free &#124; \$0.4 &#124;<br>&gt; &#124; GLM-4.5 &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$2.2 &#124;<br>&gt; &#124; GLM-4.5-X &#124; \$2.2 &#124; \$0.45 &#124; Limited-time Free &#124; \$8.9 &#124;<br>&gt; &#124; GLM-4.5-Air &#124; \$0.2 &#124; \$0.03 &#124; Limited-time Free &#124; \$1.1 &#124;<br>&gt; &#124; GLM-4.5-AirX &#124; \$1.1 &#124; \$0.22 &#124; Limited-time Free &#124; \$4.5 &#124;<br>&gt; &#124; GLM-4-32B-0414-128K &#124; \$0.1 &#124; - &#124; - &#124; \$0.1 &#124;<br>&gt; &#124; GLM-4.7-Flash &#124; Free &#124; Free &#124; Free &#124; Free &#124;<br>&gt; &#124; GLM-4.5-Flash &#124; Free &#124; Free &#124; Free &#124; Free &#124;<br>&gt;<br>&gt; ### Vision Models<br>&gt;<br>&gt; Prices per 1M tokens.<br>&gt;<br>&gt; &#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&gt; &#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&gt; &#124; GLM-4.6V &#124; \$0.3 &#124; \$0.05 &#124; Limited-time Free &#124; \$0.9 &#124;<br>&gt; &#124; GLM-OCR &#124; \$0.03 &#124; \\ &#124; \\ &#124; \$0.03 &#124;<br>&gt; &#124; GLM-4.6V-FlashX &#124; \$0.04 &#124; \$0.004 &#124; Limited-time Free &#124; \$0.4 &#124;<br>&gt; &#124; GLM-4.5V &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$1.8 &#124;<br>&gt; &#124; GLM-4.6V-Flash &#124; Free &#124; Free &#124; Free &#124; Free &#124;<br>&gt;<br>&gt; ### Image Generation Models<br>&gt;<br>&gt; Prices per image.<br>&gt;<br>&gt; &#124; Model &#124; Price &#124;<br>&gt; &#124; :- &#124; :- &#124;<br>&gt; &#124; CogView-4 &#124; \$0.01 &#124;<br>&gt;<br>&gt; ### Video Generation Models<br>&gt;<br>&gt; Prices per video.<br>&gt;<br>&gt; &#124; Model &#124; Price &#124;<br>&gt; &#124; :- &#124; :- &#124;<br>&gt; &#124; CogVideoX-3 &#124; \$0.2 &#124;<br>&gt;<br>&gt; ### Audio Models<br>&gt;<br>&gt; &#124; Model &#124; Price &#124;<br>&gt; &#124; :- &#124; :- &#124;<br>&gt; &#124; GLM-ASR-2512 &#124; \$0.03 / MTok (equivalent to approximately \$0.0024/minute) &#124;<br>This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform. | &gt; ## Documentation Index<br>&gt; Fetch the complete documentation index at: https://docs.z.ai/llms.txt<br>&gt; Use this file to discover all available pages before exploring further.<br># Pricing<br>&gt; This page provides pricing information for Z.AI’s models and tools. All prices are in USD.<br>## Models<br>### Latest Models<br>Prices per 1M tokens.<br>&#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&#124; GLM-5.4 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5.3 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5.3-Flash &#124; \$0.15 &#124; \$0.03 &#124; Limited-time Free &#124; \$0.50 &#124;<br>&#124; GLM-5.3-FlashX &#124; \$0.37 &#124; \$0.075 &#124; Limited-time Free &#124; \$1.25 &#124;<br>### Text Models<br>Prices per 1M tokens.<br>&#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&#124; GLM-5.3-FlashX-Legal &#124; \$0.37 &#124; \$0.075 &#124; Limited-time Free &#124; \$1.25 &#124;<br>&#124; GLM-5.2 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5.1 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124;<br>&#124; GLM-5 &#124; \$1 &#124; \$0.2 &#124; Limited-time Free &#124; \$3.2 &#124;<br>&#124; GLM-4.7 &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$2.2 &#124;<br>&#124; GLM-4.6 &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$2.2 &#124;<br>### Built-in Tools<br>&#124; Tool &#124; Cost &#124;<br>&#124; :- &#124; :- &#124;<br>&#124; Web Search &#124; \$0.01 / use &#124;<br>### Image Generation Models<br>Prices per image.<br>&#124; Model &#124; Price &#124;<br>&#124; :- &#124; :- &#124;<br>&#124; GLM-Image &#124; \$0.015 &#124;<br>### Agents<br>&#124; Agent &#124; Price &#124;<br>&#124; :- &#124; :- &#124;<br>&#124; GLM Slide/Poster Agent(beta) &#124; \$0.7 / MTok &#124;<br>&#124; General-Purpose Translation &#124; \$3 / MTok &#124;<br>&#124; Popular Special Effects Video Templates &#124; \$0.2 / video &#124;<br>&gt; [accordion] Other Pricing<br>&gt;<br>&gt; ### Text Models<br>&gt;<br>&gt; Prices per 1M tokens.<br>&gt;<br>&gt; &#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&gt; &#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&gt; &#124; GLM-4.7-FlashX &#124; \$0.07 &#124; \$0.01 &#124; Limited-time Free &#124; \$0.4 &#124;<br>&gt; &#124; GLM-4.5 &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$2.2 &#124;<br>&gt; &#124; GLM-4.5-X &#124; \$2.2 &#124; \$0.45 &#124; Limited-time Free &#124; \$8.9 &#124;<br>&gt; &#124; GLM-4.5-Air &#124; \$0.2 &#124; \$0.03 &#124; Limited-time Free &#124; \$1.1 &#124;<br>&gt; &#124; GLM-4.5-AirX &#124; \$1.1 &#124; \$0.22 &#124; Limited-time Free &#124; \$4.5 &#124;<br>&gt; &#124; GLM-4-32B-0414-128K &#124; \$0.1 &#124; - &#124; - &#124; \$0.1 &#124;<br>&gt; &#124; GLM-4.7-Flash &#124; Free &#124; Free &#124; Free &#124; Free &#124;<br>&gt; &#124; GLM-4.5-Flash &#124; Free &#124; Free &#124; Free &#124; Free &#124;<br>&gt;<br>&gt; ### Vision Models<br>&gt;<br>&gt; Prices per 1M tokens.<br>&gt;<br>&gt; &#124; Model &#124; Input &#124; Cached Input &#124; Cached Input Storage &#124; Output &#124;<br>&gt; &#124; :- &#124; :- &#124; :- &#124; :- &#124; :- &#124;<br>&gt; &#124; GLM-4.6V &#124; \$0.3 &#124; \$0.05 &#124; Limited-time Free &#124; \$0.9 &#124;<br>&gt; &#124; GLM-OCR &#124; \$0.03 &#124; \\ &#124; \\ &#124; \$0.03 &#124;<br>&gt; &#124; GLM-4.6V-FlashX &#124; \$0.04 &#124; \$0.004 &#124; Limited-time Free &#124; \$0.4 &#124;<br>&gt; &#124; GLM-4.5V &#124; \$0.6 &#124; \$0.11 &#124; Limited-time Free &#124; \$1.8 &#124;<br>&gt; &#124; GLM-4.6V-Flash &#124; Free &#124; Free &#124; Free &#124; Free &#124;<br>&gt;<br>&gt; ### Image Generation Models<br>&gt;<br>&gt; Prices per image.<br>&gt;<br>&gt; &#124; Model &#124; Price &#124;<br>&gt; &#124; :- &#124; :- &#124;<br>&gt; &#124; CogView-4 &#124; \$0.01 &#124;<br>&gt;<br>&gt; ### Video Generation Models<br>&gt;<br>&gt; Prices per video.<br>&gt;<br>&gt; &#124; Model &#124; Price &#124;<br>&gt; &#124; :- &#124; :- &#124;<br>&gt; &#124; CogVideoX-3 &#124; \$0.2 &#124;<br>&gt;<br>&gt; ### Audio Models<br>&gt;<br>&gt; &#124; Model &#124; Price &#124;<br>&gt; &#124; :- &#124; :- &#124;<br>&gt; &#124; GLM-ASR-2512 &#124; \$0.03 / MTok (equivalent to approximately \$0.0024/minute) &#124;<br>This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform. |
| extraction | 新增 | 未记录 | 未记录 |
| plan or price mentions | 更新 | 差异项（删除；相同内容已省略）：无 | 差异项（新增；相同内容已省略）：&#124; GLM-5.4 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124; |
| structured records › 记录 GLM-5.4 › 市场（market） | 新增 | 未记录 | global |
| structured records › 记录 GLM-5.4 › 模型 ID（model_id） | 新增 | 未记录 | GLM-5.4 |
| structured records › 记录 GLM-5.4 › pricing row › cells | 新增 | 未记录 | • GLM-5.4<br>• \$1.4<br>• \$0.26<br>• Limited-time Free<br>• \$4.4 |
| structured records › 记录 GLM-5.4 › pricing row › headers | 新增 | 未记录 | • Model<br>• Input<br>• Cached Input<br>• Cached Input Storage<br>• Output |
| structured records › 记录 GLM-5.4 › pricing row › section | 新增 | 未记录 | Latest Models |
| structured records › 记录 GLM-5.4 › pricing row › 来源 ID（source_id） | 新增 | 未记录 | zhipu-global-pricing |
| structured records › 记录 GLM-5.4 › pricing row › text | 新增 | 未记录 | &#124; GLM-5.4 &#124; \$1.4 &#124; \$0.26 &#124; Limited-time Free &#124; \$4.4 &#124; |
| tables › 记录 Latest Models › rows › 记录 GLM-5.4 | 新增 | 未记录 | • GLM-5.4<br>• \$1.4<br>• \$0.26<br>• Limited-time Free<br>• \$4.4 |

#### 来源 / zhipu-global-speech-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-structured-output

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-tokenizer-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-tool-calling

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：&gt;     model="glm-5.3",  # Use model that supports function calling | 差异片段（新增；相同内容已省略）：&gt;     model="glm-5.4",  # Use model that supports function calling |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-video-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-video-result-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-web-reader

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |

#### 来源 / zhipu-global-web-search

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| access scope | 新增 | 未记录 | 未记录 |
| extraction | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `zhipu-cn-model-catalog` · 智谱中国站模型概览 | https://docs.bigmodel.cn/cn/guide/start/model-overview.md | 2026-12-03T07:50:29.320Z | 200 | `sha256:348c644c0643eb5b58139952c584606d36bf4b0bf2bcd365eb76c59b59cb7477` |
| cn | `zhipu-cn-pricing` · 智谱中国站API 定价 | https://docs.bigmodel.cn/cn/guide/start/pricing.md | 2026-12-03T07:50:29.321Z | 200 | `sha256:6efd5be84d93d3c38ec48bc18907d0d478d6ab1899c6382d32037165291f035b` |
| cn | `zhipu-cn-api-overview` · 智谱中国站HTTP API 与区域入口 | https://docs.bigmodel.cn/cn/guide/develop/http/introduction.md | 2026-12-03T07:50:29.350Z | 200 | `sha256:6e5685f2a02436c771685024c98debdb1b20949d2cf93df63ca09ce3f0478158` |
| cn | `zhipu-cn-openai-api` · 智谱中国站OpenAI API 兼容 | https://docs.bigmodel.cn/cn/guide/develop/openai/introduction.md | 2026-12-03T07:50:29.401Z | 200 | `sha256:e34f5e5e944249197aece6b05fd65b1bf0b1668a9823a907929c98b033c60e43` |
| cn | `zhipu-cn-claude-api` · 智谱中国站Claude API 兼容 | https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md | 2026-12-03T07:50:29.383Z | 200 | `sha256:02a183d0688b8d46b2692d2011b0c6deb74bc0638a934e260f6f8cf0633b0f9e` |
| cn | `zhipu-cn-responses-api` · 智谱中国站Response API 兼容 | https://docs.bigmodel.cn/cn/guide/develop/responses/introduction.md | 2026-12-03T07:50:29.476Z | 200 | `sha256:0c69b83d9be25700efac7b1e9cc784ff5bc5d2595827f15d5711b65f7159a362` |
| cn | `zhipu-cn-chat-api` · 智谱中国站对话补全 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md | 2026-12-03T07:50:29.379Z | 200 | `sha256:4102405c9434417b95d4ca42887187026a9626cedec14b77ff8e113acbcdca39` |
| cn | `zhipu-cn-image-api` · 智谱中国站图像生成 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%9B%BE%E5%83%8F%E7%94%9F%E6%88%90.md | 2026-12-03T07:50:29.350Z | 200 | `sha256:9e70e1fb7b4c4b162f12835f5dd49960393d54fc24464c553d445aa6af514166` |
| cn | `zhipu-cn-video-api` · 智谱中国站视频生成 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E8%A7%86%E9%A2%91%E7%94%9F%E6%88%90%E5%BC%82%E6%AD%A5.md | 2026-12-03T07:50:29.409Z | 200 | `sha256:03ed4a4e78b259cdda87a509a45051f90f2e440c5c4ff12dd690a8aaed148c09` |
| cn | `zhipu-cn-speech-api` · 智谱中国站语音转文本 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E8%AF%AD%E9%9F%B3%E8%BD%AC%E6%96%87%E6%9C%AC.md | 2026-12-03T07:50:29.395Z | 200 | `sha256:8c496eed38c3ae9c46ab9ef26f5ad6c4391575bdb4fb901b5f9873ca1025a767` |
| cn | `zhipu-cn-tts-api` · 智谱中国站文本转语音 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E8%BD%AC%E8%AF%AD%E9%9F%B3.md | 2026-12-03T07:50:29.407Z | 200 | `sha256:fe86be78170aa73ba08cf96824f4d8aecf1149fb6d6e7879866da00a358affad` |
| cn | `zhipu-cn-embedding-api` · 智谱中国站文本嵌入 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%B5%8C%E5%85%A5.md | 2026-12-03T07:50:29.378Z | 200 | `sha256:390972f1e47fb262f297a754b061ab88cd1aaf8cf34625e3da560d7a2878aca4` |
| cn | `zhipu-cn-rerank-api` · 智谱中国站文本重排序 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E9%87%8D%E6%8E%92%E5%BA%8F.md | 2026-12-03T07:50:29.444Z | 200 | `sha256:faf10cb273956a7b4dae3c1f7ee502d082fb85888b4e4e0d08b72ae99b975494` |
| cn | `zhipu-cn-ocr-api` · 智谱中国站文档解析 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%A1%A3%E8%A7%A3%E6%9E%90.md | 2026-12-03T07:50:29.364Z | 200 | `sha256:9bab240d8f58ab1d4b6b41ec49b875be4ec572e1fb277ea7ddb72bb1eb94b46c` |
| cn | `zhipu-cn-tokenizer-api` · 智谱中国站文本分词器 API | https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%88%86%E8%AF%8D%E5%99%A8.md | 2026-12-03T07:50:29.414Z | 200 | `sha256:7a938d9ef32e7b92bce34d19b1875b5aa094e424f547adfa64da38c04ea6ba43` |
| cn | `zhipu-cn-web-search-api` · 智谱中国站网络搜索 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E7%BD%91%E7%BB%9C%E6%90%9C%E7%B4%A2.md | 2026-12-03T07:50:29.395Z | 200 | `sha256:79a7cddfe7b8bfc2ead333c8903283c3ca199b4a1198a06544a91acc6a589721` |
| cn | `zhipu-cn-web-reader-api` · 智谱中国站网页阅读 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E7%BD%91%E9%A1%B5%E9%98%85%E8%AF%BB.md | 2026-12-03T07:50:29.351Z | 200 | `sha256:8fb79b82bf211288e910f898949d2c81362d5fd0d6524ca21584d2a51c2ecbfb` |
| cn | `zhipu-cn-content-safety-api` · 智谱中国站内容安全 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E5%86%85%E5%AE%B9%E5%AE%89%E5%85%A8.md | 2026-12-03T07:50:29.414Z | 200 | `sha256:f4eb2017112ecbbfde8b604d046f829de6e7bde5d6de08b087b9370179d47c73` |
| cn | `zhipu-cn-file-parser-sync-api` · 智谱中国站文件解析同步 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E6%96%87%E4%BB%B6%E8%A7%A3%E6%9E%90%E5%90%8C%E6%AD%A5.md | 2026-12-03T07:50:29.396Z | 200 | `sha256:eecbdb1dc9e9143c20ae899602038061051a5937a7bf6e36ad0f0f246843ec24` |
| cn | `zhipu-cn-file-parser-result-api` · 智谱中国站文件解析结果 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E8%A7%A3%E6%9E%90%E7%BB%93%E6%9E%9C.md | 2026-12-03T07:50:29.361Z | 200 | `sha256:297480c75f794de44d0abe056d8dc3d82773d9687a901119ac213ca85710f3df` |
| cn | `zhipu-cn-ocr-service-api` · 智谱中国站OCR 服务 API | https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/ocr-%E6%9C%8D%E5%8A%A1.md | 2026-12-03T07:50:29.465Z | 200 | `sha256:7d8dd05e30e96c5e9988fe070af3d1f1cfc6d9e9cfb107ef9f563bcf1aeedd03` |
| cn | `zhipu-cn-file-api` · 智谱中国站文件上传 API | https://docs.bigmodel.cn/api-reference/%E6%96%87%E4%BB%B6-api/%E4%B8%8A%E4%BC%A0%E6%96%87%E4%BB%B6.md | 2026-12-03T07:50:29.382Z | 200 | `sha256:acd4b4bb64e2c78df748fbd6d09beb940a5f80ac3d49068f1238a86b5501bcb6` |
| cn | `zhipu-cn-tool-calling` · 智谱中国站工具调用 | https://docs.bigmodel.cn/cn/guide/capabilities/function-calling.md | 2026-12-03T07:50:29.387Z | 200 | `sha256:5b306371565c5b4d9003548a5ffe8a88c33c3b0ae6102535413ff2025ace9790` |
| cn | `zhipu-cn-structured-output` · 智谱中国站结构化输出 | https://docs.bigmodel.cn/cn/guide/capabilities/struct-output.md | 2026-12-03T07:50:29.418Z | 200 | `sha256:513ca0d08a34b983374ea07ee40bc75ec8001b8988fa74b692f77fd209f02d10` |
| cn | `zhipu-cn-web-search` · 智谱中国站联网搜索 | https://docs.bigmodel.cn/cn/guide/tools/web-search.md | 2026-12-03T07:50:29.376Z | 200 | `sha256:c30ac57caa2333c7db26dea381c084dc7bd728d17d107ee1b8b938b93dd4d118` |
| cn | `zhipu-cn-file-parser` · 智谱中国站文件解析 | https://docs.bigmodel.cn/cn/guide/tools/file-parser.md | 2026-12-03T07:50:29.407Z | 200 | `sha256:f84759137eabffe417f02bc51aee8462461f825df8f0a880a1b3aeb3a310225a` |
| cn | `zhipu-cn-batch-api` · 智谱中国站批量处理 API | https://docs.bigmodel.cn/cn/guide/tools/batch.md | 2026-12-03T07:50:29.457Z | 200 | `sha256:ad90e54b312bfee111cc3c7108ac68cd444b869bbecf4d5bbf9a989eaccdefb9` |
| cn | `zhipu-cn-managed-agents-overview` · 智谱中国站托管 Agent 服务 | https://docs.bigmodel.cn/cn/managed-agents/overview.md | 2026-12-03T07:50:29.383Z | 200 | `sha256:716e719ae13ca2c4f4c0c5ba6e47073012a087189e2b49c9fd437b65ee8762ff` |
| cn | `zhipu-cn-managed-agents-api` · 智谱中国站托管 Agent API 参考 | https://docs.bigmodel.cn/cn/managed-agents/api-reference.md | 2026-12-03T07:50:29.421Z | 200 | `sha256:a97486a3c7b3f909e91a73ea6b988c57dd3e9958814c833f000f6a0d47f97a0d` |
| cn | `zhipu-cn-coding-plan` · 智谱中国站GLM Coding Plan 套餐 | https://docs.bigmodel.cn/cn/coding-plan/overview.md | 2026-12-03T07:50:29.392Z | 200 | `sha256:52ded9af59b002fe5c87e7d7406f04182a0517d9518c92792376d42d586f2f6e` |
| cn | `zhipu-cn-coding-plan-quick-start` · 智谱中国站GLM Coding Plan API 接入端点 | https://docs.bigmodel.cn/cn/coding-plan/quick-start.md | 2026-12-03T07:50:29.391Z | 200 | `sha256:35e19cbd3c42ebede08eab0bbee776be3738f32cf6fcf1dd45dd5f3145b2a608` |
| global | `zhipu-global-model-catalog` · Z.AI Model Overview | https://docs.z.ai/guides/overview/overview.md | 2026-12-03T07:50:29.288Z | 200 | `sha256:fa63640d9c4fea861cd860801e2a13aad0cc3aa4eb8c0e212b0ab48d3d4ba716` |
| global | `zhipu-global-pricing` · Z.AI API Pricing | https://docs.z.ai/guides/overview/pricing.md | 2026-12-03T07:50:29.293Z | 200 | `sha256:47d99134e4ff677af65c5a24cbf2f0d86f726ab7d25df098e9866269e3972c6f` |
| global | `zhipu-global-api-overview` · Z.AI HTTP API and regional endpoint | https://docs.z.ai/guides/develop/http/introduction.md | 2026-12-03T07:50:29.304Z | 200 | `sha256:bf93a781fd2430f87a857f6b6847dd6b6f3925d7e7ab55f45adcc096c45817bd` |
| global | `zhipu-global-chat-api` · Z.AI Chat Completion API reference | https://docs.z.ai/api-reference/llm/chat-completion.md | 2026-12-03T07:50:29.307Z | 200 | `sha256:e7d934a503b38665232690a42a292e35ceda1f30c49eac87f22b3255ab439deb` |
| global | `zhipu-global-image-api` · Z.AI Image Generation API | https://docs.z.ai/api-reference/image/generate-image.md | 2026-12-03T07:50:29.304Z | 200 | `sha256:49735a8b4b1731eb6f330cb3ce5b539ebdf43ae109a000d0d8b0b29757dd1214` |
| global | `zhipu-global-image-async-api` · Z.AI Asynchronous Image Generation API | https://docs.z.ai/api-reference/image/generate-image-async.md | 2026-12-03T07:50:29.293Z | 200 | `sha256:049b1db2b4fbd2b90e2c66d4ad582cd5dd9c50aa75398da56370c44118f8abb2` |
| global | `zhipu-global-image-result-api` · Z.AI Asynchronous Image Result API | https://docs.z.ai/api-reference/image/get-image-status.md | 2026-12-03T07:50:29.352Z | 200 | `sha256:3477068ea4d31eb233008c40e7786e80104690b2a9aec925e591af73cbd36a49` |
| global | `zhipu-global-video-api` · Z.AI Video Generation API | https://docs.z.ai/api-reference/video/generate-video.md | 2026-12-03T07:50:29.376Z | 200 | `sha256:37858eaa9a2f11009c66347145fd97b5fc8918634e2823feee7d0eaee9d0d92e` |
| global | `zhipu-global-video-result-api` · Z.AI Asynchronous Video Result API | https://docs.z.ai/api-reference/video/get-video-status.md | 2026-12-03T07:50:29.355Z | 200 | `sha256:3477068ea4d31eb233008c40e7786e80104690b2a9aec925e591af73cbd36a49` |
| global | `zhipu-global-speech-api` · Z.AI Audio Transcriptions API | https://docs.z.ai/api-reference/audio/audio-transcriptions.md | 2026-12-03T07:50:29.388Z | 200 | `sha256:7b85cd2bb0a692102608aceb490258ca550ec9a559214f592b7eb746057047f0` |
| global | `zhipu-global-tokenizer-api` · Z.AI Tokenizer API | https://docs.z.ai/api-reference/tools/tokenizer.md | 2026-12-03T07:50:29.368Z | 200 | `sha256:e1eaf1b7ef7949f6ac36046b6b6b873f0728caf8bec10caabbb756f42c0c1d63` |
| global | `zhipu-global-ocr-api` · Z.AI Layout Parsing API | https://docs.z.ai/api-reference/tools/layout-parsing.md | 2026-12-03T07:50:29.361Z | 200 | `sha256:b12e2601a6982eb4681c69ce2cb22043fd41a88aaf4cb55e7e38c2299bd9720c` |
| global | `zhipu-global-tool-calling` · Z.AI Function Calling | https://docs.z.ai/guides/capabilities/function-calling.md | 2026-12-03T07:50:29.413Z | 200 | `sha256:84d63e9dea58fac5cb01b0538fc3da773c96ba620f2e6e000820b47872fceb82` |
| global | `zhipu-global-structured-output` · Z.AI Structured Output | https://docs.z.ai/guides/capabilities/struct-output.md | 2026-12-03T07:50:29.414Z | 200 | `sha256:309d887bad4953579a0240465eeecbd2d6d7f6dfaa47096615dace7334957cff` |
| global | `zhipu-global-web-search` · Z.AI Web Search | https://docs.z.ai/api-reference/tools/web-search.md | 2026-12-03T07:50:29.460Z | 200 | `sha256:2ade723e8e4346a50ab46712d44a85515c5a4f74427a5b41fbc5c330e2478823` |
| global | `zhipu-global-web-reader` · Z.AI Web Reader | https://docs.z.ai/api-reference/tools/web-reader.md | 2026-12-03T07:50:29.445Z | 200 | `sha256:bf2b4609b55ffff3af7ade4798901a5bdf445d3297bb8d99e48a1d0886408776` |
| global | `zhipu-global-file-upload` · Z.AI File Upload | https://docs.z.ai/api-reference/agents/file-upload.md | 2026-12-03T07:50:29.460Z | 200 | `sha256:0ce323aaaba1bed7885a0ad4ee57bd9b97d2926295f9cf6c9aa91e0441be5d99` |
| global | `zhipu-global-agent-api` · Z.AI Agent API | https://docs.z.ai/api-reference/agents/agent.md | 2026-12-03T07:50:29.455Z | 200 | `sha256:9d707d34691cfdb85d504751a3a81a2cf79d429fad2d36c85b6b71f28aeba2c8` |
| global | `zhipu-global-agent-result-api` · Z.AI Asynchronous Agent Result API | https://docs.z.ai/api-reference/agents/get-async-result.md | 2026-12-03T07:50:29.439Z | 200 | `sha256:64adf7d5bbb9119a7209cb8ffd95335edcbc66f615a458d3b9a3dee78aaf4326` |
| global | `zhipu-global-agent-conversation-api` · Z.AI Agent Conversation History API | https://docs.z.ai/api-reference/agents/agent-conversation.md | 2026-12-03T07:50:29.469Z | 200 | `sha256:659741bbddea8361078f16ccc7c4e3f84ab40bf9acbe38ba794b79b8f39b9ad0` |
| global | `zhipu-global-coding-plan` · Z.AI GLM Coding Plan | https://docs.z.ai/devpack/overview.md | 2026-12-03T07:50:29.447Z | 200 | `sha256:8ca8b455c583a4dbee77851cabdafa43e352ee4e82f9a3aeb3a08ed0f87e5ec2` |
| global | `zhipu-global-coding-plan-quick-start` · Z.AI GLM Coding Plan API Endpoints | https://docs.z.ai/devpack/quick-start.md | 2026-12-03T07:50:29.489Z | 200 | `sha256:222252027a804c0e0f949b1e4b034ae329bd72505278535409123f911a4600f6` |
| global | `zhipu-global-coding-plan-key-management` · Z.AI Coding Plan and Standard API Key Management | https://docs.z.ai/devpack/notice/api-key-management.md | 2026-12-03T07:50:29.473Z | 200 | `sha256:5e487aa8e2f99171733f112c558610a0fbe0a24a101a9411453a6cd26eb866e7` |

## zhipu 专属证据与核对说明

### 智谱 / Z.AI IR 观察候选

- IR 指纹：`sha256:e7e3fc401fdf7d0bd61e4b4e74237444d131f6d4560c556c1ca4f6e86d86fb23`
- 来源快照：54 份
- 中国目录 ID：38 个
- 国际目录 ID：11 个
- 当前输出为来源观察 IR；尚无字段投影到 Provider 服务事实。

#### 待人工核对

- 模型目录、价格、API 参数和服务能力按中国与国际来源分别保存；它们尚未按 Service/Offering/Route/PriceFact 契约完成映射。

#### 来源快照

- `zhipu-cn-model-catalog`：https://docs.bigmodel.cn/cn/guide/start/model-overview.md
- `zhipu-cn-pricing`：https://docs.bigmodel.cn/cn/guide/start/pricing.md
- `zhipu-cn-api-overview`：https://docs.bigmodel.cn/cn/guide/develop/http/introduction.md
- `zhipu-cn-openai-api`：https://docs.bigmodel.cn/cn/guide/develop/openai/introduction.md
- `zhipu-cn-claude-api`：https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md
- `zhipu-cn-responses-api`：https://docs.bigmodel.cn/cn/guide/develop/responses/introduction.md
- `zhipu-cn-chat-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md
- `zhipu-cn-image-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%9B%BE%E5%83%8F%E7%94%9F%E6%88%90.md
- `zhipu-cn-video-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E8%A7%86%E9%A2%91%E7%94%9F%E6%88%90%E5%BC%82%E6%AD%A5.md
- `zhipu-cn-speech-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E8%AF%AD%E9%9F%B3%E8%BD%AC%E6%96%87%E6%9C%AC.md
- `zhipu-cn-tts-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E8%BD%AC%E8%AF%AD%E9%9F%B3.md
- `zhipu-cn-embedding-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%B5%8C%E5%85%A5.md
- `zhipu-cn-rerank-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E9%87%8D%E6%8E%92%E5%BA%8F.md
- `zhipu-cn-ocr-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%A1%A3%E8%A7%A3%E6%9E%90.md
- `zhipu-cn-tokenizer-api`：https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%88%86%E8%AF%8D%E5%99%A8.md
- `zhipu-cn-web-search-api`：https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E7%BD%91%E7%BB%9C%E6%90%9C%E7%B4%A2.md
- `zhipu-cn-web-reader-api`：https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E7%BD%91%E9%A1%B5%E9%98%85%E8%AF%BB.md
- `zhipu-cn-content-safety-api`：https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E5%86%85%E5%AE%B9%E5%AE%89%E5%85%A8.md
- `zhipu-cn-file-parser-sync-api`：https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E6%96%87%E4%BB%B6%E8%A7%A3%E6%9E%90%E5%90%8C%E6%AD%A5.md
- `zhipu-cn-file-parser-result-api`：https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/%E8%A7%A3%E6%9E%90%E7%BB%93%E6%9E%9C.md
- `zhipu-cn-ocr-service-api`：https://docs.bigmodel.cn/api-reference/%E5%B7%A5%E5%85%B7-api/ocr-%E6%9C%8D%E5%8A%A1.md
- `zhipu-cn-file-api`：https://docs.bigmodel.cn/api-reference/%E6%96%87%E4%BB%B6-api/%E4%B8%8A%E4%BC%A0%E6%96%87%E4%BB%B6.md
- `zhipu-cn-tool-calling`：https://docs.bigmodel.cn/cn/guide/capabilities/function-calling.md
- `zhipu-cn-structured-output`：https://docs.bigmodel.cn/cn/guide/capabilities/struct-output.md
- `zhipu-cn-web-search`：https://docs.bigmodel.cn/cn/guide/tools/web-search.md
- `zhipu-cn-file-parser`：https://docs.bigmodel.cn/cn/guide/tools/file-parser.md
- `zhipu-cn-batch-api`：https://docs.bigmodel.cn/cn/guide/tools/batch.md
- `zhipu-cn-managed-agents-overview`：https://docs.bigmodel.cn/cn/managed-agents/overview.md
- `zhipu-cn-managed-agents-api`：https://docs.bigmodel.cn/cn/managed-agents/api-reference.md
- `zhipu-cn-coding-plan`：https://docs.bigmodel.cn/cn/coding-plan/overview.md
- `zhipu-cn-coding-plan-quick-start`：https://docs.bigmodel.cn/cn/coding-plan/quick-start.md
- `zhipu-global-model-catalog`：https://docs.z.ai/guides/overview/overview.md
- `zhipu-global-pricing`：https://docs.z.ai/guides/overview/pricing.md
- `zhipu-global-api-overview`：https://docs.z.ai/guides/develop/http/introduction.md
- `zhipu-global-chat-api`：https://docs.z.ai/api-reference/llm/chat-completion.md
- `zhipu-global-image-api`：https://docs.z.ai/api-reference/image/generate-image.md
- `zhipu-global-image-async-api`：https://docs.z.ai/api-reference/image/generate-image-async.md
- `zhipu-global-image-result-api`：https://docs.z.ai/api-reference/image/get-image-status.md
- `zhipu-global-video-api`：https://docs.z.ai/api-reference/video/generate-video.md
- `zhipu-global-video-result-api`：https://docs.z.ai/api-reference/video/get-video-status.md
- `zhipu-global-speech-api`：https://docs.z.ai/api-reference/audio/audio-transcriptions.md
- `zhipu-global-tokenizer-api`：https://docs.z.ai/api-reference/tools/tokenizer.md
- `zhipu-global-ocr-api`：https://docs.z.ai/api-reference/tools/layout-parsing.md
- `zhipu-global-tool-calling`：https://docs.z.ai/guides/capabilities/function-calling.md
- `zhipu-global-structured-output`：https://docs.z.ai/guides/capabilities/struct-output.md
- `zhipu-global-web-search`：https://docs.z.ai/api-reference/tools/web-search.md
- `zhipu-global-web-reader`：https://docs.z.ai/api-reference/tools/web-reader.md
- `zhipu-global-file-upload`：https://docs.z.ai/api-reference/agents/file-upload.md
- `zhipu-global-agent-api`：https://docs.z.ai/api-reference/agents/agent.md
- `zhipu-global-agent-result-api`：https://docs.z.ai/api-reference/agents/get-async-result.md
- `zhipu-global-agent-conversation-api`：https://docs.z.ai/api-reference/agents/agent-conversation.md
- `zhipu-global-coding-plan`：https://docs.z.ai/devpack/overview.md
- `zhipu-global-coding-plan-quick-start`：https://docs.z.ai/devpack/quick-start.md
- `zhipu-global-coding-plan-key-management`：https://docs.z.ai/devpack/notice/api-key-management.md
