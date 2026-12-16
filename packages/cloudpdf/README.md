# @corsair-dev/cloudpdf

Check CloudPDF usage, manage documents and versions, and track PDF processing.

## Install

```bash
pnpm add @corsair-dev/cloudpdf
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `cloudpdf.api.account.get` | `read` | Read upload, view and storage quotas. |
| `account.verify` | `cloudpdf.api.account.verify` | `read` | Verify the key and identify the organization. |
| `documents.create` | `cloudpdf.api.documents.create` | `destructive` | Create a document and obtain a private upload URL. |
| `documents.get` | `cloudpdf.api.documents.get` | `read` | Read current file status and document permissions. |
| `documents.update` | `cloudpdf.api.documents.update` | `destructive` | Update the name, folder, tags or sharing settings of a document. |
| `files.completeUpload` | `cloudpdf.api.files.completeUpload` | `destructive` | Start processing after the PDF has been uploaded to storage. |
| `files.createVersion` | `cloudpdf.api.files.createVersion` | `destructive` | Request a new version and a private upload URL. |
| `files.get` | `cloudpdf.api.files.get` | `read` | Poll a file version for processing status. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cloudpdf

## License

Apache-2.0
