# @corsair-dev/heypocket

HeyPocket plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/heypocket
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folders.list` | `heypocket.api.folders.list` | `read` | List the Pocket folder hierarchy and recording counts. |
| `recordings.get` | `heypocket.api.recordings.get` | `read` | Read a recording with optional transcript segments and summaries. |
| `recordings.list` | `heypocket.api.recordings.list` | `read` | List recordings by date or tags with page-based pagination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heypocket

## License

Apache-2.0
