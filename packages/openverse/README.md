# @corsair-dev/openverse

Search openly licensed images and audio, find related works, check attribution, inspect sources, check usage and report specific media issues.

## Install

```bash
pnpm add @corsair-dev/openverse
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.rateLimit` | `openverse.api.account.rateLimit` | `read` | Check usage and verification status for an authenticated application. |
| `audio.get` | `openverse.api.audio.get` | `read` | Read an Openverse audio record with attribution and license links. |
| `audio.related` | `openverse.api.audio.related` | `read` | Find records related to a single audio identifier. |
| `audio.report` | `openverse.api.audio.report` | `destructive` | Submit a moderation report for one audio track. This sends the explanation to Openverse. |
| `audio.search` | `openverse.api.audio.search` | `read` | Search openly licensed audio by keyword, creator, license, source and format. |
| `audio.sources` | `openverse.api.audio.sources` | `read` | List audio sources and indexed media counts. |
| `audio.waveform` | `openverse.api.audio.waveform` | `read` | Read waveform peaks for a recording without downloading audio. |
| `images.get` | `openverse.api.images.get` | `read` | Read an Openverse image record with attribution and license links. |
| `images.oembed` | `openverse.api.images.oembed` | `read` | Read oEmbed attribution and dimensions for an Openverse image. |
| `images.related` | `openverse.api.images.related` | `read` | Find records related to a single image identifier. |
| `images.report` | `openverse.api.images.report` | `destructive` | Submit a moderation report for one image. This sends the explanation to Openverse. |
| `images.search` | `openverse.api.images.search` | `read` | Search openly licensed images by keyword, creator, license, source and format. |
| `images.sources` | `openverse.api.images.sources` | `read` | List image sources and indexed media counts. |

## Auth

Public reads can be anonymous. When configured, credentials also apply to public reads. Configure a client ID and client secret together for authenticated calls. Store credentials for each tenant or account before its first authenticated call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/openverse

## License

Apache-2.0
