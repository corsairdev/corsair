# @corsair-dev/desearch

Desearch plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/desearch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `extract.page` | `desearch.api.extract.page` | `read` | Extract a public web page as text, Markdown or HTML |
| `search.ranked` | `desearch.api.search.ranked` | `read` | Run a ranked web search with optional domain filters and a cited summary |
| `search.web` | `desearch.api.search.web` | `read` | Search the web with an optional result offset |
| `search.x` | `desearch.api.search.x` | `read` | Search public X posts and return a cursor when another page is available |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/desearch

## License

Apache-2.0
