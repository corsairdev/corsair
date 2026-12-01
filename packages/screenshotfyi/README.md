# @corsair-dev/screenshotfyi

Screenshot.fyi plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/screenshotfyi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `screenshots.take` | `screenshotfyi.api.screenshots.take` | `write` | Capture a webpage screenshot. Page contents are not stored. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use. The key is sent as the accessKey query parameter.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/screenshotfyi

## License

Apache-2.0
