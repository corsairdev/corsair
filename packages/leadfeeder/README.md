# @corsair-dev/leadfeeder

Leadfeeder plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/leadfeeder
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `leadfeeder.api.accounts.get` | `read` | Read one account by id |
| `accounts.list` | `leadfeeder.api.accounts.list` | `read` | List accounts for this API key |
| `companies.enrich` | `leadfeeder.api.companies.enrich` | `read` | Enrich a company from an IP address |
| `feeds.list` | `leadfeeder.api.feeds.list` | `read` | List custom feeds for an account |
| `tracker.get` | `leadfeeder.api.tracker.get` | `read` | Read the tracking script for an account |
| `visits.search` | `leadfeeder.api.visits.search` | `read` | Search visits in a date range |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/leadfeeder

## License

Apache-2.0
