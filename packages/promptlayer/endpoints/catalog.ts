// Generated with endpoints/operation-types.ts from PromptLayer's OpenAPI spec:
// one entry per operation in promptlayer-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { promptlayerSchemaEntry } from './openapi-schema';
import { createPromptLayerOperation as op } from './operations';

export const promptlayerEndpointsNested = {
	folderEntities: {
		deleteMany: op('folderEntities.deleteMany'),
		list: op('folderEntities.list'),
		move: op('folderEntities.move'),
	},
	folderExternalIds: {
		attach: op('folderExternalIds.attach'),
		delete: op('folderExternalIds.delete'),
		list: op('folderExternalIds.list'),
	},
	folders: {
		create: op('folders.create'),
		resolveId: op('folders.resolveId'),
		update: op('folders.update'),
	},
	promptExternalIds: {
		attach: op('promptExternalIds.attach'),
		delete: op('promptExternalIds.delete'),
		list: op('promptExternalIds.list'),
	},
	promptLabels: {
		create: op('promptLabels.create'),
		delete: op('promptLabels.delete'),
		list: op('promptLabels.list'),
		move: op('promptLabels.move'),
	},
	prompts: {
		get: op('prompts.get'),
		getRaw: op('prompts.getRaw'),
		list: op('prompts.list'),
		listSnippetUsage: op('prompts.listSnippetUsage'),
		publish: op('prompts.publish'),
		updateVersion: op('prompts.updateVersion'),
		upsertByExternalId: op('prompts.upsertByExternalId'),
	},
	requests: {
		analyze: op('requests.analyze'),
		get: op('requests.get'),
		listSuggestions: op('requests.listSuggestions'),
		log: op('requests.log'),
		queryAnalytics: op('requests.queryAnalytics'),
		search: op('requests.search'),
		trackMetadata: op('requests.trackMetadata'),
		trackPrompt: op('requests.trackPrompt'),
		trackScore: op('requests.trackScore'),
	},
	scorecardCalculations: {
		get: op('scorecardCalculations.get'),
	},
	scorecardRows: {
		get: op('scorecardRows.get'),
		list: op('scorecardRows.list'),
	},
	scorecards: {
		cancel: op('scorecards.cancel'),
		configure: op('scorecards.configure'),
		delete: op('scorecards.delete'),
		get: op('scorecards.get'),
		migrate: op('scorecards.migrate'),
		recalculate: op('scorecards.recalculate'),
	},
	sheetCells: {
		get: op('sheetCells.get'),
		recalculate: op('sheetCells.recalculate'),
		recalculateMany: op('sheetCells.recalculateMany'),
		update: op('sheetCells.update'),
	},
	sheetColumns: {
		create: op('sheetColumns.create'),
		delete: op('sheetColumns.delete'),
		list: op('sheetColumns.list'),
		update: op('sheetColumns.update'),
	},
	sheetImports: {
		get: op('sheetImports.get'),
		importFile: op('sheetImports.importFile'),
		importRequests: op('sheetImports.importRequests'),
	},
	sheetOperations: {
		cancel: op('sheetOperations.cancel'),
		create: op('sheetOperations.create'),
		get: op('sheetOperations.get'),
		list: op('sheetOperations.list'),
	},
	sheetRows: {
		append: op('sheetRows.append'),
		list: op('sheetRows.list'),
	},
	sheetScores: {
		configure: op('sheetScores.configure'),
		get: op('sheetScores.get'),
		recalculate: op('sheetScores.recalculate'),
	},
	sheetVersions: {
		create: op('sheetVersions.create'),
		get: op('sheetVersions.get'),
		list: op('sheetVersions.list'),
		listScoreHistory: op('sheetVersions.listScoreHistory'),
	},
	sheets: {
		create: op('sheets.create'),
		delete: op('sheets.delete'),
		get: op('sheets.get'),
		list: op('sheets.list'),
		update: op('sheets.update'),
	},
	skillCollectionExternalIds: {
		attach: op('skillCollectionExternalIds.attach'),
		delete: op('skillCollectionExternalIds.delete'),
		list: op('skillCollectionExternalIds.list'),
	},
	skillCollections: {
		create: op('skillCollections.create'),
		get: op('skillCollections.get'),
		list: op('skillCollections.list'),
		saveVersion: op('skillCollections.saveVersion'),
		update: op('skillCollections.update'),
	},
	tables: {
		create: op('tables.create'),
		delete: op('tables.delete'),
		get: op('tables.get'),
		list: op('tables.list'),
		update: op('tables.update'),
	},
	toolExternalIds: {
		attach: op('toolExternalIds.attach'),
		delete: op('toolExternalIds.delete'),
		list: op('toolExternalIds.list'),
	},
	toolVariables: {
		create: op('toolVariables.create'),
		delete: op('toolVariables.delete'),
		list: op('toolVariables.list'),
		update: op('toolVariables.update'),
	},
	tools: {
		create: op('tools.create'),
		createVersion: op('tools.createVersion'),
		get: op('tools.get'),
		list: op('tools.list'),
		testExecution: op('tools.testExecution'),
	},
	traces: {
		close: op('traces.close'),
		get: op('traces.get'),
		ingestOtlp: op('traces.ingestOtlp'),
		ingestSpans: op('traces.ingestSpans'),
		queryAnalytics: op('traces.queryAnalytics'),
	},
	workflowExternalIds: {
		attach: op('workflowExternalIds.attach'),
		delete: op('workflowExternalIds.delete'),
		list: op('workflowExternalIds.list'),
	},
	workflowRuns: {
		get: op('workflowRuns.get'),
	},
	workflows: {
		create: op('workflows.create'),
		get: op('workflows.get'),
		list: op('workflows.list'),
		listLabels: op('workflows.listLabels'),
		run: op('workflows.run'),
		update: op('workflows.update'),
	},
	workspaceVariables: {
		create: op('workspaceVariables.create'),
		delete: op('workspaceVariables.delete'),
		list: op('workspaceVariables.list'),
		update: op('workspaceVariables.update'),
	},
} as const;

export const promptlayerEndpointSchemas = {
	'folderEntities.deleteMany': promptlayerSchemaEntry(
		'folderEntities.deleteMany',
	),
	'folderEntities.list': promptlayerSchemaEntry('folderEntities.list'),
	'folderEntities.move': promptlayerSchemaEntry('folderEntities.move'),
	'folderExternalIds.attach': promptlayerSchemaEntry(
		'folderExternalIds.attach',
	),
	'folderExternalIds.delete': promptlayerSchemaEntry(
		'folderExternalIds.delete',
	),
	'folderExternalIds.list': promptlayerSchemaEntry('folderExternalIds.list'),
	'folders.create': promptlayerSchemaEntry('folders.create'),
	'folders.resolveId': promptlayerSchemaEntry('folders.resolveId'),
	'folders.update': promptlayerSchemaEntry('folders.update'),
	'promptExternalIds.attach': promptlayerSchemaEntry(
		'promptExternalIds.attach',
	),
	'promptExternalIds.delete': promptlayerSchemaEntry(
		'promptExternalIds.delete',
	),
	'promptExternalIds.list': promptlayerSchemaEntry('promptExternalIds.list'),
	'promptLabels.create': promptlayerSchemaEntry('promptLabels.create'),
	'promptLabels.delete': promptlayerSchemaEntry('promptLabels.delete'),
	'promptLabels.list': promptlayerSchemaEntry('promptLabels.list'),
	'promptLabels.move': promptlayerSchemaEntry('promptLabels.move'),
	'prompts.get': promptlayerSchemaEntry('prompts.get'),
	'prompts.getRaw': promptlayerSchemaEntry('prompts.getRaw'),
	'prompts.list': promptlayerSchemaEntry('prompts.list'),
	'prompts.listSnippetUsage': promptlayerSchemaEntry(
		'prompts.listSnippetUsage',
	),
	'prompts.publish': promptlayerSchemaEntry('prompts.publish'),
	'prompts.updateVersion': promptlayerSchemaEntry('prompts.updateVersion'),
	'prompts.upsertByExternalId': promptlayerSchemaEntry(
		'prompts.upsertByExternalId',
	),
	'requests.analyze': promptlayerSchemaEntry('requests.analyze'),
	'requests.get': promptlayerSchemaEntry('requests.get'),
	'requests.listSuggestions': promptlayerSchemaEntry(
		'requests.listSuggestions',
	),
	'requests.log': promptlayerSchemaEntry('requests.log'),
	'requests.queryAnalytics': promptlayerSchemaEntry('requests.queryAnalytics'),
	'requests.search': promptlayerSchemaEntry('requests.search'),
	'requests.trackMetadata': promptlayerSchemaEntry('requests.trackMetadata'),
	'requests.trackPrompt': promptlayerSchemaEntry('requests.trackPrompt'),
	'requests.trackScore': promptlayerSchemaEntry('requests.trackScore'),
	'scorecardCalculations.get': promptlayerSchemaEntry(
		'scorecardCalculations.get',
	),
	'scorecardRows.get': promptlayerSchemaEntry('scorecardRows.get'),
	'scorecardRows.list': promptlayerSchemaEntry('scorecardRows.list'),
	'scorecards.cancel': promptlayerSchemaEntry('scorecards.cancel'),
	'scorecards.configure': promptlayerSchemaEntry('scorecards.configure'),
	'scorecards.delete': promptlayerSchemaEntry('scorecards.delete'),
	'scorecards.get': promptlayerSchemaEntry('scorecards.get'),
	'scorecards.migrate': promptlayerSchemaEntry('scorecards.migrate'),
	'scorecards.recalculate': promptlayerSchemaEntry('scorecards.recalculate'),
	'sheetCells.get': promptlayerSchemaEntry('sheetCells.get'),
	'sheetCells.recalculate': promptlayerSchemaEntry('sheetCells.recalculate'),
	'sheetCells.recalculateMany': promptlayerSchemaEntry(
		'sheetCells.recalculateMany',
	),
	'sheetCells.update': promptlayerSchemaEntry('sheetCells.update'),
	'sheetColumns.create': promptlayerSchemaEntry('sheetColumns.create'),
	'sheetColumns.delete': promptlayerSchemaEntry('sheetColumns.delete'),
	'sheetColumns.list': promptlayerSchemaEntry('sheetColumns.list'),
	'sheetColumns.update': promptlayerSchemaEntry('sheetColumns.update'),
	'sheetImports.get': promptlayerSchemaEntry('sheetImports.get'),
	'sheetImports.importFile': promptlayerSchemaEntry('sheetImports.importFile'),
	'sheetImports.importRequests': promptlayerSchemaEntry(
		'sheetImports.importRequests',
	),
	'sheetOperations.cancel': promptlayerSchemaEntry('sheetOperations.cancel'),
	'sheetOperations.create': promptlayerSchemaEntry('sheetOperations.create'),
	'sheetOperations.get': promptlayerSchemaEntry('sheetOperations.get'),
	'sheetOperations.list': promptlayerSchemaEntry('sheetOperations.list'),
	'sheetRows.append': promptlayerSchemaEntry('sheetRows.append'),
	'sheetRows.list': promptlayerSchemaEntry('sheetRows.list'),
	'sheetScores.configure': promptlayerSchemaEntry('sheetScores.configure'),
	'sheetScores.get': promptlayerSchemaEntry('sheetScores.get'),
	'sheetScores.recalculate': promptlayerSchemaEntry('sheetScores.recalculate'),
	'sheetVersions.create': promptlayerSchemaEntry('sheetVersions.create'),
	'sheetVersions.get': promptlayerSchemaEntry('sheetVersions.get'),
	'sheetVersions.list': promptlayerSchemaEntry('sheetVersions.list'),
	'sheetVersions.listScoreHistory': promptlayerSchemaEntry(
		'sheetVersions.listScoreHistory',
	),
	'sheets.create': promptlayerSchemaEntry('sheets.create'),
	'sheets.delete': promptlayerSchemaEntry('sheets.delete'),
	'sheets.get': promptlayerSchemaEntry('sheets.get'),
	'sheets.list': promptlayerSchemaEntry('sheets.list'),
	'sheets.update': promptlayerSchemaEntry('sheets.update'),
	'skillCollectionExternalIds.attach': promptlayerSchemaEntry(
		'skillCollectionExternalIds.attach',
	),
	'skillCollectionExternalIds.delete': promptlayerSchemaEntry(
		'skillCollectionExternalIds.delete',
	),
	'skillCollectionExternalIds.list': promptlayerSchemaEntry(
		'skillCollectionExternalIds.list',
	),
	'skillCollections.create': promptlayerSchemaEntry('skillCollections.create'),
	'skillCollections.get': promptlayerSchemaEntry('skillCollections.get'),
	'skillCollections.list': promptlayerSchemaEntry('skillCollections.list'),
	'skillCollections.saveVersion': promptlayerSchemaEntry(
		'skillCollections.saveVersion',
	),
	'skillCollections.update': promptlayerSchemaEntry('skillCollections.update'),
	'tables.create': promptlayerSchemaEntry('tables.create'),
	'tables.delete': promptlayerSchemaEntry('tables.delete'),
	'tables.get': promptlayerSchemaEntry('tables.get'),
	'tables.list': promptlayerSchemaEntry('tables.list'),
	'tables.update': promptlayerSchemaEntry('tables.update'),
	'toolExternalIds.attach': promptlayerSchemaEntry('toolExternalIds.attach'),
	'toolExternalIds.delete': promptlayerSchemaEntry('toolExternalIds.delete'),
	'toolExternalIds.list': promptlayerSchemaEntry('toolExternalIds.list'),
	'toolVariables.create': promptlayerSchemaEntry('toolVariables.create'),
	'toolVariables.delete': promptlayerSchemaEntry('toolVariables.delete'),
	'toolVariables.list': promptlayerSchemaEntry('toolVariables.list'),
	'toolVariables.update': promptlayerSchemaEntry('toolVariables.update'),
	'tools.create': promptlayerSchemaEntry('tools.create'),
	'tools.createVersion': promptlayerSchemaEntry('tools.createVersion'),
	'tools.get': promptlayerSchemaEntry('tools.get'),
	'tools.list': promptlayerSchemaEntry('tools.list'),
	'tools.testExecution': promptlayerSchemaEntry('tools.testExecution'),
	'traces.close': promptlayerSchemaEntry('traces.close'),
	'traces.get': promptlayerSchemaEntry('traces.get'),
	'traces.ingestOtlp': promptlayerSchemaEntry('traces.ingestOtlp'),
	'traces.ingestSpans': promptlayerSchemaEntry('traces.ingestSpans'),
	'traces.queryAnalytics': promptlayerSchemaEntry('traces.queryAnalytics'),
	'workflowExternalIds.attach': promptlayerSchemaEntry(
		'workflowExternalIds.attach',
	),
	'workflowExternalIds.delete': promptlayerSchemaEntry(
		'workflowExternalIds.delete',
	),
	'workflowExternalIds.list': promptlayerSchemaEntry(
		'workflowExternalIds.list',
	),
	'workflowRuns.get': promptlayerSchemaEntry('workflowRuns.get'),
	'workflows.create': promptlayerSchemaEntry('workflows.create'),
	'workflows.get': promptlayerSchemaEntry('workflows.get'),
	'workflows.list': promptlayerSchemaEntry('workflows.list'),
	'workflows.listLabels': promptlayerSchemaEntry('workflows.listLabels'),
	'workflows.run': promptlayerSchemaEntry('workflows.run'),
	'workflows.update': promptlayerSchemaEntry('workflows.update'),
	'workspaceVariables.create': promptlayerSchemaEntry(
		'workspaceVariables.create',
	),
	'workspaceVariables.delete': promptlayerSchemaEntry(
		'workspaceVariables.delete',
	),
	'workspaceVariables.list': promptlayerSchemaEntry('workspaceVariables.list'),
	'workspaceVariables.update': promptlayerSchemaEntry(
		'workspaceVariables.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof promptlayerEndpointsNested>;

export const promptlayerEndpointMeta = {
	'folderEntities.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Deletes one or more entities from the workspace. Supports deleting folders, prompts, snippets, workflows, datasets, evaluations, AB tests, and input variable sets. Use `cascade=true` to recursively delete all contents of a folder. Without cascade, deleting a non-empty folder returns an error. Entities are soft-deleted where applicable.',
	},
	'folderEntities.list': {
		riskLevel: 'read',
		description:
			'Lists entities within a folder or at the workspace root. Returns folders, prompts, snippets, workflows, datasets, evaluations, AB tests, and input variable sets.',
	},
	'folderEntities.move': {
		riskLevel: 'destructive',
		description:
			'Moves one or more entities into a target folder, or to the workspace root if no folder\\_id is provided. Supports moving folders, prompts, snippets, workflows, datasets, evaluations, AB tests, and input variable sets. Requires appropriate edit permissions for each entity type.',
	},
	'folderExternalIds.attach': {
		riskLevel: 'write',
		description:
			'Attach a `{source, external_id}` mapping to an existing folder.',
	},
	'folderExternalIds.delete': {
		riskLevel: 'destructive',
		description: 'Detach an external ID mapping from a folder.',
	},
	'folderExternalIds.list': {
		riskLevel: 'read',
		description: 'List all external ID mappings attached to a folder.',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Creates a new folder in the workspace. Folders can be nested within other folders by providing a parent\\_id. The folder name must be unique within its parent folder (or at the root level if no parent is specified).',
	},
	'folders.resolveId': {
		riskLevel: 'read',
		description:
			'Resolves a folder\'s ID from its dot-separated path (e.g., `"My Folder.Subfolder"`). Useful for programmatically navigating the folder hierarchy when you know the folder names but not the IDs.',
	},
	'folders.update': {
		riskLevel: 'write',
		description:
			"Renames an existing folder. The new name must be unique within the folder's parent (or at root level). The folder must belong to a workspace accessible by the authenticated user.",
	},
	'promptExternalIds.attach': {
		riskLevel: 'write',
		description:
			'Attach a `{source, external_id}` mapping to an existing prompt template.',
	},
	'promptExternalIds.delete': {
		riskLevel: 'destructive',
		description: 'Detach an external ID mapping from a prompt template.',
	},
	'promptExternalIds.list': {
		riskLevel: 'read',
		description: 'List all external ID mappings attached to a prompt template.',
	},
	'promptLabels.create': {
		riskLevel: 'destructive',
		description: 'Create a release label for a prompt template version.',
	},
	'promptLabels.delete': {
		riskLevel: 'destructive',
		description: 'Delete a prompt label from a prompt version.',
	},
	'promptLabels.list': {
		riskLevel: 'read',
		description:
			'Retrieve all the release labels assigned to a prompt template. Identifiers can be either `prompt_name` or `prompt_id`.',
	},
	'promptLabels.move': {
		riskLevel: 'destructive',
		description: 'Move a prompt label from one prompt version to another.',
	},
	'prompts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a prompt template using either the `prompt_name` or `prompt_id`. Optionally, specify `version` (version number) or `label` (release label like "prod") to retrieve a specific version. If not specified, the latest version is returned.',
	},
	'prompts.getRaw': {
		riskLevel: 'read',
		description:
			'Retrieve raw prompt template data without applying input variables. This endpoint is useful for template inspection, local caching, and GitHub sync workflows.',
	},
	'prompts.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of all prompt templates in your workspace. Results are ordered by creation date, newest first.',
	},
	'prompts.listSnippetUsage': {
		riskLevel: 'read',
		description:
			'Get all prompts that use a given snippet (prompt template). Returns a list of prompts and their version numbers that reference this snippet, as well as any release labels that reference it. The identifier can be either the prompt name or the prompt id.',
	},
	'prompts.publish': {
		riskLevel: 'destructive',
		description:
			'Publish Prompt Template allows you to programmatically create a new version of a prompt template and make it available for use in the application.',
	},
	'prompts.updateVersion': {
		riskLevel: 'destructive',
		description:
			'Partially update a prompt template by creating a new version from an existing base version. Use this endpoint to change selected prompt fields, model parameters, release labels, or version metadata without resending the full template.',
	},
	'prompts.upsertByExternalId': {
		riskLevel: 'destructive',
		description:
			'Publish a prompt template by a customer-defined external ID. If the mapping already exists, PromptLayer creates a new version on the mapped prompt template. If the mapping does not exist, PromptLayer creates or updates the prompt template from the request body and attaches the mapping.',
	},
	'requests.analyze': {
		riskLevel: 'read',
		description:
			'Get aggregated analytics for request logs using the same filter syntax as Search Request Logs (https://docs.promptlayer.com/reference/search-request-logs.md). The response contains precomputed totals, time-series buckets, latency percentiles, and model, prompt, provider, tag, and metadata breakdowns.',
	},
	'requests.get': {
		riskLevel: 'read',
		description:
			'Retrieve the full payload of a logged request by ID. The response includes a prompt blueprint, token usage, timing data, pricing, and an associated `trace_id` when tracing data is available.',
	},
	'requests.listSuggestions': {
		riskLevel: 'read',
		description:
			'Get autocomplete suggestions for request log fields. Use this endpoint to power search UIs, discover values in your logs, or scope suggestions with the same filters used by request-log search.',
	},
	'requests.log': {
		riskLevel: 'destructive',
		description:
			"Log a request made outside of PromptLayer's managed run APIs. Use this endpoint for custom providers, background jobs, or direct LLM client calls that you still want to inspect, search, score, and replay in PromptLayer.",
	},
	'requests.queryAnalytics': {
		riskLevel: 'read',
		description:
			'Run custom aggregations over your request logs. Define what to measure and how to slice it; the API returns structured data you can use however you want — feed it into a chart, run analysis on it, pipe it into a dashboard, or process it programmatically.',
	},
	'requests.search': {
		riskLevel: 'read',
		description:
			'Search logged requests using structured filters, free-text search, sorting, and pagination. This endpoint is useful for analytics, debugging, data export, and custom dashboards.',
	},
	'requests.trackMetadata': {
		riskLevel: 'write',
		description:
			'Associate metadata with an existing request log. Use this for values such as session IDs, user IDs, environment names, regions, or other searchable request context.',
	},
	'requests.trackPrompt': {
		riskLevel: 'write',
		description:
			'Associate a prompt template with an existing request log. Use this after logging a request when you want PromptLayer to connect that request back to a prompt template version or release label.',
	},
	'requests.trackScore': {
		riskLevel: 'write',
		description:
			'Track score allows you to associate a score 0-100 with each request.',
	},
	'scorecardCalculations.get': {
		riskLevel: 'read',
		description: 'Get details for a single scorecard calculation.',
	},
	'scorecardRows.get': {
		riskLevel: 'read',
		description: 'Get row-level scorecard breakdown for a single row index.',
	},
	'scorecardRows.list': {
		riskLevel: 'read',
		description: 'List row-level scorecard summaries for a calculation.',
	},
	'scorecards.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel active queued or running scorecard work for a table sheet.',
	},
	'scorecards.configure': {
		riskLevel: 'destructive',
		description: 'Create or update the active scorecard for a table sheet.',
	},
	'scorecards.delete': {
		riskLevel: 'destructive',
		description: 'Soft-delete the active scorecard for a table sheet.',
	},
	'scorecards.get': {
		riskLevel: 'read',
		description:
			'Get the active scorecard for a table sheet, including latest and display calculation metadata.',
	},
	'scorecards.migrate': {
		riskLevel: 'destructive',
		description:
			'Convert legacy sheet score configuration into scorecard criteria.',
	},
	'scorecards.recalculate': {
		riskLevel: 'destructive',
		description: 'Queue scorecard recalculation for a table sheet.',
	},
	'sheetCells.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single cell by ID. For prompt-template column cells, the response includes a `request_metrics` object with price, latency, and token usage when available. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetCells.recalculate': {
		riskLevel: 'destructive',
		description:
			'Trigger recalculation for a single cell. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetCells.recalculateMany': {
		riskLevel: 'destructive',
		description:
			'Trigger recalculation for a batch of cells identified by ID. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetCells.update': {
		riskLevel: 'destructive',
		description:
			'Edit the value of a text column cell. Only cells in `text` type columns can be edited directly; computed cells are recalculated automatically. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetColumns.create': {
		riskLevel: 'destructive',
		description:
			'Add a new column to a sheet. Non-text columns will generate cells for all existing rows. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetColumns.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a column and its cells. The operation creates a new sheet version and may mark downstream dependent cells as stale. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetColumns.list': {
		riskLevel: 'read',
		description:
			'List columns in a sheet, ordered by position rank. By default, system-managed metadata columns such as price and latency columns are excluded; pass `include_system_columns=true` to include them. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetColumns.update': {
		riskLevel: 'destructive',
		description:
			"Update a column's title, config, or dependencies. Returns `requires_recalculation: true` when the change invalidates existing cell values. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.",
	},
	'sheetImports.get': {
		riskLevel: 'read',
		description:
			'Poll the status of an asynchronous sheet import operation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetImports.importFile': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous CSV import into an existing Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetImports.importRequests': {
		riskLevel: 'destructive',
		description:
			'Start an asynchronous request-history import into an existing Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetOperations.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel an active Table sheet recalculation operation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetOperations.create': {
		riskLevel: 'destructive',
		description:
			'Queue a recalculation operation for selected columns, rows, and cell statuses. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetOperations.get': {
		riskLevel: 'read',
		description:
			'Poll a Table sheet recalculation operation by operation ID. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetOperations.list': {
		riskLevel: 'read',
		description:
			'List active recalculation operations and cell status counts for a Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetRows.append': {
		riskLevel: 'destructive',
		description:
			'Append one or more rows to a sheet. Text column values can be set immediately; non-text column cells are created with `stale` status and must be triggered via a recalculation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetRows.list': {
		riskLevel: 'read',
		description:
			'List rows in a sheet, each containing a map of column_id to cell. For prompt-template column cells, each cell can include a `request_metrics` object with price, latency, and token usage when available. Pass `include_columns=true` on the first page to receive column metadata alongside rows. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetScores.configure': {
		riskLevel: 'destructive',
		description:
			'Configure scoring for a Table sheet. This endpoint updates the configuration and returns whether recalculation is required; it does not queue score calculation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetScores.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current score payload for a Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetScores.recalculate': {
		riskLevel: 'destructive',
		description:
			'Queue recalculation for an existing Table sheet score configuration. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetVersions.create': {
		riskLevel: 'destructive',
		description:
			'Create a named Table sheet version, or restore from an existing version while creating a new version. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetVersions.get': {
		riskLevel: 'read',
		description:
			'Retrieve one Table sheet version, including its snapshot. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetVersions.list': {
		riskLevel: 'read',
		description:
			'List saved versions for a Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheetVersions.listScoreHistory': {
		riskLevel: 'read',
		description:
			'Retrieve score-history points across Table sheet versions. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheets.create': {
		riskLevel: 'destructive',
		description:
			'Create a new sheet in a table. Omit source to create a blank sheet with a default Column A scaffold (returns 201), or import data from a file (CSV or JSON, base64-encoded) or from request log history (returns 202). Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a sheet. This soft deletes the sheet and removes it from active sheet list responses. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheets.get': {
		riskLevel: 'read',
		description:
			'Get Sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheets.list': {
		riskLevel: 'read',
		description:
			'List all sheets in a table, ordered by their index. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'sheets.update': {
		riskLevel: 'write',
		description:
			'Update Sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'skillCollectionExternalIds.attach': {
		riskLevel: 'write',
		description:
			'Attach a `{source, external_id}` mapping to an existing skill collection.',
	},
	'skillCollectionExternalIds.delete': {
		riskLevel: 'destructive',
		description: 'Detach an external ID mapping from a skill collection.',
	},
	'skillCollectionExternalIds.list': {
		riskLevel: 'read',
		description:
			'List all external ID mappings attached to a skill collection.',
	},
	'skillCollections.create': {
		riskLevel: 'destructive',
		description: 'Create a new skill collection from JSON file entries.',
	},
	'skillCollections.get': {
		riskLevel: 'read',
		description:
			'Fetch a skill collection by UUID, collection name, or root path.',
	},
	'skillCollections.list': {
		riskLevel: 'read',
		description:
			'Retrieve all non-deleted skill collections available in the authenticated workspace.',
	},
	'skillCollections.saveVersion': {
		riskLevel: 'destructive',
		description: 'Create a new saved version of a skill collection.',
	},
	'skillCollections.update': {
		riskLevel: 'destructive',
		description: 'Rename an existing skill collection by identifier.',
	},
	'tables.create': {
		riskLevel: 'write',
		description:
			'Create a new Table. By default, an empty Sheet 1 with a Column A text column and one empty row is created. Pass create_default_sheet: false to create a table without a default sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'tables.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Table. This soft deletes the table and removes it from active list responses. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'tables.get': {
		riskLevel: 'read',
		description:
			'Get Table. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'tables.list': {
		riskLevel: 'read',
		description:
			'List Tables in the workspace. Supports cursor-based pagination and optional filtering by folder or prompt column. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'tables.update': {
		riskLevel: 'write',
		description:
			'Update Table. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace.',
	},
	'toolExternalIds.attach': {
		riskLevel: 'write',
		description:
			'Attach a `{source, external_id}` mapping to an existing tool registry entry.',
	},
	'toolExternalIds.delete': {
		riskLevel: 'destructive',
		description: 'Detach an external ID mapping from a tool registry entry.',
	},
	'toolExternalIds.list': {
		riskLevel: 'read',
		description:
			'List all external ID mappings attached to a tool registry entry.',
	},
	'toolVariables.create': {
		riskLevel: 'destructive',
		description:
			'Create a tool-scoped environment variable. Tool-level variables take precedence over workspace-level variables with the same key when the tool executes.',
	},
	'toolVariables.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a tool-scoped environment variable.',
	},
	'toolVariables.list': {
		riskLevel: 'read',
		description:
			'List all environment variables scoped to a specific tool. Tool-level variables override workspace-level variables with the same key at execution time.',
	},
	'toolVariables.update': {
		riskLevel: 'destructive',
		description:
			'Update the value of a tool-scoped environment variable. The new value must be non-empty.',
	},
	'tools.create': {
		riskLevel: 'write',
		description:
			'Create a new tool in the Tool Registry with an initial version. The tool definition should be in OpenAI function-calling format.',
	},
	'tools.createVersion': {
		riskLevel: 'destructive',
		description:
			'Create a new immutable version of an existing tool. Use this to update the schema or to attach an auto-execution (https://docs.promptlayer.com/features/tool-registry/auto-execution.md) body.',
	},
	'tools.get': {
		riskLevel: 'read',
		description:
			'Retrieve a tool from the Tool Registry by ID or name. Optionally resolve a specific version using the `label` or `version` query parameter. If neither is specified, the latest version is returned.',
	},
	'tools.list': {
		riskLevel: 'read',
		description:
			'List all tools in the Tool Registry for the workspace. Returns tool names, IDs, and metadata ordered by most recently updated.',
	},
	'tools.testExecution': {
		riskLevel: 'destructive',
		description:
			"Run a tool's execution body (https://docs.promptlayer.com/features/tool-registry/auto-execution.md) in the sandbox against test inputs. This is what the editor's Test Run button calls behind the scenes; useful for verifying a body works as expected before promoting the version.",
	},
	'traces.close': {
		riskLevel: 'destructive',
		description:
			'Marks a trace as closed, preventing any further span ingestion for that trace. Once closed, subsequent calls to `/spans-bulk` or `/v1/traces` that include spans for this trace will have those spans rejected.',
	},
	'traces.get': {
		riskLevel: 'read',
		description:
			'Retrieve all spans for a trace ID. Each span includes its metadata and, when the span generated a request log, the associated `request_log_id`.',
	},
	'traces.ingestOtlp': {
		riskLevel: 'destructive',
		description:
			"Ingest OpenTelemetry traces through PromptLayer's OTLP/HTTP endpoint.",
	},
	'traces.ingestSpans': {
		riskLevel: 'destructive',
		description:
			'Create multiple observability spans in one request, optionally creating a request log alongside each span. Use this endpoint when ingesting telemetry data that is not already sent through OTLP.',
	},
	'traces.queryAnalytics': {
		riskLevel: 'read',
		description:
			'Run custom aggregations over your traces. Same chart engine as Request Analytics — Custom Queries (https://docs.promptlayer.com/reference/request-analytics-custom-analytics.md), but each query aggregates at one of two levels:.',
	},
	'workflowExternalIds.attach': {
		riskLevel: 'write',
		description:
			'Attach a `{source, external_id}` mapping to an existing workflow.',
	},
	'workflowExternalIds.delete': {
		riskLevel: 'destructive',
		description: 'Detach an external ID mapping from a workflow.',
	},
	'workflowExternalIds.list': {
		riskLevel: 'read',
		description: 'List all external ID mappings attached to a workflow.',
	},
	'workflowRuns.get': {
		riskLevel: 'read',
		description:
			'Retrieve the execution results of a specific Workflow version. You can include all output nodes by setting the `return_all_outputs` query parameter to `true`.',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description:
			'Create a new Workflow or create a new version of an existing Workflow programmatically. Use this endpoint when you want to define the full workflow graph, including nodes, edges, input variables, folder placement, release labels, and external IDs.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Retrieve a workflow by ID or name, including full node configuration, edges, and version details. By default, the latest version is returned.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'Get a list of all workflows in the system.',
	},
	'workflows.listLabels': {
		riskLevel: 'read',
		description:
			'List all release labels for a workflow. Returns each label with its name, ID, and the version it points to.',
	},
	'workflows.run': {
		riskLevel: 'destructive',
		description:
			'Initiate an execution of a Workflow by name. You can run the latest version, choose a version by label or version number, pass input variables and metadata, and optionally receive results asynchronously with a callback URL.',
	},
	'workflows.update': {
		riskLevel: 'destructive',
		description:
			'Partially update a Workflow by creating a new version from an existing base version. Use this endpoint when you want to change only selected nodes or version metadata without resending the complete workflow graph.',
	},
	'workspaceVariables.create': {
		riskLevel: 'destructive',
		description:
			'Create a workspace-scoped environment variable. The key must be a valid identifier (`^[A-Za-z_][A-Za-z0-9_]*$`). The value may be empty to create a placeholder that the user fills in later via the Settings UI.',
	},
	'workspaceVariables.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a workspace-scoped environment variable.',
	},
	'workspaceVariables.list': {
		riskLevel: 'read',
		description:
			'List all environment variables in the workspace scope. Values are not returned — only the key, a 4-character suffix for display, and an `is_empty` flag.',
	},
	'workspaceVariables.update': {
		riskLevel: 'destructive',
		description:
			'Update the value of a workspace-scoped environment variable. The new value must be non-empty.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof promptlayerEndpointsNested
>;
