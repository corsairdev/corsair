// Generated with endpoints/operation-types.ts from Skyvern's OpenAPI spec:
// one entry per operation in skyvern-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { skyvernSchemaEntry } from './openapi-schema';
import { createSkyvernOperation as op } from './operations';

export const skyvernEndpointsNested = {
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		list: op('agents.list'),
		listVersions: op('agents.listVersions'),
		move: op('agents.move'),
		run: op('agents.run'),
		update: op('agents.update'),
	},
	artifacts: {
		download: op('artifacts.download'),
		list: op('artifacts.list'),
	},
	auditEvents: {
		export: op('auditEvents.export'),
		exportRunActivity: op('auditEvents.exportRunActivity'),
	},
	browserProfiles: {
		create: op('browserProfiles.create'),
		delete: op('browserProfiles.delete'),
		get: op('browserProfiles.get'),
		getUsage: op('browserProfiles.getUsage'),
		list: op('browserProfiles.list'),
		update: op('browserProfiles.update'),
	},
	browserSessions: {
		close: op('browserSessions.close'),
		create: op('browserSessions.create'),
		extend: op('browserSessions.extend'),
		get: op('browserSessions.get'),
		list: op('browserSessions.list'),
		update: op('browserSessions.update'),
	},
	browserTypes: {
		list: op('browserTypes.list'),
	},
	credentials: {
		create: op('credentials.create'),
		delete: op('credentials.delete'),
		get: op('credentials.get'),
		list: op('credentials.list'),
		sendTotp: op('credentials.sendTotp'),
		update: op('credentials.update'),
	},
	files: {
		delete: op('files.delete'),
		upload: op('files.upload'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		update: op('folders.update'),
	},
	jobApplications: {
		extract: op('jobApplications.extract'),
		listRuns: op('jobApplications.listRuns'),
		submit: op('jobApplications.submit'),
	},
	runs: {
		cancel: op('runs.cancel'),
		cancelMany: op('runs.cancelMany'),
		get: op('runs.get'),
		getTimeline: op('runs.getTimeline'),
		list: op('runs.list'),
		listAgents: op('runs.listAgents'),
		listByAgent: op('runs.listByAgent'),
		replayWebhook: op('runs.replayWebhook'),
		retry: op('runs.retry'),
	},
	schedules: {
		cancel: op('schedules.cancel'),
		create: op('schedules.create'),
		delete: op('schedules.delete'),
		disable: op('schedules.disable'),
		enable: op('schedules.enable'),
		get: op('schedules.get'),
		list: op('schedules.list'),
		listByAgent: op('schedules.listByAgent'),
		update: op('schedules.update'),
	},
	server: {
		getVersion: op('server.getVersion'),
	},
	smsNumbers: {
		list: op('smsNumbers.list'),
		provision: op('smsNumbers.provision'),
		release: op('smsNumbers.release'),
		search: op('smsNumbers.search'),
	},
	tasks: {
		downloadFiles: op('tasks.downloadFiles'),
		login: op('tasks.login'),
		run: op('tasks.run'),
	},
	twilioCredentials: {
		connect: op('twilioCredentials.connect'),
		disconnect: op('twilioCredentials.disconnect'),
		get: op('twilioCredentials.get'),
	},
	twilioNumbers: {
		disable: op('twilioNumbers.disable'),
		enable: op('twilioNumbers.enable'),
		list: op('twilioNumbers.list'),
		listRegistered: op('twilioNumbers.listRegistered'),
	},
} as const;

export const skyvernEndpointSchemas = {
	'runs.listAgents': skyvernSchemaEntry('runs.listAgents'),
	'runs.listByAgent': skyvernSchemaEntry('runs.listByAgent'),
	'agents.create': skyvernSchemaEntry('agents.create'),
	'agents.delete': skyvernSchemaEntry('agents.delete'),
	'agents.get': skyvernSchemaEntry('agents.get'),
	'agents.list': skyvernSchemaEntry('agents.list'),
	'agents.listVersions': skyvernSchemaEntry('agents.listVersions'),
	'agents.move': skyvernSchemaEntry('agents.move'),
	'agents.run': skyvernSchemaEntry('agents.run'),
	'agents.update': skyvernSchemaEntry('agents.update'),
	'artifacts.download': skyvernSchemaEntry('artifacts.download'),
	'artifacts.list': skyvernSchemaEntry('artifacts.list'),
	'auditEvents.export': skyvernSchemaEntry('auditEvents.export'),
	'auditEvents.exportRunActivity': skyvernSchemaEntry(
		'auditEvents.exportRunActivity',
	),
	'browserProfiles.create': skyvernSchemaEntry('browserProfiles.create'),
	'browserProfiles.delete': skyvernSchemaEntry('browserProfiles.delete'),
	'browserProfiles.get': skyvernSchemaEntry('browserProfiles.get'),
	'browserProfiles.getUsage': skyvernSchemaEntry('browserProfiles.getUsage'),
	'browserProfiles.list': skyvernSchemaEntry('browserProfiles.list'),
	'browserProfiles.update': skyvernSchemaEntry('browserProfiles.update'),
	'browserSessions.close': skyvernSchemaEntry('browserSessions.close'),
	'browserSessions.create': skyvernSchemaEntry('browserSessions.create'),
	'browserSessions.extend': skyvernSchemaEntry('browserSessions.extend'),
	'browserSessions.get': skyvernSchemaEntry('browserSessions.get'),
	'browserSessions.list': skyvernSchemaEntry('browserSessions.list'),
	'browserSessions.update': skyvernSchemaEntry('browserSessions.update'),
	'browserTypes.list': skyvernSchemaEntry('browserTypes.list'),
	'credentials.create': skyvernSchemaEntry('credentials.create'),
	'credentials.delete': skyvernSchemaEntry('credentials.delete'),
	'credentials.get': skyvernSchemaEntry('credentials.get'),
	'credentials.list': skyvernSchemaEntry('credentials.list'),
	'credentials.sendTotp': skyvernSchemaEntry('credentials.sendTotp'),
	'credentials.update': skyvernSchemaEntry('credentials.update'),
	'files.delete': skyvernSchemaEntry('files.delete'),
	'files.upload': skyvernSchemaEntry('files.upload'),
	'folders.create': skyvernSchemaEntry('folders.create'),
	'folders.delete': skyvernSchemaEntry('folders.delete'),
	'folders.get': skyvernSchemaEntry('folders.get'),
	'folders.list': skyvernSchemaEntry('folders.list'),
	'folders.update': skyvernSchemaEntry('folders.update'),
	'jobApplications.extract': skyvernSchemaEntry('jobApplications.extract'),
	'jobApplications.listRuns': skyvernSchemaEntry('jobApplications.listRuns'),
	'jobApplications.submit': skyvernSchemaEntry('jobApplications.submit'),
	'runs.cancel': skyvernSchemaEntry('runs.cancel'),
	'runs.cancelMany': skyvernSchemaEntry('runs.cancelMany'),
	'runs.get': skyvernSchemaEntry('runs.get'),
	'runs.getTimeline': skyvernSchemaEntry('runs.getTimeline'),
	'runs.list': skyvernSchemaEntry('runs.list'),
	'runs.replayWebhook': skyvernSchemaEntry('runs.replayWebhook'),
	'runs.retry': skyvernSchemaEntry('runs.retry'),
	'schedules.cancel': skyvernSchemaEntry('schedules.cancel'),
	'schedules.create': skyvernSchemaEntry('schedules.create'),
	'schedules.delete': skyvernSchemaEntry('schedules.delete'),
	'schedules.disable': skyvernSchemaEntry('schedules.disable'),
	'schedules.enable': skyvernSchemaEntry('schedules.enable'),
	'schedules.get': skyvernSchemaEntry('schedules.get'),
	'schedules.list': skyvernSchemaEntry('schedules.list'),
	'schedules.listByAgent': skyvernSchemaEntry('schedules.listByAgent'),
	'schedules.update': skyvernSchemaEntry('schedules.update'),
	'server.getVersion': skyvernSchemaEntry('server.getVersion'),
	'smsNumbers.list': skyvernSchemaEntry('smsNumbers.list'),
	'smsNumbers.provision': skyvernSchemaEntry('smsNumbers.provision'),
	'smsNumbers.release': skyvernSchemaEntry('smsNumbers.release'),
	'smsNumbers.search': skyvernSchemaEntry('smsNumbers.search'),
	'tasks.login': skyvernSchemaEntry('tasks.login'),
	'tasks.downloadFiles': skyvernSchemaEntry('tasks.downloadFiles'),
	'tasks.run': skyvernSchemaEntry('tasks.run'),
	'twilioCredentials.connect': skyvernSchemaEntry('twilioCredentials.connect'),
	'twilioCredentials.disconnect': skyvernSchemaEntry(
		'twilioCredentials.disconnect',
	),
	'twilioCredentials.get': skyvernSchemaEntry('twilioCredentials.get'),
	'twilioNumbers.disable': skyvernSchemaEntry('twilioNumbers.disable'),
	'twilioNumbers.enable': skyvernSchemaEntry('twilioNumbers.enable'),
	'twilioNumbers.list': skyvernSchemaEntry('twilioNumbers.list'),
	'twilioNumbers.listRegistered': skyvernSchemaEntry(
		'twilioNumbers.listRegistered',
	),
} satisfies RequiredPluginEndpointSchemas<typeof skyvernEndpointsNested>;

export const skyvernEndpointMeta = {
	'runs.listAgents': {
		riskLevel: 'read',
		description:
			"List workflow runs across all workflows for the current organization. Results are paginated and can be filtered by status, search_key, and error_code. All filters are combined with AND logic — a run must match every supplied filter to be returned. ### search_key A case-insensitive substring search that matches against any of the following fields: | Searched field | Description | |---|---| | `workflow_run_id` | The unique run identifier (e.g. `wr_123…`) | | `workflow_permanent_id` | The permanent ID of the workflow that ran (e.g. `wpid_123…`) | | Workflow title | The title of the workflow that ran | | Parameter key | The `key` of any workflow parameter definition associated with the run | | Parameter description | The `description` of any workflow parameter definition | | Run parameter value | The actual value supplied for any parameter when the run was created | | `extra_http_headers` | Extra HTTP headers attached to the run (header names, and values that are a bare `{{ parameter }}` reference) | | `webhook_callback_url` | The webhook URL the run posts its result to | Soft-deleted parameter definitions are excluded from key/description matching. A run is returned if any of the fields above contain the search term. A complete identifier also matches the run that used it, by exact equality: | Identifier | Description | |---|---| | `browser_profile_id` | The browser profile the run used (e.g. `bp_123…`) | | `browser_session_id` | The browser session the run used (e.g. `pbs_123…`) | | Credential id | A credential the run used (e.g. `cred_123…`) | | `workflow_run_id` | The run itself (e.g. `wr_123…`) | | Task id | The workflow run the task ran in, when that run is top-level (e.g. `tsk_123…`) | A complete browser profile, browser session, workflow run or task id is matched against those identifiers only, not the text fields above. A credential id matches a run when it is the run's sequential credential, the credential the run selected from a pool or fell back to, or the credential bound by a credential parameter on the run's workflow version when the run was created and the run recorded no selection for that parameter. Other pool and fallback members the run did not use do not match. ### Default search window A `search_key` other than a complete browser profile, browser session, workflow run or task id is matched only against runs created in the 30 days before `created_at_end` (or before now) unless the request supplies `created_at_start`. This includes complete credential ids. Supply `created_at_start` (and optionally `created_at_end`) to search a different range. Explicit bounds apply to every search, complete ids included. Listings without `search_key` are not windowed. To fetch one run by its id, use `GET /v1/runs/{run_id}`. ### created_at_start / created_at_end Optional ISO 8601 bounds on the run's creation time: `created_at_start` is inclusive and `created_at_end` is exclusive. A timestamp without an offset is read as UTC. ### error_code An exact-match filter against the `error_code` field inside each task's `errors` JSON array. A run matches if any of its tasks contains an error object with a matching `error_code` value. Error codes are user-defined strings set during workflow execution (e.g. `INVALID_CREDENTIALS`, `LOGIN_FAILED`, `CAPTCHA_DETECTED`). ### Combining filters All query parameters use AND logic: - `?status=failed` — only failed runs - `?status=failed&error_code=LOGIN_FAILED` — failed runs and have a LOGIN_FAILED error - `?status=failed&error_code=LOGIN_FAILED&search_key=prod_credential` — all three conditions must match (searched over the last 30 days) - `?search_key=prod_credential&created_at_start=2026-01-01T00:00:00Z&created_at_end=2026-02-01T00:00:00Z` — search one explicit month.",
	},
	'runs.listByAgent': {
		riskLevel: 'read',
		description:
			"List runs for a specific workflow. Supports filtering by status, search_key, and error_code. All filters are combined with AND logic. Unindexed free-text searches can paginate only through the first 1,000 matching runs. Split larger exports into narrower `created_at_start`/`created_at_end` windows or use a complete run/task ID. ### search_key Case-insensitive substring search across: workflow run ID, parameter key, parameter description, run parameter value, extra HTTP headers and webhook callback URL. A run is returned if any of these fields match. Soft-deleted parameter definitions are excluded from key/description matching. A complete browser profile ID, browser session ID or credential ID matches the run that used it exactly (no substring match). A complete workflow run ID matches that run. A complete task ID matches the workflow run the task ran in, when this list includes that run, or the standalone task itself where standalone tasks are listed. A complete browser profile, browser session, workflow run or task ID is matched against those identifiers only, not the text fields. A credential ID matches when it is the run's sequential credential, the credential the run selected from a pool or fell back to, or the credential bound by a credential parameter on the run's workflow version when the run was created and the run recorded no selection for it. The workflow title and workflow permanent ID are matched as well. ### error_code Exact-match filter on the `error_code` field inside each task's `errors` JSON array. A run matches if any of its tasks contains an error with a matching `error_code`. ### include_child_runs Child runs — runs this workflow started from inside another workflow run — are excluded by default, so the history shows only top-level runs. Pass `include_child_runs=true` to list them as well; every run carries a `parent_workflow_run_id` that is `null` for top-level runs.",
	},
	'agents.create': {
		riskLevel: 'destructive',
		description:
			'Create an agent with its first set of blocks and parameters. Accepts an optional idempotency key.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Skyvern agent by its workflow ID.',
	},
	'agents.get': {
		riskLevel: 'read',
		description:
			'Fetch an agent definition by permanent ID and optional version. HTTP request headers and bodies are masked.',
	},
	'agents.list': {
		riskLevel: 'read',
		description:
			'List agent definitions for the organization. HTTP request headers and bodies are masked.',
	},
	'agents.listVersions': {
		riskLevel: 'read',
		description:
			'List saved versions of an agent. HTTP request headers and bodies are masked.',
	},
	'agents.move': {
		riskLevel: 'write',
		description:
			"Update a workflow's folder assignment for the latest version.",
	},
	'agents.run': {
		riskLevel: 'destructive',
		description:
			'Start a billable execution of an agent with supplied run inputs, optional browser configuration and callback. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps.',
	},
	'agents.update': {
		riskLevel: 'destructive',
		description:
			'Submit an updated agent definition using the workflow ID to create a new version.',
	},
	'artifacts.download': {
		riskLevel: 'destructive',
		description:
			'Download the raw content of an artifact (supports bundled artifacts).',
	},
	'artifacts.list': {
		riskLevel: 'read',
		description:
			'List artifact metadata for a run. Use the artifact ID with artifacts.download to retrieve its bytes.',
	},
	'auditEvents.export': {
		riskLevel: 'read',
		description:
			'Export organization audit events within a date range as JSON.',
	},
	'auditEvents.exportRunActivity': {
		riskLevel: 'read',
		description:
			'Export organization run activity within a date range as JSON.',
	},
	'browserProfiles.create': {
		riskLevel: 'destructive',
		description:
			'Create a blank browser profile, or create one from a persistent browser session or workflow run.',
	},
	'browserProfiles.delete': {
		riskLevel: 'destructive',
		description: 'Delete a browser profile (soft delete).',
	},
	'browserProfiles.get': {
		riskLevel: 'read',
		description: 'Get a specific browser profile by ID.',
	},
	'browserProfiles.getUsage': {
		riskLevel: 'read',
		description:
			'List the workflows, credentials, and recent runs that depend on a browser profile.',
	},
	'browserProfiles.list': {
		riskLevel: 'read',
		description: 'Get all browser profiles for the organization.',
	},
	'browserProfiles.update': {
		riskLevel: 'write',
		description: "Update a browser profile's name and/or description.",
	},
	'browserSessions.close': {
		riskLevel: 'destructive',
		description:
			'Close a session. Once closed, the session cannot be used again.',
	},
	'browserSessions.create': {
		riskLevel: 'destructive',
		description:
			'Create a browser session that persists across multiple runs. Browser uptime costs 200 credits per hour, up to 800 credits for 240 minutes. Retry after a few seconds if Skyvern returns HTTP 504.',
	},
	'browserSessions.extend': {
		riskLevel: 'destructive',
		description:
			"Extend a live browser session by a number of minutes. Sessions are created with a timeout of at most 240 minutes and can be extended, one or more times, up to a total lifetime of 360 minutes (6 hours). The minutes are added to the session's current deadline. A request for more than the remaining headroom is granted the remainder, and the response carries a warning. The response's `timeout` is the session's new total budget in minutes, counted from when the session started.",
	},
	'browserSessions.get': {
		riskLevel: 'destructive',
		description:
			'Get details about a specific browser session, including the browser address for cdp connection. Browser uptime costs 200 credits per hour, up to 1,200 credits across a 360-minute session.',
	},
	'browserSessions.list': {
		riskLevel: 'destructive',
		description: 'Get all active browser sessions for the organization.',
	},
	'browserSessions.update': {
		riskLevel: 'destructive',
		description:
			'Update a live browser session. Currently supports toggling generate_browser_profile, which is read when the session ends to decide whether to save its browser profile. A session hosted by an external browser provider fixes it at creation and returns 409.',
	},
	'browserTypes.list': {
		riskLevel: 'read',
		description:
			'List the selectable browser engines for the workflow/run browser_type setting. The list is runtime-capability aware: a runtime that can honor an explicit engine (the cloud dynamic-browser capability) returns all supported engines, while a runtime without it (OSS/self-host) returns an empty list rather than advertising selections the server would reject.',
	},
	'credentials.create': {
		riskLevel: 'destructive',
		description: 'Creates a new credential for the current organization.',
	},
	'credentials.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a specific credential by its ID.',
	},
	'credentials.get': {
		riskLevel: 'read',
		description: 'Retrieves a specific credential by its ID.',
	},
	'credentials.list': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of credentials for the current organization.',
	},
	'credentials.sendTotp': {
		riskLevel: 'destructive',
		description:
			'Forward a TOTP (2FA, MFA) email or sms message containing the code to Skyvern. This endpoint stores the code in database so that Skyvern can use it while running tasks/workflows.',
	},
	'credentials.update': {
		riskLevel: 'destructive',
		description:
			'Overwrites the stored credential data (e.g. username/password) while keeping the same credential_id.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a previously uploaded file. A file that does not exist, was already deleted, or belongs to another organization all answer 404 alike — the endpoint must not tell a caller whether someone else's file id exists.",
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file to Skyvern storage so runs can reference it as an input. Returns the file id, its storage URI, a presigned download URL, and the expiry implied by the requested retention period.',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create a folder that can hold workflows. Supply a title and optionally a description.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the specified folder. Set delete_workflows only when its workflows should also be deleted.',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get a specific folder by ID.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'List folders for the current organization so workflows can be organized by folder ID.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: "Update a folder's title or description.",
	},
	'jobApplications.extract': {
		riskLevel: 'destructive',
		description:
			'Start a workflow run that extracts structured details from a job posting. Each attempt costs 50 credits.',
	},
	'jobApplications.listRuns': {
		riskLevel: 'read',
		description: 'List workflow runs started by job recipe requests.',
	},
	'jobApplications.submit': {
		riskLevel: 'destructive',
		description:
			'Start a workflow run that applies to a job with a résumé and optional credentials. A run costs 200 credits per application or 400 with sign-in, charged when it starts even if it stops early.',
	},
	'runs.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a run (task or workflow).',
	},
	'runs.cancelMany': {
		riskLevel: 'destructive',
		description:
			'Cancel multiple runs (tasks or workflows) in a single request.',
	},
	'runs.get': {
		riskLevel: 'read',
		description: 'Get run information (task run, workflow run).',
	},
	'runs.getTimeline': {
		riskLevel: 'read',
		description: 'Get timeline for a run (workflow run or task_v2 run).',
	},
	'runs.list': {
		riskLevel: 'read',
		description:
			'Paginate tasks and agent runs across the organization, with status and run-type filters. Use runs.listAgents for workflow creation-date bounds.',
	},
	'runs.replayWebhook': {
		riskLevel: 'destructive',
		description: 'Retry sending the webhook for a run.',
	},
	'runs.retry': {
		riskLevel: 'destructive',
		description: 'Retry a workflow run using the original run parameters.',
	},
	'schedules.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a one-time schedule that has not fired yet. The schedule stays readable with dispatch_status canceled. Returns 409 once it has fired or was already canceled, and 422 for a recurring schedule.',
	},
	'schedules.create': {
		riskLevel: 'destructive',
		description:
			'Create a cron, fixed-interval or one-time schedule that runs the given agent automatically with a fixed set of parameters. An interval schedule first runs at first_fire_at, or one interval after creation. A one-time schedule runs once at run_at. Returns the stored schedule and its next upcoming run times.',
	},
	'schedules.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a schedule so it never triggers again. Returns an acknowledgement flag.',
	},
	'schedules.disable': {
		riskLevel: 'write',
		description:
			'Pause a schedule so it stops triggering runs, without deleting it. Returns the updated schedule.',
	},
	'schedules.enable': {
		riskLevel: 'destructive',
		description:
			'Resume a paused schedule so it starts triggering runs again. Returns the updated schedule.',
	},
	'schedules.get': {
		riskLevel: 'read',
		description:
			"Fetch one schedule belonging to an agent. Returns the schedule's cron expression or interval, timezone, parameters, enabled state, and next upcoming run times.",
	},
	'schedules.list': {
		riskLevel: 'read',
		description:
			'List every schedule in the organization, across all agents, filterable by active/paused status and a search term matched against agent title or schedule name. Returns a paginated list plus the total count.',
	},
	'schedules.listByAgent': {
		riskLevel: 'read',
		description:
			'List all schedules attached to a single agent. Returns the schedules in creation order.',
	},
	'schedules.update': {
		riskLevel: 'destructive',
		description:
			"Replace a schedule's cron expression, interval or one-time run_at, timezone, run parameters, and enabled state. A one-time schedule stays one-time and can change only until it fires; afterwards this returns 409. Returns the updated schedule and its next upcoming run times.",
	},
	'server.getVersion': {
		riskLevel: 'read',
		description: 'Return the git commit SHA of the Skyvern server build.',
	},
	'smsNumbers.list': {
		riskLevel: 'read',
		description:
			'List the Skyvern-managed SMS numbers for the authenticated organization.',
	},
	'smsNumbers.provision': {
		riskLevel: 'destructive',
		description:
			'Purchase and configure a Skyvern-managed SMS number for the authenticated organization. Skyvern charges $10 per month, with the first month charged at setup.',
	},
	'smsNumbers.release': {
		riskLevel: 'destructive',
		description:
			'For billing-exempt numbers, forwarding stops immediately. For numbers with a subscription, billing and forwarding continue until the current billing period ends. Skyvern then holds the number for 30 days before it can be reassigned. Release a provisioned SMS number.',
	},
	'smsNumbers.search': {
		riskLevel: 'read',
		description:
			'Search for available US Skyvern-managed SMS numbers, optionally by area code.',
	},
	'tasks.login': {
		riskLevel: 'destructive',
		description:
			'Start a billable browser sign-in with a stored Skyvern, Bitwarden, 1Password or Azure Vault credential. Poll the returned run ID. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps.',
	},
	'tasks.downloadFiles': {
		riskLevel: 'destructive',
		description:
			'Start a billable browser task that follows navigation instructions to download a file. Poll the returned run ID. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps.',
	},
	'tasks.run': {
		riskLevel: 'destructive',
		description:
			'Start a billable browser task with a natural language prompt and optional starting URL. Each action costs up to 30 credits (15 for a cached action), bounded by the configured max_steps.',
	},
	'twilioCredentials.connect': {
		riskLevel: 'destructive',
		description:
			'Validate and store Twilio credentials for the current organization.',
	},
	'twilioCredentials.disconnect': {
		riskLevel: 'destructive',
		description:
			'Remove the stored Twilio credentials after connected phone numbers are disabled.',
	},
	'twilioCredentials.get': {
		riskLevel: 'read',
		description:
			'Get the safe Twilio credential metadata for the current organization.',
	},
	'twilioNumbers.disable': {
		riskLevel: 'destructive',
		description:
			'Disable SMS forwarding for a phone number registered in the current organization.',
	},
	'twilioNumbers.enable': {
		riskLevel: 'destructive',
		description:
			'Enable SMS forwarding for a Twilio phone number in the current organization.',
	},
	'twilioNumbers.list': {
		riskLevel: 'read',
		description:
			'List SMS-capable phone numbers available in the connected Twilio account.',
	},
	'twilioNumbers.listRegistered': {
		riskLevel: 'read',
		description:
			"List the current organization's phone numbers registered for SMS forwarding.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof skyvernEndpointsNested>;
