# @corsair-dev/xai

Call Grok through Responses, Chat Completions and Messages, generate images and videos, and manage files and batches.

## Install

```bash
pnpm add @corsair-dev/xai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.me` | `xai.api.account.me` | `read` | Get information about the currently authenticated caller. Works with both API keys and OAuth tokens. Returns identity, team, and ZDR status. |
| `batches.cancel` | `xai.api.batches.cancel` | `destructive` | Cancel batch |
| `batches.create` | `xai.api.batches.create` | `write` | Create batch |
| `batches.get` | `xai.api.batches.get` | `read` | Get batch |
| `batches.list` | `xai.api.batches.list` | `read` | List batch |
| `batches.requests` | `xai.api.batches.requests` | `read` | Requests batch batch request metadata |
| `batches.results` | `xai.api.batches.results` | `read` | Results batch results |
| `batches.submit` | `xai.api.batches.submit` | `destructive` | Submit batch |
| `chat.create` | `xai.api.chat.create` | `destructive` | Create a chat response from text/image chat prompts. This is the endpoint for making requests to chat and image understanding models. |
| `chat.get` | `xai.api.chat.get` | `read` | Tries to fetch a result for a previously-started deferred completion. Returns `200 Success` with the response body, if the request has been completed. Returns `202 Accepted` when the request is pending processing. |
| `documents.search` | `xai.api.documents.search` | `read` | Search for content related to the query within the given collections. |
| `embeddingModels.get` | `xai.api.embeddingModels.get` | `read` | Get full information about an embedding model with its model_id. |
| `embeddingModels.list` | `xai.api.embeddingModels.list` | `read` | List all embedding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es). |
| `embeddings.create` | `xai.api.embeddings.create` | `destructive` | Create an embedding vector representation corresponding to the input text. This is the endpoint for making requests to embedding models. |
| `files.delete` | `xai.api.files.delete` | `destructive` | Delete a file by ID. After this returns, the file no longer appears in `GET /v1/files`, content download returns 404, and the ID can no longer be referenced in chat attachments. |
| `files.get` | `xai.api.files.get` | `read` | Retrieve metadata for a single file by ID. Errors with 404 if the file doesn't exist, has been deleted, or has passed its `expires_at`. |
| `files.list` | `xai.api.files.list` | `read` | List files owned by the authenticated team, paginated. The response always returns a `pagination_token`; pass it back as a query parameter to fetch the next page. The end of the list is reached when the returned `data` array is shorter than `limit`. |
| `files.revoke` | `xai.api.files.revoke` | `destructive` | Revoke the active public URL for a file. The underlying file remains available through the authenticated content endpoint. Revoke is idempotent — calling it on a file without an active public URL returns `revoked: false` without an error. |
| `files.share` | `xai.api.files.share` | `destructive` | Create a permanent, unauthenticated public URL for an existing file. The underlying file is unaffected and can still be fetched through the authenticated content endpoint. Use this when you want to share a stored asset (image, video, PDF) outside your API-keyed environment. Public URLs can be revoked at any time via `POST /v1/files/{file_id}/public-url/revoke`. |
| `imageGenerationModels.get` | `xai.api.imageGenerationModels.get` | `read` | Get full information about an image generation model with its model_id. |
| `imageGenerationModels.list` | `xai.api.imageGenerationModels.list` | `read` | List all image generation models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es). |
| `images.create` | `xai.api.images.create` | `destructive` | Generate an image based on a prompt. This is the endpoint for making generation requests to image generation models. |
| `images.edit` | `xai.api.images.edit` | `destructive` | Edit an image based on a prompt. This is the endpoint for making edit requests to image generation models. |
| `images.get` | `xai.api.images.get` | `read` | `GET /v1/images/{request_id}`: 202 while pending, 200 with `data` when done or with `error` when failed (a failed generation is a body, not an HTTP error, so pollers do not retry-storm). |
| `languageModels.get` | `xai.api.languageModels.get` | `read` | Get full information about a chat or image understanding model with its model_id. |
| `languageModels.list` | `xai.api.languageModels.list` | `read` | List all chat and image understanding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es). |
| `legacy.complete` | `xai.api.legacy.complete` | `destructive` | (Legacy - Not supported by reasoning models) Create a text completion response. This endpoint is compatible with the Anthropic API. |
| `legacy.completions` | `xai.api.legacy.completions` | `destructive` | (Legacy - Not supported by reasoning models) Create a text completion response for a given prompt. Replaced by /v1/chat/completions. |
| `messages.create` | `xai.api.messages.create` | `destructive` | Create a messages response. This endpoint is compatible with the Anthropic API. |
| `models.get` | `xai.api.models.get` | `read` | Get information about a model with its model_id, including pricing. |
| `models.list` | `xai.api.models.list` | `read` | List all models available to the authenticating API key, including model names (ID), creation times, and pricing. |
| `responses.compact` | `xai.api.responses.compact` | `destructive` | Compacts a full Responses API input window into a shorter canonical window. |
| `responses.create` | `xai.api.responses.create` | `destructive` | Generates a response based on text or image prompts. The response ID can be used to retrieve the response later or to continue the conversation without repeating prior context. New responses will be stored for 30 days and then permanently deleted. |
| `responses.delete` | `xai.api.responses.delete` | `destructive` | Delete a previously generated response. |
| `responses.get` | `xai.api.responses.get` | `read` | Retrieve a previously generated response. |
| `responses.inputItems` | `xai.api.responses.inputItems` | `read` | List input items for a previously generated response. |
| `skills.delete` | `xai.api.skills.delete` | `destructive` | skills delete |
| `skills.get` | `xai.api.skills.get` | `read` | skills get |
| `skills.list` | `xai.api.skills.list` | `read` | skills list |
| `tokens.tokenize` | `xai.api.tokens.tokenize` | `read` | Tokenize text with the specified model |
| `videoGenerationModels.get` | `xai.api.videoGenerationModels.get` | `read` | Get full information about a video generation model with its model_id. |
| `videoGenerationModels.list` | `xai.api.videoGenerationModels.list` | `read` | List all video generation models available to the authenticating API key with full information. |
| `videos.create` | `xai.api.videos.create` | `destructive` | Generate a video from a text prompt and optionally an image. This is an asynchronous operation that returns a request_id for polling. |
| `videos.edit` | `xai.api.videos.edit` | `destructive` | Edit a video based on a prompt. This is an asynchronous operation that returns a request_id for polling. |
| `videos.extend` | `xai.api.videos.extend` | `destructive` | Extend a video by generating continuation content. This is an asynchronous operation that returns a request_id for polling. |
| `videos.get` | `xai.api.videos.get` | `read` | Get the result of a deferred video generation request. |
| `voice.get` | `xai.api.voice.get` | `read` | Get a speech voice |
| `voice.list` | `xai.api.voice.list` | `read` | List speech voices |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/xai

## License

Apache-2.0

For image batches, use URL output. Inline b64_json output is limited to one image per request to avoid losing a paid batch at the 25 MiB response limit.
