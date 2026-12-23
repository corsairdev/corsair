# @corsair-dev/loopling

loopling plugin for Corsair: generate videos from text or images.

## Install

```bash
pnpm add @corsair-dev/loopling
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `loopling.api.account.get` | `read` | Get the balance of the account the API key belongs to |
| `files.upload` | `loopling.api.files.upload` | `write` | Upload an image to use as a first or last frame; returns its file id |
| `models.list` | `loopling.api.models.list` | `read` | List the video models on sale with their resolutions, lengths, frame support and price per second |
| `videos.cancel` | `loopling.api.videos.cancel` | `write` | Cancel a video that has not started rendering; refused once it has |
| `videos.create` | `loopling.api.videos.create` | `destructive` | Start a video from text or from an image as its first frame; returns its id. Charged when the video succeeds |
| `videos.get` | `loopling.api.videos.get` | `read` | Get a video: its status, progress and, once it has succeeded, a download link and what it cost |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/loopling

## License

Apache-2.0
