# @corsair-dev/blockrun

Run BlockRun models for chat and media, search the web, and read account usage with an Enterprise API key.

## Install

```bash
pnpm add @corsair-dev/blockrun
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `audio.generateEffect` | `blockrun.api.audio.generateEffect` | `destructive` | Generate a sound effect from a description and receive the generated audio URL. This operation can charge the account attached to the API key. |
| `audio.listModels` | `blockrun.api.audio.listModels` | `read` | Read the available audio model IDs and published prices for the current API key. |
| `audio.listVoices` | `blockrun.api.audio.listVoices` | `read` | Find a voice ID or alias to use when synthesizing speech. |
| `audio.synthesize` | `blockrun.api.audio.synthesize` | `destructive` | Generate speech from text. Use a voice ID or alias from the BlockRun voice catalogue. This operation can charge the account attached to the API key. |
| `billing.exportUsage` | `blockrun.api.billing.exportUsage` | `read` | Download the whole usage window as a CSV file. Check the cost state before counting charges and include corrections in the total. |
| `billing.getCredits` | `blockrun.api.billing.getCredits` | `read` | Read the current credit balance and whether the next paid call is blocked. A null remaining balance indicates no set ceiling. |
| `billing.getGeneration` | `blockrun.api.billing.getGeneration` | `read` | Find charges by a response ID or BlockRun request ID from the last two UTC days. A pending cost state means the total can still change. |
| `billing.getKeyUsage` | `blockrun.api.billing.getKeyUsage` | `read` | Read spend and account limits for the key used to connect. Use effective_budget for the limit with the least headroom. |
| `billing.listActivity` | `blockrun.api.billing.listActivity` | `read` | Read completed UTC days by model and endpoint. Optionally provide a date or the SHA-256 hash of one of the account keys. |
| `billing.listUsage` | `blockrun.api.billing.listUsage` | `read` | Read billed calls in reverse chronological order. Pass the previous next_cursor as cursor until the response returns null. |
| `billing.summarizeUsage` | `blockrun.api.billing.summarizeUsage` | `read` | Read spend and call totals by day, model, endpoint and key within the window. Check unavailable days before treating the result as complete. |
| `chat.create` | `blockrun.api.chat.create` | `destructive` | Send messages to a compatible model and receive a single completion as JSON. Look up available model IDs before calling. This operation can charge the account attached to the API key. |
| `decisions.create` | `blockrun.api.decisions.create` | `destructive` | Ask rubric or choice questions about one input and receive probabilities for the selected decisions. This operation can charge the account attached to the API key. |
| `exa.answer` | `blockrun.api.exa.answer` | `destructive` | Answer a question with sources selected from web search results. This operation can charge the account attached to the API key. |
| `exa.findSimilar` | `blockrun.api.exa.findSimilar` | `destructive` | Find pages similar to the supplied source URL, with optional filters and contents. This operation can charge the account attached to the API key. |
| `exa.getContents` | `blockrun.api.exa.getContents` | `destructive` | Retrieve extractable content and highlights from a list of URLs, up to 100 per call. This operation can charge the account attached to the API key. |
| `exa.search` | `blockrun.api.exa.search` | `destructive` | Find web pages by meaning and optionally request page content and highlights. This operation can charge the account attached to the API key. |
| `images.edit` | `blockrun.api.images.edit` | `destructive` | Edit a source image using the supplied prompt. Send the source image as a base64 data URI. This operation can charge the account attached to the API key. |
| `images.generate` | `blockrun.api.images.generate` | `destructive` | Generate an image from a text prompt and wait for the result. After a timeout, use the image history before submitting again. This operation can charge the account attached to the API key. |
| `images.getResult` | `blockrun.api.images.getResult` | `read` | Read a previously generated image by its request ID, including after the generation request timed out. |
| `images.listHistory` | `blockrun.api.images.listHistory` | `read` | Read the account image history, newest first. Use next_cursor to get another page before resubmitting a timed-out generation. |
| `images.listModels` | `blockrun.api.images.listModels` | `read` | Read the available image model IDs and published prices for the current API key. |
| `messages.create` | `blockrun.api.messages.create` | `destructive` | Send Anthropic-compatible messages and receive a JSON message with typed content blocks. This operation can charge the account attached to the API key. |
| `models.list` | `blockrun.api.models.list` | `read` | Read the available text model IDs and published prices for the current API key. |
| `music.generate` | `blockrun.api.music.generate` | `destructive` | Generate a track from a prompt and use the returned ID to poll when the response is queued. This operation can charge the account attached to the API key. |
| `music.getJob` | `blockrun.api.music.getJob` | `read` | Use the ID from a queued music response to return status or the resulting media. Call again after the job moves out of its queued state. |
| `responses.create` | `blockrun.api.responses.create` | `destructive` | Run a stateless OpenAI-compatible response with the context supplied in input. This operation returns one JSON response. This operation can charge the account attached to the API key. |
| `search.live` | `blockrun.api.search.live` | `destructive` | Search the live web with Grok and obtain a summary and citations for the requested sources. This operation can charge the account attached to the API key. |
| `videos.generate` | `blockrun.api.videos.generate` | `destructive` | Queue a video generation and use the returned job ID to check its status. The selected model, resolution and references determine the charge. This operation can charge the account attached to the API key. |
| `videos.getJob` | `blockrun.api.videos.getJob` | `read` | Use the ID from a queued video response to return status or the resulting media. Call again after the job moves out of its queued state. |
| `videos.listModels` | `blockrun.api.videos.listModels` | `read` | Read the available video model IDs and published prices for the current API key. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/blockrun

## License

Apache-2.0
