# @corsair-dev/dromo

Dromo plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/dromo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `imports.create` | `dromo.api.imports.create` | `write` | Create a Dromo headless import |
| `imports.upload` | `dromo.api.imports.upload` | `write` | Upload a file to a Dromo headless import |
| `schemas.create` | `dromo.api.schemas.create` | `write` | Create a Dromo import schema |
| `schemas.delete` | `dromo.api.schemas.delete` | `destructive` | Delete a Dromo import schema |
| `schemas.get` | `dromo.api.schemas.get` | `read` | Get a Dromo import schema |
| `schemas.list` | `dromo.api.schemas.list` | `read` | List Dromo import schemas |
| `schemas.update` | `dromo.api.schemas.update` | `write` | Replace a Dromo import schema |
| `uploads.list` | `dromo.api.uploads.list` | `read` | List Dromo uploads |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dromo

## License

Apache-2.0
