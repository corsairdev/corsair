# @corsair-dev/namsor

Split full names into given and family names with Namsor, with optional country context.

## Install

```bash
pnpm add @corsair-dev/namsor
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `names.split` | `namsor.api.names.split` | `read` | Parse a full name for one credit. |
| `names.splitBatch` | `namsor.api.names.splitBatch` | `destructive` | Parse up to 100 names for one credit each. Requires approval in the default cautious mode. |
| `names.splitGeo` | `namsor.api.names.splitGeo` | `read` | Parse a full name with country context for one credit. |
| `names.splitGeoBatch` | `namsor.api.names.splitGeoBatch` | `destructive` | Parse up to 100 names with country context for one credit each. Requires approval in the default cautious mode. |
| `service.version` | `namsor.api.service.version` | `read` | Read the current Namsor software version. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/namsor

## License

Apache-2.0
