# @corsair-dev/docugenerate

Manage DocuGenerate templates and generate documents from structured data or spreadsheets.

## Install

```bash
pnpm add @corsair-dev/docugenerate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.delete` | `docugenerate.api.documents.delete` | `destructive` | Permanently delete a stored generated document by ID. |
| `documents.generate` | `docugenerate.api.documents.generate` | `destructive` | Generate a document from a template and either inline `data` (JSON) or a spreadsheet `file`; a `file` is sent as multipart automatically. By default DocuGenerate stores the document and the result is its metadata. Set `return_binary: true` to get the file itself as base64 without storing it in DocuGenerate; files up to 50 MiB come back inline, and a host that keeps files may return a `fileId` instead. If no file comes back, the result carries `fileUnavailable`. |
| `documents.get` | `docugenerate.api.documents.get` | `read` | Fetch a generated document’s metadata by ID. Use download to retrieve the document bytes. |
| `documents.list` | `docugenerate.api.documents.list` | `read` | List all documents generated from the template `template_id`. The `template_id` should be provided as a query parameter. Results are ordered by the `created` time in descending order. |
| `documents.update` | `docugenerate.api.documents.update` | `write` | Rename a generated document by ID without regenerating the file. |
| `templates.create` | `docugenerate.api.templates.create` | `write` | Create a template from a `.docx`, `.doc`, `.odt`, `.rtf`, `.txt` or `.sql` file. Make sure to use the `multipart/form-data` content type when making the request. This is required for submitting the binary `file` containing the template. |
| `templates.delete` | `docugenerate.api.templates.delete` | `destructive` | Permanently delete the saved template and stop using it to generate documents. |
| `templates.get` | `docugenerate.api.templates.get` | `read` | Fetch the template definition and its tags by ID. Use download to retrieve the source template. |
| `templates.list` | `docugenerate.api.templates.list` | `read` | List all templates, ordered by the `created` time in descending order. |
| `templates.update` | `docugenerate.api.templates.update` | `write` | Change template settings or replace the uploaded source file by ID. Replacing delimiters rereads the template tags. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docugenerate

## License

Apache-2.0
