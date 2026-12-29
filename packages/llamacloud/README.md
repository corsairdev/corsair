# @corsair-dev/llamacloud

Manage documents, directories, parsing, extraction and classification jobs, inspect batches, and receive signed LlamaCloud events.

## Install

```bash
pnpm add @corsair-dev/llamacloud
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.cancel` | `llamacloud.api.batches.cancel` | `destructive` | Request cancellation of a batch processing job |
| `batches.get` | `llamacloud.api.batches.get` | `read` | Get batch processing status and available results |
| `batches.list` | `llamacloud.api.batches.list` | `read` | List batch processing jobs |
| `classify.cancel` | `llamacloud.api.classify.cancel` | `destructive` | Request cancellation of a classification job |
| `classify.create` | `llamacloud.api.classify.create` | `destructive` | Start a billable classification job |
| `classify.get` | `llamacloud.api.classify.get` | `read` | Get classification status and available results |
| `classify.list` | `llamacloud.api.classify.list` | `read` | List classification jobs |
| `directories.create` | `llamacloud.api.directories.create` | `write` | Create a directory for project files |
| `directories.get` | `llamacloud.api.directories.get` | `read` | Get a directory by ID |
| `directories.getFile` | `llamacloud.api.directories.getFile` | `read` | Get metadata for one directory entry |
| `directories.list` | `llamacloud.api.directories.list` | `read` | List project directories |
| `directories.listFiles` | `llamacloud.api.directories.listFiles` | `read` | Page through directory entries |
| `directories.rename` | `llamacloud.api.directories.rename` | `write` | Rename a directory |
| `extract.cancel` | `llamacloud.api.extract.cancel` | `destructive` | Request cancellation of a extraction job |
| `extract.create` | `llamacloud.api.extract.create` | `destructive` | Start a billable extraction job |
| `extract.get` | `llamacloud.api.extract.get` | `read` | Get extraction status and available results |
| `extract.list` | `llamacloud.api.extract.list` | `read` | List extraction jobs |
| `files.get` | `llamacloud.api.files.get` | `read` | Read file metadata without a signed download link |
| `files.list` | `llamacloud.api.files.list` | `read` | List uploaded files |
| `files.upload` | `llamacloud.api.files.upload` | `write` | Upload a base64 document for processing |
| `organizations.get` | `llamacloud.api.organizations.get` | `read` | Read organization metadata |
| `organizations.list` | `llamacloud.api.organizations.list` | `read` | List organizations visible to the key |
| `parse.cancel` | `llamacloud.api.parse.cancel` | `destructive` | Request cancellation of a parsing job |
| `parse.create` | `llamacloud.api.parse.create` | `destructive` | Start a billable parsing job |
| `parse.delete` | `llamacloud.api.parse.delete` | `destructive` | Delete a parse job and its results |
| `parse.get` | `llamacloud.api.parse.get` | `read` | Get parsing status and available results |
| `parse.list` | `llamacloud.api.parse.list` | `read` | List parsing jobs |
| `projects.get` | `llamacloud.api.projects.get` | `read` | Get project details |
| `projects.list` | `llamacloud.api.projects.list` | `read` | List available projects |
| `webhookConfigs.get` | `llamacloud.api.webhookConfigs.get` | `read` | Inspect a saved configuration without credentials |
| `webhookConfigs.list` | `llamacloud.api.webhookConfigs.list` | `read` | List webhook configuration metadata |

## Auth

Store a LlamaCloud API key for each tenant or account before its first call.

## Webhooks

Handles 32 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/llamacloud

## License

Apache-2.0
