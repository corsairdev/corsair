# @corsair-dev/mireye

Mireye plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mireye
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `fieldRequests.create` | `mireye.api.fieldRequests.create` | `write` | Create Field Request |
| `fieldRequests.get` | `mireye.api.fieldRequests.get` | `read` | Get Field Request |
| `fields.list` | `mireye.api.fields.list` | `read` | List the available Fetch fields, presets, sources, and pricing. |
| `fields.listEnrich` | `mireye.api.fields.listEnrich` | `read` | List Enrich fields and presets |
| `fields.listSearch` | `mireye.api.fields.listSearch` | `read` | List Search filters and output fields |
| `locations.enrich` | `mireye.api.locations.enrich` | `read` | Enrich a parcel |
| `locations.fetch` | `mireye.api.locations.fetch` | `read` | Fetch source-cited data for a US address or coordinate. |
| `locations.fetchBatch` | `mireye.api.locations.fetchBatch` | `read` | Fetch fields for up to 25 locations in one request |
| `locations.geocode` | `mireye.api.locations.geocode` | `read` | Resolve a US street address to coordinates and inspect its match accuracy. |
| `locations.proximity` | `mireye.api.locations.proximity` | `read` | Compute Endpoint |
| `operations.get` | `mireye.api.operations.get` | `read` | Read Operation |
| `parcels.search` | `mireye.api.parcels.search` | `read` | Find parcels matching all filters |
| `permits.byParcel` | `mireye.api.permits.byParcel` | `read` | Permit Parcels |
| `permits.coverage` | `mireye.api.permits.coverage` | `read` | Coverage |
| `permits.lookup` | `mireye.api.permits.lookup` | `read` | Lookup Permits |
| `permits.search` | `mireye.api.permits.search` | `read` | Search Permits |
| `permits.stats` | `mireye.api.permits.stats` | `read` | Permit Stats |
| `permits.vocabulary` | `mireye.api.permits.vocabulary` | `read` | Vocabulary |
| `runs.get` | `mireye.api.runs.get` | `read` | Poll a run |
| `runs.submit` | `mireye.api.runs.submit` | `destructive` | Submit a job and get a run_id immediately |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mireye

## License

Apache-2.0
