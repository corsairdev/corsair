# @corsair-dev/userstack

Identify a browser, operating system and device from a user-agent string with Userstack.

## Install

```bash
pnpm add @corsair-dev/userstack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.detect` | `userstack.api.agents.detect` | `read` | Identify one user agent. |
| `agents.detectBatch` | `userstack.api.agents.detectBatch` | `destructive` | Identify up to 100 user agents in request order. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/userstack

## License

Apache-2.0
