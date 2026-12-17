// Generated from Ninox's OpenAPI 1.0.0 (go.ninox.com/api/docs-json, fetched 2026-12-17). Run the Ninox generator (corsair-brain kits/plugin-gen/ninox) to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createNinoxOperation as op } from '../operations';
export const ninoxGeneratedEndpointsNested = {
	components: {
		create: op('components.create'),
		delete: op('components.delete'),
		get: op('components.get'),
		update: op('components.update'),
	},
	fields: {
		createBatch: op('fields.createBatch'),
		deleteBatch: op('fields.deleteBatch'),
		get: op('fields.get'),
		update: op('fields.update'),
		updateBatch: op('fields.updateBatch'),
	},
	files: {
		completeUpload: op('files.completeUpload'),
		createUploadUrl: op('files.createUploadUrl'),
		uploadToRecord: op('files.uploadToRecord'),
	},
	functions: {
		create: op('functions.create'),
		delete: op('functions.delete'),
		get: op('functions.get'),
		list: op('functions.list'),
		update: op('functions.update'),
		validate: op('functions.validate'),
	},
	history: {
		feed: op('history.feed'),
	},
	layout: {
		applyBatch: op('layout.applyBatch'),
		getPage: op('layout.getPage'),
		validatePage: op('layout.validatePage'),
	},
	modules: {
		addSampleData: op('modules.addSampleData'),
		applyDefinition: op('modules.applyDefinition'),
		create: op('modules.create'),
		delete: op('modules.delete'),
		draftDefinition: op('modules.draftDefinition'),
		getDefinition: op('modules.getDefinition'),
		update: op('modules.update'),
		updateLabels: op('modules.updateLabels'),
	},
	objects: {
		browse: op('objects.browse'),
		get: op('objects.get'),
	},
	records: {
		importCsv: op('records.importCsv'),
	},
	reports: {
		create: op('reports.create'),
		delete: op('reports.delete'),
		deleteTemplate: op('reports.deleteTemplate'),
		downloadTemplate: op('reports.downloadTemplate'),
		get: op('reports.get'),
		list: op('reports.list'),
		listTemplates: op('reports.listTemplates'),
		print: op('reports.print'),
		update: op('reports.update'),
		uploadTemplate: op('reports.uploadTemplate'),
	},
	roles: {
		ensure: op('roles.ensure'),
		list: op('roles.list'),
	},
	runs: {
		cancel: op('runs.cancel'),
		get: op('runs.get'),
		list: op('runs.list'),
		listEvents: op('runs.listEvents'),
	},
	schema: {
		applyBatch: op('schema.applyBatch'),
		changes: op('schema.changes'),
		get: op('schema.get'),
		undo: op('schema.undo'),
	},
	scripts: {
		executeAsync: op('scripts.executeAsync'),
	},
	settings: {
		applyBatch: op('settings.applyBatch'),
	},
	tables: {
		update: op('tables.update'),
	},
	views: {
		create: op('views.create'),
		delete: op('views.delete'),
		exportXlsx: op('views.exportXlsx'),
		get: op('views.get'),
		update: op('views.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
	},
	widgets: {
		create: op('widgets.create'),
		delete: op('widgets.delete'),
		get: op('widgets.get'),
		list: op('widgets.list'),
		update: op('widgets.update'),
	},
} as const;
export const ninoxGeneratedEndpointSchemas = {
	'components.create': schemaEntry('components.create'),
	'components.delete': schemaEntry('components.delete'),
	'components.get': schemaEntry('components.get'),
	'components.update': schemaEntry('components.update'),
	'fields.createBatch': schemaEntry('fields.createBatch'),
	'fields.deleteBatch': schemaEntry('fields.deleteBatch'),
	'fields.get': schemaEntry('fields.get'),
	'fields.update': schemaEntry('fields.update'),
	'fields.updateBatch': schemaEntry('fields.updateBatch'),
	'files.completeUpload': schemaEntry('files.completeUpload'),
	'files.createUploadUrl': schemaEntry('files.createUploadUrl'),
	'files.uploadToRecord': schemaEntry('files.uploadToRecord'),
	'functions.create': schemaEntry('functions.create'),
	'functions.delete': schemaEntry('functions.delete'),
	'functions.get': schemaEntry('functions.get'),
	'functions.list': schemaEntry('functions.list'),
	'functions.update': schemaEntry('functions.update'),
	'functions.validate': schemaEntry('functions.validate'),
	'history.feed': schemaEntry('history.feed'),
	'layout.applyBatch': schemaEntry('layout.applyBatch'),
	'layout.getPage': schemaEntry('layout.getPage'),
	'layout.validatePage': schemaEntry('layout.validatePage'),
	'modules.addSampleData': schemaEntry('modules.addSampleData'),
	'modules.applyDefinition': schemaEntry('modules.applyDefinition'),
	'modules.create': schemaEntry('modules.create'),
	'modules.delete': schemaEntry('modules.delete'),
	'modules.draftDefinition': schemaEntry('modules.draftDefinition'),
	'modules.getDefinition': schemaEntry('modules.getDefinition'),
	'modules.update': schemaEntry('modules.update'),
	'modules.updateLabels': schemaEntry('modules.updateLabels'),
	'objects.browse': schemaEntry('objects.browse'),
	'objects.get': schemaEntry('objects.get'),
	'records.importCsv': schemaEntry('records.importCsv'),
	'reports.create': schemaEntry('reports.create'),
	'reports.delete': schemaEntry('reports.delete'),
	'reports.deleteTemplate': schemaEntry('reports.deleteTemplate'),
	'reports.downloadTemplate': schemaEntry('reports.downloadTemplate'),
	'reports.get': schemaEntry('reports.get'),
	'reports.list': schemaEntry('reports.list'),
	'reports.listTemplates': schemaEntry('reports.listTemplates'),
	'reports.print': schemaEntry('reports.print'),
	'reports.update': schemaEntry('reports.update'),
	'reports.uploadTemplate': schemaEntry('reports.uploadTemplate'),
	'roles.ensure': schemaEntry('roles.ensure'),
	'roles.list': schemaEntry('roles.list'),
	'runs.cancel': schemaEntry('runs.cancel'),
	'runs.get': schemaEntry('runs.get'),
	'runs.list': schemaEntry('runs.list'),
	'runs.listEvents': schemaEntry('runs.listEvents'),
	'schema.applyBatch': schemaEntry('schema.applyBatch'),
	'schema.changes': schemaEntry('schema.changes'),
	'schema.get': schemaEntry('schema.get'),
	'schema.undo': schemaEntry('schema.undo'),
	'scripts.executeAsync': schemaEntry('scripts.executeAsync'),
	'settings.applyBatch': schemaEntry('settings.applyBatch'),
	'tables.update': schemaEntry('tables.update'),
	'views.create': schemaEntry('views.create'),
	'views.delete': schemaEntry('views.delete'),
	'views.exportXlsx': schemaEntry('views.exportXlsx'),
	'views.get': schemaEntry('views.get'),
	'views.update': schemaEntry('views.update'),
	'webhooks.create': schemaEntry('webhooks.create'),
	'webhooks.delete': schemaEntry('webhooks.delete'),
	'webhooks.get': schemaEntry('webhooks.get'),
	'webhooks.list': schemaEntry('webhooks.list'),
	'widgets.create': schemaEntry('widgets.create'),
	'widgets.delete': schemaEntry('widgets.delete'),
	'widgets.get': schemaEntry('widgets.get'),
	'widgets.list': schemaEntry('widgets.list'),
	'widgets.update': schemaEntry('widgets.update'),
} satisfies RequiredPluginEndpointSchemas<typeof ninoxGeneratedEndpointsNested>;
export const ninoxGeneratedEndpointMeta = {
	'components.create': {
		description:
			'Creates a page or component in a module. Page, Container, Tabs, Accordion, Text, Button, FieldComponent, DynamicHTMLComponent, CustomWidget, MetricCardComponent, ChartComponent, TableComponent, KanbanComponent, GanttComponent, CalendarComponent and MapComponent can be created through the public API today. Every kind except Page must nest under an existing component via parentId.',
		riskLevel: 'write',
	},
	'components.delete': {
		description:
			'Deletes a page or component, and every component nested under it',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'components.get': {
		description: 'Retrieves a specific page or component by id',
		riskLevel: 'read',
	},
	'components.update': {
		description:
			"Updates a page or component. Only the kinds listed on create can be written through the public API today; changing an existing component's type to anything else is refused, and so is a stored component whose type is already unsupported.",
		riskLevel: 'write',
	},
	'fields.createBatch': {
		description:
			'Creates multiple fields in a table within a single transaction. If any field creation fails, all changes are rolled back. The same rules as the single-create endpoint apply per field: choice/multi fields accept an initial `options` array; dchoice/dmulti fields require an `options` expression; logic fields accept an optional `expression`. Every script property — `expression`, `options`, `optionName`, `optionIcon`, `optionColor`, `canRead`, `canWrite` — is compiled before the transaction, on every field in the batch: one field with an expression that does not parse returns 400 and no field in the batch is created.',
		riskLevel: 'write',
	},
	'fields.deleteBatch': {
		description:
			'Deletes multiple fields in a table within a single transaction. If any field deletion fails, all changes are rolled back.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'fields.get': {
		description:
			'Retrieves detailed information about a specific field in a table. For choice/multi fields the response includes an `options` array with stable ids. For dchoice/dmulti fields the response includes the `options` expression and any configured `optionName`, `optionIcon`, `optionColor` formulas. For function fields the response includes the `expression`. Any configured `canRead` / `canWrite` permission guards are included for every type.',
		riskLevel: 'read',
	},
	'fields.update': {
		description:
			"Change an existing field: its labels, choice options (and their order), dynamic-choice label/order expressions (options, optionName), default value, required/unique/index flags, the onUpdate trigger script, and read/write guards and roles. `options` replaces the whole option list: keep each existing option's `id`.",
		riskLevel: 'write',
	},
	'fields.updateBatch': {
		description:
			'Change several existing fields of one table in one call, with the same settings fields.update takes (each item names its field).',
		riskLevel: 'write',
	},
	'files.completeUpload': {
		description:
			'Confirms a completed direct upload and returns the file-type field value. Pass `documentId`, `documentVersionId`, and `uploadId` from the generate-upload-url step, and the `etags` S3 returned for each uploaded part. The returned object is the complete field value — pass it as-is when creating/updating a record.',
		riskLevel: 'write',
	},
	'files.createUploadUrl': {
		description:
			"Generates presigned URLs for uploading a file directly to storage — the first step of a file-type field upload. Upload the file bytes directly to the returned URL(s) (one per part), then call `.../files/complete` with the resulting ETags to finish. This never sends file bytes through this API. Up to 10,000 parts of up to 5 GiB each, so a file of up to 5 TiB, storage's own limit; use this flow for a file larger than the single-request upload takes. The URLs expire, so request them shortly before the upload.",
		riskLevel: 'write',
	},
	'files.uploadToRecord': {
		description:
			'Uploads a file and attaches it to a record in a single multipart/form-data request, with the file in the `file` form field, like the Ninox 3 files endpoint. No presigned URL or complete step is needed. The file is streamed to storage without being held in memory whole, up to about 448 GiB per file, or the storage quota if that is lower. For a larger file, up to 5 TiB, use the presigned upload (`.../files/upload-url`, then `.../files/complete`). The returned object can also be stored in a file-type field.',
		riskLevel: 'write',
	},
	'functions.create': {
		description:
			'Creates a script of global function definitions, callable from every script of the module. The code may only define functions and is compiled with the functions of the scripts before it by name. Needs schema:write plus records:write.',
		riskLevel: 'write',
	},
	'functions.delete': {
		description:
			'Deletes a global function script. Scripts after it that call its functions are not checked again. Needs records:write',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'functions.get': {
		description: 'Retrieves a global function script by name',
		riskLevel: 'read',
	},
	'functions.list': {
		description:
			"Lists the module's global function scripts, in the name order they compile in",
		riskLevel: 'read',
	},
	'functions.update': {
		description:
			'Updates or renames a global function script. The result is compiled again with the functions of the scripts before it by name. Scripts after it that call its functions are not checked again. Needs schema:write plus records:write.',
		riskLevel: 'write',
	},
	'functions.validate': {
		description:
			'Compiles a script against the live schema without installing it. Needs the schema:read grant.',
		riskLevel: 'read',
	},
	'history.feed': {
		description:
			"Retrieves the audit log oldest first: record changes, data model changes and access changes, with the actor, the state before and after, and the hash chain. Pass `page_info.next_cursor` as `cursor` to continue. A page can hold fewer than `limit` records, so continue until `page_info.next_cursor` is null. Every record is served whole, without the row and field read rules and regardless of the plan's retention window, so the chain has no gap. Each record has a `hash` and the `prevHash` of the record before it, so a consumer can check that the chain has no gap. The hash is the lowercase hex sha256 of the UTF-8 text `prevHash` (empty for the first chained record) followed directly, with no separator, by the RFC 8785 canonical JSON of the stored entry. The canonical JSON sorts object members by name as UTF-16 code units at every depth.",
		riskLevel: 'read',
	},
	'layout.applyBatch': {
		description:
			'Change form and page layout in one atomic batch: pages, views and components. Pass `expectedRevision` to refuse the write if the layout changed since. layout.getPage reads a page first; schema.undo takes a batch back.',
		riskLevel: 'write',
	},
	'layout.getPage': {
		description:
			"Read one page's layout (its components and their placement), to plan a layout.applyBatch.",
		riskLevel: 'read',
	},
	'layout.validatePage': {
		description:
			'Runs every native query of one dashboard page and reports status per component. Writes nothing. Needs the schema:read grant.',
		riskLevel: 'read',
	},
	'modules.addSampleData': {
		description:
			'Writes sample rows of several tables in one transaction. A row id names the row inside the body and a reference field holds that id. At most 25 rows per table. A refused body writes nothing. Needs the records:write grant.',
		riskLevel: 'write',
	},
	'modules.applyDefinition': {
		description:
			'Apply a module definition (the format modules.getDefinition gives) onto an app: matched objects are updated, the rest created; nothing is deleted. Applying the same definition twice changes nothing the second time.',
		riskLevel: 'write',
	},
	'modules.create': {
		description: 'Creates a new module in a workspace',
		riskLevel: 'write',
	},
	'modules.delete': {
		description: 'Deletes a module in a workspace',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'modules.draftDefinition': {
		description:
			'Answers the module definition a schema batch would leave, in the format of the definition GET, without writing anything: the batch runs on a copy of the workspace through the same checks and object creation. An app that does not exist yet is drafted as new. Ids are those of the copy. Needs the schema:edit grant.',
		riskLevel: 'read',
	},
	'modules.getDefinition': {
		description:
			'Read a whole app (module) as one definition: tables, fields, views, reports, pages, components and scripts. modules.applyDefinition takes the same format.',
		riskLevel: 'read',
	},
	'modules.update': {
		description: 'Updates an existing module in a workspace',
		riskLevel: 'write',
	},
	'modules.updateLabels': {
		description:
			'Updates labels across a module, its tables, their fields, and choice/multi option labels in a single transaction. Labels are replaced wholesale per object, same as the single-field PATCH — send every locale you want kept, not just the one changing. Every option id in an `options` entry must already exist on that field; an unknown id rejects the whole request. Writes against a synced field are rejected.',
		riskLevel: 'write',
	},
	'objects.browse': {
		description:
			'Find objects in the workspace (apps, tables, fields, views, reports, pages, components, scripts) by kind, app or part of the name, with their ids.',
		riskLevel: 'read',
	},
	'objects.get': {
		description:
			'Read one object (app, table, field, view, report, page, component or script) by kind and id, with its parent chain and children.',
		riskLevel: 'read',
	},
	'records.importCsv': {
		description:
			'Import records from a CSV file into an existing table. The endpoint accepts multipart/form-data with: - A CSV file (max 50 MB) - Optional parsing and import options **Auto-mapping**: By default, CSV columns are automatically mapped to table fields by matching column header names to field names (case-insensitive). **Import Modes**: - `append`: Always create new records (default) - `update`: Only update existing records (requires key field mappings) - `upsert`: Update existing records or create new ones (requires key field mappings) **Field Mappings**: Optionally provide explicit mappings to control which CSV columns map to which table fields, and which fields are used as keys for update/upsert operations. **Choice and multi fields**: A cell for a `choice` field holds the option id or an option label, and it is stored as the option id.',
		riskLevel: 'write',
	},
	'reports.create': {
		description:
			"Creates a report (print layout) for a table. Omit `objects` to auto-generate a layout from the table's current fields, matching the report designer's automatic layout option. Send an **array** instead to create, update and remove several reports in one call, like the Ninox 3 reports endpoint: an entry with no `id` is created, one with an `id` is updated, and one with `_deleted: true` is removed. The array form answers 200 with `{createdAndUpdated, removed}`; a single object answers 201 with the report, as before. Entries are applied in order and are not one transaction, so a failure part-way leaves the earlier entries applied.",
		riskLevel: 'write',
	},
	'reports.delete': {
		description:
			'Deletes a report. A dynamic layout’s uploaded template is released with it and removed from storage; no other layout that shares the file is affected.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reports.deleteTemplate': {
		description:
			'Removes a report’s template, like the Ninox 3 report files endpoint. The report becomes a default layout again, since a dynamic one with no template can’t print. Accepts either the `carbone-{reportId}.{ext}` name or the name the file was uploaded under.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'reports.downloadTemplate': {
		description:
			"Download a dynamic report's template file (the print layout's .docx/.xlsx/.html template).",
		riskLevel: 'read',
	},
	'reports.get': {
		description: 'Retrieves a specific report by id',
		riskLevel: 'read',
	},
	'reports.list': {
		description: 'Retrieves all reports for a table',
		riskLevel: 'read',
	},
	'reports.listTemplates': {
		description:
			'Lists a report’s template files. A layout holds one template, so this is an empty array for a default layout and a single entry for a dynamic one.',
		riskLevel: 'read',
	},
	'reports.print': {
		description:
			'Render a report (print layout) for a record, or one merged run across several, as a PDF. Answers the file name, type and a presigned download URL.',
		riskLevel: 'read',
	},
	'reports.update': {
		description:
			'Replaces the keys the body names and leaves the rest of the report as it is. A dynamic layout’s print defaults go in `output`; its template is set by uploading one to `/reports/{reportId}/files`, not here.',
		riskLevel: 'write',
	},
	'reports.uploadTemplate': {
		description:
			"Upload or replace a dynamic report's template file (the print layout).",
		riskLevel: 'write',
	},
	'roles.ensure': {
		description:
			'Makes each named role exist in the workspace. A role that exists, built-in or custom, is reused. A new role is custom and scoped to this workspace. The key owner must be a workspace admin. Needs the schema:manage-roles grant, which schema:manage-permissions implies.',
		riskLevel: 'write',
	},
	'roles.list': {
		description:
			'Lists the roles of the workspace, id and name. Needs the schema:read grant.',
		riskLevel: 'read',
	},
	'runs.cancel': {
		description:
			'Cancels a script run. A queued or paused run ends at once, a running one stops at its next checkpoint and then releases the tables it locked. Requires the records:write grant, and the same visibility as GET /workspace/{workspaceId}/runs/{runId}. A run that already ended is answered as it is.',
		riskLevel: 'write',
	},
	'runs.get': {
		description:
			'A script run, with its result once it succeeded or its error once it failed or paused, where it came from and the settings it ran with. Requires the records:write grant. Only the API key that started the run can read it, whatever its grants. A run the key may not read answers 404 like one that does not exist.',
		riskLevel: 'read',
	},
	'runs.list': {
		description:
			'Script runs, newest first, filtered by status, what started them, who started them and when. Page with `before` set to `page_info.next_before`. Requires the records:write grant. A key sees only the runs it started.',
		riskLevel: 'read',
	},
	'runs.listEvents': {
		description:
			'The timeline of a run, oldest first: ids, counts and durations only. Requires the records:write grant, and the same visibility as GET /workspace/{workspaceId}/runs/{runId}.',
		riskLevel: 'read',
	},
	'schema.applyBatch': {
		description:
			"Create, change or remove apps, tables and fields in one atomic batch, the way Ninox's own agent does. Pass `expectedRevision` to refuse the write if the schema changed since; the answer carries a historyEntryId that schema.undo takes back.",
		riskLevel: 'destructive',
	},
	'schema.changes': {
		description:
			"Retrieves the log of changes to modules, tables, and fields since a given timestamp, for incremental sync. One entry per recorded change, oldest first, so an object edited three times in the window appears three times. Pass the response's `meta.asOf` as `since` on the next poll to avoid gaps or duplicates. When paging through one poll with `limit`/`offset`, also pass the first page's `meta.asOf` back as `asOf` on every subsequent page of that same poll. Changes older than `meta.retentionCutoff` are no longer available; fetch the full schema instead.",
		riskLevel: 'read',
	},
	'schema.get': {
		description:
			'Read the workspace schema: apps, tables, fields with their settings, and the current revision that settings.applyBatch, layout.applyBatch and schema.applyBatch take as expectedRevision.',
		riskLevel: 'read',
	},
	'schema.undo': {
		description:
			'Undo one schema, settings or layout batch by the historyEntryId its answer gave. Refused once any later schema change was made.',
		riskLevel: 'write',
	},
	'scripts.executeAsync': {
		description:
			'Start Ninox script against a record as a background run and answer the run at once; runs.get follows it. A script can change or delete records.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'settings.applyBatch': {
		description:
			"Change display settings of apps, tables, fields and pages in one atomic batch, the way Ninox's own agent does: labels, icons, visibility, flags, guard and trigger scripts, and role lists. Each item has `kind` (App, Table, Field or Page), the exact names, and the settings to change. Pass `expectedRevision` (from schema.get) to refuse the write if the schema changed since.",
		riskLevel: 'write',
	},
	'tables.update': {
		description:
			"Change a table's labels, icon, flags (hidden, history, files, global search) and its row triggers: onCreate, onUpdate and onDelete scripts, plus read/write/create/delete guards and roles.",
		riskLevel: 'write',
	},
	'views.create': {
		description:
			'Creates a view in a table. Every view type can be created, with field references by name.',
		riskLevel: 'write',
	},
	'views.delete': {
		description: 'Deletes a view',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'views.exportXlsx': {
		description:
			"Export a view's rows as an XLSX workbook, columns in the view's order.",
		riskLevel: 'read',
	},
	'views.get': {
		description: 'Retrieves a specific view by id',
		riskLevel: 'read',
	},
	'views.update': {
		description:
			'Updates a view. Nested configs (chartConfig, ganttConfig, pivot) are merged onto the stored ones, so a PATCH can send just the settings it changes.',
		riskLevel: 'write',
	},
	'webhooks.create': {
		description: 'Returns the signing secret once.',
		riskLevel: 'write',
	},
	'webhooks.delete': {
		description: 'Delete an outgoing webhook',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'webhooks.get': { description: 'Get an outgoing webhook', riskLevel: 'read' },
	'webhooks.list': { description: 'List outgoing webhooks', riskLevel: 'read' },
	'widgets.create': {
		description:
			'Creates a custom widget folder with its files, which a CustomWidget component can then show by its widgetName. The files must include a widget.json with at least a name, which the builder palette reads. The widget code can change rows as the viewing user, so this needs schema:write plus records:write.',
		riskLevel: 'write',
	},
	'widgets.delete': {
		description:
			'Deletes a custom widget folder and all its files. CustomWidget components that show it are kept and show that the widget is missing. Needs schema:write plus records:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'widgets.get': {
		description:
			'Retrieves a custom widget with the text content of each of its files',
		riskLevel: 'read',
	},
	'widgets.list': {
		description:
			"Lists the module's custom widgets in name order, with the paths of their files",
		riskLevel: 'read',
	},
	'widgets.update': {
		description:
			'Replaces or adds the given files of a custom widget, a null value removes that file, files left out stay as they are. Pages load the new files on their next load. Needs schema:write plus records:write.',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof ninoxGeneratedEndpointsNested
>;
