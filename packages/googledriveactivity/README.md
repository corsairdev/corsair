# @corsair-dev/googledriveactivity

Query recent Drive activity for a file or folder with time and action filters, consolidation, and pagination.

## Install

```bash
pnpm add @corsair-dev/googledriveactivity
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.query` | `googledriveactivity.api.activity.query` | `read` | Query past activity in Google Drive. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googledriveactivity

## License

Apache-2.0
