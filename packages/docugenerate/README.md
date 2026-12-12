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
| `documents.generate` | `docugenerate.api.documents.generate` | `destructive` | Generate a document based on a template and a data set. It is possible to specify one of the following values for the `Content-Type` header when making the request: - `multipart/form-data` : using this content type is mandatory if you pass a binary `file` containing the data - `application/json` : if you pass the `data` as JSON, then either one the content types can be used To control how the browser handles the generated document, specify a value for the `Content-Disposition` header in your request: - `attachment` : the document will be downloaded by the browser (by default if no value is provided) - `inline` : the document will be displayed directly in the browser (if supported by the browser) You can also specify one of the following values for the `Accept` header, depending on how you want to receive the generated document: - `application/json` : the generated document is stored in the cloud and the response is a JSON object following the Document schema - `application/octet-stream` : the generated document is not stored in the cloud and the response represents the document in binary format In case of the binary format response, the server will return two additional headers: - `Content-Disposition` : which specifies the filename of the generated document - `X-Document-Id` : which contains the unique ID associated with the generated document. |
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
