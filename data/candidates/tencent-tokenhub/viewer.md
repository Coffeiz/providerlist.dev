# tencent-tokenhub 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `tencent-tokenhub` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-29T05:18:18.290Z |
| 前一候选指纹 | `sha256:1a24ca41c94da6b3432ba557eb74682f2504d3887937e0785d874a13d895e12a` |
| 本次候选指纹 | `sha256:ad65ce32652d17c40c61f3b2b9007074d271bfc94c87ffa7793101e4198fe61e` |
| 来源快照 | 29 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 26 项，更新 7 项，缺席待核实 0 项。

## 字段变化

### 来源覆盖

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 记录 tencent-model-list › record count | 更新 | 188 | 189 |

### 文档观察

#### 来源 / tencent-global-api-usage

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：https://tokenhub-us.tencentcloudmaas.com | 差异片段（新增；相同内容已省略）：Content Safety Checks for the LLM Service TokenHub |

#### 来源 / tencent-global-language-api

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：hy4 | 差异片段（新增；相同内容已省略）：Content Safety Checks for the LLM Service TokenHub |

#### 来源 / tencent-global-model-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last updated: 2026-12-24 22:15:00 AI-Translated &amp; Reviewed<br>Input Tokens | 差异片段（新增；相同内容已省略）：Content Safety Checks for the LLM Service TokenHub<br>Last updated: 2026-12-28 19:16:00 AI-Translated &amp; Reviewed |

#### 来源 / tencent-global-product-overview

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Usage Statistics | 差异片段（新增；相同内容已省略）：Content Safety Checks for the LLM Service TokenHub |

#### 来源 / tencent-token-plan-global

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Plan | 差异片段（新增；相同内容已省略）：Content Safety Checks for the LLM Service TokenHub |

### 待核对项目

#### 项目 / tencent-tokenhub-domain-migration-incomplete

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| message | 更新 | 已将目录中的 188 个调用 ID 映射为 listed_current Offering，并按官方矩阵生成 102 条语言模型 Route，以及 2 条带输入项和响应字段的 Provider 联网搜索协议操作；语言、图像、视频、语音、3D、联网搜索和 Plan 仍有未完成映射，不能据此替换完整 Provider 记录。 | 已将目录中的 189 个调用 ID 映射为 listed_current Offering，并按官方矩阵生成 102 条语言模型 Route，以及 2 条带输入项和响应字段的 Provider 联网搜索协议操作；语言、图像、视频、语音、3D、联网搜索和 Plan 仍有未完成映射，不能据此替换完整 Provider 记录。 |

### 市场 / cn

#### Model / kimi-k3.2-flash

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| 展示名称（display_name） › evidence › 记录 tencent-model-list › assertion | 新增 | 未记录 | 模型调用参数和名称来自腾讯云 TokenHub 官方当前模型目录。 |
| 展示名称（display_name） › evidence › 记录 tencent-model-list › source ref | 新增 | 未记录 | tencent-model-list |
| 展示名称（display_name） | 新增 | 未记录 | Kimi K3.2 Flash |
| operations | 新增 | 未记录 | 空列表 |
| prices | 新增 | 未记录 | 空列表 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 tencent-model-list › assertion | 新增 | 未记录 | 模型调用参数和名称来自腾讯云 TokenHub 官方当前模型目录。 |
| 服务商模型 ID（provider_model_id） › evidence › 记录 tencent-model-list › source ref | 新增 | 未记录 | tencent-model-list |
| 服务商模型 ID（provider_model_id） | 新增 | 未记录 | kimi-k3.2-flash |
| 服务线 ID（service_id） › evidence › 记录 tencent-model-list › assertion | 新增 | 未记录 | 来源属于腾讯云 TokenHub 中国市场。 |
| 服务线 ID（service_id） › evidence › 记录 tencent-model-list › source ref | 新增 | 未记录 | tencent-model-list |
| 服务线 ID（service_id） | 新增 | 未记录 | cn |
| supply observations › 记录 0 › evidence › 记录 tencent-model-list › assertion | 新增 | 未记录 | 模型列于腾讯云 TokenHub 当前模型目录。 |
| supply observations › 记录 0 › evidence › 记录 tencent-model-list › source ref | 新增 | 未记录 | tencent-model-list |
| supply observations › 记录 0 › 类别（kind） | 新增 | 未记录 | listed_current |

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
| cn | `tencent-model-list` · 腾讯云 TokenHub 模型列表 | https://cloud.tencent.com/document/product/1823/130051 | 2026-12-29T05:18:02.275Z | 200 | `sha256:cf3baeb9e3deda59521381f67f77ea25fca650212905fb4847c7bc25d66c07ef` |
| cn | `tencent-model-pricing` · 腾讯云 TokenHub 模型价格 | https://cloud.tencent.com/document/product/1823/130055 | 2026-12-29T05:18:02.993Z | 200 | `sha256:316be035afac641570117abe84f05d16ea7cf2709c3e5101efc071abb688e0ce` |
| cn | `tencent-api-usage` · 腾讯云 TokenHub API 使用说明 | https://cloud.tencent.com/document/product/1823/130078 | 2026-12-29T05:18:04.100Z | 200 | `sha256:32446467cbebb1b87a70308d12aec1c571d2809e90712d15d23b0f550ae206b4` |
| cn | `tencent-language-api` · 腾讯云 TokenHub 语言模型调用概览 | https://cloud.tencent.com/document/product/1823/130079 | 2026-12-29T05:18:04.048Z | 200 | `sha256:7b1655581123df2270b17fb8373ae2effefd32bd6ce9decc2cf5730c5093e371` |
| cn | `tencent-vector-api` · 腾讯云 TokenHub 向量模型 API | https://cloud.tencent.com/document/product/1823/133515 | 2026-12-29T05:18:05.848Z | 200 | `sha256:09dd12260d78e0f812ae44e351d72f8bcaf1b0c51540b53024b2747f9abede48` |
| cn | `tencent-web-search` · 腾讯云 TokenHub 联网搜索能力 | https://cloud.tencent.com/document/product/1823/132358 | 2026-12-29T05:18:05.869Z | 200 | `sha256:089be74b6df0b68339b6c54383c640f7839020de83ec0a7cbb91b92c80de9c3b` |
| cn | `tencent-api-guide-index` · 腾讯云 TokenHub 调用指南导航 | https://cloud.tencent.com/document/product/1823/130077 | 2026-12-29T05:18:06.850Z | 200 | `sha256:7aedd2c3eb31b8e1041d9aa882ff4cf6ae7b11980aac64991144f58a769ad55e` |
| cn | `tencent-image-api-index` · 腾讯云 TokenHub 图像生成调用指南导航 | https://cloud.tencent.com/document/product/1823/135743 | 2026-12-29T05:18:06.657Z | 200 | `sha256:20016a6a8421bf76f24663cc764f01d0432a3a6d2f49f0813468bcc149f09dbc` |
| cn | `tencent-video-api-index` · 腾讯云 TokenHub 视频生成调用指南导航 | https://cloud.tencent.com/document/product/1823/135324 | 2026-12-29T05:18:07.691Z | 200 | `sha256:d96dee7c87ef528b577651d40e312157599dc890ecf1e58308cdc109f6862991` |
| cn | `tencent-3d-api-index` · 腾讯云 TokenHub 3D 生成调用指南导航 | https://cloud.tencent.com/document/product/1823/136142 | 2026-12-29T05:18:07.636Z | 200 | `sha256:d9be39324059b0133209f65eee0ce7de330265edfae18b3a9853856b56236137` |
| cn | `tencent-speech-api-index` · 腾讯云 TokenHub 语音模型调用指南导航 | https://cloud.tencent.com/document/product/1823/135321 | 2026-12-29T05:18:08.478Z | 200 | `sha256:154ea613070dc1ec3c89bb5fe6fea431af85192619b3fec154d006d254512eb7` |
| cn | `tencent-multimodal-api-index` · 腾讯云 TokenHub 多模态理解调用指南导航 | https://cloud.tencent.com/document/product/1823/130988 | 2026-12-29T05:18:08.474Z | 200 | `sha256:08dbb9dda8d177ff2e1761fbd211d0832a4bf9290a838d48c15269a0fd471eeb` |
| cn | `tencent-image-api-overview` · 腾讯云 TokenHub 图像生成模型调用概览 | https://cloud.tencent.com/document/product/1823/135744 | 2026-12-29T05:18:09.493Z | 200 | `sha256:d5e591022a2d5cab6ea9ad1db952deb3b9ab171e13340be6aba8028ac13091ce` |
| cn | `tencent-hy-image-api` · 腾讯云 TokenHub Hy 生图调用指南（系列通用） | https://cloud.tencent.com/document/product/1823/135745 | 2026-12-29T05:18:09.763Z | 200 | `sha256:5d0245c7e12e35498160f6dff916328994cc987191ca1b51dd6c0242482fe278` |
| cn | `tencent-video-api-overview` · 腾讯云 TokenHub 视频生成模型调用概览 | https://cloud.tencent.com/document/product/1823/135738 | 2026-12-29T05:18:10.827Z | 200 | `sha256:fe9225b731d55897068d3961978af2c01822a55d412f8da65864942ae67d6a5b` |
| cn | `tencent-world-api-overview` · 腾讯云 TokenHub 世界模型调用概览 | https://cloud.tencent.com/document/product/1823/136579 | 2026-12-29T05:18:10.820Z | 200 | `sha256:1bb0db7a70631232bfd5f56c2ddc4cba0c0e41d0993c6dc337fedeab168c699a` |
| cn | `tencent-speech-api-overview` · 腾讯云 TokenHub 语音模型调用概览 | https://cloud.tencent.com/document/product/1823/138804 | 2026-12-29T05:18:11.870Z | 200 | `sha256:bedb7bd748a230ad078128e4923b2a636de46115c8ff0cfb74e25af1af722964` |
| cn | `tencent-image-understanding-api` · 腾讯云 TokenHub 图片理解 API 说明 | https://cloud.tencent.com/document/product/1823/136956 | 2026-12-29T05:18:12.337Z | 200 | `sha256:f7b3ebf75f74c52d1ed638652929200ccae7d6175dee611955e1366886281afb` |
| cn | `tencent-video-understanding-api` · 腾讯云 TokenHub 视频理解 API 说明 | https://cloud.tencent.com/document/product/1823/136957 | 2026-12-29T05:18:13.458Z | 200 | `sha256:94c63c0e8d41a5a83b437c7f5508276bff3813af1488842124bc92c9b04b18a5` |
| cn | `tencent-product-overview` · 腾讯云 TokenHub 产品概述 | https://cloud.tencent.com/document/product/1823/130050 | 2026-12-29T05:18:13.316Z | 200 | `sha256:eb29ba7d20b0083b11edfc451f527e8ec36cbac8450cab9e1b6691a622477594` |
| cn | `tencent-coding-plan` · 腾讯云 TokenHub Coding Plan 概述 | https://cloud.tencent.com/document/product/1823/130092 | 2026-12-29T05:18:14.452Z | 200 | `sha256:6106ce69c3a166d8ee5dbf092a128aa3fbd0ce0aecb8ed3f25501d4815d8b351` |
| cn | `tencent-token-plan` · 腾讯云 TokenHub Token Plan 个人版概览 | https://cloud.tencent.com/document/product/1823/130060 | 2026-12-29T05:18:14.557Z | 200 | `sha256:7d87bb820616c47e7e49d7f4c48059051e2d027131ee310f159927ee3ab7809c` |
| cn | `tencent-product-dynamics` · 腾讯云 TokenHub 产品动态与新增模型公告 | https://cloud.tencent.com/document/product/1823/130675 | 2026-12-29T05:18:15.574Z | 200 | `sha256:79433131ea88c910ad8e01b0f005e741c05ba0819159d56814cf9f76b708e851` |
| global | `tencent-token-plan-global` · Tencent Cloud Token Plan Overview (Global Personal Edition) | https://www.tencentcloud.com/document/product/1300/81315 | 2026-12-29T05:18:15.739Z | 200 | `sha256:05359c742acd83694472bf8fa160514016fa20572ce9b01e01db3b11666ef96d` |
| global | `tencent-global-product-overview` · Tencent Cloud TokenHub Product Overview (Global) | https://www.tencentcloud.com/document/product/1300/78933 | 2026-12-29T05:18:16.218Z | 200 | `sha256:49b5927ac732eede19a7bcf7f3df9299359f4c11229b6387450b4e62e5fba94c` |
| global | `tencent-global-model-list` · Tencent Cloud TokenHub Model List (Global) | https://www.tencentcloud.com/document/product/1300/78934 | 2026-12-29T05:18:16.699Z | 200 | `sha256:dbac316251be7bff4c29921b502bdf91f97015a938874b6d6cebca8b1d4f2144` |
| global | `tencent-global-model-pricing` · Tencent Cloud TokenHub Model Pricing (Global) | https://www.tencentcloud.com/document/product/1300/78937 | 2026-12-29T05:18:17.870Z | 200 | `sha256:289be64d16161c8da83aba13469c74b62172526118f643bfb5b20e3d6f1d2300` |
| global | `tencent-global-api-usage` · Tencent Cloud TokenHub API Usage Instructions (Global) | https://www.tencentcloud.com/document/product/1300/78941 | 2026-12-29T05:18:17.092Z | 200 | `sha256:6175277f1d5bfa7e8da5ca9c91d13640c3d4de0b6a8734af0d7c194d1d9bbd02` |
| global | `tencent-global-language-api` · Tencent Cloud TokenHub Language Model API Overview (Global) | https://www.tencentcloud.com/document/product/1300/80632 | 2026-12-29T05:18:18.290Z | 200 | `sha256:3225b7db1209d80ce8a1d0a88af30196cd82748098a4b26883e930ad853cb087` |

## tencent-tokenhub 专属证据与核对说明

#### IR 覆盖摘要

本候选包含 189 个精确匹配的向量模型，其中 6 个有可结构化价格。模型目录、维度、向量 Route 与价格均保留字段级来源。

语言、图像、视频、语音、3D、联网搜索及订阅 Plan 目前仅保留来源观察，尚未完成领域字段映射；此候选不用于更新正式 Provider 数据。
