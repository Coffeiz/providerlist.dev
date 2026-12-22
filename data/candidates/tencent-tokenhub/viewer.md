# tencent-tokenhub 采集评审

## 采集摘要

| 项目 | 内容 |
|---|---|
| Provider | `tencent-tokenhub` |
| 候选类型 | `provider-collection-ir-v1` |
| 市场 | cn / global |
| 观察时间（UTC） | 2026-12-22T04:52:19.506Z |
| 前一候选指纹 | `sha256:e095f530fe7e53db5a0f519200fce07b7b5db5b3c9c401a731b7e70dc0a85a3a` |
| 本次候选指纹 | `sha256:98008f10882e2b277fea4bcbe36e52b5fd6f7b3015bb4b83a1114bd8aa9ab687` |
| 来源快照 | 29 份 |

## 变更摘要

与上一份成功观察的候选事实逐路径比较；来源列表缺席只标记待核实，不构成退役结论。

变更统计：新增 12 项，更新 2 项，缺席待核实 0 项。

## 字段变化

### 文档观察

#### 来源 / tencent-global-model-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| excerpt | 更新 | 差异片段（删除；相同内容已省略）：Last updated: 2026-12-16 22:00:08 AI-Translated &amp; Reviewed | 差异片段（新增；相同内容已省略）：Last updated: 2026-12-21 11:16:43 AI-Translated &amp; Reviewed |

#### 来源 / tencent-model-pricing

| 字段 | 变化 | 原值 | 新值 |
|---|---|---|---|
| capability mentions | 更新 | 差异项（删除；相同内容已省略）：2. 成功调用 Vidu-Video-q3.0-pro 模型生成一段 1080P 分辨率 5 秒的参考生视频，实际费用为 5 秒 × 40,625 tokens/秒 × 10元/百万 tokens = 2.03125 元。<br>YT 系列 视频生成模型按照积分计费，后付费方式下，结算周期为日结；<br>YT-Video-2.0<br>YT-Video-FX | 差异项（新增；相同内容已省略）：推理输入：1.6 元/百万 tokens<br>推理输出：5.6 元/百万 tokens<br>推理输入：4 元/百万 tokens<br>推理输出：16 元/百万 tokens |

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
| cn | `tencent-model-list` · 腾讯云 TokenHub 模型列表 | https://cloud.tencent.com/document/product/1823/130051 | 2026-12-22T04:52:01.463Z | 200 | `sha256:ae258a3d5e96285766458df7981c61477e003fd9d9143883128ea3567a7909d1` |
| cn | `tencent-model-pricing` · 腾讯云 TokenHub 模型价格 | https://cloud.tencent.com/document/product/1823/130055 | 2026-12-22T04:52:01.732Z | 200 | `sha256:03cbd85f433e177c20f255d9d943d24cf7233377288de1fe96c76066ac4b66c4` |
| cn | `tencent-api-usage` · 腾讯云 TokenHub API 使用说明 | https://cloud.tencent.com/document/product/1823/130078 | 2026-12-22T04:52:03.207Z | 200 | `sha256:452bcca813b78d8f0c6dacbc4ec33e30fa59c5c655526d24c3a1a72f9c9fe4fd` |
| cn | `tencent-language-api` · 腾讯云 TokenHub 语言模型调用概览 | https://cloud.tencent.com/document/product/1823/130079 | 2026-12-22T04:52:03.187Z | 200 | `sha256:0d3447c244a540068f2643b2b85bfce6be378d92bf55b34f9e9877554c6cdccb` |
| cn | `tencent-vector-api` · 腾讯云 TokenHub 向量模型 API | https://cloud.tencent.com/document/product/1823/133515 | 2026-12-22T04:52:05.061Z | 200 | `sha256:8d45872c4f9bf0a536e7b9f0771c6c7d17966a02d3c8fd1b0cfb88541ac99ad5` |
| cn | `tencent-web-search` · 腾讯云 TokenHub 联网搜索能力 | https://cloud.tencent.com/document/product/1823/132358 | 2026-12-22T04:52:04.997Z | 200 | `sha256:962ae5f9f403942ba7bb3fee2372a85984f7588b398f8af10665931ce5bd4fa1` |
| cn | `tencent-api-guide-index` · 腾讯云 TokenHub 调用指南导航 | https://cloud.tencent.com/document/product/1823/130077 | 2026-12-22T04:52:06.126Z | 200 | `sha256:f33d79e7ecd1a627014a3d1c8b43df1abcc8177116d7aa48ecfcdce6412c3eac` |
| cn | `tencent-image-api-index` · 腾讯云 TokenHub 图像生成调用指南导航 | https://cloud.tencent.com/document/product/1823/135743 | 2026-12-22T04:52:06.158Z | 200 | `sha256:374602fcc311c81e12daf802fdf8d1d384c2c14ceafff553171defb619e0dd37` |
| cn | `tencent-video-api-index` · 腾讯云 TokenHub 视频生成调用指南导航 | https://cloud.tencent.com/document/product/1823/135324 | 2026-12-22T04:52:07.222Z | 200 | `sha256:52ec94c2f5d2b014161464fefd48a29903771f84a975543c4fd327a3b3b11c8a` |
| cn | `tencent-3d-api-index` · 腾讯云 TokenHub 3D 生成调用指南导航 | https://cloud.tencent.com/document/product/1823/136142 | 2026-12-22T04:52:07.210Z | 200 | `sha256:3382824fa8f7f4b07cb47254d22904224f630bdabb87dc3af584d6bc2ca46592` |
| cn | `tencent-speech-api-index` · 腾讯云 TokenHub 语音模型调用指南导航 | https://cloud.tencent.com/document/product/1823/135321 | 2026-12-22T04:52:08.298Z | 200 | `sha256:4ecdd0154bfa3ceb797fffa7959caab3b5ed6709fa3e9bc8bfd289e820f3ff30` |
| cn | `tencent-multimodal-api-index` · 腾讯云 TokenHub 多模态理解调用指南导航 | https://cloud.tencent.com/document/product/1823/130988 | 2026-12-22T04:52:08.328Z | 200 | `sha256:bf719d7fefd13b272f9e8f821fc74465bba2b1d28ac0772b1c01a8382303993d` |
| cn | `tencent-image-api-overview` · 腾讯云 TokenHub 图像生成模型调用概览 | https://cloud.tencent.com/document/product/1823/135744 | 2026-12-22T04:52:09.723Z | 200 | `sha256:6be0b23df8e156c4e28344209980076bf8eb47303a2191708362eecb35fc3466` |
| cn | `tencent-hy-image-api` · 腾讯云 TokenHub Hy 生图调用指南（系列通用） | https://cloud.tencent.com/document/product/1823/135745 | 2026-12-22T04:52:10.122Z | 200 | `sha256:9eb54ad8df547de74eb19490f3f338f73533689a08ba5ea392b956379df77cdb` |
| cn | `tencent-video-api-overview` · 腾讯云 TokenHub 视频生成模型调用概览 | https://cloud.tencent.com/document/product/1823/135738 | 2026-12-22T04:52:11.570Z | 200 | `sha256:acce240cd548ce8e7ee0437538697235aba0bbcbcfad9a5707f08ed3f009e9dd` |
| cn | `tencent-world-api-overview` · 腾讯云 TokenHub 世界模型调用概览 | https://cloud.tencent.com/document/product/1823/136579 | 2026-12-22T04:52:11.268Z | 200 | `sha256:6404f45bd8cab36d1dc8486a3f196a419e640955072207c34dc810769060f751` |
| cn | `tencent-speech-api-overview` · 腾讯云 TokenHub 语音模型调用概览 | https://cloud.tencent.com/document/product/1823/138804 | 2026-12-22T04:52:13.005Z | 200 | `sha256:3fe99b293dc28667790d771b9a3cec755d65406e26cabbb1bdc81874e37ab0ce` |
| cn | `tencent-image-understanding-api` · 腾讯云 TokenHub 图片理解 API 说明 | https://cloud.tencent.com/document/product/1823/136956 | 2026-12-22T04:52:12.991Z | 200 | `sha256:f4f69b31a2685dda3c039a6349c4246644de6a8b80af000181af3abcf662e753` |
| cn | `tencent-video-understanding-api` · 腾讯云 TokenHub 视频理解 API 说明 | https://cloud.tencent.com/document/product/1823/136957 | 2026-12-22T04:52:14.419Z | 200 | `sha256:f21de023a63866cf24a74b5706fac41c91db63d0043ac850e030f91231230a0b` |
| cn | `tencent-product-overview` · 腾讯云 TokenHub 产品概述 | https://cloud.tencent.com/document/product/1823/130050 | 2026-12-22T04:52:14.003Z | 200 | `sha256:c72c364f33cf96a266597e788181c6e44495f9c1a185255177a138142348e04e` |
| cn | `tencent-coding-plan` · 腾讯云 TokenHub Coding Plan 概述 | https://cloud.tencent.com/document/product/1823/130092 | 2026-12-22T04:52:15.769Z | 200 | `sha256:c88baa9f3b2eae07a5124749265d71494257d51d2374a961cea7473954208acf` |
| cn | `tencent-token-plan` · 腾讯云 TokenHub Token Plan 个人版概览 | https://cloud.tencent.com/document/product/1823/130060 | 2026-12-22T04:52:15.776Z | 200 | `sha256:72cbcdd62a6bc3ef74997252b3c7a195bd77022c1da65104f13245a4dce57833` |
| cn | `tencent-product-dynamics` · 腾讯云 TokenHub 产品动态与新增模型公告 | https://cloud.tencent.com/document/product/1823/130675 | 2026-12-22T04:52:17.131Z | 200 | `sha256:1c4608bb206dc30cdbe3a206d9c4e65d0f6bf208b77e29572dfc1f4232a36c4f` |
| global | `tencent-token-plan-global` · Tencent Cloud Token Plan Overview (Global Personal Edition) | https://www.tencentcloud.com/document/product/1300/81315 | 2026-12-22T04:52:16.744Z | 200 | `sha256:9fb5c5973bc3ffca8caa4df2b15ef03597f296b2c67e0cf62e3a5784d7d0b364` |
| global | `tencent-global-product-overview` · Tencent Cloud TokenHub Product Overview (Global) | https://www.tencentcloud.com/document/product/1300/78933 | 2026-12-22T04:52:17.700Z | 200 | `sha256:744079cae6af724139d51b3a33fc2b6779f2c3995916ee4845df0e6bfac4a7f4` |
| global | `tencent-global-model-list` · Tencent Cloud TokenHub Model List (Global) | https://www.tencentcloud.com/document/product/1300/78934 | 2026-12-22T04:52:17.942Z | 200 | `sha256:ed046332a312f230df350bfaf1784ea57819d824bb26b52061bcc7ad748adea6` |
| global | `tencent-global-model-pricing` · Tencent Cloud TokenHub Model Pricing (Global) | https://www.tencentcloud.com/document/product/1300/78937 | 2026-12-22T04:52:18.981Z | 200 | `sha256:a5b0b478f974ab9ef95749591b16bdc3ad16479349a2456cf2685fca9dd5c721` |
| global | `tencent-global-api-usage` · Tencent Cloud TokenHub API Usage Instructions (Global) | https://www.tencentcloud.com/document/product/1300/78941 | 2026-12-22T04:52:18.762Z | 200 | `sha256:84ff4b8739af248586a398787b6948fd7475d7ad4ad33f343d739e290cf28def` |
| global | `tencent-global-language-api` · Tencent Cloud TokenHub Language Model API Overview (Global) | https://www.tencentcloud.com/document/product/1300/80632 | 2026-12-22T04:52:19.506Z | 200 | `sha256:a9a8277285101058b5444825569fd4da8263b30390f1de2a7d3518fe50498ae0` |

## tencent-tokenhub 专属证据与核对说明

#### IR 覆盖摘要

本候选包含 192 个精确匹配的向量模型，其中 6 个有可结构化价格。模型目录、维度、向量 Route 与价格均保留字段级来源。

语言、图像、视频、语音、3D、联网搜索及订阅 Plan 目前仅保留来源观察，尚未完成领域字段映射；此候选不用于更新正式 Provider 数据。
