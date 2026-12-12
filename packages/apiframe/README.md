# @corsair-dev/apiframe

Generate images, videos and music with Apiframe v2.

## Install

```bash
pnpm add @corsair-dev/apiframe
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `apiframe.api.account.get` | `read` | Read team credits, plan, and concurrency limits. |
| `assets.create` | `apiframe.api.assets.create` | `destructive` | Ingest a media URL as a reusable team asset. |
| `assets.get` | `apiframe.api.assets.get` | `read` | Read an asset status and its media URL. |
| `images.edit` | `apiframe.api.images.edit` | `destructive` | Queue an image edit with a mask or outpainting settings. This operation consumes credits. |
| `images.generate` | `apiframe.api.images.generate` | `destructive` | Queue an image generation. The selected model and settings determine the credit cost. |
| `images.removeBackground` | `apiframe.api.images.removeBackground` | `destructive` | Queue background removal. The selected model determines the credit cost. |
| `images.upscale` | `apiframe.api.images.upscale` | `destructive` | Queue image upscaling with Clarity. This operation consumes credits. |
| `jobs.get` | `apiframe.api.jobs.get` | `read` | Get job progress, status and available CDN results. |
| `jobs.list` | `apiframe.api.jobs.list` | `read` | List jobs and return a cursor for the next page. |
| `loras.delete` | `apiframe.api.loras.delete` | `destructive` | Archive a trained LoRA. |
| `loras.get` | `apiframe.api.loras.get` | `read` | Get LoRA metadata and training status. |
| `loras.list` | `apiframe.api.loras.list` | `read` | List trained LoRAs and return the cursor for the next page. |
| `loras.train` | `apiframe.api.loras.train` | `destructive` | Train a LoRA from 15 to 30 subject images. Costs two credits up front, refunded if training fails. |
| `models.list` | `apiframe.api.models.list` | `read` | List the supported model catalog, modalities and model credit ranges. |
| `music.generate` | `apiframe.api.music.generate` | `destructive` | Queue music generation. The model and output settings determine the credit cost. |
| `music.generateLyrics` | `apiframe.api.music.generateLyrics` | `destructive` | Queue Udio lyric generation. This operation consumes credits. |
| `music.importAudio` | `apiframe.api.music.importAudio` | `destructive` | Import an audio URL into Udio for use in subsequent music actions. |
| `music.runSunoAction` | `apiframe.api.music.runSunoAction` | `destructive` | Extend, cover, add vocals or split stems from a Suno job. Each action consumes credits. |
| `music.runUdioAction` | `apiframe.api.music.runUdioAction` | `destructive` | Queue an extension or remix of an existing Udio job. This operation consumes credits. |
| `uploads.create` | `apiframe.api.uploads.create` | `destructive` | Upload one image, video or audio file and return its short-lived CDN URL. |
| `videos.edit` | `apiframe.api.videos.edit` | `destructive` | Queue a video transformation with a prompt. This operation consumes credits. |
| `videos.generate` | `apiframe.api.videos.generate` | `destructive` | Queue video generation. Duration, audio, resolution and model determine the credit cost. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/apiframe

## License

Apache-2.0

Use `jobs.download` with a completed job ID and the path within `result` to download CDN media, for example `resultPath: ['images', 0]`. Protected job result links appear as null in JSON responses.
