# @corsair-dev/instacart

Instacart plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/instacart
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `links.create` | `instacart.api.links.create` | `write` | Create an Instacart recipe link |
| `lists.create` | `instacart.api.lists.create` | `write` | Create an Instacart shopping list page |
| `recipes.create` | `instacart.api.recipes.create` | `write` | Create an Instacart recipe page |
| `retailers.list` | `instacart.api.retailers.list` | `read` | List nearby Instacart retailers |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/instacart

## License

Apache-2.0
