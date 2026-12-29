# @corsair-dev/algodocs

Algodocs plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/algodocs
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `algodocs.api.account.get` | `read` | Read the current account name and email |
| `extractors.list` | `algodocs.api.extractors.list` | `read` | List document extractors |
| `folders.list` | `algodocs.api.folders.list` | `read` | List document folders |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/algodocs

## License

Apache-2.0
