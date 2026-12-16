# @corsair-dev/reapi

Run reAPI chat and generation requests and read task results.

## Install

```bash
pnpm add @corsair-dev/reapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audio.generate` | `reapi.api.audio.generate` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. |
| `chat.complete` | `reapi.api.chat.complete` | `destructive` | Create an OpenAI-compatible Chat Completion as a single JSON response. Choose a model from the reAPI catalog. |
| `gemini.generateContent` | `reapi.api.gemini.generateContent` | `destructive` | Generate Gemini content as a single JSON response. Choose a model from the reAPI catalog. |
| `images.generate` | `reapi.api.images.generate` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. |
| `messages.create` | `reapi.api.messages.create` | `destructive` | Create an Anthropic Message as a single JSON response. Choose a model from the reAPI catalog. |
| `tasks.get` | `reapi.api.tasks.get` | `read` | Get task status and output |
| `text.detect` | `reapi.api.text.detect` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. |
| `text.generateEssay` | `reapi.api.text.generateEssay` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. |
| `text.humanize` | `reapi.api.text.humanize` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. |
| `text.moderate` | `reapi.api.text.moderate` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. |
| `videos.generate` | `reapi.api.videos.generate` | `destructive` | Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. Wan 3.0 (wan3.0-video) and Wan 3.0 Prime (wan3.0-video-prime) require an API key; Playground generation is disabled for all users. Ordinary keys ignore content_filter and nsfw_checker and always use the NSFW channel. Administrator-owned keys honor boolean content_filter: true enables filtering, false disables it. When omitted, admin keys default to true for Wan 3.0 and false for Prime. 2K/4K require filtering disabled and do not support document or web-page references; Wan 3.0 also disallows watermark: true at these resolutions. Administrator key permissions are cached for up to 5 minutes. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/reapi

## License

Apache-2.0
