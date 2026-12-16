# @corsair-dev/voyage

Voyage plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/voyage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `embed.create` | `voyage.api.embed.create` | `read` | Embed text and return the vector |
| `rerank.create` | `voyage.api.rerank.create` | `read` | Score documents against a query and return the order |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/voyage

## License

Apache-2.0
