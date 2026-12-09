# @corsair-dev/apiflash

Capture screenshots as images or shareable links and check ApiFlash quota.

## Install

```bash
pnpm add @corsair-dev/apiflash
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `quota.get` | `apiflash.api.quota.get` | `read` | Read the account’s screenshot limit, remaining captures and reset time for the current billing period. |
| `screenshots.capture` | `apiflash.api.screenshots.capture` | `destructive` | Capture a website screenshot. A new capture spends one screenshot from the billing quota. The default response is binary. Set response_type to json for shareable cache links. |
| `screenshots.download` | `apiflash.api.screenshots.download` | `read` | Download a cached screenshot or extracted HTML or text using the cache URL returned by capture. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/apiflash

## License

Apache-2.0
