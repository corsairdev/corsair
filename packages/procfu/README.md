# @corsair-dev/procfu

ProcFu plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/procfu
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `arrays.diffNew` | `procfu.api.arrays.diffNew` | `read` | Return values added between two arrays |
| `arrays.diffRemoved` | `procfu.api.arrays.diffRemoved` | `read` | Return values removed between two arrays |
| `arrays.diffSame` | `procfu.api.arrays.diffSame` | `read` | Return values shared by two arrays |
| `arrays.sort` | `procfu.api.arrays.sort` | `read` | Sort an array |
| `data.dummy` | `procfu.api.data.dummy` | `read` | Generate one dummy value |
| `drive.delete` | `procfu.api.drive.delete` | `destructive` | Delete a Google Drive file |
| `files.toFtp` | `procfu.api.files.toFtp` | `write` | Copy Podio files to an FTP directory |
| `gpt.ask` | `procfu.api.gpt.ask` | `write` | Ask ProcFu to query a language model |
| `gpt.image` | `procfu.api.gpt.image` | `write` | Ask ProcFu to generate an image |
| `podio.uploadImage` | `procfu.api.podio.uploadImage` | `write` | Upload an image URL to a Podio field |
| `sheets.get` | `procfu.api.sheets.get` | `read` | Count rows and list column names in a sheet |
| `sheets.headers` | `procfu.api.sheets.headers` | `read` | Read the header row of a sheet |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/procfu

## License

Apache-2.0
