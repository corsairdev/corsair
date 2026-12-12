# @corsair-dev/fundmomentum

Find venture funds and limited partners, track new closes, and manage signed callbacks.

## Install

```bash
pnpm add @corsair-dev/fundmomentum
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getAgent` | `fundmomentum.api.account.getAgent` | `read` | Balance, spend, limits and link status for the calling key. Free and never billed. |
| `account.getUsage` | `fundmomentum.api.account.getUsage` | `read` | Tier, calls or credits left, profile pulls (pulls_used, pulls_limit, pulls_remaining, pulls_resets_at) and reset time (get_usage). Free, keyless allowed, never charges. |
| `funds.get` | `fundmomentum.api.funds.get` | `read` | Fund profile (get_fund). Keyless allowed. The slug is a query parameter because the platform has no path parameters. |
| `funds.getSignals` | `fundmomentum.api.funds.getSignals` | `read` | Investor signals (get_fund_signals). Pro, or EUR 0.10 per call: without a key the response is a real 402 with a payment challenge. |
| `funds.listChanges` | `fundmomentum.api.funds.listChanges` | `read` | List changes since a timestamp. Poll with the returned etag and cursor. If nothing changes, the response reports unchanged and spends no quota or credits. |
| `funds.listPartners` | `fundmomentum.api.funds.listPartners` | `read` | General Partner profiles (get_gp_profile). Pro, or EUR 0.10 per call: without a key the response is a real 402 with a payment challenge. |
| `funds.matchStartup` | `fundmomentum.api.funds.matchStartup` | `destructive` | Send a startup description for AI matching. A Pro key or prepaid agent credits can cover this request. Fund Momentum lists a per-call price of EUR 0.25. |
| `funds.search` | `fundmomentum.api.funds.search` | `destructive` | Search funds by stage, geography and industry. An agent key can spend one credit per returned fund, up to 50 per request or less with max_credits. Plans have their own row caps. |
| `limitedPartners.getCoverage` | `fundmomentum.api.limitedPartners.getCoverage` | `read` | LP coverage counts (check_lp_coverage). Free, keyless allowed, counts only. |
| `limitedPartners.search` | `fundmomentum.api.limitedPartners.search` | `destructive` | Search LP records. An agent key can spend up to 25 credits per request at one credit per row. Subscription profile pulls and daily fair-use limits apply. |
| `options.list` | `fundmomentum.api.options.list` | `read` | Accepted values for stage, industry and lp_type, for dropdowns. Keyless, unmetered. |
| `subscriptions.create` | `fundmomentum.api.subscriptions.create` | `destructive` | Subscribe an HTTPS callback to fund closes. Repeating a URL updates its filters and re-enables it. A new signing secret is stored on the connection. |
| `subscriptions.delete` | `fundmomentum.api.subscriptions.delete` | `destructive` | Delete a subscription by subscription_id (preferred, for Make detach) or by url. |
| `subscriptions.list` | `fundmomentum.api.subscriptions.list` | `read` | Subscriptions (subscription_id, url, filters, created_at, events_this_month), the plan allowance, delivery_paused_until and next_step when the monthly allowance is used up, and the last 20 deliveries. |
| `subscriptions.sendTest` | `fundmomentum.api.subscriptions.sendTest` | `destructive` | Send a signed ping to a subscription. A successful test can re-enable a disabled subscription. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fundmomentum

## License

Apache-2.0
