# @corsair-dev/typecast

Find Typecast voices by style, inspect custom voice status and check subscription credits.

## Install

```bash
pnpm add @corsair-dev/typecast
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.subscription` | `typecast.api.account.subscription` | `read` | Read plan credits, concurrency limits and generation usage. |
| `customVoices.get` | `typecast.api.customVoices.get` | `read` | Check one custom voice by ID. |
| `customVoices.list` | `typecast.api.customVoices.list` | `read` | List existing custom voices and their status. |
| `voices.get` | `typecast.api.voices.get` | `read` | Inspect localized names and model capabilities. |
| `voices.list` | `typecast.api.voices.list` | `read` | Filter the voice catalog by model, use case, age, gender or type. |
| `voices.recommend` | `typecast.api.voices.recommend` | `read` | Rank voices for a short style description. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/typecast

## License

Apache-2.0
