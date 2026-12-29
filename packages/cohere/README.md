# @corsair-dev/cohere

Cohere plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/cohere
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `embed.create` | `cohere.api.embed.create` | `read` | Embed texts and return float vectors |
| `rerank.create` | `cohere.api.rerank.create` | `read` | Score documents against a query and return the order |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cohere

## License

Apache-2.0
