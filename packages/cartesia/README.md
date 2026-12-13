# @corsair-dev/cartesia

Find Cartesia voices, check model support and synthesize MP3 or WAV speech.

## Install

```bash
pnpm add @corsair-dev/cartesia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accents.list` | `cartesia.api.accents.list` | `read` | List voice accents and locales. |
| `dictionaries.get` | `cartesia.api.dictionaries.get` | `read` | Get pronunciation rules by dictionary ID. |
| `dictionaries.list` | `cartesia.api.dictionaries.list` | `read` | List pronunciation dictionaries. |
| `models.list` | `cartesia.api.models.list` | `read` | List available models by capability. |
| `speech.generate` | `cartesia.api.speech.generate` | `destructive` | Spend credits to synthesize up to 5,000 characters as MP3 or WAV. |
| `voices.get` | `cartesia.api.voices.get` | `read` | Get a voice by ID. |
| `voices.list` | `cartesia.api.voices.list` | `read` | Search voices with cursor pagination. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cartesia

## License

Apache-2.0
