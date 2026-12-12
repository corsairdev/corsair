// Generated with endpoints/operation-types.ts from Glean's OpenAPI spec:
// one entry per operation in glean-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { gleanSchemaEntry } from './openapi-schema';
import { createGleanOperation as op } from './operations';

export const gleanEndpointsNested = {
	adminAgents: {
		list: op('adminAgents.list'),
	},
	adminIdpGroups: {
		get: op('adminIdpGroups.get'),
		list: op('adminIdpGroups.list'),
	},
	adminOauthClients: {
		get: op('adminOauthClients.get'),
		list: op('adminOauthClients.list'),
	},
	adminRequests: {
		create: op('adminRequests.create'),
		get: op('adminRequests.get'),
		list: op('adminRequests.list'),
		resolve: op('adminRequests.resolve'),
	},
	adminUsage: {
		search: op('adminUsage.search'),
	},
	adminUsageLimits: {
		apply: op('adminUsageLimits.apply'),
		evaluate: op('adminUsageLimits.evaluate'),
		list: op('adminUsageLimits.list'),
		reset: op('adminUsageLimits.reset'),
		upsert: op('adminUsageLimits.upsert'),
	},
	agentRuns: {
		cancel: op('agentRuns.cancel'),
		create: op('agentRuns.create'),
		get: op('agentRuns.get'),
		list: op('agentRuns.list'),
		respond: op('agentRuns.respond'),
	},
	agentVersions: {
		create: op('agentVersions.create'),
		delete: op('agentVersions.delete'),
		get: op('agentVersions.get'),
		list: op('agentVersions.list'),
	},
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		get: op('agents.get'),
		getSchemas: op('agents.getSchemas'),
		search: op('agents.search'),
		update: op('agents.update'),
	},
	chats: {
		cancel: op('chats.cancel'),
		create: op('chats.create'),
		update: op('chats.update'),
	},
	departments: {
		get: op('departments.get'),
		list: op('departments.list'),
	},
	documents: {
		get: op('documents.get'),
		getByUrl: op('documents.getByUrl'),
		getMany: op('documents.getMany'),
		search: op('documents.search'),
	},
	models: {
		list: op('models.list'),
	},
	requests: {
		create: op('requests.create'),
		get: op('requests.get'),
		list: op('requests.list'),
	},
	searchFilters: {
		list: op('searchFilters.list'),
	},
	skillSources: {
		preview: op('skillSources.preview'),
	},
	skillVersions: {
		create: op('skillVersions.create'),
		download: op('skillVersions.download'),
		get: op('skillVersions.get'),
		list: op('skillVersions.list'),
	},
	skills: {
		create: op('skills.create'),
		delete: op('skills.delete'),
		download: op('skills.download'),
		get: op('skills.get'),
		import: op('skills.import'),
		list: op('skills.list'),
		sync: op('skills.sync'),
		update: op('skills.update'),
		validate: op('skills.validate'),
	},
	triggerEvents: {
		preview: op('triggerEvents.preview'),
		search: op('triggerEvents.search'),
	},
	triggerInputs: {
		list: op('triggerInputs.list'),
	},
	triggerPresets: {
		get: op('triggerPresets.get'),
		list: op('triggerPresets.list'),
	},
	triggers: {
		delete: op('triggers.delete'),
		get: op('triggers.get'),
		list: op('triggers.list'),
		update: op('triggers.update'),
	},
	usage: {
		search: op('usage.search'),
	},
	usageLimits: {
		evaluate: op('usageLimits.evaluate'),
	},
	usageSettings: {
		get: op('usageSettings.get'),
		update: op('usageSettings.update'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
} as const;

export const gleanEndpointSchemas = {
	'adminAgents.list': gleanSchemaEntry('adminAgents.list'),
	'adminIdpGroups.get': gleanSchemaEntry('adminIdpGroups.get'),
	'adminIdpGroups.list': gleanSchemaEntry('adminIdpGroups.list'),
	'adminOauthClients.get': gleanSchemaEntry('adminOauthClients.get'),
	'adminOauthClients.list': gleanSchemaEntry('adminOauthClients.list'),
	'adminRequests.create': gleanSchemaEntry('adminRequests.create'),
	'adminRequests.get': gleanSchemaEntry('adminRequests.get'),
	'adminRequests.list': gleanSchemaEntry('adminRequests.list'),
	'adminRequests.resolve': gleanSchemaEntry('adminRequests.resolve'),
	'adminUsage.search': gleanSchemaEntry('adminUsage.search'),
	'adminUsageLimits.apply': gleanSchemaEntry('adminUsageLimits.apply'),
	'adminUsageLimits.evaluate': gleanSchemaEntry('adminUsageLimits.evaluate'),
	'adminUsageLimits.list': gleanSchemaEntry('adminUsageLimits.list'),
	'adminUsageLimits.reset': gleanSchemaEntry('adminUsageLimits.reset'),
	'adminUsageLimits.upsert': gleanSchemaEntry('adminUsageLimits.upsert'),
	'agentRuns.cancel': gleanSchemaEntry('agentRuns.cancel'),
	'agentRuns.create': gleanSchemaEntry('agentRuns.create'),
	'agentRuns.get': gleanSchemaEntry('agentRuns.get'),
	'agentRuns.list': gleanSchemaEntry('agentRuns.list'),
	'agentRuns.respond': gleanSchemaEntry('agentRuns.respond'),
	'agentVersions.create': gleanSchemaEntry('agentVersions.create'),
	'agentVersions.delete': gleanSchemaEntry('agentVersions.delete'),
	'agentVersions.get': gleanSchemaEntry('agentVersions.get'),
	'agentVersions.list': gleanSchemaEntry('agentVersions.list'),
	'agents.create': gleanSchemaEntry('agents.create'),
	'agents.delete': gleanSchemaEntry('agents.delete'),
	'agents.get': gleanSchemaEntry('agents.get'),
	'agents.getSchemas': gleanSchemaEntry('agents.getSchemas'),
	'agents.search': gleanSchemaEntry('agents.search'),
	'agents.update': gleanSchemaEntry('agents.update'),
	'chats.cancel': gleanSchemaEntry('chats.cancel'),
	'chats.create': gleanSchemaEntry('chats.create'),
	'chats.update': gleanSchemaEntry('chats.update'),
	'departments.get': gleanSchemaEntry('departments.get'),
	'departments.list': gleanSchemaEntry('departments.list'),
	'documents.get': gleanSchemaEntry('documents.get'),
	'documents.getByUrl': gleanSchemaEntry('documents.getByUrl'),
	'documents.getMany': gleanSchemaEntry('documents.getMany'),
	'documents.search': gleanSchemaEntry('documents.search'),
	'models.list': gleanSchemaEntry('models.list'),
	'requests.create': gleanSchemaEntry('requests.create'),
	'requests.get': gleanSchemaEntry('requests.get'),
	'requests.list': gleanSchemaEntry('requests.list'),
	'searchFilters.list': gleanSchemaEntry('searchFilters.list'),
	'skillSources.preview': gleanSchemaEntry('skillSources.preview'),
	'skillVersions.create': gleanSchemaEntry('skillVersions.create'),
	'skillVersions.download': gleanSchemaEntry('skillVersions.download'),
	'skillVersions.get': gleanSchemaEntry('skillVersions.get'),
	'skillVersions.list': gleanSchemaEntry('skillVersions.list'),
	'skills.create': gleanSchemaEntry('skills.create'),
	'skills.delete': gleanSchemaEntry('skills.delete'),
	'skills.download': gleanSchemaEntry('skills.download'),
	'skills.get': gleanSchemaEntry('skills.get'),
	'skills.import': gleanSchemaEntry('skills.import'),
	'skills.list': gleanSchemaEntry('skills.list'),
	'skills.sync': gleanSchemaEntry('skills.sync'),
	'skills.update': gleanSchemaEntry('skills.update'),
	'skills.validate': gleanSchemaEntry('skills.validate'),
	'triggerEvents.preview': gleanSchemaEntry('triggerEvents.preview'),
	'triggerEvents.search': gleanSchemaEntry('triggerEvents.search'),
	'triggerInputs.list': gleanSchemaEntry('triggerInputs.list'),
	'triggerPresets.get': gleanSchemaEntry('triggerPresets.get'),
	'triggerPresets.list': gleanSchemaEntry('triggerPresets.list'),
	'triggers.delete': gleanSchemaEntry('triggers.delete'),
	'triggers.get': gleanSchemaEntry('triggers.get'),
	'triggers.list': gleanSchemaEntry('triggers.list'),
	'triggers.update': gleanSchemaEntry('triggers.update'),
	'usage.search': gleanSchemaEntry('usage.search'),
	'usageLimits.evaluate': gleanSchemaEntry('usageLimits.evaluate'),
	'usageSettings.get': gleanSchemaEntry('usageSettings.get'),
	'usageSettings.update': gleanSchemaEntry('usageSettings.update'),
	'users.get': gleanSchemaEntry('users.get'),
	'users.list': gleanSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof gleanEndpointsNested>;

export const gleanEndpointMeta = {
	'adminAgents.list': {
		riskLevel: 'read',
		description:
			'List every agent in the workspace, ordered by name and then by agent_id. Only about the first 2 KB of a name is compared, less when agent_id is long, so names that share that leading part are ordered by agent_id. Each agent has the same shape that Get agent returns. Unlike agent search, the list does not depend on who an agent is shared with, so it includes private and disabled agents. Deleted agents are left out. Use the agent_id with other Platform APIs, for example as a usage limit target. The caller must be able to read all agents, administer agents, or read workspace billing. This operation uses the Glean Platform beta API.',
	},
	'adminIdpGroups.get': {
		riskLevel: 'read',
		description:
			'Get one identity provider (IdP) group by its idp_group_id. An idp_group_id that is not valid, or that names no group that the list returns, returns 404 resource_not_found. A group that was removed from the identity provider returns 404 after Glean reloads the directory. The caller must be able to read the workspace configuration or the workspace billing. This operation uses the Glean Platform beta API.',
	},
	'adminIdpGroups.list': {
		riskLevel: 'read',
		description:
			'List the identity provider (IdP) groups that Glean loads from the directory, ordered by display_name and then by idp_group_id. Only about the first 2 KB of a name is compared, less when idp_group_id is long, so names that share that leading part are ordered by idp_group_id. Use idp_group_id to name a group in other Platform APIs, such as the usage limit evaluation and limit increase request APIs. Usage limits apply only to IdP groups from the datasource instance in usage_settings.user_grouping.idp_group_provider_instance of the get usage settings response, and this API always lists that instance\'s groups. To list only those groups, pass that value in a provider_instance filter of the filters parameter, for example `filters=[{"field":"provider_instance","operator":"EQUALS","values":["okta"]}]`, URL-encoded as `filters=%5B%7B%22field%22%3A%22provider_instance%22%2C%22operator%22%3A%22EQUALS%22%2C%22values%22%3A%5B%22okta%22%5D%7D%5D`. Send a provider filter to list only one provider\'s groups, and a name filter to list only the groups whose display_name contains a value. Internal O365 ownership groups and SharePoint groups are left out. The caller must be able to read the workspace configuration or the workspace billing. This operation uses the Glean Platform beta API.',
	},
	'adminOauthClients.get': {
		riskLevel: 'read',
		description:
			"Get one static OAuth client that an admin created for this workspace. A client that an admin disabled is returned with is_enabled false. A deleted client, a dynamically registered client, one of Glean's own clients, such as Glean Desktop, and an unknown client_id all return 404. The path takes the OAuth client_id, not ai_gateway.usage_client_id. The caller needs admin read or billing read permission. This operation uses the Glean Platform beta API.",
	},
	'adminOauthClients.list': {
		riskLevel: 'read',
		description:
			'List the static OAuth clients that admins created for this workspace, ordered by display_name and then by client_id. Only about the first 2 KB of a name is compared, less when client_id is long, so names that share that leading part are ordered by client_id. Dynamically registered clients and Glean\'s own clients, such as Glean Desktop, are not listed. Disabled clients are left out unless an is_enabled filter includes the value "false". Use filters to find clients by name, client_id, usage_client_id, LLM Gateway access, or supported app. To set a usage limit for a client, send its ai_gateway.usage_client_id, not its client_id, to the usage APIs. The caller needs admin read or billing read permission. This operation uses the Glean Platform beta API.',
	},
	'adminRequests.create': {
		riskLevel: 'destructive',
		description:
			'Requires usage.limit_increase_requests:write, the same scope as personal creation, and current edit permission on the agent, not billing permissions. The caller supplies the agent, client, and a business justification, which returns 400 when blank and the workspace requires one for agent requests. Requester identity comes from authentication; the server assigns the request identifier and current UTC month. Requires shared Platform authentication with the required scope, experimental opt-in, and the existing request-more enablement flag. Missing opt-in or a disabled flag returns 404. This operation uses the Glean Platform beta API.',
	},
	'adminRequests.get': {
		riskLevel: 'read',
		description:
			'Requires admin.usage.limit_increase_requests:read and current workspace billing read permission. Authorization precedes resource disclosure. Owner-only agent reads are not supported. Supported token issuance, experimental opt-in, and request-more enablement are required. Missing opt-in or a disabled flag returns 404. This operation uses the Glean Platform beta API.',
	},
	'adminRequests.list': {
		riskLevel: 'read',
		description:
			'Requires admin.usage.limit_increase_requests:read and current workspace billing read permission. Agent ownership is not queue access. Cursors bind filters and current authorization context. Supported token issuance, experimental opt-in, and request-more enablement are required. Missing opt-in or a disabled flag returns 404, not a successful empty page. A page leaves out a stored request that this API cannot represent; reading that request by identifier returns 503. This operation uses the Glean Platform beta API.',
	},
	'adminRequests.resolve': {
		riskLevel: 'destructive',
		description:
			"Update a pending request with an approval decision or denial. Requires admin.usage.limit_increase_requests:write and current billing edit permission. A pending request can record an approved positive increase amount or be denied with an optional resolution note. PERIOD approval retains the request's stored month and requires the current UTC month; expired approvals return 409 before mutation or approval writes. A successful approval write triggers spend-limit cache refresh before reload; refresh failure logs a warning without failing the decision. The existing backend consumes eligible USER and AGENT current-period grants to raise evaluated and enforced headroom without changing standing rules. This does not add capacity for other targets, integrate usage settings, or promise new delivery or atomicity guarantees. Supported token issuance, experimental opt-in, and request-more enablement are required. Missing opt-in or a disabled flag returns 404. Once enabled and opted in, ONGOING returns typed 503 without reading or modifying the request; its private policy preparation is not shared with this adapter. Use the existing app operation for ongoing user approvals. This operation uses the Glean Platform beta API.",
	},
	'adminUsage.search': {
		riskLevel: 'read',
		description:
			"Search delayed measured spend. Principal filters select the scope; there is no target. With no user_id or agent_id filter, the scope is the organization. A single-value EQUALS user_id filter reads that user's measured events. A single-value EQUALS agent_id filter, with no user_id filter, reads that top-level agent. Any other principal filter reads the organization, then narrows rows. Requires admin.usage:read and workspace billing read permission; an administrator role alone is not sufficient. USER_ID grouping is supported; DEPARTMENT_NAME and GROUP_ID are deferred and return invalid_parameter. The calculation and response are shared with personal search. Labels remain subject to current resource visibility, not billing access. Historical agent attribution is never reparented at query time. AGENT uses app-compatible best-effort recorded top-agent/root attribution and same-run AGENT/LLM_CALL events, not complete run lineage. Totals describe the observed stored snapshot, not certified billing history. Usage billed in GCU on full-consumption plans isn't reported yet and is excluded from results and totals. A month whose source rows exceed 200,000 at the day and user detail the query needs, or whose source read exceeds its size, billed-byte or 30-second limit, returns 422 unprocessable_query; use a coarser granularity, fewer dimensions, or a shorter range. Organization and agent reads return 503 while the directory loads. In workspaces with more than 100,000 directory identities, reads that group or filter by user return 503. This operation uses the Glean Platform beta API.",
	},
	'adminUsageLimits.apply': {
		riskLevel: 'destructive',
		description:
			'Apply one or more usage limit policy changes atomically. This action sets policy by natural key; it does not create addressable resources or return resource locations. Every change succeeds or none are applied. USER targets may be identified by user_id or email; each resolves to the canonical user_id before duplicate natural keys are checked. Requires admin.usage.limits:write and permission to edit workspace billing. This operation uses the Glean Platform beta API.',
	},
	'adminUsageLimits.evaluate': {
		riskLevel: 'read',
		description:
			'Evaluate the effective usage limits for one ORGANIZATION, USER, or AGENT target and period and return the current decision (AVAILABLE, WARNING, or BLOCKED) based on accrued usage. Requires admin.usage:evaluate and permission to read workspace billing, not a global administrator role. An explicit target.client_id selects the Glean or external spend client; it is never inferred from the caller. Returns all applicable limit values and counters, with effective headroom separated by unit. Agent counters retain aggregate scope. Billing readers receive exact IdP-group source identities as idp_group_id values. A USER target may be identified by user_id or email. Evaluation reports configured-budget status even when runtime enforcement switches are off; it does not perform request admission, model eligibility, or agent-run preflight checks. This operation uses the Glean Platform beta API.',
	},
	'adminUsageLimits.list': {
		riskLevel: 'read',
		description:
			"List configured limits across Glean and external spend clients, plus aggregate agent limits. Organization and user limits identify their spend client; aggregate agent limits omit client_id. USER targets return the canonical user_id and, when available, the user's directory email. Requires admin.usage.limits:read and permission to read workspace billing. Optional filters match configured limits. Pages contain up to page_size matching results; the service continues scanning until the page is full or the collection is exhausted. Continue with next_cursor while has_more is true, keeping the same filters on every continuation request. The undeclared client_id and target_type query parameters are rejected; use the canonical filters parameter instead. This operation uses the Glean Platform beta API.",
	},
	'adminUsageLimits.reset': {
		riskLevel: 'destructive',
		description:
			'Remove a configured usage limit matching (target, period) without clearing measured usage. A USER target may be identified by user_id or email, including a user no longer in the directory. Requires admin.usage.limits:write and permission to edit workspace billing. This operation uses the Glean Platform beta API.',
	},
	'adminUsageLimits.upsert': {
		riskLevel: 'destructive',
		description:
			'Create or replace a single usage limit by its natural key. Always returns 200 with the normalized limit. A USER target may be identified by user_id or email; an unknown user returns 404. Requires admin.usage.limits:write and permission to edit workspace billing. Personal usage grants do not allow limit changes. This operation uses the Glean Platform beta API.',
	},
	'agentRuns.cancel': {
		riskLevel: 'destructive',
		description:
			'Request cooperative cancellation of the durable agent run identified by `run_id` in the JSON body. Requires ownership, current agent access, and the agents.run scope. Sending a cancellation signal does not itself change an active run from RUNNING; poll GET run for the final state. Paused runs become CANCELLED without resuming execution. Repeated requests and requests for terminal runs return the current snapshot. Completion may win a race with cancellation. Completed tool side effects cannot be undone, and external work may continue if a tool does not support cancellation. Cancellation targets this run, not separate background-subagent executions. An active run without a cancellation registration returns 409. Cancellation signaling requires Redis. An interrupted active run can instead become FAILED through deadline cleanup; this does not verify that external tool work has stopped.',
	},
	'agentRuns.create': {
		riskLevel: 'destructive',
		description:
			'Execute an agent run. By default, set `stream` to true to receive server-sent events; otherwise the response contains the final agent messages. Set `execution_mode` to `DURABLE` to persist a new run and return its initial snapshot with HTTP 201 without waiting for execution. Poll the agent-scoped GET run endpoint for progress. Durable execution continues after an HTTP disconnect, but is not automatically resumed after a QE restart or crash. An active turn becomes overdue more than 40 minutes after acceptance (a 30-minute execution timeout plus 10 minutes of grace). The next GET of the run marks the overdue turn FAILED without replay; there is no periodic sweep. Without a GET, the stored run can remain RUNNING. Failure does not prove that external tool work has stopped. Paused runs are not expired; an accepted approval continuation starts a fresh deadline. Each POST creates a new run; retrying a POST can create another execution. Submit pending approval decisions through the run responses endpoint, and cancellation can be requested through the run cancellations endpoint. A run tracks one workflow execution; automatic background-subagent wake turns are separate executions, not continuations tracked by this run ID.',
	},
	'agentRuns.get': {
		riskLevel: 'read',
		description:
			'Retrieve a persisted workflow execution owned by the authenticated user. The run must belong to the specified agent, and the user must still have access to that agent. Unknown runs, runs owned by another user, and mismatched agent/run identifiers return 404. Requires the agents.run scope. Executions without a persisted workflow record are not available through this endpoint.',
	},
	'agentRuns.list': {
		riskLevel: 'read',
		description:
			"List the authenticated user's persisted runs of an agent, newest first. Each result holds run metadata only.",
	},
	'agentRuns.respond': {
		riskLevel: 'destructive',
		description:
			"Submit decisions for every pending tool approval in the paused run's current batch. The run is identified by `run_id` in the JSON body. Decisions apply only to the stored invocations and arguments; argument edits, authentication responses, and session-wide grants are not supported. The caller must own the run, still have agent access, and have the agents.run scope. Acceptance persists the decisions before resuming the same run and chat session. Identical accepted decisions return the current snapshot without another continuation. Conflicting, stale, incomplete, or non-pending decisions return 409. Cancellation registration failure returns 503 without accepting the decisions; retry the same approval batch. This retry guarantee does not cover an indeterminate database commit outcome. Go workflow approval resumes currently support one tool invocation and one approval response. Unsupported multi-tool or multi-decision Go resumes fail without executing tools. The resumed action must resolve to the tool identified by the stored approval request and paused checkpoint. Missing or inconsistent identity fails without executing tools. Execution continues after HTTP disconnects, but is not automatically resumed after a QE crash. Each accepted continuation starts a fresh 30-minute execution timeout and 40-minute cleanup deadline. Identical retries do not extend that deadline. Waiting for approval does not expire a run. The next GET marks an overdue active turn FAILED without replaying execution.",
	},
	'agentVersions.create': {
		riskLevel: 'destructive',
		description:
			"Save a complete agent as a named version without publishing it. The agent's published definition is unchanged. When the agent already has 50 saved versions, the oldest one is deleted. Requires permission to edit the agent.",
	},
	'agentVersions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a saved version of an agent. The agent itself is unchanged. Requires permission to edit the agent.',
	},
	'agentVersions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a saved version of an agent, including the complete agent it saved.',
	},
	'agentVersions.list': {
		riskLevel: 'read',
		description:
			'List saved versions of an agent, newest first. Requires permission to edit the agent.',
	},
	'agents.create': {
		riskLevel: 'destructive',
		description:
			'Create an agent from its complete definition. The agent is published unless `draft` is true.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		description: 'Delete an agent. for the connected Glean workspace.',
	},
	'agents.get': {
		riskLevel: 'read',
		description:
			'Retrieve details for an agent available to the authenticated user.',
	},
	'agents.getSchemas': {
		riskLevel: 'read',
		description: "Retrieve an agent's input and output JSON schemas.",
	},
	'agents.search': {
		riskLevel: 'read',
		description:
			'Search agents available to the authenticated user by agent name. Results come one page at a time. When has_more is true, send next_cursor as cursor, with the same name, to get the next page.',
	},
	'agents.update': {
		riskLevel: 'destructive',
		description:
			'Update an agent. Draft saves use the working draft, or the published definition if no draft exists. Publishing uses the published definition, or the draft of a never-published agent, and replaces the working draft with the result. Omitted fields are kept from the selected version. Returns the saved definition.',
	},
	'chats.cancel': {
		riskLevel: 'destructive',
		description:
			'Stop a running chat. Only users who can edit the chat can cancel it. Cancelling a chat that is not running succeeds without effect. This operation uses the Glean Platform beta API.',
	},
	'chats.create': {
		riskLevel: 'destructive',
		description:
			'Run an assistant turn. The default response is JSON. HTTP clients request server-sent events by setting `stream` to true in the JSON body. An `Accept: text/event-stream` header does not replace `stream`.',
	},
	'chats.update': {
		riskLevel: 'write',
		description:
			'Update the name of a chat. Only the chat owner can update it.',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Get one department by its department_id. The department can be any department that the list returns, including one that only a usage limit names. A department_id that is not valid, or that no user and no usage limit uses, returns 404 resource_not_found. A department_id comes from the exact department name, so a renamed department gets a new ID, and a name that is used again gets its old ID back. This operation uses the Glean Platform beta API.',
	},
	'departments.list': {
		riskLevel: 'read',
		description:
			'List the departments in the Glean directory, ordered by display_name and then by department_id. Only about the first 2 KB of a name is compared, less when department_id is long, so names that share that leading part are ordered by department_id. The list includes every department that at least one user belongs to or that a usage limit names, so a caller can show the name of a department that a usage limit still names after its users leave it. Department names are exact, so names that differ only by case are different departments. Send a name filter to return only the departments whose display_name contains a value. This operation uses the Glean Platform beta API.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Retrieve one permission-visible indexed document by its Glean store ID. Gmail and Outlook search results and chat citations can carry caller-specific IDs that this operation cannot resolve. Try get document by URL for those documents. URL lookup does not resolve every Gmail or Outlook result. This operation uses the Glean Platform beta API.',
	},
	'documents.getByUrl': {
		riskLevel: 'read',
		description:
			'Retrieve one permission-visible indexed document by URL. The url is the lookup key that Platform search returns. Many URLs can resolve to one document. The response is a single document, not a list. The returned url is the permalink and may differ from the submitted URL. Gmail and Outlook search results and chat citations carry caller-specific IDs that get document by ID cannot resolve, so retrieve them by URL here. A Gmail or Outlook URL that Platform search returned can still return 404, as it can with legacy getdocuments. Retrieving search results is best-effort parity with legacy getdocuments. Federated results and go-link shortcut documents are not retrievable in this release. This operation uses the Glean Platform beta API.',
	},
	'documents.getMany': {
		riskLevel: 'read',
		description:
			'Retrieve up to 100 permission-visible indexed documents by URL or document_id. Found items are in results. Complete misses are warnings correlated by index. Incomplete store work fails the whole request. Retrieving search results is best-effort parity with legacy getdocuments. Gmail and Outlook caller-specific citation IDs are not accepted as document_id selectors. Use URL selectors for them. A Gmail or Outlook URL can still return a resource_not_found warning. Federated results and go-link shortcut documents are not retrievable in this release. This operation uses the Glean Platform beta API.',
	},
	'documents.search': {
		riskLevel: 'read',
		description:
			"Search your organization's connected content and return ranked document results with cursor pagination. Use `GET /api/search/filters` to discover datasource identifiers and common filter fields. Built-in filter names are validated; other field names are accepted as custom filters and behavior depends on your Glean configuration and connected sources. Errors: HTTP 422 `unprocessable_query` returns no `results` or `next_cursor`. See `warnings` on the response for non-blocking issues such as partially available results. Not every query issue produces a warning or error.",
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'Lists the models that the deployment configures for the caller. `endpoints` reports which Platform endpoints accept each model. For a caller that passes the access check, a model without `endpoints.chat` is rejected at `/model`. Other request checks still apply. This operation uses the Glean Platform beta API.',
	},
	'requests.create': {
		riskLevel: 'destructive',
		description:
			'Requires usage.limit_increase_requests:write. The target is the authenticated canonical user, and requester identity comes from authentication. The caller supplies the client and a business justification, which returns 400 when blank and the workspace requires one for user requests. The server assigns the request identifier and current UTC month. Billing grants do not widen this route. Requires shared Platform authentication with the required scope, experimental opt-in, and the existing request-more enablement flag. Missing opt-in or a disabled flag returns 404. This operation uses the Glean Platform beta API.',
	},
	'requests.get': {
		riskLevel: 'read',
		description:
			"Requires usage.limit_increase_requests:read and the current user's request. Authorization precedes resource disclosure. Missing and inaccessible records return the same 404. Supported token issuance, experimental opt-in, and request-more enablement are required. Missing opt-in or a disabled flag also returns 404. This operation uses the Glean Platform beta API.",
	},
	'requests.list': {
		riskLevel: 'read',
		description:
			"Requires usage.limit_increase_requests:read. The collection is limited to the authenticated canonical user's requests, including resolved requests. Cursors bind the filters and current authorization context; a billing grant cannot widen results. Supported token issuance, experimental opt-in, and request-more enablement are required. Missing opt-in or a disabled flag returns 404. A page leaves out a stored request that this API cannot represent; reading that request by identifier returns 503. This operation uses the Glean Platform beta API.",
	},
	'searchFilters.list': {
		riskLevel: 'read',
		description:
			'List datasources and common built-in filter fields visible to the authenticated user. This is a best-effort catalog, not an exhaustive list of every filter search accepts. Without `query`, returns field metadata only and does not run a search. With a nonblank `query`, provide exactly one `datasources` value to request suggested filter values for that query; no documents are returned and this endpoint does not include warning objects. See `FilterFieldInfo.values` for limitations on suggested values. Rate-limited requests return HTTP 429 with `Retry-After`; temporary backend unavailability returns HTTP 503.',
	},
	'skillSources.preview': {
		riskLevel: 'write',
		description:
			'Inspect a GitHub URL without persisting a source or any discovered skills. Set stream to true to receive repository scan progress as server-sent events; otherwise the response contains the completed preview.',
	},
	'skillVersions.create': {
		riskLevel: 'destructive',
		description:
			'Create a new immutable version for an existing caller-managed skill from an uploaded SKILL.md, .zip, or .skill bundle. A create-version over a GitHub-imported skill returns 409, and the caller syncs the existing skill instead.',
	},
	'skillVersions.download': {
		riskLevel: 'read',
		description:
			'Download the installable bundle for a skill version available to the authenticated user.',
	},
	'skillVersions.get': {
		riskLevel: 'read',
		description:
			'Retrieve metadata for a skill version available to the authenticated user.',
	},
	'skillVersions.list': {
		riskLevel: 'read',
		description:
			'List versions for a skill available to the authenticated user.',
	},
	'skills.create': {
		riskLevel: 'destructive',
		description:
			'Create a skill from an uploaded SKILL.md, .zip, or .skill bundle. If the authenticated user already has a skill with the same name, the existing skill is superseded with a new version, unless it is source-managed: a same-name create over a GitHub-imported skill returns 409, and the caller syncs the existing skill instead. Two concurrent same-name creates can still produce two skills.',
	},
	'skills.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a skill the authenticated caller is allowed to manage. This operation permanently removes all versions of the skill.',
	},
	'skills.download': {
		riskLevel: 'read',
		description:
			'Download the latest installable bundle for a skill available to the authenticated user.',
	},
	'skills.get': {
		riskLevel: 'read',
		description:
			'Retrieve metadata for a skill available to the authenticated user.',
	},
	'skills.import': {
		riskLevel: 'destructive',
		description:
			'Import one or more skills selected from a GitHub source preview. Each source URL is fetched and persisted as an independent skill with source provenance. This operation does not create a durable source resource. The import is atomic: if any source cannot be fetched, validated, or persisted, no skills are created.',
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			'List every custom skill the authenticated caller can access. Built-in skills are excluded: they have no versions, content download, update, or delete, so their identifiers would fail most skill operations. Chat-authored skills shared with the caller without a listed grant are omitted: they stay retrievable by identifier when it is known, but this list does not discover them.',
	},
	'skills.sync': {
		riskLevel: 'destructive',
		description:
			'Refresh one GitHub-imported skill from its stored source URL. If the skill content has changed, this operation creates a new skill version. If the skill is no longer present upstream, the stored skill is left unchanged and must be deleted explicitly.',
	},
	'skills.update': {
		riskLevel: 'destructive',
		description:
			"Enable or disable the skill for the authenticated caller without changing its content. The owner's update sets the skill's stored status. Any other caller's update applies only to that caller.",
	},
	'skills.validate': {
		riskLevel: 'write',
		description:
			'Validate a skill bundle without persisting it. Accepts a SKILL.md, .zip, or .skill upload and returns parsed metadata plus the normalized file layout.',
	},
	'triggerEvents.preview': {
		riskLevel: 'read',
		description:
			'Search recent content events an unsaved trigger built from this preset would match, to preview it before creating the trigger. Read-only — no trigger is created and no webhook delivery is made. Covers the last seven days. This operation uses the Glean Platform beta API.',
	},
	'triggerEvents.search': {
		riskLevel: 'read',
		description:
			'Search recent content events an existing trigger matches. Read-only — no webhook delivery is made. Covers the last seven days. This operation uses the Glean Platform beta API.',
	},
	'triggerInputs.list': {
		riskLevel: 'read',
		description:
			'Return up to 300 selectable values for a single picklist input on a preset. Results are intended for typeahead selection and are not cursor-paginated. When `is_truncated` is true, refine `query` to narrow the result set. This operation uses the Glean Platform beta API.',
	},
	'triggerPresets.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single trigger preset by id. This operation uses the Glean Platform beta API.',
	},
	'triggerPresets.list': {
		riskLevel: 'read',
		description:
			'List the trigger presets available to the caller. A preset is a curated content-trigger template (e.g. a new Jira ticket) which is passed when creating a trigger. This operation uses the Glean Platform beta API.',
	},
	'triggers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a trigger. for the connected Glean workspace. This operation uses the Glean Platform beta API.',
	},
	'triggers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a trigger owned by the authenticated caller. This operation uses the Glean Platform beta API.',
	},
	'triggers.list': {
		riskLevel: 'read',
		description:
			'List triggers owned by the authenticated caller. This operation uses the Glean Platform beta API.',
	},
	'triggers.update': {
		riskLevel: 'destructive',
		description:
			'Update a trigger. for the connected Glean workspace. This operation uses the Glean Platform beta API.',
	},
	'usage.search': {
		riskLevel: 'read',
		description:
			"Search delayed measured spend, not live enforcement counters or invoices. Principal filters select the scope; there is no target. With no user_id or agent_id filter, the scope is the authenticated user. A single-value EQUALS user_id filter must name the caller. A single-value EQUALS agent_id filter, with no user_id filter, must name a top-level agent the caller can currently edit, including disabled agents, and measures that agent. Any other principal filter needs an organization read, so like other-user, subagent, and principal-dimension requests it is accepted structurally but returns 403 insufficient_permissions. Unknown product and feature values remain in OTHER; absent attribution remains null. Results, totals, and cursor pages share one pinned read snapshot. Totals cover observed stored rows, not certified exports or verified absent usage. AGENT uses app-compatible best-effort recorded top-agent/root attribution and same-run AGENT/LLM_CALL events, not complete run lineage. Source freshness and earliest historical coverage are null when unsupported. Usage billed in GCU on full-consumption plans isn't reported yet and is excluded from results and totals. A month whose source rows exceed 200,000 at the day and user detail the query needs, or whose source read exceeds its size, billed-byte or 30-second limit, returns 422 unprocessable_query; use a coarser granularity, fewer dimensions, or a shorter range. This operation uses the Glean Platform beta API.",
	},
	'usageLimits.evaluate': {
		riskLevel: 'read',
		description:
			"Evaluate the effective usage limits for a target and period and return the current decision (AVAILABLE, WARNING, or BLOCKED) based on accrued usage. Requires usage:evaluate, without workspace billing permission. Omit target identity to evaluate the caller, while supplying target.client_id. An explicit USER identifies the caller by canonical ID, known alias ID, email, or known alias email; every supplied field must identify the caller. An explicit AGENT requires current owner/editor or applicable global agent-edit permission; disabled agents remain eligible. Subagents, other users, ORGANIZATION, and default targets are forbidden on this route, even for billing administrators. Missing, inaccessible, and subagent targets return the same 403 insufficient_permissions. An explicit target.client_id selects the Glean or external spend client; it is never inferred from the caller. Agent evaluation reports aggregate agent usage, not the caller's personal slice or a complete run preflight. Returns only the target's own policies, such as user, default, department, IdP-group, and agent limits, with their values, used counters, decisions, and headroom; USD and credits have separate effective_limits. Shared budgets, such as the selected client's organization limit, are never itemized and never contribute values, counters, warnings, or headroom; a reached shared hard limit still makes decision BLOCKED and adds a decision_causes entry with budget_scope SHARED and its source_type. The response is the same for every caller, including billing administrators. IDP_GROUP sources always have is_identity_restricted true and no idp_group_id. Use the administrative route for shared-budget details. Evaluation reports configured-budget status even when runtime enforcement switches are off; it does not perform request admission, model eligibility, or agent-run preflight checks. This operation uses the Glean Platform beta API.",
	},
	'usageSettings.get': {
		riskLevel: 'read',
		description:
			'Retrieve workspace-wide policy from the same configuration used by Billing. Group resolution uses the configured policy and its backend defaults. Business justification is REQUIRED when request-more configuration requires it for user or agent requests, and OPTIONAL otherwise. No per-user settings are read, and updated_at is omitted because no policy-update timestamp is available. Requires admin.usage.settings:read and permission to read workspace billing; a global administrator role is not required. This operation uses the Glean Platform beta API.',
	},
	'usageSettings.update': {
		riskLevel: 'destructive',
		description:
			'Assign workspace-wide usage policy. Assignment is currently unavailable until a writer to authoritative Billing configuration is integrated. The backend config platform.usageSettingsWritesEnabled is disabled by default; enabling it alone does not implement assignment, and an authorized request still returns 503 without changing configuration or persisting a second copy of policy. Requires admin.usage.settings:write and permission to edit workspace billing; a global administrator role is not required. This operation uses the Glean Platform beta API.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Get one user in the Glean directory by user_id. The user can be any person that the list returns. A user_id that is not in the directory returns 404 resource_not_found. This includes a deleted user and a person that the People directory does not show. An alias ID of a merged person returns the person's canonical user_id. This operation uses the Glean Platform beta API.",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List the users in the Glean directory, ordered by display_name and then by user_id. Only about the first 2 KB of a name is compared, less when user_id is long, so names that share that leading part are ordered by user_id. The list includes the same people as the Glean People directory. Filter by name, email, manager_id, or department_id to find specific users. Use the returned user_id values with other Platform APIs, for example as usage limit targets. This operation uses the Glean Platform beta API.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof gleanEndpointsNested>;
