# @corsair-dev/mireye

Mireye US location, parcel and permit data plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mireye
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `mireye.api.account.get` | `read` | Get the account the API key belongs to. |
| `account.listRequests` | `mireye.api.account.listRequests` | `read` | List the API calls of the last 30 days, free and paid, newest first. |
| `agent.ask` | `mireye.api.agent.ask` | `destructive` | Give Mireye Agent a search, research or analysis task in plain language. The Agent is free, but it runs paid Search, Enrich and Proximity calls on the balance with no cap unless maxCostUsd is set. A slow answer comes back with status running: poll agent.getTurn. |
| `agent.cancelTurn` | `mireye.api.agent.cancelTurn` | `write` | Cancel an Agent turn that is awaiting confirmation or running. |
| `agent.confirmTurn` | `mireye.api.agent.confirmTurn` | `destructive` | Approve an Agent turn that is awaiting_confirmation, optionally with a higher maxCostUsd. Its paid calls run and are charged. |
| `agent.getResultRows` | `mireye.api.agent.getResultRows` | `read` | Read one page of rows from an Agent result table (free). |
| `agent.getTurn` | `mireye.api.agent.getTurn` | `read` | Read an Agent turn until its status is no longer running (waits up to 25 seconds per call). |
| `agent.resumeTurn` | `mireye.api.agent.resumeTurn` | `destructive` | Resume an Agent turn that stopped with needs_funds after the balance was topped up. Finished work is not charged again. |
| `billing.get` | `mireye.api.billing.get` | `read` | Get the plan and billing state of the account. |
| `fieldRequests.create` | `mireye.api.fieldRequests.create` | `destructive` | Ask Mireye for a data point it does not have yet, in plain language (free). If the catalog already answers it, the value comes back now; otherwise Mireye builds it and notifies callback.email or callback.webhook_url. |
| `fieldRequests.get` | `mireye.api.fieldRequests.get` | `read` | Poll a field request: status, queue position, ETA and the resume call once the field is live. |
| `fields.list` | `mireye.api.fields.list` | `read` | List the Fetch fields and presets, with sources and units (free, no key needed). |
| `fields.listEnrich` | `mireye.api.fields.listEnrich` | `read` | List every Enrich field ID and preset, with types, units, hints and price. |
| `fields.listSearch` | `mireye.api.fields.listSearch` | `read` | List every Search filter and output field, with its filter operators, hints and price. |
| `locations.enrich` | `mireye.api.locations.enrich` | `read` | Match one US address or coordinate to a parcel and return the fields you choose (owner, zoning, valuation and more). Charged per matched parcel from the Mireye balance ($0.02 on Free); max_cost_usd caps it. Check parcel_match.status first. |
| `locations.fetch` | `mireye.api.locations.fetch` | `read` | Fetch free public, source-cited fields (flood, fire, terrain, power, broadband…) for a US address or coordinate. Check partial_failures and each field status. |
| `locations.fetchBatch` | `mireye.api.locations.fetchBatch` | `read` | Fetch the same free public fields for up to 25 locations in one request. Check each result for ok and partial_failures. |
| `locations.geocode` | `mireye.api.locations.geocode` | `read` | Resolve a US street address to a coordinate, with its match accuracy (free). A coordinate is not parcel identity: use locations.enrich for that. |
| `locations.proximity` | `mireye.api.locations.proximity` | `read` | Distance, nearest, screen and labor-shed calculations. Straight-line work and labor estimates are free; driving work is charged from the Mireye balance ($0.004 per calculation, $0.02 per nearest result on Free); max_cost_usd caps it. |
| `meta.plans` | `mireye.api.meta.plans` | `read` | Mireye's public price list and allowance rules, to see what a call costs before making it. |
| `operations.get` | `mireye.api.operations.get` | `read` | Read a paid operation by the operation_id from a billing receipt or an error, to recover a lost response without paying twice. |
| `parcels.search` | `mireye.api.parcels.search` | `read` | Find parcels in one state that match all filters, with the output fields you choose. One charge per page from the Mireye balance ($0.20 on Free), even for an empty page; follow next_cursor for more. |
| `permits.byParcel` | `mireye.api.permits.byParcel` | `read` | One row per parcel with permits in a county or a list of parcel ids, with counts, latest date and tags. Each row returned is charged as one permit row ($0.012 on Free); limit 0 counts for free. |
| `permits.coverage` | `mireye.api.permits.coverage` | `read` | List which permit offices in one state are collected and how complete each is (free). |
| `permits.lookup` | `mireye.api.permits.lookup` | `read` | Look up building permits by id. Charged per permit found from the Mireye balance ($0.012 on Free). |
| `permits.search` | `mireye.api.permits.search` | `read` | Search US building permits by place and filters. Charged per permit returned ($0.012 on Free); limit 0 counts for free. |
| `permits.stats` | `mireye.api.permits.stats` | `read` | Count permits in one area grouped by month, work tag, category or office, with valuation and time-to-issue measures. Each group returned is charged as one permit row ($0.012 on Free); limit 0 counts for free. Set max_cost_usd to cap it. |
| `permits.vocabulary` | `mireye.api.permits.vocabulary` | `read` | List the values every permit filter accepts (free). |
| `runs.downloadArtifact` | `mireye.api.runs.downloadArtifact` | `read` | Download a finished run as CSV text or a GeoJSON FeatureCollection (free). |
| `runs.get` | `mireye.api.runs.get` | `read` | Poll a run: status, progress and, once done, the result. Runs expire after 30 days. |
| `runs.submit` | `mireye.api.runs.submit` | `write` | Submit a fetch_batch job and get a run_id at once; poll it with runs.get. Fetch is free. |
| `wallet.get` | `mireye.api.wallet.get` | `read` | Get the Mireye balance: plan, available and reserved dollars. |
| `wallet.getControls` | `mireye.api.wallet.getControls` | `read` | Get the spending controls: paused, monthly limit and what this period has used. |
| `wallet.listOperations` | `mireye.api.wallet.listOperations` | `read` | List paid operations with what each charged, newest first. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mireye

## License

Apache-2.0
