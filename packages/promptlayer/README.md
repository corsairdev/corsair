# @corsair-dev/promptlayer

Manage PromptLayer prompts, release labels, workflows, tools, skill collections and tables, and query request logs and traces.

## Install

```bash
pnpm add @corsair-dev/promptlayer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `folderEntities.deleteMany` | `promptlayer.api.folderEntities.deleteMany` | `destructive` | Deletes one or more entities from the workspace. Supports deleting folders, prompts, snippets, workflows, datasets, evaluations, AB tests, and input variable sets. Use `cascade=true` to recursively delete all contents of a folder. Without cascade, deleting a non-empty folder returns an error. Entities are soft-deleted where applicable. |
| `folderEntities.list` | `promptlayer.api.folderEntities.list` | `read` | Lists entities within a folder or at the workspace root. Returns folders, prompts, snippets, workflows, datasets, evaluations, AB tests, and input variable sets. |
| `folderEntities.move` | `promptlayer.api.folderEntities.move` | `destructive` | Moves one or more entities into a target folder, or to the workspace root if no folder\\_id is provided. Supports moving folders, prompts, snippets, workflows, datasets, evaluations, AB tests, and input variable sets. Requires appropriate edit permissions for each entity type. |
| `folderExternalIds.attach` | `promptlayer.api.folderExternalIds.attach` | `write` | Attach a `{source, external_id}` mapping to an existing folder. |
| `folderExternalIds.delete` | `promptlayer.api.folderExternalIds.delete` | `destructive` | Detach an external ID mapping from a folder. |
| `folderExternalIds.list` | `promptlayer.api.folderExternalIds.list` | `read` | List all external ID mappings attached to a folder. |
| `folders.create` | `promptlayer.api.folders.create` | `write` | Creates a new folder in the workspace. Folders can be nested within other folders by providing a parent\\_id. The folder name must be unique within its parent folder (or at the root level if no parent is specified). |
| `folders.resolveId` | `promptlayer.api.folders.resolveId` | `read` | Resolves a folder's ID from its dot-separated path (e.g., `"My Folder.Subfolder"`). Useful for programmatically navigating the folder hierarchy when you know the folder names but not the IDs. |
| `folders.update` | `promptlayer.api.folders.update` | `write` | Renames an existing folder. The new name must be unique within the folder's parent (or at root level). The folder must belong to a workspace accessible by the authenticated user. |
| `promptExternalIds.attach` | `promptlayer.api.promptExternalIds.attach` | `write` | Attach a `{source, external_id}` mapping to an existing prompt template. |
| `promptExternalIds.delete` | `promptlayer.api.promptExternalIds.delete` | `destructive` | Detach an external ID mapping from a prompt template. |
| `promptExternalIds.list` | `promptlayer.api.promptExternalIds.list` | `read` | List all external ID mappings attached to a prompt template. |
| `promptLabels.create` | `promptlayer.api.promptLabels.create` | `destructive` | Create a release label for a prompt template version. |
| `promptLabels.delete` | `promptlayer.api.promptLabels.delete` | `destructive` | Delete a prompt label from a prompt version. |
| `promptLabels.list` | `promptlayer.api.promptLabels.list` | `read` | Retrieve all the release labels assigned to a prompt template. Identifiers can be either `prompt_name` or `prompt_id`. |
| `promptLabels.move` | `promptlayer.api.promptLabels.move` | `destructive` | Move a prompt label from one prompt version to another. |
| `prompts.get` | `promptlayer.api.prompts.get` | `read` | Retrieve a prompt template using either the `prompt_name` or `prompt_id`. Optionally, specify `version` (version number) or `label` (release label like "prod") to retrieve a specific version. If not specified, the latest version is returned. |
| `prompts.getRaw` | `promptlayer.api.prompts.getRaw` | `read` | Retrieve raw prompt template data without applying input variables. This endpoint is useful for template inspection, local caching, and GitHub sync workflows. |
| `prompts.list` | `promptlayer.api.prompts.list` | `read` | Get a paginated list of all prompt templates in your workspace. Results are ordered by creation date, newest first. |
| `prompts.listSnippetUsage` | `promptlayer.api.prompts.listSnippetUsage` | `read` | Get all prompts that use a given snippet (prompt template). Returns a list of prompts and their version numbers that reference this snippet, as well as any release labels that reference it. The identifier can be either the prompt name or the prompt id. |
| `prompts.publish` | `promptlayer.api.prompts.publish` | `destructive` | Publish Prompt Template allows you to programmatically create a new version of a prompt template and make it available for use in the application. |
| `prompts.updateVersion` | `promptlayer.api.prompts.updateVersion` | `destructive` | Partially update a prompt template by creating a new version from an existing base version. Use this endpoint to change selected prompt fields, model parameters, release labels, or version metadata without resending the full template. |
| `prompts.upsertByExternalId` | `promptlayer.api.prompts.upsertByExternalId` | `destructive` | Publish a prompt template by a customer-defined external ID. If the mapping already exists, PromptLayer creates a new version on the mapped prompt template. If the mapping does not exist, PromptLayer creates or updates the prompt template from the request body and attaches the mapping. |
| `requests.analyze` | `promptlayer.api.requests.analyze` | `read` | Get aggregated analytics for request logs using the same filter syntax as Search Request Logs (https://docs.promptlayer.com/reference/search-request-logs.md). The response contains precomputed totals, time-series buckets, latency percentiles, and model, prompt, provider, tag, and metadata breakdowns. |
| `requests.get` | `promptlayer.api.requests.get` | `read` | Retrieve the full payload of a logged request by ID. The response includes a prompt blueprint, token usage, timing data, pricing, and an associated `trace_id` when tracing data is available. |
| `requests.listSuggestions` | `promptlayer.api.requests.listSuggestions` | `read` | Get autocomplete suggestions for request log fields. Use this endpoint to power search UIs, discover values in your logs, or scope suggestions with the same filters used by request-log search. |
| `requests.log` | `promptlayer.api.requests.log` | `destructive` | Log a request made outside of PromptLayer's managed run APIs. Use this endpoint for custom providers, background jobs, or direct LLM client calls that you still want to inspect, search, score, and replay in PromptLayer. |
| `requests.queryAnalytics` | `promptlayer.api.requests.queryAnalytics` | `read` | Run custom aggregations over your request logs. Define what to measure and how to slice it; the API returns structured data you can use however you want — feed it into a chart, run analysis on it, pipe it into a dashboard, or process it programmatically. |
| `requests.search` | `promptlayer.api.requests.search` | `read` | Search logged requests using structured filters, free-text search, sorting, and pagination. This endpoint is useful for analytics, debugging, data export, and custom dashboards. |
| `requests.trackMetadata` | `promptlayer.api.requests.trackMetadata` | `write` | Associate metadata with an existing request log. Use this for values such as session IDs, user IDs, environment names, regions, or other searchable request context. |
| `requests.trackPrompt` | `promptlayer.api.requests.trackPrompt` | `write` | Associate a prompt template with an existing request log. Use this after logging a request when you want PromptLayer to connect that request back to a prompt template version or release label. |
| `requests.trackScore` | `promptlayer.api.requests.trackScore` | `write` | Track score allows you to associate a score 0-100 with each request. |
| `scorecardCalculations.get` | `promptlayer.api.scorecardCalculations.get` | `read` | Get details for a single scorecard calculation. |
| `scorecardRows.get` | `promptlayer.api.scorecardRows.get` | `read` | Get row-level scorecard breakdown for a single row index. |
| `scorecardRows.list` | `promptlayer.api.scorecardRows.list` | `read` | List row-level scorecard summaries for a calculation. |
| `scorecards.cancel` | `promptlayer.api.scorecards.cancel` | `destructive` | Cancel active queued or running scorecard work for a table sheet. |
| `scorecards.configure` | `promptlayer.api.scorecards.configure` | `destructive` | Create or update the active scorecard for a table sheet. |
| `scorecards.delete` | `promptlayer.api.scorecards.delete` | `destructive` | Soft-delete the active scorecard for a table sheet. |
| `scorecards.get` | `promptlayer.api.scorecards.get` | `read` | Get the active scorecard for a table sheet, including latest and display calculation metadata. |
| `scorecards.migrate` | `promptlayer.api.scorecards.migrate` | `destructive` | Convert legacy sheet score configuration into scorecard criteria. |
| `scorecards.recalculate` | `promptlayer.api.scorecards.recalculate` | `destructive` | Queue scorecard recalculation for a table sheet. |
| `sheetCells.get` | `promptlayer.api.sheetCells.get` | `read` | Retrieve a single cell by ID. For prompt-template column cells, the response includes a `request_metrics` object with price, latency, and token usage when available. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetCells.recalculate` | `promptlayer.api.sheetCells.recalculate` | `destructive` | Trigger recalculation for a single cell. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetCells.recalculateMany` | `promptlayer.api.sheetCells.recalculateMany` | `destructive` | Trigger recalculation for a batch of cells identified by ID. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetCells.update` | `promptlayer.api.sheetCells.update` | `destructive` | Edit the value of a text column cell. Only cells in `text` type columns can be edited directly; computed cells are recalculated automatically. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetColumns.create` | `promptlayer.api.sheetColumns.create` | `destructive` | Add a new column to a sheet. Non-text columns will generate cells for all existing rows. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetColumns.delete` | `promptlayer.api.sheetColumns.delete` | `destructive` | Delete a column and its cells. The operation creates a new sheet version and may mark downstream dependent cells as stale. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetColumns.list` | `promptlayer.api.sheetColumns.list` | `read` | List columns in a sheet, ordered by position rank. By default, system-managed metadata columns such as price and latency columns are excluded; pass `include_system_columns=true` to include them. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetColumns.update` | `promptlayer.api.sheetColumns.update` | `destructive` | Update a column's title, config, or dependencies. Returns `requires_recalculation: true` when the change invalidates existing cell values. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetImports.get` | `promptlayer.api.sheetImports.get` | `read` | Poll the status of an asynchronous sheet import operation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetImports.importFile` | `promptlayer.api.sheetImports.importFile` | `destructive` | Start an asynchronous CSV import into an existing Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetImports.importRequests` | `promptlayer.api.sheetImports.importRequests` | `destructive` | Start an asynchronous request-history import into an existing Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetOperations.cancel` | `promptlayer.api.sheetOperations.cancel` | `destructive` | Cancel an active Table sheet recalculation operation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetOperations.create` | `promptlayer.api.sheetOperations.create` | `destructive` | Queue a recalculation operation for selected columns, rows, and cell statuses. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetOperations.get` | `promptlayer.api.sheetOperations.get` | `read` | Poll a Table sheet recalculation operation by operation ID. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetOperations.list` | `promptlayer.api.sheetOperations.list` | `read` | List active recalculation operations and cell status counts for a Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetRows.append` | `promptlayer.api.sheetRows.append` | `destructive` | Append one or more rows to a sheet. Text column values can be set immediately; non-text column cells are created with `stale` status and must be triggered via a recalculation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetRows.list` | `promptlayer.api.sheetRows.list` | `read` | List rows in a sheet, each containing a map of column_id to cell. For prompt-template column cells, each cell can include a `request_metrics` object with price, latency, and token usage when available. Pass `include_columns=true` on the first page to receive column metadata alongside rows. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheets.create` | `promptlayer.api.sheets.create` | `destructive` | Create a new sheet in a table. Omit source to create a blank sheet with a default Column A scaffold (returns 201), or import data from a file (CSV or JSON, base64-encoded) or from request log history (returns 202). Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheets.delete` | `promptlayer.api.sheets.delete` | `destructive` | Delete a sheet. This soft deletes the sheet and removes it from active sheet list responses. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheets.get` | `promptlayer.api.sheets.get` | `read` | Get Sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheets.list` | `promptlayer.api.sheets.list` | `read` | List all sheets in a table, ordered by their index. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheets.update` | `promptlayer.api.sheets.update` | `write` | Update Sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetScores.configure` | `promptlayer.api.sheetScores.configure` | `destructive` | Configure scoring for a Table sheet. This endpoint updates the configuration and returns whether recalculation is required; it does not queue score calculation. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetScores.get` | `promptlayer.api.sheetScores.get` | `read` | Retrieve the current score payload for a Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetScores.recalculate` | `promptlayer.api.sheetScores.recalculate` | `destructive` | Queue recalculation for an existing Table sheet score configuration. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetVersions.create` | `promptlayer.api.sheetVersions.create` | `destructive` | Create a named Table sheet version, or restore from an existing version while creating a new version. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetVersions.get` | `promptlayer.api.sheetVersions.get` | `read` | Retrieve one Table sheet version, including its snapshot. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetVersions.list` | `promptlayer.api.sheetVersions.list` | `read` | List saved versions for a Table sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `sheetVersions.listScoreHistory` | `promptlayer.api.sheetVersions.listScoreHistory` | `read` | Retrieve score-history points across Table sheet versions. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `skillCollectionExternalIds.attach` | `promptlayer.api.skillCollectionExternalIds.attach` | `write` | Attach a `{source, external_id}` mapping to an existing skill collection. |
| `skillCollectionExternalIds.delete` | `promptlayer.api.skillCollectionExternalIds.delete` | `destructive` | Detach an external ID mapping from a skill collection. |
| `skillCollectionExternalIds.list` | `promptlayer.api.skillCollectionExternalIds.list` | `read` | List all external ID mappings attached to a skill collection. |
| `skillCollections.create` | `promptlayer.api.skillCollections.create` | `destructive` | Create a new skill collection from JSON file entries. |
| `skillCollections.get` | `promptlayer.api.skillCollections.get` | `read` | Fetch a skill collection by UUID, collection name, or root path. |
| `skillCollections.list` | `promptlayer.api.skillCollections.list` | `read` | Retrieve all non-deleted skill collections available in the authenticated workspace. |
| `skillCollections.saveVersion` | `promptlayer.api.skillCollections.saveVersion` | `destructive` | Create a new saved version of a skill collection. |
| `skillCollections.update` | `promptlayer.api.skillCollections.update` | `destructive` | Rename an existing skill collection by identifier. |
| `tables.create` | `promptlayer.api.tables.create` | `write` | Create a new Table. By default, an empty Sheet 1 with a Column A text column and one empty row is created. Pass create_default_sheet: false to create a table without a default sheet. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `tables.delete` | `promptlayer.api.tables.delete` | `destructive` | Delete a Table. This soft deletes the table and removes it from active list responses. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `tables.get` | `promptlayer.api.tables.get` | `read` | Get Table. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `tables.list` | `promptlayer.api.tables.list` | `read` | List Tables in the workspace. Supports cursor-based pagination and optional filtering by folder or prompt column. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `tables.update` | `promptlayer.api.tables.update` | `write` | Update Table. Requests are scoped to the workspace associated with the API key; table, sheet, column, cell, operation, and version IDs must belong to that workspace. |
| `toolExternalIds.attach` | `promptlayer.api.toolExternalIds.attach` | `write` | Attach a `{source, external_id}` mapping to an existing tool registry entry. |
| `toolExternalIds.delete` | `promptlayer.api.toolExternalIds.delete` | `destructive` | Detach an external ID mapping from a tool registry entry. |
| `toolExternalIds.list` | `promptlayer.api.toolExternalIds.list` | `read` | List all external ID mappings attached to a tool registry entry. |
| `tools.create` | `promptlayer.api.tools.create` | `write` | Create a new tool in the Tool Registry with an initial version. The tool definition should be in OpenAI function-calling format. |
| `tools.createVersion` | `promptlayer.api.tools.createVersion` | `destructive` | Create a new immutable version of an existing tool. Use this to update the schema or to attach an auto-execution (https://docs.promptlayer.com/features/tool-registry/auto-execution.md) body. |
| `tools.get` | `promptlayer.api.tools.get` | `read` | Retrieve a tool from the Tool Registry by ID or name. Optionally resolve a specific version using the `label` or `version` query parameter. If neither is specified, the latest version is returned. |
| `tools.list` | `promptlayer.api.tools.list` | `read` | List all tools in the Tool Registry for the workspace. Returns tool names, IDs, and metadata ordered by most recently updated. |
| `tools.testExecution` | `promptlayer.api.tools.testExecution` | `destructive` | Run a tool's execution body (https://docs.promptlayer.com/features/tool-registry/auto-execution.md) in the sandbox against test inputs. This is what the editor's Test Run button calls behind the scenes; useful for verifying a body works as expected before promoting the version. |
| `toolVariables.create` | `promptlayer.api.toolVariables.create` | `destructive` | Create a tool-scoped environment variable. Tool-level variables take precedence over workspace-level variables with the same key when the tool executes. |
| `toolVariables.delete` | `promptlayer.api.toolVariables.delete` | `destructive` | Permanently delete a tool-scoped environment variable. |
| `toolVariables.list` | `promptlayer.api.toolVariables.list` | `read` | List all environment variables scoped to a specific tool. Tool-level variables override workspace-level variables with the same key at execution time. |
| `toolVariables.update` | `promptlayer.api.toolVariables.update` | `destructive` | Update the value of a tool-scoped environment variable. The new value must be non-empty. |
| `traces.close` | `promptlayer.api.traces.close` | `destructive` | Marks a trace as closed, preventing any further span ingestion for that trace. Once closed, subsequent calls to `/spans-bulk` or `/v1/traces` that include spans for this trace will have those spans rejected. |
| `traces.get` | `promptlayer.api.traces.get` | `read` | Retrieve all spans for a trace ID. Each span includes its metadata and, when the span generated a request log, the associated `request_log_id`. |
| `traces.ingestOtlp` | `promptlayer.api.traces.ingestOtlp` | `destructive` | Ingest OpenTelemetry traces through PromptLayer's OTLP/HTTP endpoint. |
| `traces.ingestSpans` | `promptlayer.api.traces.ingestSpans` | `destructive` | Create multiple observability spans in one request, optionally creating a request log alongside each span. Use this endpoint when ingesting telemetry data that is not already sent through OTLP. |
| `traces.queryAnalytics` | `promptlayer.api.traces.queryAnalytics` | `read` | Run custom aggregations over your traces. Same chart engine as Request Analytics — Custom Queries (https://docs.promptlayer.com/reference/request-analytics-custom-analytics.md), but each query aggregates at one of two levels:. |
| `workflowExternalIds.attach` | `promptlayer.api.workflowExternalIds.attach` | `write` | Attach a `{source, external_id}` mapping to an existing workflow. |
| `workflowExternalIds.delete` | `promptlayer.api.workflowExternalIds.delete` | `destructive` | Detach an external ID mapping from a workflow. |
| `workflowExternalIds.list` | `promptlayer.api.workflowExternalIds.list` | `read` | List all external ID mappings attached to a workflow. |
| `workflowRuns.get` | `promptlayer.api.workflowRuns.get` | `read` | Retrieve the execution results of a specific Workflow version. You can include all output nodes by setting the `return_all_outputs` query parameter to `true`. |
| `workflows.create` | `promptlayer.api.workflows.create` | `destructive` | Create a new Workflow or create a new version of an existing Workflow programmatically. Use this endpoint when you want to define the full workflow graph, including nodes, edges, input variables, folder placement, release labels, and external IDs. |
| `workflows.get` | `promptlayer.api.workflows.get` | `read` | Retrieve a workflow by ID or name, including full node configuration, edges, and version details. By default, the latest version is returned. |
| `workflows.list` | `promptlayer.api.workflows.list` | `read` | Get a list of all workflows in the system. |
| `workflows.listLabels` | `promptlayer.api.workflows.listLabels` | `read` | List all release labels for a workflow. Returns each label with its name, ID, and the version it points to. |
| `workflows.run` | `promptlayer.api.workflows.run` | `destructive` | Initiate an execution of a Workflow by name. You can run the latest version, choose a version by label or version number, pass input variables and metadata, and optionally receive results asynchronously with a callback URL. |
| `workflows.update` | `promptlayer.api.workflows.update` | `destructive` | Partially update a Workflow by creating a new version from an existing base version. Use this endpoint when you want to change only selected nodes or version metadata without resending the complete workflow graph. |
| `workspaceVariables.create` | `promptlayer.api.workspaceVariables.create` | `destructive` | Create a workspace-scoped environment variable. The key must be a valid identifier (`^[A-Za-z_][A-Za-z0-9_]*$`). The value may be empty to create a placeholder that the user fills in later via the Settings UI. |
| `workspaceVariables.delete` | `promptlayer.api.workspaceVariables.delete` | `destructive` | Permanently delete a workspace-scoped environment variable. |
| `workspaceVariables.list` | `promptlayer.api.workspaceVariables.list` | `read` | List all environment variables in the workspace scope. Values are not returned — only the key, a 4-character suffix for display, and an `is_empty` flag. |
| `workspaceVariables.update` | `promptlayer.api.workspaceVariables.update` | `destructive` | Update the value of a workspace-scoped environment variable. The new value must be non-empty. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 20 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/promptlayer

## License

Apache-2.0
