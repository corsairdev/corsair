# @corsair-dev/formstackdocuments

Manage document templates, merge data, and run file tools in Formstack Documents.

## Install

```bash
pnpm add @corsair-dev/formstackdocuments
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.copy` | `formstackdocuments.api.documents.copy` | `write` | Copy the existing template under a new name. |
| `documents.create` | `formstackdocuments.api.documents.create` | `write` | Create an HTML or uploaded document template. |
| `documents.createDelivery` | `formstackdocuments.api.documents.createDelivery` | `write` | Add a delivery configuration to the template. |
| `documents.delete` | `formstackdocuments.api.documents.delete` | `destructive` | Delete a template. |
| `documents.get` | `formstackdocuments.api.documents.get` | `read` | Read a template and its configuration. |
| `documents.getFile` | `formstackdocuments.api.documents.getFile` | `read` | Retrieve the uploaded template as base64 with its last update timestamp. |
| `documents.list` | `formstackdocuments.api.documents.list` | `read` | List templates and optionally filter by search term or folder. |
| `documents.listDeliveries` | `formstackdocuments.api.documents.listDeliveries` | `read` | List configured deliveries for the template. |
| `documents.listFields` | `formstackdocuments.api.documents.listFields` | `read` | List the template merge fields. |
| `documents.merge` | `formstackdocuments.api.documents.merge` | `destructive` | Merge field data into the template. The vendor can deliver generated files and consume merge credits. Download mode returns the file or a data route file list, up to 25 MiB. |
| `documents.update` | `formstackdocuments.api.documents.update` | `write` | Change selected settings or replace the template contents. |
| `routes.create` | `formstackdocuments.api.routes.create` | `write` | Create a data route with document selection rules. |
| `routes.createDelivery` | `formstackdocuments.api.routes.createDelivery` | `write` | Add a delivery configuration to the data route. |
| `routes.delete` | `formstackdocuments.api.routes.delete` | `destructive` | Delete a data route. |
| `routes.get` | `formstackdocuments.api.routes.get` | `read` | Read a data route and its configuration. |
| `routes.list` | `formstackdocuments.api.routes.list` | `read` | List the data routes in the connected account. |
| `routes.listDeliveries` | `formstackdocuments.api.routes.listDeliveries` | `read` | List configured deliveries for the data route. |
| `routes.listFields` | `formstackdocuments.api.routes.listFields` | `read` | List merge fields from documents used by the data route. |
| `routes.listRules` | `formstackdocuments.api.routes.listRules` | `read` | List the data route rules. |
| `routes.merge` | `formstackdocuments.api.routes.merge` | `destructive` | Merge field data into the data route. The vendor can deliver generated files and consume merge credits. Download mode returns the file or a data route file list, up to 25 MiB. |
| `routes.update` | `formstackdocuments.api.routes.update` | `write` | Change the selected routing settings and rules. |
| `tools.combine` | `formstackdocuments.api.tools.combine` | `destructive` | Combine files into one PDF or Word file. This operation may consume credits and returns up to 25 MiB. |
| `tools.compressPdf` | `formstackdocuments.api.tools.compressPdf` | `destructive` | Compress a PDF. This operation may consume credits and returns up to 25 MiB. |
| `tools.convertToPdf` | `formstackdocuments.api.tools.convertToPdf` | `destructive` | Convert one file to PDF. This operation may consume credits and returns up to 25 MiB. |
| `tools.encryptPdf` | `formstackdocuments.api.tools.encryptPdf` | `destructive` | Set PDF owner permissions and an optional open password. This operation may consume credits and returns up to 25 MiB. |
| `tools.splitPdf` | `formstackdocuments.api.tools.splitPdf` | `destructive` | Split a PDF or extract or remove selected page ranges. This operation may consume credits and returns up to 25 MiB. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/formstackdocuments

## License

Apache-2.0
