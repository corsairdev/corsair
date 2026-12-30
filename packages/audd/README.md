# @corsair-dev/audd

Identify music in short recordings and check monitored streams with AudD.

## Install

```bash
pnpm add @corsair-dev/audd
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `music.recognize` | `audd.api.music.recognize` | `read` | Identify a short recording by URL and optionally look up streaming service metadata. |
| `streams.list` | `audd.api.streams.list` | `read` | List monitored station identifiers and whether each stream is running. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/audd

## License

Apache-2.0
