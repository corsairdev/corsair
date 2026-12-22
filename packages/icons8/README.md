# @corsair-dev/icons8

Search Icons8 by keyword, explore categories and styles, and read icon metadata.

## Install

```bash
pnpm add @corsair-dev/icons8
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `catalog.categories` | `icons8.api.catalog.categories` | `read` | Browse localized icon categories and subcategories. |
| `catalog.platforms` | `icons8.api.catalog.platforms` | `read` | List available icon styles and their API codes. |
| `icons.list` | `icons8.api.icons.list` | `read` | Browse a page of icons by category and platform. |
| `icons.metadata` | `icons8.api.icons.metadata` | `read` | Look up a localized icon by ID without downloading artwork. |
| `icons.search` | `icons8.api.icons.search` | `read` | Search by term with comma-separated platform and category codes. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/icons8

## License

Apache-2.0
