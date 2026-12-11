# @corsair-dev/mnemoverse

Mnemoverse plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/mnemoverse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `memory.feedback` | `mnemoverse.api.memory.feedback` | `write` | Rate recalled memories as helpful or misleading, which re-ranks later reads. |
| `memory.read` | `mnemoverse.api.memory.read` | `read` | Search memories by meaning, expanded through learned concept associations. |
| `memory.recent` | `mnemoverse.api.memory.recent` | `read` | List memories newest first, with no search, paged by cursor. |
| `memory.stats` | `mnemoverse.api.memory.stats` | `read` | Count stored memories and list domains. Does not use the daily quota. |
| `memory.write` | `mnemoverse.api.memory.write` | `write` | Store one memory. With `supersedes`, it records a correction of earlier memories, which stay readable. |
| `memory.writeBatch` | `mnemoverse.api.memory.writeBatch` | `write` | Store up to 500 memories in one call; pass `idempotency_key` to make a retry safe. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mnemoverse

## License

Apache-2.0
