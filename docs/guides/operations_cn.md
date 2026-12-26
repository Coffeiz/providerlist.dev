# 运维与发布

本文说明 CI、Sync 和 Publish 的操作方式、发布检查与故障恢复。系统结构见[架构文档](../architecture_cn.md)，采集细节见[自动采集指南](ingestion_cn.md)。

[English version](operations.md) is also available.

仓库使用三条独立工作流：

| 工作流 | 触发方式 | 用途 |
|---|---|---|
| CI | PR、`main` 更新或手动运行 | 校验与构建 |
| Sync | 每日或手动运行 | 采集并生成候选 PR |
| Publish | `main` 更新或手动运行 | 构建并部署 |

`pnpm validate:data` 会列出缺少 `release_date` 的模型，不阻断 CI。按开发商公布的精度填写年、月或日，无法确认时留空。

## 运行 Sync

1. 打开 **Actions → Provider 数据采集 → Run workflow**。
2. 选择全部 A 类 Provider，或选择单个 Provider；单独运行时填写 Provider ID。
3. 查看各 Provider 采集任务和汇总任务的结果。生成的 PR 需要审阅后再合并。

Sync 会分别报告每家 Provider 的结果，并采集 ECB 参考汇率。Provider 和汇率变化都会进入审阅 PR；汇率抓取失败时保留已有快照。候选审阅规则见[自动采集指南](ingestion_cn.md)。
Sync 仅接受 A 类名单中的 Provider。Anthropic 目前已暂停，不会被定时或手动采集；待官方文档来源恢复可访问后再评估启用。

Sync 报告会显示采集器提供的失败原因。若某个 Provider 的基线在采集期间发生变化，Sync 会保留较新的数据，并标记该 Provider 需要重跑。

## 发布

合并到 `main` 会触发 CI 和 Publish。Publish 构建通过后，需经 `production` 环境审批才会部署；也可手动运行。

部署后会检查 Manifest、Provider JSON、Offerings、站点数据、首页、JSON 响应类型和 `www` 跳转。构建还会生成 Provider、Model、模型类型静态页面，以及 `sitemap.xml` 和 `robots.txt`。
发布构建会将生成的 draft Manifest 提升为 `published`；本地目录构建仍保持 `draft`。

`www.providerlist.dev/*` 跳转路由配置在 `wrangler.www-redirect.jsonc`。部署前，Cloudflare 需要已有 `providerlist.dev` Zone，并为 `www` 配置代理 DNS 记录。

## 故障恢复

- **Sync 失败：** 查看失败任务和汇总报告；修复后重新运行。失败不代表供应结束。
- **Publish 构建失败：** 修复错误并合并，部署不会启动。
- **部署检查失败：** 查看运行记录；需要恢复时回退问题改动，再由 Publish 部署。

## 仓库设置

配置 `main` 分支必需检查 `verify`、`production` 环境审核人，并将 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID` 保存为 GitHub Actions Secrets。

贡献步骤和本地校验命令见[贡献指南](contributing_cn.md)。

## 搜索与 Markdown 发布检查

执行 `VITE_ANALYTICS_DISABLED=true pnpm build`，用 `npx wrangler dev --local` 预览最终目录。构建会对照目录检查站点地图、双语页面、分片、链接、版本和供应费率。用 `find dist -type f | wc -l` 和 `du -sh dist` 统计文件数量和体积，发布前核对目标账号的静态资源配额。

每份生成的 `.md` 以 YAML frontmatter 开头。对照正文和目录核验 `title`、`lang`、HTML 原文 `canonical`、Markdown 地址 `url`、`data_version` 和 `generated_at`。内容变更时间未知时省略 `updated_at`。分片目录和各分片均含总数 `parts`，分片另有从 1 开始的序号 `part` 和目录地址 `index_url`。`/llms.txt` 保持纯文本。

1. 禁用脚本打开中英文模型页，对照公开 JSON 检查多市场服务商和两档缓存 TTL。启用脚本后验证指定市场的供应锚点。
2. 对 `/llms.txt`、`/models.md`、`/zh/providers/alibaba/cn.md` 和编号分片分别发送 GET 和 HEAD。入口应为纯文本，文档应返回 Markdown、原文 Link 和 noindex，缺失分片返回 404。检查两种语言的跳转，包括反向对比地址。
3. 仅在独立预览环境设置 `GEO_NEGOTIATE=true`，将要测的 HTML 路径及中文版本加入 `assets.run_worker_first`。对同一地址正反交替请求 HTML 与 Markdown。检查市场映射、同权重、q=0、Vary 和 no-store。确认边缘缓存隔离前，生产环境保持关闭。
4. 检查页面地址契约：`curl -sSI` 请求 `/providers` 应返回 `301` 到 `/providers/`；`/providers/<id>/<market>/` 应返回 `301` 到 `/providers/<id>/`；未知地址应返回 `404`；`/providers/<id>/?service=<market>` 应返回 `200` 并带 `X-Robots-Tag: noindex`。`sitemap.xml` 里的每个地址都应返回 `200` 且 canonical 指向自己，页面里不应再出现带查询参数的链接。参见 ADR 0055。
5. 通过受保护的 Publish 工作流发布。上线复查裸域、www 跳转、站点地图、文件类型和 ETag。若发现错价、字段泄露或版本混用，恢复上一版完整产物并清理相关缓存。格式混用可单独关闭协商。

回退演练时，分别在独立目录构建上一稳定版和候选版。每轮先停止 Wrangler，再切换目录并复用同一本地端口。依次验证旧版、候选版、隔离协商预览、关闭协商的候选版，最后恢复旧版。每次逐字节比对预览响应与对应构建的清单及模型页，并确认恢复后没有候选版文档残留。生产 CDN 的缓存隔离需在边缘环境另行验证。

上线前后各观察 28 天，按页面类型和语言记录已验证爬虫的成功请求（2xx 或 304）、拦截、搜索曝光及引荐访问。每周用中英文各测 12 道固定合成问题，价格、缓存、市场、限制、供应和套餐各两题。按平台统计引用本站的回答数占完成搜索数的比例，以及引用正确的事实数占可核实事实数的比例。单列失败、新页面和不可观测项。禁止记录访客提问、查询串和身份标识。
