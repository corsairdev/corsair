# @corsair-dev/zohocreator

Zoho Creator v2.1 applications, forms, records, file uploads and downloads, and bulk jobs.

## Install

```bash
pnpm add @corsair-dev/zohocreator
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.list` | `zohocreator.api.applications.list` | `read` | Get Applications. |
| `applications.listByWorkspace` | `zohocreator.api.applications.listByWorkspace` | `read` | Get Applications by Workspace. |
| `bulkInsert.create` | `zohocreator.api.bulkInsert.create` | `write` | Create Bulk Insert Job. |
| `bulkInsert.download` | `zohocreator.api.bulkInsert.download` | `read` | Download Bulk Insert Result. |
| `bulkInsert.get` | `zohocreator.api.bulkInsert.get` | `read` | Get the Status of the Bulk Insert Job. |
| `bulkInsert.setAction` | `zohocreator.api.bulkInsert.setAction` | `destructive` | Start or abort a bulk insert job after uploading its input file. |
| `bulkInsert.upload` | `zohocreator.api.bulkInsert.upload` | `write` | Upload a CSV or a ZIP containing one CSV. Use the job ID returned by bulkInsert.create. |
| `bulkRead.create` | `zohocreator.api.bulkRead.create` | `write` | Create Bulk Read job. |
| `bulkRead.download` | `zohocreator.api.bulkRead.download` | `read` | Download Bulk Read Result. |
| `bulkRead.get` | `zohocreator.api.bulkRead.get` | `read` | Get the Status of the Bulk Read Job. |
| `fields.list` | `zohocreator.api.fields.list` | `read` | Get Fields. |
| `files.download` | `zohocreator.api.files.download` | `read` | Download File. |
| `files.downloadFromSubform` | `zohocreator.api.files.downloadFromSubform` | `read` | Download File from Subform. |
| `files.upload` | `zohocreator.api.files.upload` | `write` | Upload File. |
| `forms.list` | `zohocreator.api.forms.list` | `read` | Get Forms. |
| `pages.list` | `zohocreator.api.pages.list` | `read` | Get Pages. |
| `publishedRecords.create` | `zohocreator.api.publishedRecords.create` | `write` | Publish API Add Records. |
| `publishedRecords.get` | `zohocreator.api.publishedRecords.get` | `read` | Publish API Get Record Detail View. |
| `publishedRecords.list` | `zohocreator.api.publishedRecords.list` | `read` | Supply the published report private link. Pass nextCursor as recordCursor to continue. |
| `records.create` | `zohocreator.api.records.create` | `write` | Add Records. |
| `records.delete` | `zohocreator.api.records.delete` | `destructive` | Delete Record by ID. |
| `records.deleteMany` | `zohocreator.api.records.deleteMany` | `destructive` | Delete records matching criteria. When process_until_limit is true, check more_records and repeat as needed. |
| `records.get` | `zohocreator.api.records.get` | `read` | Get Record Detail View. |
| `records.list` | `zohocreator.api.records.list` | `read` | Pass the response nextCursor back as recordCursor to fetch the next page. |
| `records.update` | `zohocreator.api.records.update` | `write` | Update Record by ID. |
| `records.updateMany` | `zohocreator.api.records.updateMany` | `write` | Update records matching criteria. When process_until_limit is true, check more_records and repeat as needed. |
| `reports.list` | `zohocreator.api.reports.list` | `read` | Get Reports. |
| `sections.list` | `zohocreator.api.sections.list` | `read` | Get Sections. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohocreator

## License

Apache-2.0
