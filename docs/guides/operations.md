# Operations

This guide covers the CI, Sync, and Publish workflows, production checks, and recovery. For the system overview, see [Architecture](../architecture.md); for collection details, see [Automated Ingestion](ingestion.md).

The [Chinese version](operations_cn.md) is also available.

The repository has three separate workflows:

| Workflow | Trigger | Purpose |
|---|---|---|
| CI | PRs, `main` updates, or manual run | Validate and build |
| Sync | Daily or manual run | Collect data and create candidate PRs |
| Publish | `main` updates or manual run | Build and deploy |

`pnpm validate:data` lists models missing `release_date` without blocking CI. Use the developer’s published date at the available precision (year, month or day). Leave it unset if unconfirmed.

## Run Sync

1. Open **Actions → Provider Data Collection → Run workflow**.
2. Choose all A-class Providers or one Provider. For a single Provider, enter its ID.
3. Check the Provider jobs and aggregate summary. Review generated PRs before merging.

Sync reports each Provider separately and collects the ECB reference-rate snapshot. Provider and rate changes are included in the review PR; a failed rate fetch preserves the previous snapshot. See the [ingestion guide](ingestion.md) for candidate review.
Only Providers listed as Class A are available to Sync. Anthropic is paused and is excluded from scheduled and manual collection until its official documentation sources are reachable.

The Sync report shows the collector’s error when available. If a Provider’s baseline changes during the run, Sync preserves the newer data and marks that Provider for a rerun.

## Publish

Merging to `main` starts CI and Publish. Publish builds the project and deploys after approval from the `production` environment. It can also be run manually.

After deployment, the workflow checks the Manifest, Provider JSON, Offerings, site data, homepage, JSON content type, and the `www` redirect. The build also publishes static Provider, Model, and model-type pages, plus `sitemap.xml` and `robots.txt`.
The publish build promotes the generated draft Manifest to `published`; local catalog builds remain `draft`.

The `www.providerlist.dev/*` redirect route is defined in `wrangler.www-redirect.jsonc`. Cloudflare must have the `providerlist.dev` zone and a proxied DNS record for `www` before Publish can install the route.

## Recovery

- **Sync failed:** Check the failed job and summary. Fix the cause and rerun; failure does not mean supply ended.
- **Publish build failed:** Fix the error and merge the correction. Deployment will not start.
- **Deployment check failed:** Inspect the run. To restore production, revert the faulty change and let Publish deploy again.

## Repository settings

Configure `verify` as a required check on `main`, set required reviewers for the `production` environment, and store `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions secrets.

For contribution steps and local validation commands, see the [contributing guide](contributing.md).

## Search and Markdown release checks

Run `VITE_ANALYTICS_DISABLED=true pnpm build` and preview the final directory with `npx wrangler dev --local`. The build verifies the sitemap, language variants, Markdown parts, links, versions and offering rates against the compiled catalog. Track file count and size with `find dist -type f | wc -l` and `du -sh dist`. Check the target account's asset limits before publishing.

Each generated `.md` starts with YAML frontmatter. Check `title`, `lang`, HTML `canonical`, Markdown `url`, `data_version` and `generated_at` against the document and catalog. Omit `updated_at` when the change time is unknown. Split indexes and their parts include `parts`. Each part also has a one-based `part` and an `index_url`. Keep `/llms.txt` as plain text.

1. Open an English and a Chinese model with JavaScript disabled. Check a multi-market provider and both cache TTLs against the published JSON. Enable JavaScript and follow a market-specific offering link.
2. Check GET and HEAD for `/llms.txt`, `/models.md`, `/zh/providers/alibaba/cn.md` and a numbered part. Expect plain text for the index, Markdown with canonical Link and noindex for documents, and 404 for missing parts. Check redirects in both languages, including reverse comparison URLs.
3. Only in an isolated preview, set `GEO_NEGOTIATE=true` and extend `assets.run_worker_first` to cover the tested HTML paths (including their Chinese variants). Alternate HTML and Markdown requests to the same URL in both orders. Check market mapping, equal weights, q=0, Vary and no-store. Leave negotiation off in production until edge isolation is confirmed.
4. Check the page URL contract. `curl -sSI` on `/providers` must answer `301` to `/providers/`; `/providers/<id>/<market>/` must answer `301` to `/providers/<id>/`; an unknown path must answer `404`; `/providers/<id>/?service=<market>` must answer `200` with `X-Robots-Tag: noindex`. Every URL in `sitemap.xml` must answer `200` with a self-referencing canonical, and no page may link to a query-parameter variant. See ADR 0055.
5. Use the protected Publish workflow. Recheck the apex domain, www redirect, sitemap, document types and ETags after release. For wrong prices, leaked fields or mixed versions restore the previous complete release and purge affected caches. Disable negotiation separately if formats mix.

To rehearse rollback, build the last known good revision and the candidate in separate directories. Use the same localhost port for each run. Stop Wrangler before switching directories. Test the previous release, the candidate, the isolated negotiation preview, the candidate with negotiation disabled, then the previous release again. Compare the served manifest and a model page byte for byte with their matching artifacts at each step. Confirm that the restored release has no leftover candidate documents. Local tests do not demonstrate CDN cache isolation.

Record verified crawler success (2xx or 304), blocks, search impressions and referrals by page class and language for 28 days before and after rollout. Weekly, ask two fixed synthetic questions each about pricing, caching, markets, limits, supply and subscriptions in both languages. Report answers citing the site over completed searches and correct facts over verifiable cited facts by platform. Separate failures, new pages and unavailable metrics. Do not store visitor prompts, query strings or identifiers.
