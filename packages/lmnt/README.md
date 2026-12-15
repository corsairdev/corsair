# @corsair-dev/lmnt

LMNT plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/lmnt
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `lmnt.api.account.get` | `read` | Read the LMNT plan and character usage |
| `speech.detailed` | `lmnt.api.speech.detailed` | `write` | Synthesize speech and return timing metadata |
| `speech.synthesize` | `lmnt.api.speech.synthesize` | `write` | Synthesize speech and confirm audio was returned |
| `voices.create` | `lmnt.api.voices.create` | `write` | Create an LMNT voice from a short audio sample |
| `voices.delete` | `lmnt.api.voices.delete` | `destructive` | Delete an LMNT voice |
| `voices.get` | `lmnt.api.voices.get` | `read` | Read one LMNT voice |
| `voices.list` | `lmnt.api.voices.list` | `read` | List LMNT voices |
| `voices.update` | `lmnt.api.voices.update` | `write` | Rename an LMNT voice |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/lmnt

## License

Apache-2.0
