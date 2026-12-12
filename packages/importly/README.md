# @corsair-dev/importly

Importly plugin for Corsair: turn any video or audio link into files, transcripts and metadata.

## Install

```bash
pnpm add @corsair-dev/importly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `importly.api.account.balance` | `read` | Retrieve your remaining credit balance in US dollars |
| `collection.get` | `importly.api.collection.get` | `read` | Retrieve the status or result of a collection listing job |
| `collection.start` | `importly.api.collection.start` | `write` | Start a job that lists one page of items in a playlist, channel or podcast feed |
| `media.getImport` | `importly.api.media.getImport` | `read` | Retrieve the status of an import job and, once complete, the download link |
| `media.startImport` | `importly.api.media.startImport` | `destructive` | Start a job that turns a media URL into a downloadable video or audio file |
| `metadata.get` | `importly.api.metadata.get` | `read` | Retrieve the status or result of a metadata job |
| `metadata.getBasic` | `importly.api.metadata.getBasic` | `read` | Retrieve the status or result of a basic metadata job |
| `metadata.start` | `importly.api.metadata.start` | `write` | Start a job that reads a media URL's full metadata and download options |
| `metadata.startBasic` | `importly.api.metadata.startBasic` | `write` | Start a job that reads a media URL's title, duration and thumbnail |
| `transcript.get` | `importly.api.transcript.get` | `read` | Retrieve the status or result of a transcript job |
| `transcript.start` | `importly.api.transcript.start` | `destructive` | Start a transcript job for a media URL, from captions or speech-to-text |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/importly

## License

Apache-2.0
