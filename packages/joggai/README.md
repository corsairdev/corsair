# @corsair-dev/joggai

Browse JoggAI avatars and voices, render scripted videos and translate existing videos.

## Install

```bash
pnpm add @corsair-dev/joggai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.quota` | `joggai.api.account.quota` | `read` | Read the current API quota. |
| `avatars.list` | `joggai.api.avatars.list` | `read` | Find public avatars by aspect ratio, style or scene. |
| `translations.create` | `joggai.api.translations.create` | `destructive` | Spend credits to translate an authorized video into a target language. |
| `translations.get` | `joggai.api.translations.get` | `read` | Poll translation status and obtain video and subtitle URLs. |
| `translations.languages` | `joggai.api.translations.languages` | `read` | List target languages for video translation. |
| `videos.create` | `joggai.api.videos.create` | `destructive` | Spend credits to create a video from a public avatar and a script. |
| `videos.get` | `joggai.api.videos.get` | `read` | Check an avatar video and retrieve its output URL. |
| `voices.list` | `joggai.api.voices.list` | `read` | Find a voice ID by language and use case. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/joggai

## License

Apache-2.0
