# @corsair-dev/thejobsapi

The Jobs API plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/thejobsapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `jobs.get` | `thejobsapi.api.jobs.get` | `read` | Get one job by id with its full description, whatever its status. |
| `jobs.search` | `thejobsapi.api.jobs.search` | `read` | Search active jobs in one country (US, CA, GB, AU or DE), newest first, by title, keywords, place, source, job type, pay and remote. Returns one page and a `next_cursor`; a page can be short or empty while the cursor is still set. |
| `stats.get` | `thejobsapi.api.stats.get` | `read` | Count active jobs per source and per state, province or region for one country. |

## Auth

Auth: API key. Create one on the [API keys](https://thejobsapi.com/dashboard/keys) page of [The Jobs API](https://thejobsapi.com); the 14-day free trial needs no card.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/thejobsapi

## License

Apache-2.0
