# @corsair-dev/kittai

Find and verify work email addresses with Kitt AI.

## Install

```bash
pnpm add @corsair-dev/kittai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `credentials.test` | `kittai.api.credentials.test` | `read` | Check whether the API key authenticates. |
| `credits.getBalance` | `kittai.api.credits.getBalance` | `read` | Read the remaining credits for the current API key. |
| `emails.find` | `kittai.api.emails.find` | `write` | Find and verify the work email associated with a name and company domain. |
| `emails.verify` | `kittai.api.emails.verify` | `write` | Verify a single email address. |
| `jobs.get` | `kittai.api.jobs.get` | `read` | Read the result or state of a submitted job. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kittai

## License

Apache-2.0
