# @corsair-dev/faceup

Read reporting statistics and synchronize the FaceUp employee directory.

## Install

```bash
pnpm add @corsair-dev/faceup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `employees.sync` | `faceup.api.employees.sync` | `destructive` | Create or update employee directory records by email in an all-or-nothing batch. |
| `statistics.get` | `faceup.api.statistics.get` | `read` | Read aggregate case counts and trends for the chosen criteria. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/faceup

## License

Apache-2.0
