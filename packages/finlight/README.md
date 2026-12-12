# @corsair-dev/finlight

Search financial news and resolve company and source records from Finlight.

## Install

```bash
pnpm add @corsair-dev/finlight
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `articles.get` | `finlight.api.articles.get` | `read` | Retrieve a single article by its Finlight article ID. Each call costs one credit. |
| `articles.getByLink` | `finlight.api.articles.getByLink` | `read` | Resolve a source article URL, including pre-index IDs, with a custom-source entitlement. Each call costs one credit. |
| `articles.search` | `finlight.api.articles.search` | `read` | Search financial articles with a cursor and optional company and event data. Each result page costs one credit. |
| `companies.get` | `finlight.api.companies.get` | `read` | Retrieve one company record or revalidate a cached copy with its ETag. Each call, including a 304, costs one credit. |
| `companies.list` | `finlight.api.companies.list` | `read` | Resolve one ticker, name, ISIN or listing notation, or look up to ten company IDs. Each call costs one credit. |
| `sources.list` | `finlight.api.sources.list` | `read` | List the source catalog in domain order. Each call costs one credit. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/finlight

## License

Apache-2.0
