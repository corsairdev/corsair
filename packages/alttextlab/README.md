# @corsair-dev/alttextlab

Generate image alt text and read AltTextLab account credits.

## Install

```bash
pnpm add @corsair-dev/alttextlab
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `alttextlab.api.account.get` | `read` | Read the active plan, credit balance, and when the next credits arrive. |
| `altText.generate` | `alttextlab.api.altText.generate` | `destructive` | Generate alt text for a public image URL or base64 image. A generated result consumes one credit. Failed generations do not spend credits. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/alttextlab

## License

Apache-2.0
