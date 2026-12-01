# @corsair-dev/passslot

PassSlot plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/passslot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `passTypes.list` | `passslot.api.passTypes.list` | `read` | List pass type ids. |
| `passes.byPassType` | `passslot.api.passes.byPassType` | `read` | List wallet passes, optionally for one pass type. Pass contents are not stored. |
| `scanners.create` | `passslot.api.scanners.create` | `write` | Create a scanner. Tokens and pins are not stored. |
| `scanners.delete` | `passslot.api.scanners.delete` | `destructive` | Delete a scanner by id. |
| `scanners.get` | `passslot.api.scanners.get` | `read` | Read one scanner. Tokens and pins are not stored. |
| `scanners.list` | `passslot.api.scanners.list` | `read` | List scanners. Tokens and pins are not stored. |
| `scanners.update` | `passslot.api.scanners.update` | `write` | Update a scanner name, access flag, or allowed templates. |
| `templates.list` | `passslot.api.templates.list` | `read` | List pass templates. Template secrets are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The app key is the HTTP Basic username and the password is empty.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/passslot

## License

Apache-2.0
