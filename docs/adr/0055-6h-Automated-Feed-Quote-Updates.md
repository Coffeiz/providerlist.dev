# ADR 0055: 6-Hour Automated Feed Updates for Provider-Published Quote Feeds

- Status: Proposed
- Date: 2026-12-28
- Related: [ADR 0043](0043-官方Feed使用正式数据层级.md), [ADR 0047](0047-模型可用性归Offering且价格源随Offering保存.md)

## Context

Most Provider sources are HTML/Markdown documentation pages collected daily by `sync.yml` (`0 0 * * *`) and routed through human review PRs (`automation/provider-ingest`).

Some Providers—such as API aggregators and marketplace gateways operating their own machine-readable JSON feeds (e.g., `https://api.martllm.com/v1/models` with `price_basis: "offers_now"`)—publish official pricing for **their own API service** that changes multiple times per day. Leaving these prices as static hand-edited files causes rapid staleness, while opening a human review PR every few hours creates excessive review noise.

## Decision

1. **Separate stable catalog facts from frequent quote feeds.** Canonical models, `model_ref` bindings, supply status, endpoints, routes, capabilities, plans, and human-maintained official prices remain under the daily `sync.yml` → PR review workflow.
2. **Allow a 6-hour automated workflow (`0 */6 * * *`) for allowlisted machine-readable official JSON feeds.** Only pre-registered exact HTTPS URLs owned by the Provider may be fetched (no redirects, no private/loopback addresses, bounded response size).
3. **Restrict writable scope strictly to dynamic quote snapshots.** Automated 6-hour runs must not modify `data/models/`, `model_ref`, `status`, endpoints, routes, or human-locked overrides. They only update the Provider's declared pricing metrics (preserving original ISO 4217 currency and decimal strings) and record `observed_at` / `retrieved_at` / `content_hash`.
4. **Preserve safety gates without requiring manual PRs for every quote refresh:**
   - Schema and semantic validation must pass before publishing.
   - Empty responses, fetch failures, parse errors, or missing items never clear or retire existing offerings; the previous valid snapshot is retained.
   - Production static assets are still updated solely through the protected `Publish` workflow (preserving static public reads and CI/Publish permission separation).
5. **Distinguish aggregator/marketplace pricing from first-party maker pricing.** Dynamic feeds such as `offers_now` must surface `kind = "aggregator"`, observation time, and links to the Provider's own pricing page so developers always verify current settlement terms before calling.

## Alternatives Considered

### Daily PR-only updates for all Providers

Rejected for dynamic marketplace feeds. Prices can shift 2–5x within 24 hours, making daily snapshots misleading.

### Hourly automatic commits to `main` touching full `data/providers/`

Rejected. Mixing high-frequency price noise with structural catalog changes increases risk and makes Git history harder to audit. A 6-hour schedule balances freshness against workflow churn, and isolating quote updates keeps catalog diffs clean.

## Consequences

- Provider-operated JSON pricing feeds stay reasonably fresh (up to 6-hour latency) without manual PR fatigue.
- First-party model definitions and human-curated overrides remain protected by PR review.
- Aggregators using `offers_now` must clearly disclose dynamic pricing semantics and link to the Provider's own pricing page.
