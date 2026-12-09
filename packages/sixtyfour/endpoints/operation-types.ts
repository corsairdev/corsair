// Generated from Sixtyfour's OpenAPI spec (https://api.sixtyfour.ai/openapi.json,
// fetched 2026-12-09); sixtyfour-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SixtyfourJsonValue =
	| null
	| boolean
	| number
	| string
	| SixtyfourJsonValue[]
	| { [key: string]: SixtyfourJsonValue | undefined };

export const SIXTYFOUR_OPERATION_IDS = [
	'account.getBalance',
	'account.getCapabilities',
	'atlas.continueInvestigation',
	'atlas.exportIdentifiers',
	'atlas.generateReport',
	'atlas.getAtlasAccess',
	'atlas.getEvents',
	'atlas.getGraph',
	'atlas.getHistoryPdf',
	'atlas.getInvestigation',
	'atlas.getReportDocument',
	'atlas.getReportHistory',
	'atlas.getReportJob',
	'atlas.getReportStatus',
	'atlas.investigationOutput',
	'atlas.listFileEntries',
	'atlas.listFiles',
	'atlas.listFindings',
	'atlas.listInvestigations',
	'atlas.listLinks',
	'atlas.reviseReport',
	'atlas.startBatch',
	'atlas.startInvestigation',
	'connections.deleteConnection',
	'connections.getConnection',
	'connections.listConnections',
	'connections.saveConnection',
	'contacts.find',
	'contacts.reverseLookup',
	'contacts.verifyEmail',
	'feedback.getFeedback',
	'feedback.listFeedback',
	'feedback.sendFeedback',
	'files.createFile',
	'files.getFile',
	'files.getFiles',
	'files.removeFile',
	'intelligence.enrichLinkedIn',
	'intelligence.researchCompanies',
	'intelligence.researchPeople',
	'intelligence.verifyBusiness',
	'jobs.cancelJob',
	'jobs.createJobDownloadLinks',
	'jobs.getJob',
	'jobs.listJobItems',
	'jobs.listJobs',
	'jobs.startExport',
	'lists.createList',
	'lists.deleteList',
	'lists.getList',
	'lists.listLists',
	'lists.listRows',
	'monitors.addMonitorRows',
	'monitors.atlasMonitorCheckPrice',
	'monitors.cancelMonitor',
	'monitors.createMonitor',
	'monitors.downloadSnapshot',
	'monitors.exportSnapshots',
	'monitors.getMonitor',
	'monitors.getMonitorRow',
	'monitors.investigationMonitors',
	'monitors.listLatestChanges',
	'monitors.listLinkedinFields',
	'monitors.listMonitorRows',
	'monitors.listMonitorRuns',
	'monitors.listMonitors',
	'monitors.listRowEvents',
	'monitors.listRunChanges',
	'monitors.listSnapshots',
	'monitors.markRead',
	'monitors.prepareAtlasMonitorEndpoint',
	'monitors.startMonitorRun',
	'monitors.updateMonitor',
	'monitors.updateMonitorRow',
	'monitors.updates',
	'schedules.createSchedule',
	'schedules.deleteSchedule',
	'schedules.getSchedule',
	'schedules.listSchedules',
	'schedules.updateSchedule',
	'search.companies',
	'search.getCompanyFieldValues',
	'search.getPeopleFieldValues',
	'search.listCompanyFields',
	'search.listPeopleFields',
	'search.people',
	'skills.deleteSkill',
	'skills.getSkill',
	'skills.listSkills',
	'skills.saveSkill',
	'templates.getTemplate',
	'templates.listTemplates',
	'webhooks.getTestEvent',
	'webhooks.listTestEvents',
	'webhooks.sendTestEvent',
	'workflows.deleteWorkflow',
	'workflows.getWorkflow',
	'workflows.listBlocks',
	'workflows.listWorkflows',
] as const;

export type SixtyfourOperationId = (typeof SIXTYFOUR_OPERATION_IDS)[number];

export type SixtyfourAtlasMonitorSourceInput = {
	/** Existing Atlas investigation to monitor. Mutually exclusive with query. */
	investigation_id?: string | null;
	/** Subject or question for a new Atlas investigation. Monitoring starts after the initial investigation. */
	query?: string | null;
};

export type SixtyfourBatchLeadInput = {
	lead_info: Record<string, SixtyfourJsonValueInput>;
	query?: string | null;
	dispatch_id: string;
};

export type SixtyfourCorrectionInput = {
	/** The result key or workflow column, such as `email`. */
	field: string;
	/** The right value, as JSON. `null` means the field should be empty. */
	value: SixtyfourJsonValueInput;
	/** `wrong`, `outdated`, or `missed`. Default: `wrong`. */
	kind?: 'wrong' | 'outdated' | 'missed';
	/** What we returned for the field, as you saw it. Default: none. */
	returned?: SixtyfourJsonValueInput;
	/** A public `http` or `https` page that shows the right value. Default: none. */
	source_url?: string | null;
};

export type SixtyfourCredentialPolicyInput = {
	/** License statuses that fail a person. Default: suspended, revoked and probation. */
	fail_statuses?: Array<'suspended' | 'revoked' | 'probation' | 'expired'>;
	/** Miles, from 1 to 12,500. Flags a person whose `login_location` is farther than this from every US state that issued one of their licenses. Default: login locations are not checked. */
	max_login_distance_miles?: number | null;
};

export type SixtyfourExportSourceInput = {
	/** Finished Job whose results to export. Use instead of list_id. */
	job_id?: string | null;
	/** List whose records to export. Use instead of job_id. */
	list_id?: string | null;
};

export type SixtyfourFeedbackSourceInput = {
	/** `human`, `agent`, or `automated`. Default: none. */
	kind?: 'human' | 'agent' | 'automated' | null;
	/** The agent's name. Default: none. */
	agent_name?: string | null;
	/** The model the agent runs on. Default: none. */
	model?: string | null;
	/** Your opaque id for the reviewer, never a name or email. Default: none. */
	reviewer?: string | null;
};

export type SixtyfourJobOperationInput =
	| 'people.search'
	| 'companies.search'
	| 'people.contacts'
	| 'people.contacts.reverse'
	| 'people.intelligence'
	| 'companies.intelligence'
	| 'lists.create'
	| 'exports.create'
	| 'workflows.run'
	| 'qa-agent.run'
	| 'verify-age.run'
	| 'verify.run'
	| 'people.linkedin-enrichment';

export type SixtyfourJsonValueInput = SixtyfourJsonValue;

export type SixtyfourListSourceInput = {
	/** Record IDs or LinkedIn URLs to save. Use instead of input_file_id or job_id. */
	ids?: Array<string> | null;
	/** Uploaded file of record IDs or LinkedIn URLs. Use instead of ids or job_id. */
	input_file_id?: string | null;
	/** Finished Search Job to save as a list. Use instead of ids or input_file_id. */
	job_id?: string | null;
};

export type SixtyfourReverseItemInput = {
	/** Additional person fields retained as input context. Contact and custom_id fields take precedence. */
	context?: Record<string, SixtyfourJsonValue> | null;
	/** Your identifier for matching this record to its result. */
	custom_id?: string | null;
	/** Email address to look up. Supply exactly one of email or phone. */
	email?: string | null;
	/** Phone number to look up, for example +14155550123. Supply exactly one of phone or email. */
	phone?: string | null;
};

export type SixtyfourSignInInput = {
	/** How the secret is sent: bearer token, header parameter, query parameter, or HTTP Basic */
	type?: string;
	/** The header or query parameter the secret goes in, for header and query */
	name?: string | null;
};

export type SixtyfourWorkflowRowInput = {
	/** The `job_id` that `POST /workflows/run` returned. */
	run_id: string;
	/** The results file's `block_number`. */
	block: number;
	/** The row's `_row_id`. */
	row: number;
};

export type SixtyfourAccountCapabilities = {
	/** Optional features available to the current caller, such as atlas. */
	features?: Array<string> | null;
	/** Credits per search result for this caller. Zero means free. Null means the price is unavailable. */
	search_price_per_result_credits?: number | null;
};

/** One event of the agent stream: a turn summary, or with activity access a tool call. */
export type SixtyfourAgentEvent = {
	id?: string | null;
	agent_id?: string | null;
	/** The agent session in `sessions` the event belongs to. */
	session_id?: string | null;
	parent_id?: string | null;
	/** The event's position in the stream. */
	seq?: number | null;
	turn?: number | null;
	/** `turn_summary` for a turn summary; tool events carry other kinds. */
	kind?: string | null;
	/** The tool a tool event called. */
	tool?: string | null;
	summary?: string | null;
	detail?: Record<string, SixtyfourJsonValue> | null;
	duration_ms?: number | null;
	/** Whether the tool call succeeded. */
	ok?: boolean | null;
	created_at?: string | null;
	/** With activity access: arguments, result and reasoning. All three are null for a large payload; read it from the event payload endpoint. */
	payload?: SixtyfourAgentEventPayload | null;
};

export type SixtyfourAgentEventPayload = {
	/** The event's id. Only the payload route returns it; in the event list, use the event's `id`. */
	event_id?: string | null;
	/** The tool's input arguments. */
	args?: SixtyfourJsonValue | null;
	/** The tool's output. */
	result?: string | null;
	/** The agent's reasoning for this event. */
	thinking?: string | null;
	/** Deprecated. When `args`, `result` and `thinking` are all null, read the full payload from GET /v1/atlas/investigations/{investigation_id}/events/{event_id}/payload using the event's id. */
	storage_ref?: Record<string, SixtyfourJsonValue> | null;
};

export type SixtyfourAgentEventStreamPage = {
	/** Oldest first. */
	events?: Array<SixtyfourAgentEvent> | null;
	sessions?: Array<SixtyfourAgentSession> | null;
	/** Pass as `after` for the next forward page, or as `before` for the next older page when paging backward. Keep the same node_id. */
	next_cursor?: string | null;
};

export type SixtyfourAgentSession = {
	id?: string | null;
	parent_session_id?: string | null;
	agent_type?: string | null;
	agent_name?: string | null;
	display_name?: string | null;
	task?: string | null;
	status?: string | null;
	started_at?: string | null;
	ended_at?: string | null;
	turn_count?: number | null;
	/** Deprecated. Use `cost_credits`. The same amount in tenths of a credit. */
	cost_cents?: number | null;
	/** Session spend in credits; `null` until the charge is recorded, shortly after the run ends. */
	cost_credits?: number | null;
	/** Set when the cost is withheld from the caller, who may not see what the investigation's creator spent: why, as `state`, `reason` and `message`. `cost_cents` and `cost_credits` are then null. */
	spend_access?: Record<string, SixtyfourJsonValue> | null;
};

export type SixtyfourAtlasAccess = {
	/** Whether your organization can use Atlas. */
	has_atlas?: boolean | null;
	/** The engines your organization can run, the default first. Empty when `has_atlas` is false. */
	engines?: Array<SixtyfourAtlasEngineOption> | null;
};

export type SixtyfourAtlasEngineOption = {
	/** The value to pass as `engine` when starting or continuing a run. */
	engine?: string | null;
	/** Display name for the engine. */
	label?: string | null;
	/** Price of one unit of research on this engine, in credits. A run's default budget (`max_credits`) is one unit. Null if the price could not be read; retry. */
	credits?: number | null;
};

export type SixtyfourAtlasMonitor = {
	/** Monitor identifier. */
	monitor_id?: string | null;
	/** `research` or `linkedin`. */
	type?: string | null;
	/** Name of the monitor. */
	name?: string | null;
	/** `starting` while rows from a file are still being added, `active` when it runs on schedule, `paused` when switched off, `failed` when adding rows failed, `canceled` when canceled. */
	status?: string | null;
	/** What each row is. */
	subject_type?: string | null;
	/** The watched fields. */
	fields?: Record<string, SixtyfourJsonValue> | null;
	/** How often the monitor checks its rows. */
	frequency?: string | null;
	/** Research depth for each check. */
	tier?: string | null;
	/** Additional research instructions. Null when none were set. */
	research_plan?: string | null;
	/** If true, the monitor runs on its schedule. */
	is_active?: boolean | null;
	/** Why the monitor is not running. Null when it is running. */
	disabled_reason?: string | null;
	/** Events sent to `webhook_url`. */
	webhook_event_types?: Array<string> | null;
	/** Your own data stored on the monitor. */
	metadata?: Record<string, SixtyfourJsonValue> | null;
	/** Number of rows in the monitor. */
	row_count?: number | null;
	/** Number of rows that are still checked. */
	active_row_count?: number | null;
	/** Start time of the most recent check in UTC. Null before the first check. */
	last_run_at?: string | null;
	/** Up to three upcoming check times in UTC. Empty when not running. */
	next_run_times?: Array<string> | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
	/** Whether this caller may edit this monitor. */
	can_edit?: boolean | null;
};

export type SixtyfourAtlasMonitorCheckPrice = {
	credits?: number | null;
	investigation_credits?: number | null;
};

export type SixtyfourAtlasMonitorCitation = {
	nodes?: Array<string> | null;
	files?: Array<string> | null;
	sources?: Array<string> | null;
};

export type SixtyfourAtlasMonitorPage = {
	items?: Array<SixtyfourAtlasMonitor> | null;
	/** Pass as cursor to continue. A page can be empty while next_cursor is set when access or folder filters hide its events. */
	next_cursor?: string | null;
};

export type SixtyfourAtlasMonitorPreparation = {
	preparation_id?: string | null;
	investigation_id?: string | null;
	struct?: Record<string, SixtyfourJsonValue> | null;
	baseline?: Record<string, string> | null;
	citations?: Record<string, SixtyfourAtlasMonitorCitation> | null;
	pages?: Array<string> | null;
	awaiting_research?: boolean | null;
};

export type SixtyfourAtlasUpdate = {
	event_id?: string | null;
	event_group_id?: string | null;
	monitor_id?: string | null;
	investigation_id?: string | null;
	investigation_name?: string | null;
	folder_id?: string | null;
	field?: string | null;
	previous_value?: string | null;
	current_value?: string | null;
	payload?: Record<string, SixtyfourJsonValue> | null;
	created_at?: string | null;
	/** Whether this event is unread for the signed-in user. Null for API keys without a user, or when read state is unavailable. */
	unread?: boolean | null;
};

export type SixtyfourAtlasUpdatePage = {
	items?: Array<SixtyfourAtlasUpdate> | null;
	/** Pass as cursor to continue. A page can be empty while next_cursor is set when access or folder filters hide its events. */
	next_cursor?: string | null;
};

export type SixtyfourAtlasUpdateRead = {
	event_id?: string | null;
	/** True when recorded for a signed-in user. False for API keys without user read state. */
	read?: boolean | null;
};

export type SixtyfourAttributionGraph = {
	nodes?: Array<SixtyfourFinding> | null;
	edges?: Array<SixtyfourFindingLink> | null;
};

export type SixtyfourBalance = {
	/** Credits your organization can spend now. */
	credits?: number | null;
};

export type SixtyfourBatchAccepted = {
	dispatch_id?: string | null;
	investigation_id?: string | null;
	job?: SixtyfourJob | null;
};

export type SixtyfourBatchInvestigations = {
	items?: Array<SixtyfourBatchAccepted | SixtyfourBatchRefused> | null;
};

export type SixtyfourBatchRefused = {
	dispatch_id?: string | null;
	error?: SixtyfourPublicJobError | null;
};

export type SixtyfourCancelledJob = {
	/** Job identifier, normally prefixed with `job_`. Store it exactly as returned. GET /v1/jobs/{job_id} also accepts IDs returned by unversioned endpoints. */
	job_id?: string | null;
	/** Current Job status. Stop polling on `succeeded`, `failed` or `canceled`. */
	status?: string | null;
	/** UTC timestamp when the job was created, in ISO 8601 format. */
	created_at?: string | null;
	/** Seconds before the next poll. Present only while the Job is queued or running. */
	next_poll_after?: number | null;
	/** Operation-specific progress while queued or running; omitted when unavailable. */
	progress?: Record<string, SixtyfourJsonValue> | null;
	/** Successful output when available; bulk jobs may return download links. */
	result?: SixtyfourJsonValue | null;
	/** Failure details when available; omitted otherwise. */
	error?: SixtyfourJobError | null;
	/** Feedback instructions naming this public Job, accepted by POST /v1/feedback. */
	feedback?: string | null;
	/** Fields belonging to standalone intelligence structured data, including echoed input fields. */
	output_fields?: Array<string> | null;
	/** Execution attempt identifier, when available. */
	run_id?: string | null;
	/** Browser link to the run workspace, when available. */
	workspace_url?: string | null;
	/** Contact lookups requested by this Job, in execution order. */
	contact_types?: Array<string> | null;
	/** Atlas investigation this research run belongs to. */
	investigation?: SixtyfourJobInvestigationReference | null;
	/** UTC time the Job completed, when available. */
	completed_at?: string | null;
	/** Action performed by the Job. */
	operation?: SixtyfourJobOperation | null;
	/** Input record counts, when available. */
	counts?: SixtyfourJobCounts | null;
	/** Net credits captured at retrieval, including refunds. May change after the Job finishes; null when unavailable, unknown, or withheld by spend permissions. */
	charge_credits?: number | null;
	/** Time cancellation was requested, in UTC ISO 8601 format. Null when no cancellation was requested. */
	cancel_requested_at?: string | null;
};

export type SixtyfourChangedRow = {
	/** Row identifier. */
	row_id?: string | null;
	/** The row as you sent it. */
	subject?: Record<string, SixtyfourJsonValue> | null;
	/** Each field that changed, with its previous and current value. */
	fields?: Record<string, SixtyfourFieldChange> | null;
};

export type SixtyfourChangedRowPage = {
	/** Rows that changed in this run. */
	items?: Array<SixtyfourChangedRow> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourConnection = {
	/** Connection name. Agents and runs refer to the connection by this name. */
	name?: string | null;
	/** What the connection is for. Empty when none was given. */
	description?: string | null;
	/** HTTPS URL of the API. */
	base_url?: string | null;
	/** How the secret is sent. */
	sign_in?: SixtyfourSignIn | null;
	/** Requests agents may make. Null means GET and HEAD on any path under `base_url`. */
	allowed_requests?: Array<string> | null;
	/** Last four characters of the secret. The secret itself is never returned. */
	secret_last4?: string | null;
	/** Creation time in UTC. */
	created_at?: string | null;
	/** Last update time in UTC. */
	updated_at?: string | null;
};

export type SixtyfourConnectionDeleted = {
	/** Connection name. */
	name?: string | null;
	/** If true, the connection and its secret are deleted. */
	deleted?: boolean | null;
};

export type SixtyfourConnectionPage = {
	/** Connections in this page, ordered by name. */
	items?: Array<SixtyfourConnection> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourDeletedFile = {
	/** Identifier of the deleted file. */
	file_id?: string | null;
	/** If true, the file is removed from your files. */
	deleted?: boolean | null;
};

export type SixtyfourEvidenceReceipt = {
	support_id?: string | null;
	/** 0 to 100. */
	confidence?: number | null;
	/** Why the evidence supports the finding. */
	basis?: string | null;
	records?: Array<SixtyfourEvidenceRecord> | null;
};

export type SixtyfourEvidenceRecord = {
	evidence_id?: string | null;
	origin?: string | null;
	source_url?: string | null;
};

export type SixtyfourFeedback = {
	/** Feedback ID. */
	feedback_id?: string | null;
	/** When the feedback was saved. */
	created_at?: string | null;
	/** How it was sent: `api` or `mcp`. */
	channel?: string | null;
	/** `positive` or `negative`. */
	rating?: string | null;
	/** The kind of problem reported. */
	category?: string | null;
	/** `blocked`, `worked_around`, or `minor`. */
	impact?: string | null;
	/** What happened, in the sender's words. */
	comment?: string | null;
	/** What the sender was trying to do. */
	goal?: string | null;
	/** The endpoint or tool the sender named. */
	operation?: string | null;
	/** Who wrote it. */
	source?: SixtyfourFeedbackSource | null;
	/** The corrections sent. */
	corrections?: Array<SixtyfourSavedCorrection> | null;
	/** The Job this feedback is about. Null for general feedback. */
	job_id?: string | null;
	/** Original Job ID for clients preserving earlier IDs. Prefer job_id. */
	legacy_job_id?: string | null;
	/** The workflow run, block and row this feedback is about. Omitted for other targets. */
	workflow_row?: SixtyfourWorkflowRow | null;
};

export type SixtyfourFeedbackPage = {
	/** Feedback in this page, newest first. */
	items?: Array<SixtyfourFeedback> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourFeedbackReceipt = {
	/** Feedback ID. */
	feedback_id?: string | null;
	/** If true, this `Idempotency-Key` was already used and nothing new was saved. */
	already_submitted?: boolean | null;
	/** When the feedback was saved. */
	created_at?: string | null;
	/** Number of corrections saved. */
	corrections_recorded?: number | null;
	/** The Job this feedback is about. Null for general feedback. */
	job_id?: string | null;
	/** Original Job ID for clients preserving earlier IDs. Prefer job_id. */
	legacy_job_id?: string | null;
	/** The workflow run, block and row this feedback is about. Omitted for other targets. */
	workflow_row?: SixtyfourWorkflowRow | null;
};

export type SixtyfourFeedbackSource = {
	/** `human`, `agent`, or `automated`. Default: none. */
	kind?: string | null;
	/** The agent's name. Default: none. */
	agent_name?: string | null;
	/** The model the agent runs on. Default: none. */
	model?: string | null;
	/** Your opaque id for the reviewer, never a name or email. Default: none. */
	reviewer?: string | null;
};

export type SixtyfourFieldChange = {
	/** Value before the change. */
	previous?: string | null;
	/** Value after the change. */
	current?: string | null;
};

export type SixtyfourFieldValuesResponse = {
	/** `people` or `company`. */
	mode?: string | null;
	/** Field requested by the caller. */
	field?: string | null;
	/** Canonical field path used for aggregation. */
	canonical_field?: string | null;
	/** Nested path, if any. */
	nested_path?: string | null;
	/** Aggregation target type (keyword, long, etc.). */
	value_type?: string | null;
	/** Whether this field supports top-values aggregation. */
	supports_top_values?: boolean | null;
	/** Whether the response includes deterministic filter snippets. */
	supports_exact_filter_snippet?: boolean | null;
	/** Other field paths representing the same concept (e.g. flat counterpart of nested). */
	related_fields?: Array<string> | null;
	/** Recommended for simple exact-match queries over its nested counterpart. */
	preferred_for_exact_match?: boolean | null;
	/** Total documents matched by the scoped query. */
	total_scoped_documents?: number | null;
	/** Field values ordered by frequency. */
	items?: Array<SixtyfourFilterFieldValuesValue> | null;
};

export type SixtyfourFieldsResponse = {
	/** Supported search fields and their query capabilities. */
	fields?: Array<SixtyfourFilterFieldCapability> | null;
	/** Paths to nested records that can be searched together. */
	nested_paths?: Array<string> | null;
	/** Limits for filter size and complexity. */
	limits?: SixtyfourFilterSearchLimits | null;
	/** Mongo-style operators accepted by simple_filters. */
	simple_query_operators?: Array<string> | null;
	/** Seconds this response may be cached. */
	cache_ttl_seconds?: number | null;
	/** Maximum results allowed for one search. */
	max_results?: number | null;
};

export type SixtyfourFileUploadTicket = {
	/** Always file_upload. */
	object?: string | null;
	/** Ticket to submit after the upload finishes. Valid for two hours. */
	upload_ticket?: string | null;
	/** URL to upload the file to. Use the returned upload_method. */
	upload_url?: string | null;
	/** HTTP method to use with upload_url. Always PUT. */
	upload_method?: string | null;
	/** Upload ticket expiry time in UTC, in ISO 8601 format. */
	expires_at?: string | null;
};

/** Unified per-field capability descriptor for filter-search clients. */
export type SixtyfourFilterFieldCapability = {
	/** Canonical field path. */
	field?: string | null;
	/** The field's data type, such as `keyword`, `text` or `long`. */
	field_type?: string | null;
	/** Nested path, if any. */
	nested_path?: string | null;
	/** Allowed in query clauses. */
	queryable?: boolean | null;
	/** Allowed in sort clauses. */
	sortable?: boolean | null;
	/** Supports range operators (gt/gte/lt/lte). */
	rangeable?: boolean | null;
	/** The path to sort on when it differs from `field`. */
	sort_field?: string | null;
	/** Aggregation target type (keyword, long, etc.). */
	value_type?: string | null;
	/** Supports top-values aggregation. */
	supports_top_values?: boolean | null;
	/** API can return deterministic exact filter snippets. */
	supports_exact_filter_snippet?: boolean | null;
	/** Other paths representing the same concept (e.g. flat counterpart of nested). */
	related_fields?: Array<string> | null;
	/** Recommended for simple exact-match queries over its nested counterpart. */
	preferred_for_exact_match?: boolean | null;
};

/** One candidate value returned by field-values endpoints. */
export type SixtyfourFilterFieldValuesValue = {
	/** The value; `null` counts records without one. */
	value?: (string | number | boolean) | null;
	/** Document count for this value within the scoped query. */
	count?: number | null;
	/** Share (0-1) of scoped documents matching this value. */
	percent_of_scope?: number | null;
	/** Ready-to-merge filter clause that selects this value. */
	filter_snippet?: Record<string, SixtyfourJsonValue> | null;
};

/** Limits on a `filters` query. */
export type SixtyfourFilterSearchLimits = {
	/** Maximum recursive query depth. */
	max_query_depth?: number | null;
	/** Maximum total query clauses. */
	max_clause_count?: number | null;
	/** Maximum values in terms/bool lists. */
	max_terms_per_clause?: number | null;
	/** Maximum sort clauses. */
	max_sort_clauses?: number | null;
	/** Maximum string length in query values. */
	max_string_length?: number | null;
};

/** A node of the attribution graph: an input you gave, or something the agents found. Keys without a value are left out. */
export type SixtyfourFinding = {
	/** Stable node id. The investigation's inputs are `input.<key>`, such as `input.full_name`. */
	id?: string | null;
	/** `ground_truth` for an input, `discovered` for a finding. */
	type?: string | null;
	/** The finding itself: a URL, a handle, a value. */
	value?: string | null;
	/** Free-text category, such as `account`, `page` or `email`. */
	kind?: string | null;
	/** `active`, or `retired` for a lead that proved wrong and is kept for the trail. */
	status?: string | null;
	/** How far this source was explored, such as `3 of ~10 pages`. */
	depth?: string | null;
	/** What remains to check on this source. */
	unexplored?: string | null;
	/** The `struct` field this finding answers. */
	field?: string | null;
	/** The first URL the finding was read on. */
	source_url?: string | null;
	/** Every URL the finding was read on. */
	source_urls?: Array<string> | null;
	/** The passage the finding was read from. */
	source_quote?: string | null;
	/** Confidence in the finding, from 0 to 100, when recorded. */
	confidence?: number | null;
	/** The evidence the finding rests on. */
	evidence_receipts?: Array<SixtyfourEvidenceReceipt> | null;
	/** Workspace paths of images saved as evidence for this finding. */
	attachments?: Array<string> | null;
	/** True when a user ruled the finding out as wrong. */
	ruled_out?: boolean | null;
};

/** A link between two nodes: the second was found from the first. */
export type SixtyfourFindingLink = {
	/** Id of the node the finding came from. */
	from?: string | null;
	/** Id of the node found. */
	to?: string | null;
	/** How much assumption the link adds, from 0 to 100. */
	confidence?: number | null;
	/** Why the link holds, and where it was found. */
	label?: string | null;
};

export type SixtyfourFindingLinksPage = {
	items?: Array<SixtyfourFindingLink> | null;
	/** Pass as `after` to fetch the next page. */
	next_cursor?: string | null;
};

export type SixtyfourFindingsPage = {
	items?: Array<SixtyfourFinding> | null;
	/** Pass as `after` to fetch the next page. */
	next_cursor?: string | null;
};

/** Seed matching counts. */
export type SixtyfourIdentityResolutionDiagnostics = {
	exact_matches?: number | null;
	similarity_matches?: number | null;
	dropped_below_threshold?: number | null;
	ambiguous_matches?: number | null;
	duplicates_removed?: number | null;
	/** Average match confidence of the resolved seeds; 1.0 when every seed matched exactly. */
	average_confidence?: number | null;
};

export type SixtyfourInvestigationDetail = {
	id?: string | null;
	name?: string | null;
	/** `created`, `running`, `stalled`, `completed` or `failed`, from the state of its runs. */
	status?: string | null;
	visibility?: string | null;
	/** The original input the investigation was started from. */
	lead_info?: Record<string, SixtyfourJsonValue> | null;
	created_at?: string | null;
	updated_at?: string | null;
	completed_at?: string | null;
	/** Deprecated. Use `cost_credits`. The same amount in tenths of a credit. */
	cost_cents?: number | null;
	/** Spend across every run of this investigation, in credits; `null` until the charges are recorded, shortly after a run ends. */
	cost_credits?: number | null;
	/** Set when the cost is withheld from the caller, who may not see what the investigation's creator spent: why, as `state`, `reason` and `message`. `cost_cents` and `cost_credits` are then null. */
	spend_access?: Record<string, SixtyfourJsonValue> | null;
	/** Null when your team owns this investigation; otherwise the team that shared it with yours, and how. */
	shared?: SixtyfourSharedFrom | null;
	/** Canonical Sixtyfour app URL for this investigation's Atlas workspace. */
	workspace_url?: string | null;
	/** Visible only to you, not your team. */
	private?: boolean | null;
	active_job_id?: string | null;
};

export type SixtyfourInvestigationList = {
	investigations?: Array<SixtyfourInvestigationSummary> | null;
	limit?: number | null;
	/** Pass as `after` for the next page; `null` at the end. A short page does not mean the end. */
	next_cursor?: string | null;
};

/** The Atlas investigation a run belongs to: its ID and a link to open it in the Sixtyfour app. Its files, findings and graph are served by the /v1/atlas endpoints. */
export type SixtyfourInvestigationReference = {
	/** Atlas investigation ID. */
	id?: string | null;
	/** Canonical Sixtyfour app URL for the investigation's Atlas workspace. */
	workspace_url?: string | null;
};

export type SixtyfourInvestigationRunStarted = {
	/** Poll with `GET /v1/jobs/{job_id}`. */
	task_id?: string | null;
	status?: string | null;
	/** The investigation this run writes into; readable while the run works. */
	investigation?: SixtyfourInvestigationReference | null;
};

export type SixtyfourInvestigationSummary = {
	id?: string | null;
	name?: string | null;
	/** `created`, `running`, `stalled`, `completed` or `failed`, from the state of its runs. */
	status?: string | null;
	visibility?: string | null;
	/** The original input the investigation was started from. */
	lead_info?: Record<string, SixtyfourJsonValue> | null;
	created_at?: string | null;
	updated_at?: string | null;
	completed_at?: string | null;
	/** Deprecated. Use `cost_credits`. The same amount in tenths of a credit. */
	cost_cents?: number | null;
	/** Spend across every run of this investigation, in credits; `null` until the charges are recorded, shortly after a run ends. */
	cost_credits?: number | null;
	/** Set when the cost is withheld from the caller, who may not see what the investigation's creator spent: why, as `state`, `reason` and `message`. `cost_cents` and `cost_credits` are then null. */
	spend_access?: Record<string, SixtyfourJsonValue> | null;
	/** Null when your team owns this investigation; otherwise the team that shared it with yours, and how. */
	shared?: SixtyfourSharedFrom | null;
	/** Canonical Sixtyfour app URL for this investigation's Atlas workspace. */
	workspace_url?: string | null;
	/** Visible only to you, not your team. */
	private?: boolean | null;
};

export type SixtyfourJob = {
	/** Job identifier, normally prefixed with `job_`. Store it exactly as returned. GET /v1/jobs/{job_id} also accepts IDs returned by unversioned endpoints. */
	job_id?: string | null;
	/** Current Job status. Stop polling on `succeeded`, `failed` or `canceled`. */
	status?: string | null;
	/** UTC timestamp when the job was created, in ISO 8601 format. */
	created_at?: string | null;
	/** Seconds before the next poll. Present only while the Job is queued or running. */
	next_poll_after?: number | null;
	/** Operation-specific progress while queued or running; omitted when unavailable. */
	progress?: Record<string, SixtyfourJsonValue> | null;
	/** Successful output when available; bulk jobs may return download links. */
	result?: SixtyfourJsonValue | null;
	/** Failure details when available; omitted otherwise. */
	error?: SixtyfourJobError | null;
	/** Feedback instructions naming this public Job, accepted by POST /v1/feedback. */
	feedback?: string | null;
	/** Fields belonging to standalone intelligence structured data, including echoed input fields. */
	output_fields?: Array<string> | null;
	/** Execution attempt identifier, when available. */
	run_id?: string | null;
	/** Browser link to the run workspace, when available. */
	workspace_url?: string | null;
	/** Contact lookups requested by this Job, in execution order. */
	contact_types?: Array<string> | null;
	/** Atlas investigation this research run belongs to. */
	investigation?: SixtyfourJobInvestigationReference | null;
	/** UTC time the Job completed, when available. */
	completed_at?: string | null;
	/** Action performed by the Job. */
	operation?: SixtyfourJobOperation | null;
	/** Input record counts, when available. */
	counts?: SixtyfourJobCounts | null;
	/** Net credits captured at retrieval, including refunds. May change after the Job finishes; null when unavailable, unknown, or withheld by spend permissions. */
	charge_credits?: number | null;
};

export type SixtyfourJobCounts = {
	/** Total items tracked for this Job, not its credit usage. */
	total?: number | null;
	/** Tracked items that finished successfully. */
	succeeded?: number | null;
	/** Tracked items that failed or were canceled. */
	failed?: number | null;
	/** Tracked items still waiting or running. */
	pending?: number | null;
};

export type SixtyfourJobDownloadLinkFile = {
	/** Result file name. */
	filename?: string | null;
	/** MIME type of the CSV or NDJSON result file. */
	content_type?: string | null;
	/** Number of rows in the result file. */
	row_count?: number | null;
	/** Private link for this one file. Open in a browser, or POST its fragment as a ticket form field to the URL before the #. */
	url?: string | null;
	/** UTC time when this link expires, at most ten minutes after issue. */
	expires_at?: string | null;
};

export type SixtyfourJobDownloadLinks = {
	/** Download links for the highest result block, in result order. */
	files?: Array<SixtyfourJobDownloadLinkFile> | null;
};

export type SixtyfourJobError = {
	/** Stable error code for identifying the job failure in code. */
	error_code?: SixtyfourV1ErrorCode | null;
	/** Human-readable explanation of the job failure. */
	detail?: string | null;
};

export type SixtyfourJobHistoryItem = {
	/** Job identifier, normally prefixed with `job_`. Store it exactly as returned. GET /v1/jobs/{job_id} also accepts IDs returned by unversioned endpoints. */
	job_id?: string | null;
	/** Current Job status. Stop polling on `succeeded`, `failed` or `canceled`. */
	status?: string | null;
	/** UTC timestamp when the job was created, in ISO 8601 format. */
	created_at?: string | null;
	/** Seconds before the next poll. Present only while the Job is queued or running. */
	next_poll_after?: number | null;
	/** Operation-specific progress while queued or running; omitted when unavailable. */
	progress?: Record<string, SixtyfourJsonValue> | null;
	/** Successful output when available; bulk jobs may return download links. */
	result?: SixtyfourJsonValue | null;
	/** Failure details when available; omitted otherwise. */
	error?: SixtyfourJobError | null;
	/** Feedback instructions naming this public Job, accepted by POST /v1/feedback. */
	feedback?: string | null;
	/** Fields belonging to standalone intelligence structured data, including echoed input fields. */
	output_fields?: Array<string> | null;
	/** Execution attempt identifier, when available. */
	run_id?: string | null;
	/** Browser link to the run workspace, when available. */
	workspace_url?: string | null;
	/** Contact lookups requested by this Job, in execution order. */
	contact_types?: Array<string> | null;
	/** Atlas investigation this research run belongs to. */
	investigation?: SixtyfourJobInvestigationReference | null;
	/** UTC time the Job completed, when available. */
	completed_at?: string | null;
	/** Action performed by the Job. */
	operation?: SixtyfourJobOperation | null;
	/** Input record counts, when available. */
	counts?: SixtyfourJobCounts | null;
	/** Net credits captured at retrieval, including refunds. May change after the Job finishes; null when unavailable, unknown, or withheld by spend permissions. */
	charge_credits?: number | null;
	/** Time cancellation was requested, in UTC ISO 8601 format. Null when no cancellation was requested. */
	cancel_requested_at?: string | null;
};

export type SixtyfourJobHistoryPage = {
	/** Jobs in this page, ordered newest first. */
	items?: Array<SixtyfourJobHistoryItem> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourJobInvestigationReference = {
	/** Identifier of the Atlas investigation this Job belongs to. */
	investigation_id?: string | null;
	/** Browser link to the investigation workspace. */
	workspace_url?: string | null;
};

export type SixtyfourJobItem = {
	/** Zero-based position of the input record. */
	index?: number | null;
	/** Your identifier for matching this record to its result. */
	custom_id?: SixtyfourJsonValue | null;
	/** Original input record. */
	input?: SixtyfourJsonValue | null;
	/** Current status of this record. */
	status?: string | null;
	/** Whether all requested contact lookups matched, when requested. Omitted by default. A completed lookup without a match is not a failed item. */
	matched?: boolean | null;
	/** Answer for this record, when available. */
	result?: SixtyfourJsonValue | null;
	/** Failure details for this record. Null when no error occurred. */
	error?: SixtyfourJobError | null;
};

export type SixtyfourJobItemPage = {
	/** Records in this page, in input order. */
	items?: Array<SixtyfourJobItem> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourJobOperation = string;

export type SixtyfourLinkedInField = {
	/** Pass this key in `fields` when creating a LinkedIn monitor. */
	key?: string | null;
	/** Name of the field. */
	label?: string | null;
};

export type SixtyfourLinkedInFieldPage = {
	/** Every LinkedIn profile field a monitor can watch. */
	items?: Array<SixtyfourLinkedInField> | null;
	/** Always null. Every field is returned in one page. */
	next_cursor?: string | null;
};

export type SixtyfourMonitor = {
	/** Monitor identifier. */
	monitor_id?: string | null;
	/** `research` or `linkedin`. */
	type?: string | null;
	/** Name of the monitor. */
	name?: string | null;
	/** `starting` while rows from a file are still being added, `active` when it runs on schedule, `paused` when switched off, `failed` when adding rows failed, `canceled` when canceled. */
	status?: string | null;
	/** What each row is. */
	subject_type?: string | null;
	/** The watched fields. */
	fields?: Record<string, SixtyfourJsonValue> | null;
	/** How often the monitor checks its rows. */
	frequency?: string | null;
	/** Research depth for each check. */
	tier?: string | null;
	/** Additional research instructions. Null when none were set. */
	research_plan?: string | null;
	/** If true, the monitor runs on its schedule. */
	is_active?: boolean | null;
	/** Why the monitor is not running. Null when it is running. */
	disabled_reason?: string | null;
	/** Events sent to `webhook_url`. */
	webhook_event_types?: Array<string> | null;
	/** Your own data stored on the monitor. */
	metadata?: Record<string, SixtyfourJsonValue> | null;
	/** Number of rows in the monitor. */
	row_count?: number | null;
	/** Number of rows that are still checked. */
	active_row_count?: number | null;
	/** Start time of the most recent check in UTC. Null before the first check. */
	last_run_at?: string | null;
	/** Up to three upcoming check times in UTC. Empty when not running. */
	next_run_times?: Array<string> | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
};

export type SixtyfourMonitorPage = {
	/** Monitors in this page, newest first. */
	items?: Array<SixtyfourMonitor> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourMonitorRow = {
	/** Row identifier. */
	row_id?: string | null;
	/** Monitor the row belongs to. */
	monitor_id?: string | null;
	/** Name of the row, made from the monitor name and the row's key values. */
	name?: string | null;
	/** The row as you sent it. */
	subject?: Record<string, SixtyfourJsonValue> | null;
	/** Current value of each watched field. */
	values?: Record<string, SixtyfourJsonValue> | null;
	/** If true, the row is checked. */
	is_active?: boolean | null;
	/** Why the row is not checked. Null when it is. */
	disabled_reason?: string | null;
	/** Time of the row's most recent check in UTC. */
	last_run_at?: string | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
};

export type SixtyfourMonitorRowPage = {
	/** Rows in this page, in the order they were added. */
	items?: Array<SixtyfourMonitorRow> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourMonitorRowsAdded = {
	/** Monitor receiving the rows. */
	monitor_id?: string | null;
	/** Number of rows accepted in this batch. Retries return the same count. */
	rows_added?: number | null;
};

export type SixtyfourMonitorRun = {
	/** Run identifier. */
	run_id?: string | null;
	/** `running`, `succeeded` or `failed`. */
	status?: string | null;
	/** Start time in UTC, in ISO 8601 format. */
	started_at?: string | null;
	/** Finish time in UTC. Null while running. */
	completed_at?: string | null;
	/** Rows the run covers. */
	rows_total?: number | null;
	/** Rows checked so far. */
	rows_checked?: number | null;
	/** Rows whose check failed. */
	rows_failed?: number | null;
	/** Rows that were skipped. */
	rows_skipped?: number | null;
	/** Rows where at least one watched field changed. */
	rows_changed?: number | null;
};

export type SixtyfourMonitorRunPage = {
	/** Runs in this page, newest first. */
	items?: Array<SixtyfourMonitorRun> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourMonitorRunStarted = {
	/** Monitor identifier. */
	monitor_id?: string | null;
	/** Always `accepted`. If the previous run is still going, no new run starts. */
	status?: string | null;
};

export type SixtyfourPublicFile = {
	/** File identifier to use as input_file_id. */
	file_id?: string | null;
	/** Name of the file. */
	filename?: string | null;
	/** File format. */
	format?: string | null;
	/** File size in bytes. */
	bytes?: number | null;
	/** Number of records, when available. */
	row_count?: number | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Download URL expiry time in UTC, in ISO 8601 format. */
	expires_at?: string | null;
};

export type SixtyfourPublicFilePage = {
	/** Files in this page. */
	items?: Array<SixtyfourPublicFile> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourPublicJobError = {
	/** Human-readable explanation of why the request failed. */
	detail?: string | null;
	/** Stable error code for handling the failure in code. Do not branch on the wording of `detail`. */
	error_code?: SixtyfourV1ErrorCode | null;
	/** Request identifier, equal to the X-Request-Id response header. Quote this value when contacting support. */
	request_id?: string | null;
	/** If true, retrying the request can succeed without changing its inputs; respect Retry-After when present. If false, correct the request or resolve the reported condition before retrying. */
	retryable?: boolean | null;
	/** Dot-separated path to the parameter that caused the error, such as `body.lead` or `header.Idempotency-Key`. Null when the error is not tied to a parameter. */
	param?: string | null;
};

export type SixtyfourPublicListCreated = {
	/** List identifier, as returned when the list is created. */
	list_id?: string | null;
	/** Job building the list. Poll this Job until it finishes. */
	job_id?: string | null;
	/** Current list status: building, ready or failed. */
	status?: string | null;
};

export type SixtyfourPublicListDeleted = {
	/** List identifier, as returned when the list is created. */
	list_id?: string | null;
	/** If true, the list is deleted. If false, it remains available. */
	deleted?: boolean | null;
};

export type SixtyfourPublicListPage = {
	/** Lists in this page. */
	items?: Array<SixtyfourPublicListResponse> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourPublicListResponse = {
	/** List identifier, as returned when the list is created. */
	list_id?: string | null;
	/** Name of the list. */
	name?: string | null;
	/** Kind of records in the list: people or companies. */
	entity_type?: string | null;
	/** Current list status: building, ready or failed. */
	status?: string | null;
	/** Number of records in the list, when available. */
	size?: number | null;
	/** How the list was created. */
	source_type?: string | null;
	/** Number of records available from the source, when known. */
	source_total_available?: number | null;
	/** Column containing record identifiers when the source is a file. */
	id_column?: string | null;
	/** Input records that could not be matched, when known. */
	unresolved_count?: number | null;
	/** Explanation of a failed list build, when available. */
	error_message?: string | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
};

export type SixtyfourPublicListRowsPage = {
	/** Record identifiers in this page. */
	items?: Array<string> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourPublicVerifyEmailResponse = {
	/** Email address checked. */
	email?: string | null;
	/** Whether the address can receive mail: valid, risky, invalid or unknown. */
	status?: string | null;
	/** Likelihood that the address can receive mail, from 0 to 100. Higher is better. Null when unavailable. */
	score?: number | null;
};

export type SixtyfourReportDocument = {
	report?: Record<string, SixtyfourJsonValue> | null;
	cached?: boolean | null;
	generated_at?: string | null;
	as_of?: string | null;
	current?: boolean | null;
};

export type SixtyfourReportHistoryEntry = {
	report_id?: string | null;
	number?: number | null;
	name?: string | null;
	published_at?: string | null;
	revised?: boolean | null;
};

export type SixtyfourReportHistoryPage = {
	items?: Array<SixtyfourReportHistoryEntry> | null;
	next_cursor?: string | null;
};

export type SixtyfourReportJob = {
	job_id?: string | null;
	/** `completed` means the PDF is downloadable; `superseded` means a revision replaced this job before it finished. */
	status?: string | null;
	/** The workspace snapshot this report covers. Research that is still running moves on from it; the next report covers what it added. */
	workspace_hash?: string | null;
	requested_at?: string | null;
	completed_at?: string | null;
	error?: string | null;
	/** True when an up-to-date report already existed. */
	cached?: boolean | null;
	byte_size?: number | null;
	/** True when this build covers findings from before your request: one more build, from the newest findings, starts when it ends. */
	follow_up?: boolean | null;
};

export type SixtyfourRowEvent = {
	/** Event identifier. */
	event_id?: string | null;
	/** Identifier shared by the events of one check. */
	event_group_id?: string | null;
	/** Type of event, such as `monitor.field.changed`. */
	event_type?: string | null;
	/** The field the event is about. Null for events about the whole check. */
	field?: string | null;
	/** Value before the change. */
	previous_value?: string | null;
	/** Value after the change. */
	current_value?: string | null;
	/** Additional detail about the event. */
	payload?: Record<string, SixtyfourJsonValue> | null;
	/** Event time in UTC, in ISO 8601 format. */
	created_at?: string | null;
};

export type SixtyfourRowEventPage = {
	/** Events, newest first. */
	items?: Array<SixtyfourRowEvent> | null;
	/** Always null. Use `page_size` to read more events. */
	next_cursor?: string | null;
};

export type SixtyfourSavedConnection = {
	/** Connection name. Agents and runs refer to the connection by this name. */
	name?: string | null;
	/** What the connection is for. Empty when none was given. */
	description?: string | null;
	/** HTTPS URL of the API. */
	base_url?: string | null;
	/** How the secret is sent. */
	sign_in?: SixtyfourSignIn | null;
	/** Requests agents may make. Null means GET and HEAD on any path under `base_url`. */
	allowed_requests?: Array<string> | null;
	/** Last four characters of the secret. The secret itself is never returned. */
	secret_last4?: string | null;
	/** Creation time in UTC. */
	created_at?: string | null;
	/** Last update time in UTC. */
	updated_at?: string | null;
	/** If true, this request created the connection. If false, it replaced one. */
	created?: boolean | null;
};

export type SixtyfourSavedCorrection = {
	field?: string | null;
	/** The right value. `null` means the field should be empty. */
	value?: SixtyfourJsonValue | null;
	/** `wrong`, `outdated`, or `missed`. */
	kind?: string | null;
	/** What you said we returned. Omitted if not sent; `null` means empty. */
	returned?: SixtyfourJsonValue | null;
	/** The public page you sent. Omitted if none. */
	source_url?: string | null;
};

export type SixtyfourSchedule = {
	/** Schedule identifier. */
	schedule_id?: string | null;
	/** Workflow the schedule runs. */
	workflow_id?: string | null;
	/** Name of the schedule. */
	name?: string | null;
	/** Note about what the schedule is for. */
	description?: string | null;
	/** When the schedule runs, as a 5-field cron expression. */
	cron_expression?: string | null;
	/** IANA timezone the cron expression is read in. */
	timezone?: string | null;
	/** If true, the schedule runs. If false, it is paused. */
	is_active?: boolean | null;
	/** Why the schedule was paused automatically. Null when it was not. */
	disabled_reason?: string | null;
	/** Current user owner. Null when created or resumed with an API key; resuming as a person rebinds ownership to that user. */
	owner_user_id?: string | null;
	/** Up to three upcoming run times in UTC, in ISO 8601 format. Empty when paused. */
	next_run_times?: Array<string> | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
};

export type SixtyfourScheduleDeleted = {
	/** Schedule identifier. */
	schedule_id?: string | null;
	/** If true, the schedule is deleted and no longer runs. */
	deleted?: boolean | null;
};

export type SixtyfourSchedulePage = {
	/** Schedules in this page, newest first. */
	items?: Array<SixtyfourSchedule> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourSearchJob = {
	/** Job identifier, normally prefixed with `job_`. Store it exactly as returned. GET /v1/jobs/{job_id} also accepts IDs returned by unversioned endpoints. */
	job_id?: string | null;
	/** Current Job status. Stop polling on `succeeded`, `failed` or `canceled`. */
	status?: string | null;
	/** UTC timestamp when the job was created, in ISO 8601 format. */
	created_at?: string | null;
	/** Seconds before the next poll. Present only while the Job is queued or running. */
	next_poll_after?: number | null;
	/** Operation-specific progress while queued or running; omitted when unavailable. */
	progress?: Record<string, SixtyfourJsonValue> | null;
	/** Native Search metadata and, for paged Search, the raw rows in `items`. */
	result?: SixtyfourSearchResult | null;
	/** Failure details when available; omitted otherwise. */
	error?: SixtyfourJobError | null;
	/** Feedback instructions naming this public Job, accepted by POST /v1/feedback. */
	feedback?: string | null;
	/** Fields belonging to standalone intelligence structured data, including echoed input fields. */
	output_fields?: Array<string> | null;
	/** Execution attempt identifier, when available. */
	run_id?: string | null;
	/** Browser link to the run workspace, when available. */
	workspace_url?: string | null;
	/** Contact lookups requested by this Job, in execution order. */
	contact_types?: Array<string> | null;
	/** Atlas investigation this research run belongs to. */
	investigation?: SixtyfourJobInvestigationReference | null;
	/** UTC time the Job completed, when available. */
	completed_at?: string | null;
	/** Action performed by the Job. */
	operation?: SixtyfourJobOperation | null;
	/** Input record counts, when available. */
	counts?: SixtyfourJobCounts | null;
	/** Net credits captured at retrieval, including refunds. May change after the Job finishes; null when unavailable, unknown, or withheld by spend permissions. */
	charge_credits?: number | null;
};

export type SixtyfourSearchResult = {
	/** Seed-resolution counts and warnings. Present for seed searches prepared with max_results set to 0. */
	seed_diagnostics?: SixtyfourSeedDiagnostics | null;
	/** Seed-resolution warnings when preparing a saved search. Omitted when unavailable. */
	warnings?: Array<string> | null;
	/** Saved Search identifier, when available. */
	search_id?: string | null;
	/** Records stored for this Job's page or bulk result. */
	count?: number | null;
	/** File containing the result rows, also available through Job items. Absent for seed-only searches (max_results: 0). */
	output_file_id?: string | null;
	/** Raw rows in this Search page. Omitted for bulk Search results. */
	items?: Array<Record<string, SixtyfourJsonValue>> | null;
	/** Cursor for the next page. Null when no additional page remains. */
	next_cursor?: string | null;
	/** Seconds until the next-page cursor expires. */
	cursor_expires_in_seconds?: number | null;
	/** Requested result page size. */
	page_size?: number | null;
	/** Rows returned in this page. */
	page_count?: number | null;
	/** One-based page number. */
	page_number?: number | null;
	/** Final page count when known. */
	total_pages?: number | null;
	/** Upper bound on pages for this Search. */
	max_pages?: number | null;
	/** Maximum rows available for this Search. */
	max_results?: number | null;
	/** Rows still available under the Search limit. */
	remaining_results?: number | null;
	/** Rows returned across pages so far. */
	total_results?: number | null;
	/** Exact number of matches when known. */
	total_available?: number | null;
	/** Lower bound when the exact total is unknown. */
	total_available_lower_bound?: number | null;
	/** Portable parsed filters used by Search. */
	parsed_query?: Record<string, SixtyfourJsonValue> | null;
	/** Original natural-language query, when provided. */
	natural_language_query?: string | null;
	/** Shape used for the result rows. */
	output_shape?: string | null;
	/** Constraints that could not be represented by the result query. */
	unmet_constraints?: Array<string> | null;
	/** Company-filter values omitted because of supported limits. */
	company_filter_truncated?: Record<string, number> | null;
	/** Natural-language execution mode, when a query was provided. */
	query_mode?: string | null;
};

/** How the seeds resolved to profiles. */
export type SixtyfourSeedDiagnostics = {
	seed_type?: string | null;
	supplied?: number | null;
	parsed?: number | null;
	resolved?: number | null;
	skipped?: number | null;
	analyzed?: number | null;
	errors?: Array<string> | null;
	warnings?: Array<string> | null;
	identity_resolution?: SixtyfourIdentityResolutionDiagnostics | null;
};

export type SixtyfourSharedFrom = {
	/** The team that owns the investigation and shared it with yours. */
	team_id?: string | null;
	/** That team's name; null if it could not be read. */
	team_name?: string | null;
	/** What your team may do: a viewer reads and exports, an editor may also run and edit it. */
	tier?: string | null;
};

export type SixtyfourSignIn = {
	/** How the secret is sent: bearer token, header parameter, query parameter, or HTTP Basic */
	type?: string | null;
	/** The header or query parameter the secret goes in, for header and query */
	name?: string | null;
};

export type SixtyfourSkill = {
	/** Skill name. Lowercase letters and digits joined by hyphens. */
	name?: string | null;
	/** When an agent should read the skill. */
	description?: string | null;
	/** The whole skill as saved: frontmatter, then instructions. */
	markdown?: string | null;
	/** Current version. Send it to replace or delete the skill. */
	version?: string | null;
};

export type SixtyfourSkillActionPresentation = {
	/** Whether the action is enabled, hidden, disabled, confirmation-gated, or refused. */
	state?: string | null;
	/** Policy reason code, when one applies. */
	reason?: string | null;
	/** Reason or confirmation message shown to the caller. */
	message?: string | null;
	/** Confirmation code required to perform a confirmation-gated action. */
	confirm?: string | null;
};

export type SixtyfourSkillDeleted = {
	/** Skill name. */
	name?: string | null;
	/** If true, the skill is deleted and agents no longer see it. */
	deleted?: boolean | null;
};

export type SixtyfourSkillPage = {
	/** Skills in this page, ordered by name. */
	items?: Array<SixtyfourSkill> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
	/** Policy presentation for team skill actions. */
	actions?: Record<string, SixtyfourSkillActionPresentation> | null;
};

export type SixtyfourSnapshot = {
	/** The point in time, in UTC. */
	as_of?: string | null;
	/** Fields that changed at this time. */
	changed_fields?: Array<string> | null;
	/** Number of rows that changed at this time. */
	rows_changed?: number | null;
	/** URL that downloads the whole table as it was at this time, as CSV. */
	url?: string | null;
};

export type SixtyfourSnapshotPage = {
	/** Snapshots in this page, newest first. */
	items?: Array<SixtyfourSnapshot> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourStoredBlock = {
	/** Registered block type name (e.g. 'lead_enrichment', 'find_email'). */
	block_name?: string | null;
	/** Block-specific configuration; shape depends on `block_name`. */
	specs?: Record<string, SixtyfourJsonValue> | null;
	/** Block ID. A missing or non-UUID value is replaced with a new UUID on save. */
	block_id?: string | null;
};

export type SixtyfourStoredGraph = {
	/** All blocks in the workflow. */
	blocks?: Array<SixtyfourStoredBlock> | null;
	/** Edges defining the execution order between blocks. */
	edges?: Array<SixtyfourWorkflowEdge> | null;
};

export type SixtyfourTemplate = {
	/** Template ID. A readable name such as `personal-email-enrichment` for a Sixtyfour template, or `<org_id>:<name>` for one your organization owns. */
	template_id?: string | null;
	/** `global` for a Sixtyfour template. `org` for one your organization owns. */
	scope?: string | null;
	/** Display name. */
	name?: string | null;
	/** What the template does. */
	description?: string | null;
	/** Category, such as `Lead Generation`. */
	category?: string | null;
	/** Tags for filtering. */
	tags?: Array<string> | null;
	/** If true, Sixtyfour highlights this template. */
	featured?: boolean | null;
	/** How much setup the template needs. */
	difficulty?: string | null;
	/** Typical time to set up and run. */
	estimated_time?: string | null;
	/** When to use the template. */
	use_case?: string | null;
	/** Block types in the template, in order. */
	preview_blocks?: Array<string> | null;
	/** The template's blocks. Send them as `blocks` to create a workflow from the template. */
	blocks?: SixtyfourJsonValue | null;
	/** Connections between the blocks. Send them as `edges` to create a workflow from the template. */
	edges?: SixtyfourJsonValue | null;
	/** Who wrote the template. */
	author_name?: string | null;
	/** When the template was created. */
	created_at?: string | null;
	/** When the template last changed. */
	updated_at?: string | null;
};

export type SixtyfourTemplatePage = {
	/** Your organization's templates first, newest first with ties ordered by ID. Sixtyfour templates follow, featured first, then ordered by ID. */
	items?: Array<SixtyfourTemplate> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourTestEvent = {
	/** Event type. Send it as `type` to deliver this event to your receiver. */
	type?: string | null;
	/** When Sixtyfour sends this event. */
	description?: string | null;
	/** The body your receiver gets, in the same shape as a real delivery. */
	example?: Record<string, SixtyfourJsonValue> | null;
};

export type SixtyfourTestEventDelivery = {
	/** ID of this delivery, also sent to your receiver in the `Sixtyfour-Test-Run-Id` header. */
	test_event_id?: string | null;
	/** If true, your receiver answered with a 2xx status. */
	delivered?: boolean | null;
	/** HTTP status of the last attempt. Null when your receiver did not answer. */
	status_code?: number | null;
	/** Number of delivery attempts made. */
	attempts?: number | null;
};

export type SixtyfourTestEventPage = {
	/** Every event you can test. */
	items?: Array<SixtyfourTestEvent> | null;
	/** Always null. The list is returned in one page. */
	next_cursor?: string | null;
};

export type SixtyfourV1ErrorCode = string;

export type SixtyfourWorkflow = {
	/** Workflow identifier. */
	workflow_id?: string | null;
	/** Name of the workflow. */
	name?: string | null;
	/** Note about what the workflow does. */
	description?: string | null;
	/** Counter that increases each time the workflow is edited. */
	revision?: number | null;
	/** If true, the workflow cannot be edited. */
	locked?: boolean | null;
	/** Number of blocks in the workflow. */
	block_count?: number | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
	/** Start time of the most recent run in UTC. Null when it has never run. */
	last_run_at?: string | null;
	/** User who owns the workflow. */
	user_id?: string | null;
	/** Organization that owns the workflow. */
	org_id?: string | null;
	/** Team that owns the workflow. */
	team_id?: string | null;
	/** Blocks the workflow runs and the edges that order them. */
	definition?:
		| (
				| SixtyfourStoredGraph
				| Record<string, SixtyfourJsonValue>
				| Array<Record<string, SixtyfourJsonValue>>
		  )
		| null;
};

export type SixtyfourWorkflowBlock = {
	/** Name to use as `block_name` in a workflow definition. */
	block_name?: string | null;
	/** JSON Schema of the block's `specs`. */
	specs_schema?: Record<string, SixtyfourJsonValue> | null;
};

export type SixtyfourWorkflowBlockPage = {
	/** Blocks you can use in a workflow definition. */
	items?: Array<SixtyfourWorkflowBlock> | null;
	/** Always null. Every block is returned in one page. */
	next_cursor?: string | null;
};

export type SixtyfourWorkflowDeleted = {
	/** Workflow identifier. */
	workflow_id?: string | null;
	/** If true, the workflow and its run history are deleted. */
	deleted?: boolean | null;
};

/** A directed edge connecting two blocks in a workflow graph. */
export type SixtyfourWorkflowEdge = {
	/** Source block ID for this edge. */
	from_block_id?: string | null;
	/** Destination block ID for this edge. */
	to_block_id?: string | null;
};

export type SixtyfourWorkflowPage = {
	/** Workflows in this page, most recently created first with ties ordered by ID. */
	items?: Array<SixtyfourWorkflowSummary> | null;
	/** Pass as cursor to read the next page. Null when no more results remain. */
	next_cursor?: string | null;
};

export type SixtyfourWorkflowRow = {
	/** The `job_id` that `POST /workflows/run` returned. */
	run_id?: string | null;
	/** The results file's `block_number`. */
	block?: number | null;
	/** The row's `_row_id`. */
	row?: number | null;
};

export type SixtyfourWorkflowSummary = {
	/** Workflow identifier. */
	workflow_id?: string | null;
	/** Name of the workflow. */
	name?: string | null;
	/** Note about what the workflow does. */
	description?: string | null;
	/** Counter that increases each time the workflow is edited. */
	revision?: number | null;
	/** If true, the workflow cannot be edited. */
	locked?: boolean | null;
	/** Number of blocks in the workflow. */
	block_count?: number | null;
	/** Creation time in UTC, in ISO 8601 format. */
	created_at?: string | null;
	/** Last update time in UTC, in ISO 8601 format. */
	updated_at?: string | null;
	/** Start time of the most recent run in UTC. Null when it has never run. */
	last_run_at?: string | null;
};

export type SixtyfourWorkspaceFileEntriesPage = {
	items?: Array<SixtyfourWorkspaceFileEntry> | null;
	/** Pass as `after` to fetch the next page. */
	next_cursor?: string | null;
};

export type SixtyfourWorkspaceFileEntry = {
	path?: string | null;
	content_type?: string | null;
	size_bytes?: number | null;
	updated_at?: string | null;
	version?: number | null;
	/** For files under attachments/: display name, title, caption, source URL, and provenance. */
	attachment?: Record<string, SixtyfourJsonValue> | null;
};

export type SixtyfourWorkspaceFileList = {
	files?: Array<SixtyfourWorkspaceFileEntry> | null;
};

export type SixtyfourOperationInputs = {
	'account.getBalance': Record<string, never>;
	'account.getCapabilities': Record<string, never>;
	'atlas.continueInvestigation': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		/** Research engine. `GET /v1/atlas/access` reports which ones this organization may run, and what each costs. */
		engine?: 'xhigh' | 'scout';
		/** Direction for this run. On a continue, what to look into next. */
		research_plan?: string | null;
		/** Optional output schema. Atlas researches open-endedly into the workspace either way. */
		struct?: Record<string, SixtyfourJsonValue> | null;
		/** Research until the budget runs out (the Atlas default). Set false to let a run with `struct` stop once every field is answered, charging the turns it used (at least one unit). */
		relentless?: boolean;
		/** How much research to buy, in credits (default: one unit of the engine price), up to 10 units. See [Credits & Pricing](/guides/credits-and-pricing). */
		max_credits?: number | null;
		/** The most minutes of research time; waiting to retry does not count. When reached, the run writes up its findings, which can take a few minutes, and is charged only for the research it used. Default: no limit. */
		max_minutes?: number | null;
		/** An idempotency key you generate. A retry with the same key returns the run already started instead of starting and charging a second one. */
		dispatch_id?: string | null;
	};
	'atlas.exportIdentifiers': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		/** Escape cells a spreadsheet would run as formulas (on by default). Pass false to read the file as data. */
		spreadsheet_safe?: boolean;
	};
	'atlas.generateReport': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		/** Retry after a failed attempt on the same workspace. */
		retry_failed?: boolean;
	};
	'atlas.getAtlasAccess': Record<string, never>;
	'atlas.getEvents': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		/** Cursor from a previous forward page's `next_cursor`. Mutually exclusive with `before`. */
		after?: string | null;
		/** `latest` for the newest window, then the opaque `next_cursor` for the next older window. Mutually exclusive with `after`. */
		before?: string | null;
		/** Only this recursive node's passes. Requires activity access; keep unchanged when following a cursor. */
		node_id?: string | null;
	};
	'atlas.getGraph': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.getHistoryPdf': {
		report_id: string;
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.getInvestigation': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.getReportDocument': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		cached_only?: boolean;
	};
	'atlas.getReportHistory': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		page_size?: number;
		cursor?: string | null;
	};
	'atlas.getReportJob': {
		job_id: string;
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.getReportStatus': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.investigationOutput': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.listFileEntries': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		limit?: number;
		/** Opaque cursor from a previous page's `next_cursor`. */
		after?: string | null;
	};
	'atlas.listFiles': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
	};
	'atlas.listFindings': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		limit?: number;
		/** Opaque cursor from a previous page's `next_cursor`. */
		after?: string | null;
	};
	'atlas.listInvestigations': {
		limit?: number;
		/** Your team's own investigations, the ones other teams shared with it, or both. */
		shared?: 'all' | 'owned' | 'shared';
		/** Cursor from a previous page's `next_cursor`. */
		after?: string | null;
		/** Only investigations in this state. */
		status?: 'created' | 'running' | 'stalled' | 'completed' | 'failed' | null;
		/** Only investigations created at or after this time (ISO 8601). */
		created_after?: string | null;
		/** Only investigations created before this time (ISO 8601). */
		created_before?: string | null;
	};
	'atlas.listLinks': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		limit?: number;
		/** Opaque cursor from a previous page's `next_cursor`. */
		after?: string | null;
	};
	'atlas.reviseReport': {
		/** Investigation id, as returned by list or by an xhigh enrichment. */
		investigation_id: string;
		/** Identifies a revision so an unchanged retry returns the same report job for 24 hours. Reusing a key with a different body returns 409. */
		idempotencyKey?: string;
		/** The corrections to use when rewriting the report. An empty string clears the custom brief. */
		feedback: string;
		/** Uploaded file_<uuid> IDs or bare UUIDs to add as evidence. People may use their own uploads; API keys may use only files uploaded by that key. Default: no added files. */
		evidence?: Array<string>;
	};
	'atlas.startBatch': {
		idempotencyKey?: string;
		leads: Array<SixtyfourBatchLeadInput>;
		engine?: 'xhigh' | 'scout' | null;
		max_credits?: number | null;
		max_minutes?: number | null;
		research_direction?: string | null;
		folder_id?: string | null;
		private?: boolean;
		use_saved_instructions?: boolean;
		/** Uploaded file_<uuid> IDs or bare UUIDs. */
		files?: Array<string>;
	};
	'atlas.startInvestigation': {
		/** Research engine. `GET /v1/atlas/access` reports which ones this organization may run, and what each costs. */
		engine?: 'xhigh' | 'scout';
		/** Direction for this run. On a continue, what to look into next. */
		research_plan?: string | null;
		/** Optional output schema. Atlas researches open-endedly into the workspace either way. */
		struct?: Record<string, SixtyfourJsonValue> | null;
		/** Research until the budget runs out (the Atlas default). Set false to let a run with `struct` stop once every field is answered, charging the turns it used (at least one unit). */
		relentless?: boolean;
		/** How much research to buy, in credits (default: one unit of the engine price), up to 10 units. See [Credits & Pricing](/guides/credits-and-pricing). */
		max_credits?: number | null;
		/** The most minutes of research time; waiting to retry does not count. When reached, the run writes up its findings, which can take a few minutes, and is charged only for the research it used. Default: no limit. */
		max_minutes?: number | null;
		/** An idempotency key you generate. A retry with the same key returns the run already started instead of starting and charging a second one. */
		dispatch_id?: string | null;
		/** Show the run's agent trace in the investigation. Default: true. */
		agent_trace?: boolean;
		/** Generate an intelligence report when research finishes. Default: true. */
		generate_report?: boolean;
		/** Build an org chart with the xHigh research harness. */
		task?: 'org_chart' | null;
		/** Who to investigate, e.g. {"name": "Jane Doe", "company": "Acme"}. */
		lead_info: Record<string, SixtyfourJsonValue>;
		/** Skills to apply by name, such as team/my-skill or sixtyfour/my-skill. Not available for org charts. */
		skills?: Array<string> | null;
		/** Team connections the run may use. Omit to allow all, or pass an empty list to allow none. Not available for org charts. */
		connections?: Array<string> | null;
		/** Title for the investigation. Derived from lead_info when unset. */
		name?: string | null;
		/** Visible only to you, not your team. With an API key, the run is private to the person who created the key. Your team must allow private runs. */
		private?: boolean;
	};
	'connections.deleteConnection': {
		name: string;
	};
	'connections.getConnection': {
		name: string;
	};
	'connections.listConnections': {
		/** Connections per page. Default: 20. Range: 1 to 100. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'connections.saveConnection': {
		name: string;
		/** HTTPS URL of the API. Agents can only call this URL and paths under it. */
		base_url: string;
		/** API key, token or password for the API. Required to create a connection. Omit on a replace to keep the saved secret. Use a read-only credential where you can. */
		secret?: SixtyfourJsonValue;
		/** One line telling agents what the connection is for. */
		description?: string | null;
		/** How the secret is sent. Default: a bearer token in the Authorization header. */
		sign_in?: SixtyfourSignInInput | null;
		/** Username for a `basic` sign-in. The secret is sent as its password. */
		username?: SixtyfourJsonValue;
		/** Requests agents may make, each a method and a path under `base_url`, such as `POST /search`. Omit to allow GET and HEAD on any path. */
		allowed_requests?: Array<string> | null;
		/** If true, fails when a connection with this name already exists instead of replacing it. Default: false. */
		create_only?: boolean;
	};
	'contacts.find': {
		idempotencyKey?: string | null;
		/** One person to look up. Use instead of people or input_file_id. */
		person?: Record<string, SixtyfourJsonValue> | null;
		/** People to look up, up to 100,000 records. Use instead of person or input_file_id. */
		people?: Array<Record<string, SixtyfourJsonValue>> | null;
		/** Contact types to find: work_email, personal_email or phone. Choose 1 to 3 unique values. */
		find: Array<'work_email' | 'personal_email' | 'phone'>;
		/** If true, verifies found email addresses. If false, returns the first address with UNKNOWN status. Default: true. */
		verify_emails?: boolean;
		/** If true, retains whether all requested lookups matched on each Job item. If false, omits matched. Default: false. A completed lookup without a match is not a failed item. */
		include_match_status?: boolean;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
	};
	'contacts.reverseLookup': {
		idempotencyKey?: string | null;
		/** Additional person fields retained as input context. Contact and custom_id fields take precedence. */
		context?: Record<string, SixtyfourJsonValue> | null;
		/** Your identifier for matching this record to its result. */
		custom_id?: string | null;
		/** Email address to look up. Supply exactly one of email or phone. */
		email?: string | null;
		/** Phone number to look up, for example +14155550123. Supply exactly one of phone or email. */
		phone?: string | null;
		/** Person fields to retain as reverse-lookup context. Include the contact selected by by. */
		person?: Record<string, SixtyfourJsonValue> | null;
		/** Which contact in person to look up. This selects the operation when both contacts are present. */
		by?: 'email' | 'phone' | null;
		/** If true, retains whether all requested lookups matched on each Job item. If false, omits matched. Default: false. A completed lookup without a match is not a failed item. */
		include_match_status?: boolean;
		/** Email addresses or phone numbers to look up, up to 100,000 records. Use one contact type per request. */
		items?: Array<SixtyfourReverseItemInput> | null;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
	};
	'contacts.verifyEmail': {
		idempotencyKey?: string | null;
		/** The email address to check. */
		email: string;
	};
	'feedback.getFeedback': {
		feedback_id: string;
	};
	'feedback.listFeedback': {
		/** Only feedback about this Job. Default: all feedback. */
		job_id?: string | null;
		/** Feedback per page. Default: 20. Range: 1 to 100. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'feedback.sendFeedback': {
		/** Reuse to retry the same body safely. A different body with this key fails with `idempotency_key_reused`. */
		idempotencyKey?: string | null;
		/** What happened, in your own words. Default: none. */
		comment?: string | null;
		/** `positive` or `negative`. Default: none. */
		rating?: 'positive' | 'negative' | null;
		/** Fields that were wrong, outdated, or missed, up to 200. Default: none. */
		corrections?: Array<SixtyfourCorrectionInput>;
		/** One of `incorrect_data`, `outdated_data`, `missing_data`, `wrong_match`, `error`, `slow`, `confusing`, `missing_feature`, `billing`, `privacy`, or `other`. Default: none. */
		category?:
			| 'incorrect_data'
			| 'outdated_data'
			| 'missing_data'
			| 'wrong_match'
			| 'error'
			| 'slow'
			| 'confusing'
			| 'missing_feature'
			| 'billing'
			| 'privacy'
			| 'other'
			| null;
		/** `blocked`, `worked_around`, or `minor`. Default: none. */
		impact?: 'blocked' | 'worked_around' | 'minor' | null;
		/** The Job this feedback is about. Send at most one of job_id, dispatch_id and workflow_row. Corrections require one. Omit for general feedback. */
		job_id?: string | null;
		/** The dispatch_id used to start an async People Intelligence or QA Agent job. Resolved within your organization; reads return its job_id. */
		dispatch_id?: string | null;
		/** One row of a workflow run, instead of a whole Job. */
		workflow_row?: SixtyfourWorkflowRowInput | null;
		/** What you were trying to do. Default: none. */
		goal?: string | null;
		/** The endpoint or tool, such as `POST /v1/people/contacts`. Default: none. */
		operation?: string | null;
		/** Who wrote it. Default: none. */
		source?: SixtyfourFeedbackSourceInput | null;
		/** An email address where Sixtyfour may reply. Default: none. */
		reply_to?: string | null;
	};
	'files.createFile': {
		file: FileInput;
	};
	'files.getFile': {
		file_id: string;
	};
	'files.getFiles': {
		page_size?: number;
		cursor?: string | null;
	};
	'files.removeFile': {
		file_id: string;
	};
	'intelligence.enrichLinkedIn': {
		/** Remembers a start so retries return the same Job without another charge. Maximum: 255 characters. A key is unique to one action within your organization. The same key with a different body returns 409 `idempotency_key_reused`. Uploads must match the filename and contents. JSON keys are… */
		idempotencyKey?: string | null;
		/** Full URL of a person's LinkedIn profile. */
		linkedin_url: string;
		/** Fields to extract from the profile. Omit to use the default fields. */
		fields?: Record<string, SixtyfourJsonValue> | null;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
	};
	'intelligence.researchCompanies': {
		/** Remembers a start so retries return the same Job without another charge. Maximum: 255 characters. A key is unique to one action within your organization. The same key with a different body returns 409 `idempotency_key_reused`. Uploads must match the filename and contents. JSON keys are… */
		idempotencyKey?: string | null;
		tier: 'micro' | 'low' | 'medium' | 'high';
		/** Company fields to research. May be empty, including when only people are requested. */
		fields: Record<string, SixtyfourJsonValue>;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
		/** If true, returns each requested field's confidence (0-100), justification and source URLs, nested like the request. Default: false. */
		field_confidence?: boolean | null;
		/** Name of the backing workflow for non-private runs. Defaults to "Bulk Intelligence". */
		workflow_name?: string | null;
		/** One company to research. Use instead of companies or input_file_id. */
		company?: Record<string, SixtyfourJsonValue> | null;
		/** Companies to research, up to 100,000 records. Use instead of company or input_file_id. */
		companies?: Array<Record<string, SixtyfourJsonValue>> | null;
	};
	'intelligence.researchPeople': {
		/** Remembers a start so retries return the same Job without another charge. Maximum: 255 characters. A key is unique to one action within your organization. The same key with a different body returns 409 `idempotency_key_reused`. Uploads must match the filename and contents. JSON keys are… */
		idempotencyKey?: string | null;
		tier: 'micro' | 'low' | 'medium' | 'high';
		/** Fields to research. May be empty when researching one person with person. */
		fields: Record<string, SixtyfourJsonValue>;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
		/** If true, returns each requested field's confidence (0-100), justification and source URLs, nested like the request. Default: false. */
		field_confidence?: boolean | null;
		/** Name of the backing workflow for non-private runs. Defaults to "Bulk Intelligence". */
		workflow_name?: string | null;
		/** One person to research. Use instead of people or input_file_id. */
		person?: Record<string, SixtyfourJsonValue> | null;
		/** People to research, up to 100,000 records. Use instead of person or input_file_id. */
		people?: Array<Record<string, SixtyfourJsonValue>> | null;
		/** If true, the run is visible only to you, or to the API key creator. Only with person, and only on teams that allow private runs. */
		private?: boolean;
		/** Pass/fail policy for each person's `licenses`: a list of objects with `type`, `number`, `issuer` or `state`, and an optional `name`. Adds `credential_verdict` and `credential_licenses` to each result. Also checks a person's `email` and `phone`, and with `max_login_distance_miles` their… */
		credential_policy?: SixtyfourCredentialPolicyInput | null;
	};
	'intelligence.verifyBusiness': {
		/** Remembers a start so retries return the same Job without another charge. Maximum: 255 characters. A key is unique to one action within your organization. The same key with a different body returns 409 `idempotency_key_reused`. Uploads must match the filename and contents. JSON keys are… */
		idempotencyKey?: string | null;
		/** Everything you know about the business. All of it helps find the right one. Fields named as personal ID numbers, bank accounts or passwords, text that labels one ("SSN 123456789"), and US Social Security numbers or IBANs written anywhere are removed before research and never stored. */
		data: Record<string, SixtyfourJsonValue>;
		/** Names of the fields in data to check. Omit to check every field in data. */
		verify?: Array<string> | null;
		/** New fields to find. Map each name to a prompt or a typed field definition, as in Company Intelligence. */
		find?: Record<string, SixtyfourJsonValue>;
		/** Your own ID for this record, returned unchanged and never researched. */
		custom_id?: string | null;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
	};
	'jobs.cancelJob': {
		job_id: string;
	};
	'jobs.createJobDownloadLinks': {
		job_id: string;
	};
	'jobs.getJob': {
		/** Job ID, exactly as returned by a start. IDs from older lookups also work. */
		job_id: string;
	};
	'jobs.listJobItems': {
		job_id: string;
		page_size?: number;
		cursor?: string | null;
		/** Start at the item with this zero-based index instead of a cursor. */
		start_index?: number | null;
		/** Return only these top-level fields of each result. */
		fields?: Array<string> | null;
		/** End the page before the item that would take its items past this many bytes of JSON. A page always has at least one item. */
		max_bytes?: number | null;
	};
	'jobs.listJobs': {
		page_size?: number;
		cursor?: string | null;
		status?: 'queued' | 'running' | 'succeeded' | 'failed' | 'canceled' | null;
		operation?: SixtyfourJobOperationInput | null;
		/** Only list runs of this workflow. */
		workflow_id?: string | null;
	};
	'jobs.startExport': {
		idempotencyKey?: string | null;
		/** Results to export. Choose one of job_id or list_id. */
		from: SixtyfourExportSourceInput;
		/** Download format: csv, json or ndjson. */
		format: 'csv' | 'json' | 'ndjson';
		/** If true, includes retained results from failed items. If false, includes only successful results. Default: false; items without a retained result are omitted. */
		include_failed?: boolean;
	};
	'lists.createList': {
		idempotencyKey?: string | null;
		/** Kind of records to save: people or companies. */
		entity_type: 'people' | 'companies';
		/** Name of the list. */
		name: string;
		/** Records to save. Choose one of ids, input_file_id or job_id. */
		from: SixtyfourListSourceInput;
	};
	'lists.deleteList': {
		list_id: string;
	};
	'lists.getList': {
		list_id: string;
	};
	'lists.listLists': {
		page_size?: number;
		cursor?: string | null;
	};
	'lists.listRows': {
		list_id: string;
		page_size?: number;
		cursor?: string | null;
	};
	'monitors.addMonitorRows': {
		monitor_id: string;
		/** A stable key for this batch. Retrying the same body returns the same result without adding rows again; different rows are rejected. */
		idempotencyKey?: string | null;
		/** Rows to add, from 1 to 100 per request. Use instead of input_file_id. Supplied watched values become starting values. LinkedIn rows contain only linkedin_url. */
		rows?: Array<Record<string, SixtyfourJsonValue>> | null;
		/** Columns identifying each new row, as when creating the monitor. LinkedIn monitors require ["linkedin_url"]. */
		key_columns: Array<string>;
	};
	'monitors.atlasMonitorCheckPrice': Record<string, never>;
	'monitors.cancelMonitor': {
		monitor_id: string;
	};
	'monitors.createMonitor': {
		/** Makes a retry safe. Sending the same request again with the same key returns the monitor the first request created. */
		idempotencyKey?: string | null;
		/** When to run the first check. Existing Atlas investigations default to next_tick; new Atlas queries default to now. now starts it immediately when active; next_tick waits for the schedule. Sentinel checks all rows, including supplied values. Other research tiers initially enrich missing watched… */
		first_check?: 'now' | 'next_tick';
		/** `research` re-researches each row and reports fields that changed. `linkedin` watches LinkedIn profile fields without research. Default: research. */
		type?: 'research' | 'linkedin';
		/** Name of the monitor. */
		name: string;
		/** What each row is: a company or a person. LinkedIn monitors need `person`. Default: company. */
		subject_type?: 'company' | 'person';
		/** Columns that identify a row, such as `domain` or `linkedin_url`. Required for rows, files and workflow sources. LinkedIn monitors need `["linkedin_url"]`. Omit for `atlas` or `atlas_preparation_id`; Atlas supplies the investigation identity. Default: []. */
		key_columns?: Array<string>;
		/** What to watch. For research monitors, an object mapping field names to descriptions or typed field schemas. For LinkedIn monitors, a list of keys from `GET /v1/monitors/linkedin-fields`. Required unless using an Atlas source. With `atlas`, omit for written updates or provide fields for… */
		fields?: Record<string, SixtyfourJsonValue> | Array<string>;
		/** How often to check, such as `1d` or `1w`. Default: `1d` for research monitors, `1w` for LinkedIn monitors. */
		frequency?: string | null;
		/** Research depth for each check. Ignored for LinkedIn monitors. Default: low. */
		tier?: 'micro' | 'low' | 'medium' | 'high' | 'xhigh' | 'sentinel';
		/** Alert conditions, as an object of watched field key to a sentence. A change in that field is reported only when it meets the condition. Default: no conditions. LinkedIn monitors only. */
		criteria?: Record<string, string>;
		/** HTTPS URL that receives the monitor's events. */
		webhook_url?: string | null;
		/** Events sent to `webhook_url`. Default: `["monitor.field.changed"]`. */
		webhook_event_types?: Array<string> | null;
		/** Your own data to store on the monitor. The atlas_monitor key is reserved for server-managed Atlas configuration. */
		metadata?: Record<string, SixtyfourJsonValue> | null;
		/** If true, the monitor runs on its schedule. If false, it is saved paused. Default: true. */
		is_active?: boolean;
		/** Create an Atlas monitor from an investigation_id or a query for a new investigation. No preparation call is needed. fields is optional; omit it for written updates. */
		atlas?: SixtyfourAtlasMonitorSourceInput | null;
		/** The rows to watch, one object per company or person. Use instead of `input_file_id` or `source`. */
		rows?: Array<Record<string, SixtyfourJsonValue>>;
	};
	'monitors.downloadSnapshot': {
		monitor_id: string;
		as_of: string;
		/** Only return the first rows, for a preview. Omit for the whole table. */
		page_size?: number | null;
	};
	'monitors.exportSnapshots': {
		monitor_id: string;
		/** The `as_of` times of the snapshots to include. Omit to include every snapshot from `start` to `end`. */
		timestamps?: Array<string> | null;
		/** `as_of` times to leave out. */
		exclude?: Array<string>;
		/** Earliest snapshot time to include, in UTC. */
		start?: string | null;
		/** Latest snapshot time to include, in UTC. */
		end?: string | null;
	};
	'monitors.getMonitor': {
		monitor_id: string;
	};
	'monitors.getMonitorRow': {
		monitor_id: string;
		row_id: string;
	};
	'monitors.investigationMonitors': {
		investigation_id: string;
		cursor?: string | null;
		page_size?: number;
	};
	'monitors.listLatestChanges': {
		monitor_id: string;
	};
	'monitors.listLinkedinFields': Record<string, never>;
	'monitors.listMonitorRows': {
		monitor_id: string;
		/** Rows per page. Default: 100. Range: 1 to 1000. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'monitors.listMonitorRuns': {
		monitor_id: string;
		/** Runs per page. Default: 100. Range: 1 to 500. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'monitors.listMonitors': {
		/** If true, returns only monitors that are running. Default: false. */
		active_only?: boolean;
		/** If false, leaves out canceled monitors. Default: true. */
		include_canceled?: boolean;
		/** Monitors per page. Default: 50. Range: 1 to 200. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'monitors.listRowEvents': {
		monitor_id: string;
		row_id: string;
		/** Only return events about this field. */
		field?: string | null;
		/** Only return the events of one check. */
		event_group_id?: string | null;
		/** If true, also returns an event for each finished check that found no change. Default: false. */
		include_completions?: boolean;
		/** Events to return. Default: 20. Range: 1 to 500. */
		page_size?: number;
	};
	'monitors.listRunChanges': {
		monitor_id: string;
		run_id: string;
		/** Rows per page. Default: 100. Range: 1 to 500. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'monitors.listSnapshots': {
		monitor_id: string;
		/** Earliest snapshot time to return, in UTC. */
		start?: string | null;
		/** Latest snapshot time to return, in UTC. */
		end?: string | null;
		/** Snapshots per page. Default: 100. Range: 1 to 500. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'monitors.markRead': {
		event_id: string;
	};
	'monitors.prepareAtlasMonitorEndpoint': {
		investigation_id: string;
		instruction: string;
		mode?: 'fields' | 'developments';
		fields?: Record<string, SixtyfourJsonValue> | null;
	};
	'monitors.startMonitorRun': {
		monitor_id: string;
	};
	'monitors.updateMonitor': {
		monitor_id: string;
		/** Atlas only: replace watch instructions. The next check establishes a fresh baseline; previous updates stay unchanged. */
		research_plan?: string | null;
		/** Atlas only: replace typed output fields, or send {} for written updates. The next check establishes a fresh baseline. */
		fields?: Record<string, SixtyfourJsonValue> | null;
		/** New name. Omit to keep the current one. */
		name?: string | null;
		/** New check frequency. Omit to keep the current one. */
		frequency?: string | null;
		/** New research depth. Omit to keep the current one. */
		tier?: 'micro' | 'low' | 'medium' | 'high' | 'xhigh' | 'sentinel' | null;
		/** New webhook URL. Omit to keep the current one. */
		webhook_url?: string | null;
		/** Replaces the events sent to `webhook_url`. Omit to keep the current ones. */
		webhook_event_types?: Array<string> | null;
		/** Replaces your metadata while preserving server-managed Atlas configuration. Omit to keep the current value. */
		metadata?: Record<string, SixtyfourJsonValue> | null;
		/** Replaces every alert condition. Send `{}` to clear them. Omit to keep the current ones. LinkedIn monitors only. */
		criteria?: Record<string, string>;
		/** If false, pauses the monitor. If true, resumes it. Omit to leave it unchanged. */
		is_active?: boolean | null;
	};
	'monitors.updateMonitorRow': {
		monitor_id: string;
		row_id: string;
		/** If false, the row is no longer checked. If true, it is checked again. */
		is_active: boolean;
	};
	'monitors.updates': {
		investigation_id?: string | null;
		folder_id?: string | null;
		cursor?: string | null;
		page_size?: number;
	};
	'schedules.createSchedule': {
		/** Workflow to run on this schedule. */
		workflow_id: string;
		/** Name of the schedule. */
		name: string;
		/** When to run, as a 5-field cron expression. For example, `0 9 * * 1` runs every Monday at 09:00. */
		cron_expression: string;
		/** IANA timezone the cron expression is read in, such as America/Los_Angeles. Default: UTC. */
		timezone?: string;
		/** Note about what the schedule is for. */
		description?: string | null;
		/** If true, the schedule runs. If false, it is saved paused. Default: true. */
		is_active?: boolean;
	};
	'schedules.deleteSchedule': {
		schedule_id: string;
	};
	'schedules.getSchedule': {
		schedule_id: string;
	};
	'schedules.listSchedules': {
		/** Only return schedules for this workflow. */
		workflow_id?: string | null;
		/** Schedules per page. Default: 20. Range: 1 to 100. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'schedules.updateSchedule': {
		schedule_id: string;
		/** New name. Omit to keep the current one. */
		name?: string | null;
		/** New 5-field cron expression. Omit to keep the current one. */
		cron_expression?: string | null;
		/** New IANA timezone. Omit to keep the current one. */
		timezone?: string | null;
		/** New note. Omit to keep the current one. */
		description?: string | null;
		/** If true, resumes the schedule and makes the caller its owner. If false, pauses it. Omit to leave it unchanged. */
		is_active?: boolean | null;
	};
	'search.companies': {
		idempotencyKey?: string | null;
		/** Filter query. Use instead of query, simple_filters, parsed_query, seeds or search_id. */
		filters?: Record<string, SixtyfourJsonValue> | null;
		/** Filters with Mongo-style operators. Use instead of query, filters, parsed_query, seeds or search_id. */
		simple_filters?: Record<string, SixtyfourJsonValue> | null;
		/** Structured filter set from a previous Search result. Use instead of query, filters, simple_filters, seeds or search_id. */
		parsed_query?: Record<string, SixtyfourJsonValue> | null;
		/** Natural-language description of matching records. Use instead of filters, simple_filters, parsed_query, seeds or search_id. */
		query?: string | null;
		/** Example people to find similar profiles, up to 1,000 records. Only for people search; use instead of filters, query or search_id. */
		seeds?: Array<Record<string, SixtyfourJsonValue> | string> | null;
		/** Natural-language guidance for finding similar people. Only with seeds. */
		guidance?: string | null;
		/** Saved search to run. Use instead of filters, simple_filters, parsed_query, query or seeds. */
		search_id?: string | null;
		/** Exclusive cursor returned by a previous paged Search result. Send it alone to continue that search. */
		cursor?: string | null;
		/** Return one page of this many records. Use instead of the bulk Job result. Range: 1 to 100. */
		page_size?: number | null;
		/** Maximum records across all pages. Bulk default: 10. With seeds, use 0 to prepare a saved search without retrieving or charging for rows. For a paged Search, omission uses the caller's Search limit. */
		max_results?: number | null;
		/** For natural-language queries, `standard` uses the existing filter planner; `deep` uses deep research. Omission preserves the deep-search default. */
		query_mode?: 'standard' | 'deep' | null;
		/** Shape of returned rows. Paged Search defaults to `raw`; bulk Search retains `workflow` rows. */
		output_shape?: 'raw' | 'workflow' | null;
		/** Lists whose members to exclude. Omit to exclude none. Limit: 5 by default, up to 10 with a higher organization limit. */
		exclude_list_ids?: Array<string> | null;
		/** Identifiers to exclude as a post-filter. People mode accepts LinkedIn public IDs or profile URLs; company mode accepts LinkedIn company IDs, company URLs or domains. Up to 1,000 values. */
		exclude_entity_ids?: Array<string> | null;
		/** If true, also matches places near a location in `query`. If false, matches only the location given. Default: true. */
		location_expansion_enabled?: boolean | null;
		/** Expand structured location filters before matching nearby places. */
		expand_structured_location?: boolean;
		/** Search radius for location expansion, in miles. Range: 5 to 200. */
		location_expansion_radius_miles?: number;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
	};
	'search.getCompanyFieldValues': {
		/** Search field whose values to list. Use a field returned by the fields endpoint. */
		field: string;
		/** Maximum values to return. Default: 25. Range: 1 to 100. */
		max_results?: number;
		/** Filters to apply before counting values. Omit to count all matching records. */
		filters?: Record<string, SixtyfourJsonValue> | null;
		/** Simple search filters to apply before counting values. Use instead of filters. */
		simple_filters?: Record<string, SixtyfourJsonValue> | null;
	};
	'search.getPeopleFieldValues': {
		/** Search field whose values to list. Use a field returned by the fields endpoint. */
		field: string;
		/** Maximum values to return. Default: 25. Range: 1 to 100. */
		max_results?: number;
		/** Filters to apply before counting values. Omit to count all matching records. */
		filters?: Record<string, SixtyfourJsonValue> | null;
		/** Simple search filters to apply before counting values. Use instead of filters. */
		simple_filters?: Record<string, SixtyfourJsonValue> | null;
	};
	'search.listCompanyFields': Record<string, never>;
	'search.listPeopleFields': Record<string, never>;
	'search.people': {
		idempotencyKey?: string | null;
		/** Filter query. Use instead of query, simple_filters, parsed_query, seeds or search_id. */
		filters?: Record<string, SixtyfourJsonValue> | null;
		/** Filters with Mongo-style operators. Use instead of query, filters, parsed_query, seeds or search_id. */
		simple_filters?: Record<string, SixtyfourJsonValue> | null;
		/** Structured filter set from a previous Search result. Use instead of query, filters, simple_filters, seeds or search_id. */
		parsed_query?: Record<string, SixtyfourJsonValue> | null;
		/** Natural-language description of matching records. Use instead of filters, simple_filters, parsed_query, seeds or search_id. */
		query?: string | null;
		/** Example people to find similar profiles, up to 1,000 records. Only for people search; use instead of filters, query or search_id. */
		seeds?: Array<Record<string, SixtyfourJsonValue> | string> | null;
		/** Natural-language guidance for finding similar people. Only with seeds. */
		guidance?: string | null;
		/** Saved search to run. Use instead of filters, simple_filters, parsed_query, query or seeds. */
		search_id?: string | null;
		/** Exclusive cursor returned by a previous paged Search result. Send it alone to continue that search. */
		cursor?: string | null;
		/** Return one page of this many records. Use instead of the bulk Job result. Range: 1 to 100. */
		page_size?: number | null;
		/** Maximum records across all pages. Bulk default: 10. With seeds, use 0 to prepare a saved search without retrieving or charging for rows. For a paged Search, omission uses the caller's Search limit. */
		max_results?: number | null;
		/** For natural-language queries, `standard` uses the existing filter planner; `deep` uses deep research. Omission preserves the deep-search default. */
		query_mode?: 'standard' | 'deep' | null;
		/** Shape of returned rows. Paged Search defaults to `raw`; bulk Search retains `workflow` rows. */
		output_shape?: 'raw' | 'workflow' | null;
		/** Lists whose members to exclude. Omit to exclude none. Limit: 5 by default, up to 10 with a higher organization limit. */
		exclude_list_ids?: Array<string> | null;
		/** Identifiers to exclude as a post-filter. People mode accepts LinkedIn public IDs or profile URLs; company mode accepts LinkedIn company IDs, company URLs or domains. Up to 1,000 values. */
		exclude_entity_ids?: Array<string> | null;
		/** If true, also matches places near a location in `query`. If false, matches only the location given. Default: true. */
		location_expansion_enabled?: boolean | null;
		/** Expand structured location filters before matching nearby places. */
		expand_structured_location?: boolean;
		/** Search radius for location expansion, in miles. Range: 5 to 200. */
		location_expansion_radius_miles?: number;
		/** Seconds to wait for the Job to finish. Default: 5. Range: 0 to 20. */
		wait_seconds?: number;
		/** HTTPS URL to notify when the Job finishes. Omit to use polling. */
		webhook_url?: string | null;
	};
	'skills.deleteSkill': {
		name: string;
		/** `version` from your last read of this skill. */
		version: string;
	};
	'skills.getSkill': {
		name: string;
	};
	'skills.listSkills': {
		/** Skills per page. Default: 20. Range: 1 to 100. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'skills.saveSkill': {
		name: string;
		/** The whole skill. Start with YAML frontmatter holding `name` (the same name as in the path) and `description` (when an agent should read the skill, up to 500 characters), then write the instructions. Up to 24,000 characters. */
		markdown: string;
		/** `version` from your last read of this skill. Required to replace a skill. Omit to create one. */
		version?: string | null;
	};
	'templates.getTemplate': {
		template_id: string;
	};
	'templates.listTemplates': {
		/** Only this category, matched exactly. Example: `Lead Generation`. */
		category?: string | null;
		/** If true, only featured templates. */
		featured?: boolean | null;
		/** Only templates with at least one of these tags. */
		tags?: Array<string> | null;
		/** Text to find in the name, description, use case, category or tags. */
		q?: string | null;
		/** Templates per page. Default: 20. Range: 1 to 100. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
	'webhooks.getTestEvent': {
		type: string;
	};
	'webhooks.listTestEvents': Record<string, never>;
	'webhooks.sendTestEvent': {
		/** Event to send. A `type` from `GET /v1/webhooks/test-events`. */
		type: string;
		/** Your public HTTPS receiver URL. */
		url: string;
		/** `auto` signs the event when your organization has a signing secret, as real deliveries do. `required` refuses to send unsigned. Default: `auto`. */
		signing?: 'auto' | 'required';
	};
	'workflows.deleteWorkflow': {
		workflow_id: string;
	};
	'workflows.getWorkflow': {
		workflow_id: string;
		/** Return the editable draft when one exists. Default: true. */
		prefer_draft?: boolean;
	};
	'workflows.listBlocks': Record<string, never>;
	'workflows.listWorkflows': {
		/** Workflows per page. Default: 20. Range: 1 to 100. */
		page_size?: number;
		/** `next_cursor` from the previous page. Omit for the first page. */
		cursor?: string | null;
	};
};

export type SixtyfourOperationOutputs = {
	'account.getBalance': SixtyfourBalance;
	'account.getCapabilities': SixtyfourAccountCapabilities;
	'atlas.continueInvestigation': SixtyfourInvestigationRunStarted;
	'atlas.exportIdentifiers': FileOutput;
	'atlas.generateReport': SixtyfourReportJob;
	'atlas.getAtlasAccess': SixtyfourAtlasAccess;
	'atlas.getEvents': SixtyfourAgentEventStreamPage;
	'atlas.getGraph': SixtyfourAttributionGraph;
	'atlas.getHistoryPdf': FileOutput;
	'atlas.getInvestigation': SixtyfourInvestigationDetail;
	'atlas.getReportDocument': SixtyfourReportDocument | SixtyfourReportJob;
	'atlas.getReportHistory': SixtyfourReportHistoryPage;
	'atlas.getReportJob': SixtyfourReportJob;
	'atlas.getReportStatus': SixtyfourReportJob;
	'atlas.investigationOutput': Record<string, SixtyfourJsonValue>;
	'atlas.listFileEntries': SixtyfourWorkspaceFileEntriesPage;
	'atlas.listFiles': SixtyfourWorkspaceFileList;
	'atlas.listFindings': SixtyfourFindingsPage;
	'atlas.listInvestigations': SixtyfourInvestigationList;
	'atlas.listLinks': SixtyfourFindingLinksPage;
	'atlas.reviseReport': SixtyfourReportJob;
	'atlas.startBatch': SixtyfourBatchInvestigations;
	'atlas.startInvestigation': SixtyfourInvestigationRunStarted;
	'connections.deleteConnection': SixtyfourConnectionDeleted;
	'connections.getConnection': SixtyfourConnection;
	'connections.listConnections': SixtyfourConnectionPage;
	'connections.saveConnection': SixtyfourSavedConnection;
	'contacts.find': SixtyfourJob;
	'contacts.reverseLookup': SixtyfourJob;
	'contacts.verifyEmail': SixtyfourPublicVerifyEmailResponse;
	'feedback.getFeedback': SixtyfourFeedback;
	'feedback.listFeedback': SixtyfourFeedbackPage;
	'feedback.sendFeedback': SixtyfourFeedbackReceipt;
	'files.createFile': SixtyfourPublicFile | SixtyfourFileUploadTicket;
	'files.getFile': SixtyfourPublicFile;
	'files.getFiles': SixtyfourPublicFilePage;
	'files.removeFile': SixtyfourDeletedFile;
	'intelligence.enrichLinkedIn': SixtyfourJob;
	'intelligence.researchCompanies': SixtyfourJob;
	'intelligence.researchPeople': SixtyfourJob;
	'intelligence.verifyBusiness': SixtyfourJob;
	'jobs.cancelJob': SixtyfourCancelledJob;
	'jobs.createJobDownloadLinks': SixtyfourJobDownloadLinks;
	'jobs.getJob': SixtyfourJob;
	'jobs.listJobItems': SixtyfourJobItemPage;
	'jobs.listJobs': SixtyfourJobHistoryPage;
	'jobs.startExport': SixtyfourJob;
	'lists.createList': SixtyfourPublicListCreated;
	'lists.deleteList': SixtyfourPublicListDeleted;
	'lists.getList': SixtyfourPublicListResponse;
	'lists.listLists': SixtyfourPublicListPage;
	'lists.listRows': SixtyfourPublicListRowsPage;
	'monitors.addMonitorRows':
		| SixtyfourMonitorRowPage
		| SixtyfourMonitorRowsAdded;
	'monitors.atlasMonitorCheckPrice': SixtyfourAtlasMonitorCheckPrice;
	'monitors.cancelMonitor': SixtyfourMonitor;
	'monitors.createMonitor': SixtyfourMonitor;
	'monitors.downloadSnapshot': FileOutput;
	'monitors.exportSnapshots': FileOutput;
	'monitors.getMonitor': SixtyfourMonitor;
	'monitors.getMonitorRow': SixtyfourMonitorRow;
	'monitors.investigationMonitors': SixtyfourAtlasMonitorPage;
	'monitors.listLatestChanges': Record<string, Record<string, string>>;
	'monitors.listLinkedinFields': SixtyfourLinkedInFieldPage;
	'monitors.listMonitorRows': SixtyfourMonitorRowPage;
	'monitors.listMonitorRuns': SixtyfourMonitorRunPage;
	'monitors.listMonitors': SixtyfourMonitorPage;
	'monitors.listRowEvents': SixtyfourRowEventPage;
	'monitors.listRunChanges': SixtyfourChangedRowPage;
	'monitors.listSnapshots': SixtyfourSnapshotPage;
	'monitors.markRead': SixtyfourAtlasUpdateRead;
	'monitors.prepareAtlasMonitorEndpoint': SixtyfourAtlasMonitorPreparation;
	'monitors.startMonitorRun': SixtyfourMonitorRunStarted;
	'monitors.updateMonitor': SixtyfourMonitor;
	'monitors.updateMonitorRow': SixtyfourMonitorRow;
	'monitors.updates': SixtyfourAtlasUpdatePage;
	'schedules.createSchedule': SixtyfourSchedule;
	'schedules.deleteSchedule': SixtyfourScheduleDeleted;
	'schedules.getSchedule': SixtyfourSchedule;
	'schedules.listSchedules': SixtyfourSchedulePage;
	'schedules.updateSchedule': SixtyfourSchedule;
	'search.companies': SixtyfourSearchJob;
	'search.getCompanyFieldValues': SixtyfourFieldValuesResponse;
	'search.getPeopleFieldValues': SixtyfourFieldValuesResponse;
	'search.listCompanyFields': SixtyfourFieldsResponse;
	'search.listPeopleFields': SixtyfourFieldsResponse;
	'search.people': SixtyfourSearchJob;
	'skills.deleteSkill': SixtyfourSkillDeleted;
	'skills.getSkill': SixtyfourSkill;
	'skills.listSkills': SixtyfourSkillPage;
	'skills.saveSkill': SixtyfourSkill;
	'templates.getTemplate': SixtyfourTemplate;
	'templates.listTemplates': SixtyfourTemplatePage;
	'webhooks.getTestEvent': SixtyfourTestEvent;
	'webhooks.listTestEvents': SixtyfourTestEventPage;
	'webhooks.sendTestEvent': SixtyfourTestEventDelivery;
	'workflows.deleteWorkflow': SixtyfourWorkflowDeleted;
	'workflows.getWorkflow': SixtyfourWorkflow;
	'workflows.listBlocks': SixtyfourWorkflowBlockPage;
	'workflows.listWorkflows': SixtyfourWorkflowPage;
};
