# @corsair-dev/photoroom

Check Photoroom usage and edit product images from HTTPS URLs.

## Install

```bash
pnpm add @corsair-dev/photoroom
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `photoroom.api.account.get` | `read` | Read remaining image edits or an enterprise currency balance. |
| `images.edit` | `photoroom.api.images.edit` | `destructive` | Spend Plus credits to edit one image and return PNG bytes as base64. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/photoroom

## License

Apache-2.0
