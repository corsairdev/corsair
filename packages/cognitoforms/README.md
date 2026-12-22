# @corsair-dev/cognitoforms

Manage forms and entries, read grid views, import spreadsheets, and retrieve files and generated documents.

## Install

```bash
pnpm add @corsair-dev/cognitoforms
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.get` | `cognitoforms.api.documents.get` | `read` | Retrieve a generated document as base64 with Entry:Read |
| `entries.create` | `cognitoforms.api.entries.create` | `destructive` | Create an entry and optionally perform a workflow action with Entry:Read/Write |
| `entries.delete` | `cognitoforms.api.entries.delete` | `destructive` | Delete an entry with Entry:Read/Write/Delete |
| `entries.get` | `cognitoforms.api.entries.get` | `read` | Retrieve an entry and its workflow metadata with Entry:Read |
| `entries.update` | `cognitoforms.api.entries.update` | `destructive` | Patch entry fields and optionally perform a workflow action with Entry:Read/Write |
| `files.get` | `cognitoforms.api.files.get` | `read` | Download an entry attachment as base64 with Entry:Read |
| `files.upload` | `cognitoforms.api.files.upload` | `write` | Upload a file for attachment within 48 hours with Entry:Read/Write |
| `forms.list` | `cognitoforms.api.forms.list` | `read` | List accessible, unarchived forms with Form:Read |
| `forms.schema` | `cognitoforms.api.forms.schema` | `read` | Read the input or output JSON Schema with Form:Read |
| `forms.setAvailability` | `cognitoforms.api.forms.setAvailability` | `write` | Set public link start, end and unavailable text with Form:Read/Write |
| `imports.create` | `cognitoforms.api.imports.create` | `destructive` | Start a CSV or XLSX import with Form:Read and Entry:Read/Write/Delete. SyncEntries can delete unmatched entries |
| `imports.get` | `cognitoforms.api.imports.get` | `read` | Read an import status and entry counts with Form:Read |
| `odata.getEntry` | `cognitoforms.api.odata.getEntry` | `read` | Retrieve one entry in a grid view with Entry:Read |
| `odata.getForm` | `cognitoforms.api.odata.getForm` | `read` | Read OData form details with Form:Read |
| `odata.listEntries` | `cognitoforms.api.odata.listEntries` | `read` | List entries or just IDs from a grid view with Form:Read and Entry:Read |
| `odata.listForms` | `cognitoforms.api.odata.listForms` | `read` | List OData forms with optional count using Form:Read |

## Auth

Store a Cognito Forms API key for each tenant or account before its first call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cognitoforms

## License

Apache-2.0
