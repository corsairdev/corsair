# @corsair-dev/synthesia

Browse Synthesia templates and videos, submit scripts or template values, and check render progress.

## Install

```bash
pnpm add @corsair-dev/synthesia
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `templates.get` | `synthesia.api.templates.get` | `read` | Read template variables before rendering. |
| `templates.list` | `synthesia.api.templates.list` | `read` | List workspace or stock templates. |
| `videos.create` | `synthesia.api.videos.create` | `destructive` | Submit scripted scenes for rendering. Production renders spend credits. |
| `videos.createFromTemplate` | `synthesia.api.videos.createFromTemplate` | `destructive` | Submit a template render that can spend credits. |
| `videos.downloadLink` | `synthesia.api.videos.downloadLink` | `destructive` | Reveal a temporary download link for a completed video. |
| `videos.get` | `synthesia.api.videos.get` | `read` | Poll one render and optionally include rejected videos. |
| `videos.list` | `synthesia.api.videos.list` | `read` | List videos by offset and source. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Sign up for Synthesia API access and create a [v2 webhook](https://developers.synthesia.io/docs/video-api-reference/webhooks/create-a-webhook) for `video.completed` and `video.failed` at your HTTPS receiver. Save its signing secret as `webhook_secret` on the matching account. Direct delivery checks Synthesia-Signature over the timestamp and exact body with a ten-minute tolerance. Events contain only type, video ID and status. Use a distinct secret per account. Bind the receiver to the intended tenant and account server-side. Reject duplicate credential headers before processWebhook normalizes them. Pass the original body string and query to processWebhook and consume only successful after-hook data. Never log the SDK's raw body.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/synthesia

## License

Apache-2.0
