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

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/synthesia

## License

Apache-2.0
