# @corsair-dev/linkedpulse

Read observable activity and engagement signals for a LinkedIn profile.

## Install

```bash
pnpm add @corsair-dev/linkedpulse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.check` | `linkedpulse.api.activity.check` | `read` | Read observable activity for one LinkedIn profile. A successful check costs two cents of vendor credit. |
| `activity.intelligence` | `linkedpulse.api.activity.intelligence` | `read` | Read activity signals and an engagement summary for one LinkedIn profile. A successful analysis costs five cents of vendor credit. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/linkedpulse

## License

Apache-2.0
