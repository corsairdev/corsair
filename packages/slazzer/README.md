# @corsair-dev/slazzer

Remove backgrounds, enhance colors, colorize photos and upscale images with Slazzer.

## Install

```bash
pnpm add @corsair-dev/slazzer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `images.colorize` | `slazzer.api.images.colorize` | `destructive` | Spend credits to add color to a black and white photo. |
| `images.enhance` | `slazzer.api.images.enhance` | `destructive` | Spend credits to enhance color and contrast. |
| `images.removeBackground` | `slazzer.api.images.removeBackground` | `destructive` | Spend credits to remove or replace the background or extract an alpha mask. |
| `images.upscale` | `slazzer.api.images.upscale` | `destructive` | Spend credits to enlarge a photo by two or four times. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/slazzer

## License

Apache-2.0
