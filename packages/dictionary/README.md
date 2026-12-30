# @corsair-dev/dictionary

Deprecated: use @corsair-dev/merriamwebsterdict, which looks up the same words with the same key and returns more about each. Kept so existing connections keep working.

## Install

```bash
pnpm add @corsair-dev/dictionary
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `words.define` | `dictionary.api.words.define` | `read` | Look up a word in the Collegiate Dictionary |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/dictionary

## License

Apache-2.0
