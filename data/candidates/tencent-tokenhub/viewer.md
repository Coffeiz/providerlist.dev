# tencent-tokenhub 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `tencent-tokenhub` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-24T04:06:36.711Z |
| 前一候选指纹 | `sha256:50d5501a42646743cbaabdba1529be421d57d68c1a0ff848d33004603f1af7a4` |
| 本次候选指纹 | `sha256:2194edb49682a168d1aff0fcdc634527bf67303ae1423c8e76dcac40d04e550a` |
| 来源快照 | 29 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 12 项，更新 2 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / tencent-api-usage

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：DeepSeek-V4-Flash-Vision-Exp 原厂直供<br>deepseek/deepseek-v4-flash-vision-exp | 差异项（新增；相同内容已省略）：无 |
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：使用 API KEY 通过 Authorization: Bearer Header 鉴权。<br>Hy4 preview（即将下线）<br>hy4-preview（即将下线） | 差异片段（新增；相同内容已省略）：根据不同的协议，使用 API KEY 进行鉴权：<br>OpenAI Chat / Responses 路径： Authorization: Bearer YOUR_API_KEY<br>Anthropic Messages 路径： x-api-key: YOUR_API_KEY |

### 市场 / cn

#### Model / kinfra-text-embedding-0.6b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 kinfra-text-embedding-0.6b › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 kinfra-text-embedding-0.6b › operation ref | 新增 | 未记录 | 未记录 |

#### Model / kinfra-text-embedding-4b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 kinfra-text-embedding-4b › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 kinfra-text-embedding-4b › operation ref | 新增 | 未记录 | 未记录 |

#### Model / kinfra-vl-embedding-2b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 kinfra-vl-embedding-2b › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 kinfra-vl-embedding-2b › operation ref | 新增 | 未记录 | 未记录 |

#### Model / kinfra-vl-embedding-8b

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 kinfra-vl-embedding-8b › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 kinfra-vl-embedding-8b › operation ref | 新增 | 未记录 | 未记录 |

#### Model / minimax-video-h3

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 minimax-video-h3 › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 minimax-video-h3 › operation ref | 新增 | 未记录 | 未记录 |

#### Model / wand-vega-video-1.0-lite

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| prices › 记录 wand-vega-video-1.0-lite › capability ref | 新增 | 未记录 | 未记录 |
| prices › 记录 wand-vega-video-1.0-lite › operation ref | 新增 | 未记录 | 未记录 |


> 新旧值按字段横向对照；长值可在单元格内展开完整内容。缺席只表示待核实，不构成退役结论。候选仅表示来源观察，不代表已核验、已接受或已发布。

## 来源快照

| 市场 | 来源 ID / 名称 | 官方页面 | 取回时间（UTC） | HTTP | 内容 SHA-256 |
|---|---|---|---:|---:|---|
| cn | `tencent-model-list` · 腾讯云 TokenHub 模型列表 | https://cloud.tencent.com/document/product/1823/130051 | 2026-12-24T04:06:14.820Z | 200 | `sha256:65e209796466ac9f7dcfbb7dd4920666e8cdb337ece58e5ac8b005b516b7c706` |
| cn | `tencent-model-pricing` · 腾讯云 TokenHub 模型价格 | https://cloud.tencent.com/document/product/1823/130055 | 2026-12-24T04:06:15.280Z | 200 | `sha256:3b69a062ab068c0d5dbded3527b810d9342bbc93f95a7fe0957220ac30133f74` |
| cn | `tencent-api-usage` · 腾讯云 TokenHub API 使用说明 | https://cloud.tencent.com/document/product/1823/130078 | 2026-12-24T04:06:16.762Z | 200 | `sha256:251c00da607fb5afa315cefd9279d1a7ba856068e9416a4e60f957b443bfcaa7` |
| cn | `tencent-language-api` · 腾讯云 TokenHub 语言模型调用概览 | https://cloud.tencent.com/document/product/1823/130079 | 2026-12-24T04:06:16.758Z | 200 | `sha256:e2f9035ad56b8340a8c1450b7cf4aaa3f879c06e4853f71e614a3d2a552e50cf` |
| cn | `tencent-vector-api` · 腾讯云 TokenHub 向量模型 API | https://cloud.tencent.com/document/product/1823/133515 | 2026-12-24T04:06:18.605Z | 200 | `sha256:b9c9844c0cf641fc442753789156d0c8b66ba4fce47e6190c69db6301577d275` |
| cn | `tencent-web-search` · 腾讯云 TokenHub 联网搜索能力 | https://cloud.tencent.com/document/product/1823/132358 | 2026-12-24T04:06:18.598Z | 200 | `sha256:9583d6397d233e28570c197ee6afaf08da5bf03c0bd65f1fec7e6589de44b736` |
| cn | `tencent-api-guide-index` · 腾讯云 TokenHub 调用指南导航 | https://cloud.tencent.com/document/product/1823/130077 | 2026-12-24T04:06:19.731Z | 200 | `sha256:7beb758a2ac76dbe4fc04391c81c98fcf8aee08523db5e445d14ea71a57b3479` |
| cn | `tencent-image-api-index` · 腾讯云 TokenHub 图像生成调用指南导航 | https://cloud.tencent.com/document/product/1823/135743 | 2026-12-24T04:06:19.705Z | 200 | `sha256:e55c9ab78da56cf5a3470ab3c560589bff6bf5aeece430c7d0833498e21c43f8` |
| cn | `tencent-video-api-index` · 腾讯云 TokenHub 视频生成调用指南导航 | https://cloud.tencent.com/document/product/1823/135324 | 2026-12-24T04:06:21.063Z | 200 | `sha256:a1276f7390beaf5265818abf7881db484a70c4a59459c5283a64c28df3d3aa1b` |
| cn | `tencent-3d-api-index` · 腾讯云 TokenHub 3D 生成调用指南导航 | https://cloud.tencent.com/document/product/1823/136142 | 2026-12-24T04:06:20.860Z | 200 | `sha256:99758e034a2af8e879b13ce2a32f04e2d92848a92e9f0d17ca9e54708a85abf6` |
| cn | `tencent-speech-api-index` · 腾讯云 TokenHub 语音模型调用指南导航 | https://cloud.tencent.com/document/product/1823/135321 | 2026-12-24T04:06:22.178Z | 200 | `sha256:7eee2b44962375dbea3a1cf6386a6b0854b1f2a80c62d2957e2378a4f5c062ac` |
| cn | `tencent-multimodal-api-index` · 腾讯云 TokenHub 多模态理解调用指南导航 | https://cloud.tencent.com/document/product/1823/130988 | 2026-12-24T04:06:22.177Z | 200 | `sha256:acc945c46dbe423b949c2bfd838e0821dcaba298b66c2625a19829415109300d` |
| cn | `tencent-image-api-overview` · 腾讯云 TokenHub 图像生成模型调用概览 | https://cloud.tencent.com/document/product/1823/135744 | 2026-12-24T04:06:23.750Z | 200 | `sha256:5a9f6cdc6041f71e83d3525b396d6436a04bfa49a110b243bd5a0a474d5d3a3a` |
| cn | `tencent-hy-image-api` · 腾讯云 TokenHub Hy 生图调用指南（系列通用） | https://cloud.tencent.com/document/product/1823/135745 | 2026-12-24T04:06:24.041Z | 200 | `sha256:305b3c474738e6e7518f9953d0c23bb1bea033ca20e64979987546664e0c3632` |
| cn | `tencent-video-api-overview` · 腾讯云 TokenHub 视频生成模型调用概览 | https://cloud.tencent.com/document/product/1823/135738 | 2026-12-24T04:06:25.690Z | 200 | `sha256:0ad9c2fa71b5700e85ef81107ea38bd64859e4e100b3efcc60657d6d613dafc2` |
| cn | `tencent-world-api-overview` · 腾讯云 TokenHub 世界模型调用概览 | https://cloud.tencent.com/document/product/1823/136579 | 2026-12-24T04:06:25.501Z | 200 | `sha256:e5d9b789cfa489249f5b6f3bc00aa5acecbb6a7bfa9c09dea7837bb2f60391e4` |
| cn | `tencent-speech-api-overview` · 腾讯云 TokenHub 语音模型调用概览 | https://cloud.tencent.com/document/product/1823/138804 | 2026-12-24T04:06:27.162Z | 200 | `sha256:b2e2ce24b6c17949dd6ad7baa2f18e16a58f884482a52c3a28d3f44755e210bd` |
| cn | `tencent-image-understanding-api` · 腾讯云 TokenHub 图片理解 API 说明 | https://cloud.tencent.com/document/product/1823/136956 | 2026-12-24T04:06:27.164Z | 200 | `sha256:c77109039740d4ca8bef3cf1ca5d3e7cc23fe475b75236668bc3548bfdb86049` |
| cn | `tencent-video-understanding-api` · 腾讯云 TokenHub 视频理解 API 说明 | https://cloud.tencent.com/document/product/1823/136957 | 2026-12-24T04:06:29.326Z | 200 | `sha256:f71d0eb6c9ef7567c77534d1670410b6f6c476c2c6e2989037cba3e2092c1a67` |
| cn | `tencent-product-overview` · 腾讯云 TokenHub 产品概述 | https://cloud.tencent.com/document/product/1823/130050 | 2026-12-24T04:06:28.578Z | 200 | `sha256:da45203912063898b3116d754e6018797024f6ecfdfd647975b4113ffab75e29` |
| cn | `tencent-coding-plan` · 腾讯云 TokenHub Coding Plan 概述 | https://cloud.tencent.com/document/product/1823/130092 | 2026-12-24T04:06:30.789Z | 200 | `sha256:640b6151335459d2a27b0f9a51b51503d45b364c6f89aaa26b121c31790e62cd` |
| cn | `tencent-token-plan` · 腾讯云 TokenHub Token Plan 个人版概览 | https://cloud.tencent.com/document/product/1823/130060 | 2026-12-24T04:06:30.800Z | 200 | `sha256:8facca3e1b746ae4a23adc17978507a06954ba59b15d2ea2f7df42bd1e10386b` |
| cn | `tencent-product-dynamics` · 腾讯云 TokenHub 产品动态与新增模型公告 | https://cloud.tencent.com/document/product/1823/130675 | 2026-12-24T04:06:32.271Z | 200 | `sha256:4db3afc85d7aae0f2ec7881ae7200170f909045504a97f35daffef76b3196bb8` |
| global | `tencent-token-plan-global` · Tencent Cloud Token Plan Overview (Global Personal Edition) | https://www.tencentcloud.com/document/product/1300/81315 | 2026-12-24T04:06:32.291Z | 200 | `sha256:63580c5364d53d6b1f8de56ef07aa0964fd1134c70964ad3e06ce3a7a65f17db` |
| global | `tencent-global-product-overview` · Tencent Cloud TokenHub Product Overview (Global) | https://www.tencentcloud.com/document/product/1300/78933 | 2026-12-24T04:06:33.146Z | 200 | `sha256:a606ba4e8938ddcb1ce13cc4d2b476f92af374a6872f9507fc361d6731427ae0` |
| global | `tencent-global-model-list` · Tencent Cloud TokenHub Model List (Global) | https://www.tencentcloud.com/document/product/1300/78934 | 2026-12-24T04:06:33.708Z | 200 | `sha256:4aa950b21e25704ae31df2df3509a5e1f045eef91703ba027535dfcdd9514711` |
| global | `tencent-global-model-pricing` · Tencent Cloud TokenHub Model Pricing (Global) | https://www.tencentcloud.com/document/product/1300/78937 | 2026-12-24T04:06:35.502Z | 200 | `sha256:2c6c1bc3e1ef180d89cf4af3efba2bdd1a6e0ca78644f3584612e58883e95d29` |
| global | `tencent-global-api-usage` · Tencent Cloud TokenHub API Usage Instructions (Global) | https://www.tencentcloud.com/document/product/1300/78941 | 2026-12-24T04:06:34.421Z | 200 | `sha256:a8f0bc789339b083cc6894c623ed03f41e7c620dfa33bb5addb0dbf7379194d4` |
| global | `tencent-global-language-api` · Tencent Cloud TokenHub Language Model API Overview (Global) | https://www.tencentcloud.com/document/product/1300/80632 | 2026-12-24T04:06:36.711Z | 200 | `sha256:33539410f8f54f57b66e026b59914c66f3521531361c88f5f53df4560bbac5df` |

## tencent-tokenhub 专属证据与核对说明

#### IR 覆盖摘要

本候选包含 188 个精确匹配的向量模型，其中 6 个有可结构化价格。模型目录、维度、向量 Route 与价格均保留字段级来源。

语言、图像、视频、语音、3D、联网搜索及订阅 Plan 目前仅保留来源观察，尚未完成领域字段映射；此候选不用于更新正式 Provider 数据。
