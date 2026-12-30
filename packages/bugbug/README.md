# @corsair-dev/bugbug

BugBug plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/bugbug
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `runs.create` | `bugbug.api.runs.create` | `destructive` | Start a BugBug cloud test run (runs the recorded steps on the live site) |
| `runs.get` | `bugbug.api.runs.get` | `read` | Read a BugBug test run |
| `suites.list` | `bugbug.api.suites.list` | `read` | List BugBug suites |
| `tests.list` | `bugbug.api.tests.list` | `read` | List BugBug tests |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bugbug

## License

Apache-2.0
