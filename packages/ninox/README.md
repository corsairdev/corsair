# @corsair-dev/ninox

Ninox plugin for Corsair: read and write records, and change the apps around them: tables, fields and their triggers, forms and pages, views, print layouts and printing, module definitions, scripts and runs, roles and webhooks.

## Install

```bash
pnpm add @corsair-dev/ninox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `components.create` | `ninox.api.components.create` | `write` | Creates a page or component in a module. Page, Container, Tabs, Accordion, Text, Button, FieldComponent, DynamicHTMLComponent, CustomWidget, MetricCardComponent, ChartComponent, TableComponent, KanbanComponent, GanttComponent, CalendarComponent and MapComponent can be created through the public API today. Every kind except Page must nest under an existing component via parentId. |
| `components.delete` | `ninox.api.components.delete` | `destructive` | Deletes a page or component, and every component nested under it |
| `components.get` | `ninox.api.components.get` | `read` | Retrieves a specific page or component by id |
| `components.update` | `ninox.api.components.update` | `write` | Updates a page or component. Only the kinds listed on create can be written through the public API today; changing an existing component's type to anything else is refused, and so is a stored component whose type is already unsupported. |
| `fields.create` | `ninox.api.fields.create` | `write` | Add a field to a table: text, number, choice, date, reference and the other Ninox types |
| `fields.createBatch` | `ninox.api.fields.createBatch` | `write` | Creates multiple fields in a table within a single transaction. If any field creation fails, all changes are rolled back. The same rules as the single-create endpoint apply per field: choice/multi fields accept an initial `options` array; dchoice/dmulti fields require an `options` expression; logic fields accept an optional `expression`. Every script property — `expression`, `options`, `optionName`, `optionIcon`, `optionColor`, `canRead`, `canWrite` — is compiled before the transaction, on every field in the batch: one field with an expression that does not parse returns 400 and no field in the batch is created. |
| `fields.delete` | `ninox.api.fields.delete` | `destructive` | Delete a field and the value every record held in it |
| `fields.deleteBatch` | `ninox.api.fields.deleteBatch` | `destructive` | Deletes multiple fields in a table within a single transaction. If any field deletion fails, all changes are rolled back. |
| `fields.get` | `ninox.api.fields.get` | `read` | Retrieves detailed information about a specific field in a table. For choice/multi fields the response includes an `options` array with stable ids. For dchoice/dmulti fields the response includes the `options` expression and any configured `optionName`, `optionIcon`, `optionColor` formulas. For function fields the response includes the `expression`. Any configured `canRead` / `canWrite` permission guards are included for every type. |
| `fields.list` | `ninox.api.fields.list` | `read` | List a table’s field names and types, which decide what a record write may set |
| `fields.update` | `ninox.api.fields.update` | `write` | Change an existing field: its labels, choice options (and their order), dynamic-choice label/order expressions (options, optionName), default value, required/unique/index flags, the onUpdate trigger script, and read/write guards and roles. `options` replaces the whole option list: keep each existing option's `id`. |
| `fields.updateBatch` | `ninox.api.fields.updateBatch` | `write` | Change several existing fields of one table in one call, with the same settings fields.update takes (each item names its field). |
| `files.completeUpload` | `ninox.api.files.completeUpload` | `write` | Confirms a completed direct upload and returns the file-type field value. Pass `documentId`, `documentVersionId`, and `uploadId` from the generate-upload-url step, and the `etags` S3 returned for each uploaded part. The returned object is the complete field value — pass it as-is when creating/updating a record. |
| `files.createUploadUrl` | `ninox.api.files.createUploadUrl` | `write` | Generates presigned URLs for uploading a file directly to storage — the first step of a file-type field upload. Upload the file bytes directly to the returned URL(s) (one per part), then call `.../files/complete` with the resulting ETags to finish. This never sends file bytes through this API. Up to 10,000 parts of up to 5 GiB each, so a file of up to 5 TiB, storage's own limit; use this flow for a file larger than the single-request upload takes. The URLs expire, so request them shortly before the upload. |
| `files.uploadToRecord` | `ninox.api.files.uploadToRecord` | `write` | Uploads a file and attaches it to a record in a single multipart/form-data request, with the file in the `file` form field, like the Ninox 3 files endpoint. No presigned URL or complete step is needed. The file is streamed to storage without being held in memory whole, up to about 448 GiB per file, or the storage quota if that is lower. For a larger file, up to 5 TiB, use the presigned upload (`.../files/upload-url`, then `.../files/complete`). The returned object can also be stored in a file-type field. |
| `functions.create` | `ninox.api.functions.create` | `write` | Creates a script of global function definitions, callable from every script of the module. The code may only define functions and is compiled with the functions of the scripts before it by name. Needs schema:write plus records:write. |
| `functions.delete` | `ninox.api.functions.delete` | `destructive` | Deletes a global function script. Scripts after it that call its functions are not checked again. Needs records:write |
| `functions.get` | `ninox.api.functions.get` | `read` | Retrieves a global function script by name |
| `functions.list` | `ninox.api.functions.list` | `read` | Lists the module's global function scripts, in the name order they compile in |
| `functions.update` | `ninox.api.functions.update` | `write` | Updates or renames a global function script. The result is compiled again with the functions of the scripts before it by name. Scripts after it that call its functions are not checked again. Needs schema:write plus records:write. |
| `functions.validate` | `ninox.api.functions.validate` | `read` | Compiles a script against the live schema without installing it. Needs the schema:read grant. |
| `history.feed` | `ninox.api.history.feed` | `read` | Retrieves the audit log oldest first: record changes, data model changes and access changes, with the actor, the state before and after, and the hash chain. Pass `page_info.next_cursor` as `cursor` to continue. A page can hold fewer than `limit` records, so continue until `page_info.next_cursor` is null. Every record is served whole, without the row and field read rules and regardless of the plan's retention window, so the chain has no gap. Each record has a `hash` and the `prevHash` of the record before it, so a consumer can check that the chain has no gap. The hash is the lowercase hex sha256 of the UTF-8 text `prevHash` (empty for the first chained record) followed directly, with no separator, by the RFC 8785 canonical JSON of the stored entry. The canonical JSON sorts object members by name as UTF-16 code units at every depth. |
| `layout.applyBatch` | `ninox.api.layout.applyBatch` | `write` | Change form and page layout in one atomic batch: pages, views and components. Pass `expectedRevision` to refuse the write if the layout changed since. layout.getPage reads a page first; schema.undo takes a batch back. |
| `layout.getPage` | `ninox.api.layout.getPage` | `read` | Read one page's layout (its components and their placement), to plan a layout.applyBatch. |
| `layout.validatePage` | `ninox.api.layout.validatePage` | `read` | Runs every native query of one dashboard page and reports status per component. Writes nothing. Needs the schema:read grant. |
| `modules.addSampleData` | `ninox.api.modules.addSampleData` | `write` | Writes sample rows of several tables in one transaction. A row id names the row inside the body and a reference field holds that id. At most 25 rows per table. A refused body writes nothing. Needs the records:write grant. |
| `modules.applyDefinition` | `ninox.api.modules.applyDefinition` | `write` | Apply a module definition (the format modules.getDefinition gives) onto an app: matched objects are updated, the rest created; nothing is deleted. Applying the same definition twice changes nothing the second time. |
| `modules.create` | `ninox.api.modules.create` | `write` | Creates a new module in a workspace |
| `modules.delete` | `ninox.api.modules.delete` | `destructive` | Deletes a module in a workspace |
| `modules.draftDefinition` | `ninox.api.modules.draftDefinition` | `read` | Answers the module definition a schema batch would leave, in the format of the definition GET, without writing anything: the batch runs on a copy of the workspace through the same checks and object creation. An app that does not exist yet is drafted as new. Ids are those of the copy. Needs the schema:edit grant. |
| `modules.get` | `ninox.api.modules.get` | `read` | Read one module (app) by its internal name |
| `modules.getDefinition` | `ninox.api.modules.getDefinition` | `read` | Read a whole app (module) as one definition: tables, fields, views, reports, pages, components and scripts. modules.applyDefinition takes the same format. |
| `modules.list` | `ninox.api.modules.list` | `read` | List the workspace’s modules, paged by limit and offset |
| `modules.update` | `ninox.api.modules.update` | `write` | Updates an existing module in a workspace |
| `modules.updateLabels` | `ninox.api.modules.updateLabels` | `write` | Updates labels across a module, its tables, their fields, and choice/multi option labels in a single transaction. Labels are replaced wholesale per object, same as the single-field PATCH — send every locale you want kept, not just the one changing. Every option id in an `options` entry must already exist on that field; an unknown id rejects the whole request. Writes against a synced field are rejected. |
| `objects.browse` | `ninox.api.objects.browse` | `read` | Find objects in the workspace (apps, tables, fields, views, reports, pages, components, scripts) by kind, app or part of the name, with their ids. |
| `objects.get` | `ninox.api.objects.get` | `read` | Read one object (app, table, field, view, report, page, component or script) by kind and id, with its parent chain and children. |
| `records.changes` | `ninox.api.records.changes` | `read` | Poll a table’s row-level change feed since a timestamp, which needs history tracking enabled on that table |
| `records.create` | `ninox.api.records.create` | `write` | Create rows in one transaction, so a single bad record rolls the whole batch back |
| `records.delete` | `ninox.api.records.delete` | `destructive` | Delete rows in one transaction, rolling the whole set back if any id is wrong; there is no restore call |
| `records.get` | `ninox.api.records.get` | `read` | Read one row by id, which is the only way to fetch a known record because the id is not filterable |
| `records.importCsv` | `ninox.api.records.importCsv` | `write` | Import records from a CSV file into an existing table. The endpoint accepts multipart/form-data with: - A CSV file (max 50 MB) - Optional parsing and import options **Auto-mapping**: By default, CSV columns are automatically mapped to table fields by matching column header names to field names (case-insensitive). **Import Modes**: - `append`: Always create new records (default) - `update`: Only update existing records (requires key field mappings) - `upsert`: Update existing records or create new ones (requires key field mappings) **Field Mappings**: Optionally provide explicit mappings to control which CSV columns map to which table fields, and which fields are used as keys for update/upsert operations. **Choice and multi fields**: A cell for a `choice` field holds the option id or an option label, and it is stored as the option id. |
| `records.list` | `ninox.api.records.list` | `read` | Read rows from a table with a field filter, sort order and offset paging; only columns the table marks filterable are accepted |
| `records.update` | `ninox.api.records.update` | `write` | Update rows in one transaction, optionally rejecting a write when a field no longer holds the value the caller read |
| `records.upsert` | `ninox.api.records.upsert` | `write` | Create or update rows matched by one unique field, refusing an ambiguous match rather than picking a row |
| `reports.create` | `ninox.api.reports.create` | `write` | Creates a report (print layout) for a table. Omit `objects` to auto-generate a layout from the table's current fields, matching the report designer's automatic layout option. Send an **array** instead to create, update and remove several reports in one call, like the Ninox 3 reports endpoint: an entry with no `id` is created, one with an `id` is updated, and one with `_deleted: true` is removed. The array form answers 200 with `{createdAndUpdated, removed}`; a single object answers 201 with the report, as before. Entries are applied in order and are not one transaction, so a failure part-way leaves the earlier entries applied. |
| `reports.delete` | `ninox.api.reports.delete` | `destructive` | Deletes a report. A dynamic layout’s uploaded template is released with it and removed from storage; no other layout that shares the file is affected. |
| `reports.deleteTemplate` | `ninox.api.reports.deleteTemplate` | `destructive` | Removes a report’s template, like the Ninox 3 report files endpoint. The report becomes a default layout again, since a dynamic one with no template can’t print. Accepts either the `carbone-{reportId}.{ext}` name or the name the file was uploaded under. |
| `reports.downloadTemplate` | `ninox.api.reports.downloadTemplate` | `read` | Download a dynamic report's template file (the print layout's .docx/.xlsx/.html template). |
| `reports.get` | `ninox.api.reports.get` | `read` | Retrieves a specific report by id |
| `reports.list` | `ninox.api.reports.list` | `read` | Retrieves all reports for a table |
| `reports.listTemplates` | `ninox.api.reports.listTemplates` | `read` | Lists a report’s template files. A layout holds one template, so this is an empty array for a default layout and a single entry for a dynamic one. |
| `reports.print` | `ninox.api.reports.print` | `read` | Render a report (print layout) for a record, or one merged run across several, as a PDF. Answers the file name, type and a presigned download URL. |
| `reports.update` | `ninox.api.reports.update` | `write` | Replaces the keys the body names and leaves the rest of the report as it is. A dynamic layout’s print defaults go in `output`; its template is set by uploading one to `/reports/{reportId}/files`, not here. |
| `reports.uploadTemplate` | `ninox.api.reports.uploadTemplate` | `write` | Upload or replace a dynamic report's template file (the print layout). |
| `roles.ensure` | `ninox.api.roles.ensure` | `write` | Makes each named role exist in the workspace. A role that exists, built-in or custom, is reused. A new role is custom and scoped to this workspace. The key owner must be a workspace admin. Needs the schema:manage-roles grant, which schema:manage-permissions implies. |
| `roles.list` | `ninox.api.roles.list` | `read` | Lists the roles of the workspace, id and name. Needs the schema:read grant. |
| `runs.cancel` | `ninox.api.runs.cancel` | `write` | Cancels a script run. A queued or paused run ends at once, a running one stops at its next checkpoint and then releases the tables it locked. Requires the records:write grant, and the same visibility as GET /workspace/{workspaceId}/runs/{runId}. A run that already ended is answered as it is. |
| `runs.get` | `ninox.api.runs.get` | `read` | A script run, with its result once it succeeded or its error once it failed or paused, where it came from and the settings it ran with. Requires the records:write grant. Only the API key that started the run can read it, whatever its grants. A run the key may not read answers 404 like one that does not exist. |
| `runs.list` | `ninox.api.runs.list` | `read` | Script runs, newest first, filtered by status, what started them, who started them and when. Page with `before` set to `page_info.next_before`. Requires the records:write grant. A key sees only the runs it started. |
| `runs.listEvents` | `ninox.api.runs.listEvents` | `read` | The timeline of a run, oldest first: ids, counts and durations only. Requires the records:write grant, and the same visibility as GET /workspace/{workspaceId}/runs/{runId}. |
| `schema.applyBatch` | `ninox.api.schema.applyBatch` | `destructive` | Create, change or remove apps, tables and fields in one atomic batch, the way Ninox's own agent does. Pass `expectedRevision` to refuse the write if the schema changed since; the answer carries a historyEntryId that schema.undo takes back. |
| `schema.changes` | `ninox.api.schema.changes` | `read` | Retrieves the log of changes to modules, tables, and fields since a given timestamp, for incremental sync. One entry per recorded change, oldest first, so an object edited three times in the window appears three times. Pass the response's `meta.asOf` as `since` on the next poll to avoid gaps or duplicates. When paging through one poll with `limit`/`offset`, also pass the first page's `meta.asOf` back as `asOf` on every subsequent page of that same poll. Changes older than `meta.retentionCutoff` are no longer available; fetch the full schema instead. |
| `schema.get` | `ninox.api.schema.get` | `read` | Read the workspace schema: apps, tables, fields with their settings, and the current revision that settings.applyBatch, layout.applyBatch and schema.applyBatch take as expectedRevision. |
| `schema.undo` | `ninox.api.schema.undo` | `write` | Undo one schema, settings or layout batch by the historyEntryId its answer gave. Refused once any later schema change was made. |
| `scripts.execute` | `ninox.api.scripts.execute` | `destructive` | Run Ninox script in a module and return its result; a script can change or delete records |
| `scripts.executeAsync` | `ninox.api.scripts.executeAsync` | `destructive` | Start Ninox script against a record as a background run and answer the run at once; runs.get follows it. A script can change or delete records. |
| `settings.applyBatch` | `ninox.api.settings.applyBatch` | `write` | Change display settings of apps, tables, fields and pages in one atomic batch, the way Ninox's own agent does: labels, icons, visibility, flags, guard and trigger scripts, and role lists. Each item has `kind` (App, Table, Field or Page), the exact names, and the settings to change. Pass `expectedRevision` (from schema.get) to refuse the write if the schema changed since. |
| `tables.create` | `ninox.api.tables.create` | `write` | Create a table in a module; add its fields with fields.create |
| `tables.delete` | `ninox.api.tables.delete` | `destructive` | Delete a table and every record in it |
| `tables.get` | `ninox.api.tables.get` | `read` | Read one table with all of its field definitions |
| `tables.list` | `ninox.api.tables.list` | `read` | List the tables inside one module |
| `tables.update` | `ninox.api.tables.update` | `write` | Change a table's labels, icon, flags (hidden, history, files, global search) and its row triggers: onCreate, onUpdate and onDelete scripts, plus read/write/create/delete guards and roles. |
| `views.create` | `ninox.api.views.create` | `write` | Creates a view in a table. Every view type can be created, with field references by name. |
| `views.delete` | `ninox.api.views.delete` | `destructive` | Deletes a view |
| `views.exportXlsx` | `ninox.api.views.exportXlsx` | `read` | Export a view's rows as an XLSX workbook, columns in the view's order. |
| `views.get` | `ninox.api.views.get` | `read` | Retrieves a specific view by id |
| `views.list` | `ninox.api.views.list` | `read` | List a table's saved views |
| `views.update` | `ninox.api.views.update` | `write` | Updates a view. Nested configs (chartConfig, ganttConfig, pivot) are merged onto the stored ones, so a PATCH can send just the settings it changes. |
| `webhooks.create` | `ninox.api.webhooks.create` | `write` | Returns the signing secret once. |
| `webhooks.delete` | `ninox.api.webhooks.delete` | `destructive` | Delete an outgoing webhook |
| `webhooks.get` | `ninox.api.webhooks.get` | `read` | Get an outgoing webhook |
| `webhooks.list` | `ninox.api.webhooks.list` | `read` | List outgoing webhooks |
| `widgets.create` | `ninox.api.widgets.create` | `write` | Creates a custom widget folder with its files, which a CustomWidget component can then show by its widgetName. The files must include a widget.json with at least a name, which the builder palette reads. The widget code can change rows as the viewing user, so this needs schema:write plus records:write. |
| `widgets.delete` | `ninox.api.widgets.delete` | `destructive` | Deletes a custom widget folder and all its files. CustomWidget components that show it are kept and show that the widget is missing. Needs schema:write plus records:write. |
| `widgets.get` | `ninox.api.widgets.get` | `read` | Retrieves a custom widget with the text content of each of its files |
| `widgets.list` | `ninox.api.widgets.list` | `read` | Lists the module's custom widgets in name order, with the paths of their files |
| `widgets.update` | `ninox.api.widgets.update` | `write` | Replaces or adds the given files of a custom widget, a null value removes that file, files left out stay as they are. Pages load the new files on their next load. Needs schema:write plus records:write. |
| `workspace.get` | `ninox.api.workspace.get` | `read` | Read the workspace and the modules in it |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ninox

## License

Apache-2.0
