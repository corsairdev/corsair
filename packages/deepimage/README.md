# @corsair-dev/deepimage

Check Deep Image credits, enhance an image and retrieve the processed file URL.

## Install

```bash
pnpm add @corsair-dev/deepimage
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.credits` | `deepimage.api.account.credits` | `read` | Read the credit balance without returning billing or credential fields. |
| `images.process` | `deepimage.api.images.process` | `destructive` | Wait up to 25 seconds for processing. Poll with the job ID if still pending. |
| `images.result` | `deepimage.api.images.result` | `read` | Check a job and retrieve the output URL when complete. |
| `images.submit` | `deepimage.api.images.submit` | `destructive` | Queue an image enhancement or background removal and return a job ID. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/deepimage

## License

Apache-2.0
