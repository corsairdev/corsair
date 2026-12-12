# @corsair-dev/anthropic

Connect Corsair to the Claude API for Messages, Models, Message Batches, and Files.

## Install

```bash
pnpm add @corsair-dev/anthropic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.cancel` | `anthropic.api.batches.cancel` | `destructive` | Request cancellation of an in-progress Message Batch. Requests that already completed can still be billed. |
| `batches.create` | `anthropic.api.batches.create` | `destructive` | Submit up to 100,000 Messages requests in one paid batch. Each request supplies a custom_id to correlate results, and Anthropic bills each successful result at batch token rates. |
| `batches.delete` | `anthropic.api.batches.delete` | `destructive` | Permanently delete an ended Message Batch and its results. |
| `batches.get` | `anthropic.api.batches.get` | `read` | Retrieve a Message Batch and check its processing status and request counts. |
| `batches.getResults` | `anthropic.api.batches.getResults` | `read` | Read a completed Message Batch’s JSONL results as records. Match each result to its request by custom_id. Responses are capped at 25 MiB. |
| `batches.list` | `anthropic.api.batches.list` | `read` | List Message Batches in the workspace. Continue with after_id set to the previous page’s last_id. |
| `files.delete` | `anthropic.api.files.delete` | `destructive` | Permanently delete a file and revoke access through its file ID. |
| `files.download` | `anthropic.api.files.download` | `read` | Download a generated file with downloadable set to true. The integration caps the download at 25 MiB. |
| `files.get` | `anthropic.api.files.get` | `read` | Get a file’s metadata, including MIME type, size, and whether Anthropic allows it to be downloaded. |
| `files.list` | `anthropic.api.files.list` | `read` | List uploaded and generated files. Continue with the returned next_page cursor, or request a specific set of up to 100 file IDs. |
| `files.upload` | `anthropic.api.files.upload` | `destructive` | Upload a file to the Claude workspace for reference in later Messages calls. Supply a file directly or by public URL. The optional expiration permanently removes access to its bytes. |
| `messages.countTokens` | `anthropic.api.messages.countTokens` | `read` | Estimate input tokens for a message, system prompt, attachments, and tool declarations without generating a response. |
| `messages.create` | `anthropic.api.messages.create` | `destructive` | Generate one Claude response from a conversation. Supports text, images, documents, and caller-defined tool declarations and results. Anthropic bills input and output tokens and model-dependent options. |
| `models.get` | `anthropic.api.models.get` | `read` | Get information about an available Claude model. An alias resolves to its underlying model ID. |
| `models.list` | `anthropic.api.models.list` | `read` | List models accessible to the current API key. Continue with after_id set to the previous page’s last_id. |

## Auth

Use a Claude Developer API key. Call `models.list` to find model IDs available to that key. For organization and API key administration, see [Anthropic Admin](https://docs.corsair.dev/plugins/anthropicadministrator).

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/anthropic

## License

Apache-2.0
