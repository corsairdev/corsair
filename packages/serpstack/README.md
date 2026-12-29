# @corsair-dev/serpstack

Search web pages, images, videos, news and shopping listings with Serpstack.

## Install

```bash
pnpm add @corsair-dev/serpstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `locations.search` | `serpstack.api.locations.search` | `read` | Look up matching canonical search locations. |
| `search.images` | `serpstack.api.search.images` | `read` | Search images results by query and location. |
| `search.news` | `serpstack.api.search.news` | `read` | Search news results by query and location. |
| `search.shopping` | `serpstack.api.search.shopping` | `read` | Search shopping results by query and location. |
| `search.videos` | `serpstack.api.search.videos` | `read` | Search videos results by query and location. |
| `search.web` | `serpstack.api.search.web` | `read` | Search web results by query and location. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/serpstack

## License

Apache-2.0
