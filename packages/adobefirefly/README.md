# @corsair-dev/adobefirefly

Generate and edit images and video with Adobe Firefly Services.

## Install

```bash
pnpm add @corsair-dev/adobefirefly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `images.adaptiveComposite` | `adobefirefly.api.images.adaptiveComposite` | `destructive` | Start an asynchronous composition that adapts the layout and surroundings of the supplied references. |
| `images.expand` | `adobefirefly.api.images.expand` | `destructive` | Extend a source image beyond its current dimensions. Optional text prompts describe the new image content. |
| `images.fill` | `adobefirefly.api.images.fill` | `destructive` | Fill a selected part of an uploaded image using a mask and a text prompt. |
| `images.generate` | `adobefirefly.api.images.generate` | `destructive` | Start image generation from a prompt and optional style or structure references. |
| `images.generateComposite` | `adobefirefly.api.images.generateComposite` | `destructive` | Frame a source image in a newly generated scene. Supply an image and optionally a mask or placement hints. |
| `images.generateImage5` | `adobefirefly.api.images.generateImage5` | `destructive` | Start an Image 5 generation job from prompt and optional reference blobs. With reference blobs, omit aspect ratio or set it to auto. |
| `images.generateSimilar` | `adobefirefly.api.images.generateSimilar` | `destructive` | Start image generation using a previously uploaded reference image or an allowed presigned URL. |
| `images.preciseComposite` | `adobefirefly.api.images.preciseComposite` | `destructive` | Start an asynchronous composition that fixes the specified placements and image geometry. |
| `images.upscale` | `adobefirefly.api.images.upscale` | `destructive` | Queue an image for the precise Firefly upscaler. Supply a storage upload ID or a valid presigned source. |
| `jobs.cancel` | `adobefirefly.api.jobs.cancel` | `destructive` | Cancel a running asynchronous job by ID or URN. |
| `jobs.get` | `adobefirefly.api.jobs.get` | `read` | Check an asynchronous job using its response ID or URN. Use download to retrieve one of its generated assets without exposing an access URL. |
| `models.list` | `adobefirefly.api.models.list` | `read` | List the custom models available to the Adobe account. Use start and limit for pagination. |
| `storage.uploadImage` | `adobefirefly.api.storage.uploadImage` | `write` | Store a reference image or mask for subsequent Firefly jobs. Uploaded images expire after seven days. |
| `videos.generate` | `adobefirefly.api.videos.generate` | `destructive` | Queue a five-second video using text and optional image references. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adobefirefly

## License

Apache-2.0
