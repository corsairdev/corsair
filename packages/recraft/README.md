# @corsair-dev/recraft

Check Recraft credits, generate raster and vector images, edit images and create styles.

## Install

```bash
pnpm add @corsair-dev/recraft
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `recraft.api.account.balance` | `read` | Read the API unit balance. |
| `images.creativeUpscale` | `recraft.api.images.creativeUpscale` | `destructive` | Upscale and regenerate detail. Spends API units. |
| `images.crispUpscale` | `recraft.api.images.crispUpscale` | `destructive` | Increase resolution while preserving image content. Spends API units. |
| `images.enhance` | `recraft.api.images.enhance` | `destructive` | Sharpen textures with V4.1 Pro. Spends API units. |
| `images.eraseRegion` | `recraft.api.images.eraseRegion` | `destructive` | Erase a masked region. Spends API units. |
| `images.generate` | `recraft.api.images.generate` | `destructive` | Generate up to six images from a prompt. Spends API units. |
| `images.generateBackground` | `recraft.api.images.generateBackground` | `destructive` | Generate the masked background. Spends API units. |
| `images.inpaint` | `recraft.api.images.inpaint` | `destructive` | Regenerate the masked region. Spends API units. |
| `images.outpaint` | `recraft.api.images.outpaint` | `destructive` | Extend the image to a new aspect ratio. Spends API units. |
| `images.removeBackground` | `recraft.api.images.removeBackground` | `destructive` | Make the background transparent. Spends API units. |
| `images.replaceBackground` | `recraft.api.images.replaceBackground` | `destructive` | Replace the background from a prompt. Spends API units. |
| `images.transform` | `recraft.api.images.transform` | `destructive` | Generate from a reference image and prompt. Spends API units. |
| `images.variations` | `recraft.api.images.variations` | `destructive` | Remix an image without a prompt. Spends API units. |
| `images.vectorize` | `recraft.api.images.vectorize` | `destructive` | Convert a raster image to SVG. Spends API units. |
| `prompts.enhance` | `recraft.api.prompts.enhance` | `destructive` | Expand an image prompt. Spends API units. |
| `styles.create` | `recraft.api.styles.create` | `destructive` | Create a reusable style from reference images. Spends API units. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/recraft

## License

Apache-2.0
