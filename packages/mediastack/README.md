# @corsair-dev/mediastack

Find live and historical articles and search the Mediastack source directory.

## Install

```bash
pnpm add @corsair-dev/mediastack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `news.list` | `mediastack.api.news.list` | `read` | Find current articles or pass a date or inclusive date range for historical news. |
| `sources.search` | `mediastack.api.sources.search` | `read` | Search news outlets by name and use a source identifier to filter articles. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mediastack

## License

Apache-2.0
