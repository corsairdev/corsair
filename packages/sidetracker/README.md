# @corsair-dev/sidetracker

Sidetracker plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/sidetracker
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `lists.get` | `sidetracker.api.lists.get` | `read` | Get one Sidetracker list |
| `lists.list` | `sidetracker.api.lists.list` | `read` | List Sidetracker lists |
| `qrcodes.create` | `sidetracker.api.qrcodes.create` | `write` | Generate a Sidetracker QR code |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sidetracker

## License

Apache-2.0
