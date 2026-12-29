# @corsair-dev/adrapid

Adrapid plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/adrapid
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `banners.list` | `adrapid.api.banners.list` | `read` | List Adrapid banner ids and statuses |
| `system.info` | `adrapid.api.system.info` | `read` | Read the Adrapid API version |
| `system.me` | `adrapid.api.system.me` | `read` | Read the signed-in Adrapid user id and API versions |

## Auth

Auth: API key. Store credentials for each tenant in Corsair or pass `adrapid({ key })` for the default account. Hub can prompt users to connect. Standalone calls without credentials throw `AuthMissingError`.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adrapid

## License

Apache-2.0
