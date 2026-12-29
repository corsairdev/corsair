# @corsair-dev/gradium

Browse Gradium voices, pronunciation dictionaries, voice candidates, accents and usage credits.

## Install

```bash
pnpm add @corsair-dev/gradium
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dictionaries.get` | `gradium.api.dictionaries.get` | `read` | Read pronunciation rules for one dictionary. |
| `dictionaries.list` | `gradium.api.dictionaries.list` | `read` | List dictionaries by language and offset. |
| `usage.credits` | `gradium.api.usage.credits` | `read` | Check the current billing period and available credits. |
| `voices.accents` | `gradium.api.voices.accents` | `read` | List supported accents by language. |
| `voices.candidates` | `gradium.api.voices.candidates` | `read` | Check previously generated candidate status with optional ID filtering. |
| `voices.get` | `gradium.api.voices.get` | `read` | Read voice metadata and tags by ID. |
| `voices.list` | `gradium.api.voices.list` | `read` | Filter and page through saved or catalog voices. |
| `voices.similar` | `gradium.api.voices.similar` | `read` | Find similar voices in the requested language. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gradium

## License

Apache-2.0
