# @corsair-dev/runway

Check Runway credits and submit video, image and audio generation tasks.

## Install

```bash
pnpm add @corsair-dev/runway
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audio.fromVideo` | `runway.api.audio.fromVideo` | `destructive` | Generate audio synchronized to a video. Spends credits. |
| `audio.isolateVoice` | `runway.api.audio.isolateVoice` | `destructive` | Separate speech from background noise. Spends credits. |
| `audio.soundEffect` | `runway.api.audio.soundEffect` | `destructive` | Generate a sound effect from text. Spends credits. |
| `images.generate` | `runway.api.images.generate` | `destructive` | Generate an image with Gen-4. Spends credits. |
| `images.upscale` | `runway.api.images.upscale` | `destructive` | Enlarge an image with Magnific. Spends credits. |
| `organization.balance` | `runway.api.organization.balance` | `read` | Check available generation credits. |
| `tasks.get` | `runway.api.tasks.get` | `read` | Check progress or terminal status without exposing private URLs. |
| `tasks.outputLinks` | `runway.api.tasks.outputLinks` | `destructive` | Reveal private temporary output URLs after success. |
| `videos.fromImage` | `runway.api.videos.fromImage` | `destructive` | Animate one image with Gen-4.5. Spends credits. |
| `videos.fromText` | `runway.api.videos.fromText` | `destructive` | Generate a 2 to 10 second clip with Gen-4.5. Spends credits. |
| `videos.upscale` | `runway.api.videos.upscale` | `destructive` | Upscale a video with Magnific. Spends credits. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/runway

## License

Apache-2.0
