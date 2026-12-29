// Generated with endpoints/operation-types.ts from Eden AI's OpenAPI spec:
// one entry per operation in edenai-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { edenaiSchemaEntry } from './openapi-schema';
import { createEdenAIOperation as op } from './operations';

export const edenaiEndpointsNested = {
	account: {
		whoami: op('account.whoami'),
	},
	apiKeys: {
		create: op('apiKeys.create'),
		get: op('apiKeys.get'),
		getUsage: op('apiKeys.getUsage'),
		list: op('apiKeys.list'),
		revoke: op('apiKeys.revoke'),
		rotate: op('apiKeys.rotate'),
		update: op('apiKeys.update'),
	},
	asyncJobs: {
		create: op('asyncJobs.create'),
		delete: op('asyncJobs.delete'),
		get: op('asyncJobs.get'),
		list: op('asyncJobs.list'),
	},
	audio: {
		listSpeechModels: op('audio.listSpeechModels'),
		listTranscriptionModels: op('audio.listTranscriptionModels'),
		listVoices: op('audio.listVoices'),
		speak: op('audio.speak'),
		transcribe: op('audio.transcribe'),
	},
	batches: {
		cancel: op('batches.cancel'),
		create: op('batches.create'),
		get: op('batches.get'),
		getResults: op('batches.getResults'),
		list: op('batches.list'),
	},
	billing: {
		downloadStatementCsv: op('billing.downloadStatementCsv'),
		downloadStatementPdf: op('billing.downloadStatementPdf'),
		get: op('billing.get'),
		getContacts: op('billing.getContacts'),
		getDetails: op('billing.getDetails'),
		getInvoice: op('billing.getInvoice'),
		getStatement: op('billing.getStatement'),
		listInvoices: op('billing.listInvoices'),
		listStatements: op('billing.listStatements'),
	},
	chat: {
		complete: op('chat.complete'),
	},
	collections: {
		addItem: op('collections.addItem'),
		create: op('collections.create'),
		delete: op('collections.delete'),
		deleteItem: op('collections.deleteItem'),
		get: op('collections.get'),
		list: op('collections.list'),
		listItems: op('collections.listItems'),
	},
	decisions: {
		create: op('decisions.create'),
		listModels: op('decisions.listModels'),
	},
	embeddings: {
		create: op('embeddings.create'),
		listModels: op('embeddings.listModels'),
	},
	files: {
		deleteAll: op('files.deleteAll'),
		deleteMany: op('files.deleteMany'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	groups: {
		get: op('groups.get'),
		list: op('groups.list'),
		removeRole: op('groups.removeRole'),
		setRole: op('groups.setRole'),
	},
	guardrails: {
		create: op('guardrails.create'),
		delete: op('guardrails.delete'),
		get: op('guardrails.get'),
		list: op('guardrails.list'),
		setActive: op('guardrails.setActive'),
		update: op('guardrails.update'),
	},
	images: {
		edit: op('images.edit'),
		generate: op('images.generate'),
		listModels: op('images.listModels'),
	},
	info: {
		getSubfeature: op('info.getSubfeature'),
		listFeatures: op('info.listFeatures'),
		listSubfeatures: op('info.listSubfeatures'),
		listTtsVoices: op('info.listTtsVoices'),
	},
	managementKeys: {
		create: op('managementKeys.create'),
		list: op('managementKeys.list'),
		revoke: op('managementKeys.revoke'),
	},
	members: {
		get: op('members.get'),
		invite: op('members.invite'),
		list: op('members.list'),
		remove: op('members.remove'),
		removeRole: op('members.removeRole'),
		setRole: op('members.setRole'),
		update: op('members.update'),
	},
	messages: {
		countTokens: op('messages.countTokens'),
		create: op('messages.create'),
	},
	models: {
		list: op('models.list'),
	},
	moderations: {
		create: op('moderations.create'),
		listModels: op('moderations.listModels'),
	},
	organization: {
		get: op('organization.get'),
		update: op('organization.update'),
	},
	permissions: {
		list: op('permissions.list'),
	},
	rerank: {
		create: op('rerank.create'),
		listModels: op('rerank.listModels'),
	},
	responses: {
		create: op('responses.create'),
		delete: op('responses.delete'),
		get: op('responses.get'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	routingPolicies: {
		delete: op('routingPolicies.delete'),
		get: op('routingPolicies.get'),
		list: op('routingPolicies.list'),
		put: op('routingPolicies.put'),
	},
	search: {
		listModels: op('search.listModels'),
		run: op('search.run'),
		runWithProvider: op('search.runWithProvider'),
	},
	universalAi: {
		run: op('universalAi.run'),
	},
	usage: {
		exportRequests: op('usage.exportRequests'),
		get: op('usage.get'),
		getFacets: op('usage.getFacets'),
		getLlm: op('usage.getLlm'),
		getLlmModels: op('usage.getLlmModels'),
		getRequest: op('usage.getRequest'),
		getRequestVolume: op('usage.getRequestVolume'),
		listRequestAttempts: op('usage.listRequestAttempts'),
		listRequests: op('usage.listRequests'),
	},
	videos: {
		create: op('videos.create'),
		delete: op('videos.delete'),
		download: op('videos.download'),
		get: op('videos.get'),
		list: op('videos.list'),
		listModels: op('videos.listModels'),
	},
} as const;

export const edenaiEndpointSchemas = {
	'account.whoami': edenaiSchemaEntry('account.whoami'),
	'apiKeys.create': edenaiSchemaEntry('apiKeys.create'),
	'apiKeys.get': edenaiSchemaEntry('apiKeys.get'),
	'apiKeys.getUsage': edenaiSchemaEntry('apiKeys.getUsage'),
	'apiKeys.list': edenaiSchemaEntry('apiKeys.list'),
	'apiKeys.revoke': edenaiSchemaEntry('apiKeys.revoke'),
	'apiKeys.rotate': edenaiSchemaEntry('apiKeys.rotate'),
	'apiKeys.update': edenaiSchemaEntry('apiKeys.update'),
	'asyncJobs.create': edenaiSchemaEntry('asyncJobs.create'),
	'asyncJobs.delete': edenaiSchemaEntry('asyncJobs.delete'),
	'asyncJobs.get': edenaiSchemaEntry('asyncJobs.get'),
	'asyncJobs.list': edenaiSchemaEntry('asyncJobs.list'),
	'audio.listSpeechModels': edenaiSchemaEntry('audio.listSpeechModels'),
	'audio.listTranscriptionModels': edenaiSchemaEntry(
		'audio.listTranscriptionModels',
	),
	'audio.listVoices': edenaiSchemaEntry('audio.listVoices'),
	'audio.speak': edenaiSchemaEntry('audio.speak'),
	'audio.transcribe': edenaiSchemaEntry('audio.transcribe'),
	'batches.cancel': edenaiSchemaEntry('batches.cancel'),
	'batches.create': edenaiSchemaEntry('batches.create'),
	'batches.get': edenaiSchemaEntry('batches.get'),
	'batches.getResults': edenaiSchemaEntry('batches.getResults'),
	'batches.list': edenaiSchemaEntry('batches.list'),
	'billing.downloadStatementCsv': edenaiSchemaEntry(
		'billing.downloadStatementCsv',
	),
	'billing.downloadStatementPdf': edenaiSchemaEntry(
		'billing.downloadStatementPdf',
	),
	'billing.get': edenaiSchemaEntry('billing.get'),
	'billing.getContacts': edenaiSchemaEntry('billing.getContacts'),
	'billing.getDetails': edenaiSchemaEntry('billing.getDetails'),
	'billing.getInvoice': edenaiSchemaEntry('billing.getInvoice'),
	'billing.getStatement': edenaiSchemaEntry('billing.getStatement'),
	'billing.listInvoices': edenaiSchemaEntry('billing.listInvoices'),
	'billing.listStatements': edenaiSchemaEntry('billing.listStatements'),
	'chat.complete': edenaiSchemaEntry('chat.complete'),
	'collections.addItem': edenaiSchemaEntry('collections.addItem'),
	'collections.create': edenaiSchemaEntry('collections.create'),
	'collections.delete': edenaiSchemaEntry('collections.delete'),
	'collections.deleteItem': edenaiSchemaEntry('collections.deleteItem'),
	'collections.get': edenaiSchemaEntry('collections.get'),
	'collections.list': edenaiSchemaEntry('collections.list'),
	'collections.listItems': edenaiSchemaEntry('collections.listItems'),
	'decisions.create': edenaiSchemaEntry('decisions.create'),
	'decisions.listModels': edenaiSchemaEntry('decisions.listModels'),
	'embeddings.create': edenaiSchemaEntry('embeddings.create'),
	'embeddings.listModels': edenaiSchemaEntry('embeddings.listModels'),
	'files.deleteAll': edenaiSchemaEntry('files.deleteAll'),
	'files.deleteMany': edenaiSchemaEntry('files.deleteMany'),
	'files.download': edenaiSchemaEntry('files.download'),
	'files.get': edenaiSchemaEntry('files.get'),
	'files.list': edenaiSchemaEntry('files.list'),
	'files.upload': edenaiSchemaEntry('files.upload'),
	'groups.get': edenaiSchemaEntry('groups.get'),
	'groups.list': edenaiSchemaEntry('groups.list'),
	'groups.removeRole': edenaiSchemaEntry('groups.removeRole'),
	'groups.setRole': edenaiSchemaEntry('groups.setRole'),
	'guardrails.create': edenaiSchemaEntry('guardrails.create'),
	'guardrails.delete': edenaiSchemaEntry('guardrails.delete'),
	'guardrails.get': edenaiSchemaEntry('guardrails.get'),
	'guardrails.list': edenaiSchemaEntry('guardrails.list'),
	'guardrails.setActive': edenaiSchemaEntry('guardrails.setActive'),
	'guardrails.update': edenaiSchemaEntry('guardrails.update'),
	'images.edit': edenaiSchemaEntry('images.edit'),
	'images.generate': edenaiSchemaEntry('images.generate'),
	'images.listModels': edenaiSchemaEntry('images.listModels'),
	'info.getSubfeature': edenaiSchemaEntry('info.getSubfeature'),
	'info.listFeatures': edenaiSchemaEntry('info.listFeatures'),
	'info.listSubfeatures': edenaiSchemaEntry('info.listSubfeatures'),
	'info.listTtsVoices': edenaiSchemaEntry('info.listTtsVoices'),
	'managementKeys.create': edenaiSchemaEntry('managementKeys.create'),
	'managementKeys.list': edenaiSchemaEntry('managementKeys.list'),
	'managementKeys.revoke': edenaiSchemaEntry('managementKeys.revoke'),
	'members.get': edenaiSchemaEntry('members.get'),
	'members.invite': edenaiSchemaEntry('members.invite'),
	'members.list': edenaiSchemaEntry('members.list'),
	'members.remove': edenaiSchemaEntry('members.remove'),
	'members.removeRole': edenaiSchemaEntry('members.removeRole'),
	'members.setRole': edenaiSchemaEntry('members.setRole'),
	'members.update': edenaiSchemaEntry('members.update'),
	'messages.countTokens': edenaiSchemaEntry('messages.countTokens'),
	'messages.create': edenaiSchemaEntry('messages.create'),
	'models.list': edenaiSchemaEntry('models.list'),
	'moderations.create': edenaiSchemaEntry('moderations.create'),
	'moderations.listModels': edenaiSchemaEntry('moderations.listModels'),
	'organization.get': edenaiSchemaEntry('organization.get'),
	'organization.update': edenaiSchemaEntry('organization.update'),
	'permissions.list': edenaiSchemaEntry('permissions.list'),
	'rerank.create': edenaiSchemaEntry('rerank.create'),
	'rerank.listModels': edenaiSchemaEntry('rerank.listModels'),
	'responses.create': edenaiSchemaEntry('responses.create'),
	'responses.delete': edenaiSchemaEntry('responses.delete'),
	'responses.get': edenaiSchemaEntry('responses.get'),
	'roles.create': edenaiSchemaEntry('roles.create'),
	'roles.delete': edenaiSchemaEntry('roles.delete'),
	'roles.get': edenaiSchemaEntry('roles.get'),
	'roles.list': edenaiSchemaEntry('roles.list'),
	'roles.update': edenaiSchemaEntry('roles.update'),
	'routingPolicies.delete': edenaiSchemaEntry('routingPolicies.delete'),
	'routingPolicies.get': edenaiSchemaEntry('routingPolicies.get'),
	'routingPolicies.list': edenaiSchemaEntry('routingPolicies.list'),
	'routingPolicies.put': edenaiSchemaEntry('routingPolicies.put'),
	'search.listModels': edenaiSchemaEntry('search.listModels'),
	'search.run': edenaiSchemaEntry('search.run'),
	'search.runWithProvider': edenaiSchemaEntry('search.runWithProvider'),
	'universalAi.run': edenaiSchemaEntry('universalAi.run'),
	'usage.exportRequests': edenaiSchemaEntry('usage.exportRequests'),
	'usage.get': edenaiSchemaEntry('usage.get'),
	'usage.getFacets': edenaiSchemaEntry('usage.getFacets'),
	'usage.getLlm': edenaiSchemaEntry('usage.getLlm'),
	'usage.getLlmModels': edenaiSchemaEntry('usage.getLlmModels'),
	'usage.getRequest': edenaiSchemaEntry('usage.getRequest'),
	'usage.getRequestVolume': edenaiSchemaEntry('usage.getRequestVolume'),
	'usage.listRequestAttempts': edenaiSchemaEntry('usage.listRequestAttempts'),
	'usage.listRequests': edenaiSchemaEntry('usage.listRequests'),
	'videos.create': edenaiSchemaEntry('videos.create'),
	'videos.delete': edenaiSchemaEntry('videos.delete'),
	'videos.download': edenaiSchemaEntry('videos.download'),
	'videos.get': edenaiSchemaEntry('videos.get'),
	'videos.list': edenaiSchemaEntry('videos.list'),
	'videos.listModels': edenaiSchemaEntry('videos.listModels'),
} satisfies RequiredPluginEndpointSchemas<typeof edenaiEndpointsNested>;

export const edenaiEndpointMeta = {
	'account.whoami': {
		riskLevel: 'read',
		description:
			"Returns the organization, scopes and expiry of the management key used to authenticate the request. Any valid management key can call this endpoint, which makes it a convenient connectivity check. The key's secret is never returned.",
	},
	'apiKeys.create': {
		riskLevel: 'write',
		description:
			"Creates a new API key for the organization, optionally attributed to a member, with spending controls and a guardrail. The response includes the key's `secret` exactly once; it cannot be retrieved afterwards. Returns 409 if the name is already used by one of the owner's active keys and 403 if the plan's key limit is reached. Requires the `manage:write` scope. `budget_alert_percent` needs `balance_reset_period` and `balance_reset_amount` (400 otherwise). The response carries the new secret once.",
	},
	'apiKeys.get': {
		riskLevel: 'read',
		description:
			'Returns one API key of the organization by its `key_id`. A key that belongs to another organization returns 404. Requires the `manage:read` scope.',
	},
	'apiKeys.getUsage': {
		riskLevel: 'read',
		description:
			'Returns the consumption of one API key over a date window, as a time series at the requested granularity, optionally narrowed by feature, subfeature, provider or phase. A key that belongs to another organization returns 404. Without `begin`/`end` the last 7 days are returned. Requires the `manage:read` scope.',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description:
			'Lists every API key of the organization, including revoked ones (marked with `revoked: true`), oldest first. Filter with `member` for the keys attributed to one member and `revoked=false` for the keys still in use. Secrets are never returned; use `masked` to identify a key. Requires the `manage:read` scope.',
	},
	'apiKeys.revoke': {
		riskLevel: 'destructive',
		description:
			'Revokes an API key. This is permanent: the key stops authenticating immediately and cannot be re-enabled, but it stays listed with `revoked: true` for your records. Revoking an already revoked key is a no-op. Returns the revoked key. Requires the `manage:write` scope.',
	},
	'apiKeys.rotate': {
		riskLevel: 'destructive',
		description:
			'Replaces the secret of an API key while keeping its identity, name, budget and settings. The previous secret stops working immediately and the new one is returned exactly once in this response. A revoked key cannot be rotated and returns 404. Requires the `manage:write` scope. The response carries the new secret once; the old one stops working immediately.',
	},
	'apiKeys.update': {
		riskLevel: 'write',
		description:
			"Updates the display name, spending controls, expiry, default tags and guardrail of an API key. Only the fields you send are changed. The environment (`token_type`) cannot be changed. Returns 409 if the new name is already used by one of the owner's active keys. Requires the `manage:write` scope. `budget_alert_percent` needs `balance_reset_period` and `balance_reset_amount` (400 otherwise). `guardrail_id: null` removes the guardrail.",
	},
	'asyncJobs.create': {
		riskLevel: 'destructive',
		description:
			'Create an async job for long-running AI operations. Model format: feature/subfeature/provider[/model] Supported async features: - audio/speech_to_text_async Request body: - model: Model string in format feature/subfeature/provider[/model] - input: Feature-specific input parameters - fallbacks: Optional list of fallback provider strings (max 3) - webhook_receiver: Optional URL to receive job completion notification - user_webhook_parameters: Optional custom parameters for webhook payload Returns 202 Accepted with job info for polling.',
	},
	'asyncJobs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an async job. Users can only delete their own jobs. A job that is still ``processing`` cannot be deleted (409): it has a charged provider job in flight that must complete — settling or refunding — first; hard-deleting it would orphan that charge. Terminal jobs delete normally.',
	},
	'asyncJobs.get': {
		riskLevel: 'read',
		description: 'Get details for a specific async job.',
	},
	'asyncJobs.list': {
		riskLevel: 'read',
		description: 'List async jobs for the authenticated user.',
	},
	'audio.listSpeechModels': {
		riskLevel: 'read',
		description: "List text-to-speech models available in the caller's region.",
	},
	'audio.listTranscriptionModels': {
		riskLevel: 'read',
		description: "List speech-to-text models available in the caller's region.",
	},
	'audio.listVoices': {
		riskLevel: 'read',
		description:
			'List the voices accepted by the text-to-speech models, with language and gender. Send a listed `id` (or its `name`) as `voice` to `POST /v3/audio/speech`. Each voice carries the `provider/model` identifiers that accept it.',
	},
	'audio.speak': {
		riskLevel: 'destructive',
		description:
			'OpenAI-compatible text-to-speech endpoint. Accepts a JSON body (``model``, ``input``, ``voice`` plus optional ``response_format`` / ``speed`` / ``instructions``) and returns raw audio bytes; ``cost`` and ``provider`` are returned in the ``x-edenai-*`` response headers.',
	},
	'audio.transcribe': {
		riskLevel: 'destructive',
		description:
			'OpenAI-compatible speech-to-text endpoint. Accepts either ``multipart/form-data`` (OpenAI SDK shape: a ``file`` upload plus text fields) or ``application/json`` (``file_id`` / ``file_url`` plus text fields). Content-Type drives dispatch.',
	},
	'batches.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a batch. The requests that already completed are billed and their results stay available; the batch reads `cancelling` until the provider has stopped it.',
	},
	'batches.create': {
		riskLevel: 'destructive',
		description:
			"Create a chat batch. Upload the JSONL file of requests first with files.upload (`purpose` set to `batch`) and send its `file_id` as `input_file_id`, the JSON body the OpenAI SDK's `batches.create` sends. The batch runs on the model's provider, OpenAI, Anthropic, Mistral, Amazon Bedrock or Vertex AI, within 24 hours at the model's batch rates. Batch `metadata` is kept by Eden AI and sent to OpenAI and Mistral. Poll GET /v3/batches/{batch_id} until `status` is `completed`, `failed`, `expired` or `cancelled`, then read the results from GET /v3/batches/{batch_id}/results.",
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Get a batch: its status, request counts and, once it has settled, its cost.',
	},
	'batches.getResults': {
		riskLevel: 'read',
		description:
			"The results of a finished batch, read from its provider. OpenAI keeps them 30 days from when it wrote them, at the end of the batch (`jobs` module docstring), and Anthropic 29 days after the batch was created; Mistral states that batch results do not expire. Amazon Bedrock and Vertex AI results are read from Eden AI's own storage. Once the provider no longer has them the answer is 410. An Anthropic, Bedrock or Vertex AI request's result is translated to a chat completion. The response is streamed. The download is not: ``llm__abatch_results`` reads both files whole, so a request holds them in memory, bounded by the create's line cap (`LLM_BATCH_MAX_LINES`). The lines are validated once there and written out as dicts.",
	},
	'batches.list': {
		riskLevel: 'read',
		description: 'List your batches, newest first.',
	},
	'billing.downloadStatementCsv': {
		riskLevel: 'read',
		description:
			"Returns one month's statement as a PDF or CSV file: the issued statement when the month was issued, otherwise a draft marked as one. Downloading here never issues a month. Requires the `manage:read` scope.",
	},
	'billing.downloadStatementPdf': {
		riskLevel: 'read',
		description:
			"Returns one month's statement as a PDF or CSV file: the issued statement when the month was issued, otherwise a draft marked as one. Downloading here never issues a month. Requires the `manage:read` scope.",
	},
	'billing.get': {
		riskLevel: 'read',
		description:
			"Returns the organization's billing mode and currency, its credit balance (with the charges not yet settled), how far below zero it may go, and the auto-refill settings and state. The balance and the auto-refill amounts are always in USD: `currency` is only what payments are charged in. Requires the `manage:read` scope.",
	},
	'billing.getContacts': {
		riskLevel: 'read',
		description:
			"Returns who receives the organization's billing emails: the owner, the members who manage billing, and the added contacts with the emails each one receives. Requires the `manage:read` scope.",
	},
	'billing.getDetails': {
		riskLevel: 'read',
		description:
			"Returns the name, email, address and tax ids the organization's invoices print. They are edited in the dashboard. Requires the `manage:read` scope.",
	},
	'billing.getInvoice': {
		riskLevel: 'read',
		description:
			'Returns one invoice with its lines and the links to pay it or download its PDF. An invoice of another organization returns 404. Requires the `manage:read` scope.',
	},
	'billing.getStatement': {
		riskLevel: 'read',
		description:
			"Returns one month's statement folded level by level, as its PDF shows it. Requires the `manage:read` scope.",
	},
	'billing.listInvoices': {
		riskLevel: 'read',
		description:
			'Returns the monthly invoices of an organization billed by invoice (postpaid), newest first. Requires the `manage:read` scope.',
	},
	'billing.listStatements': {
		riskLevel: 'read',
		description:
			'Returns the last twelve months with billed usage, newest first, and how statements are split. A month is preliminary until the 1st at 12:00 UTC, then available, then issued. Requires the `manage:read` scope.',
	},
	'chat.complete': {
		riskLevel: 'destructive',
		description:
			'OpenAI-compatible chat completions endpoint (v3). A call the balance cannot cover answers 402 `insufficient_quota` and is not retried.',
	},
	'collections.addItem': {
		riskLevel: 'destructive',
		description:
			"Add an item to a collection. The file runs on the collection's provider. Returns the provider-side ids of the indexed items (one image can yield several, e.g. faces).",
	},
	'collections.create': {
		riskLevel: 'write',
		description:
			'Create a collection on a provider. The model string is fixed at creation: items added here and /v3/universal-ai calls against this collection all run on its provider. Returns the collection id to use in item operations and inference calls.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a collection. Deletes it on the provider first, then removes the gateway ownership row. A collection already gone on the provider still gets its row removed, so delete is idempotent and half-failed deletes can always be cleaned up.',
	},
	'collections.deleteItem': {
		riskLevel: 'destructive',
		description:
			'Delete one item from a collection (by its provider-side item id).',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			"Get one of the user's collections. Free, gateway-side only, and — like the other gateway resource reads — not registered in the request history.",
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			"List the user's collections. Served from the gateway's ownership store, never from a provider scan (the provider listing is cross-tenant on shared accounts). Free, and — like the other gateway resource reads — not registered in the request history.",
	},
	'collections.listItems': {
		riskLevel: 'read',
		description:
			'List the item ids stored in a collection (live from the provider).',
	},
	'decisions.create': {
		riskLevel: 'destructive',
		description: 'TypeSafe-compatible System One decisions endpoint.',
	},
	'decisions.listModels': {
		riskLevel: 'read',
		description: 'List available decision models.',
	},
	'embeddings.create': {
		riskLevel: 'destructive',
		description: 'OpenAI-compatible embeddings endpoint.',
	},
	'embeddings.listModels': {
		riskLevel: 'read',
		description: 'List available embeddings models.',
	},
	'files.deleteAll': {
		riskLevel: 'destructive',
		description:
			'Delete all uploaded files for the authenticated user. This permanently deletes all files from storage. This action cannot be undone.',
	},
	'files.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Delete specific files by their IDs. Only files owned by the authenticated user will be deleted. Files that don't exist or aren't owned by the user are silently ignored. This action cannot be undone.",
	},
	'files.download': {
		riskLevel: 'read',
		description:
			"Download one of your uploaded files. Redirects to a link valid for 5 minutes that serves the file as an attachment. Its Content-Type is the file's own for documents, images, audio and video, and `application/octet-stream` for any other type. Answers 404 like `GET /v3/upload/{file_id}`.",
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Get one of your uploaded files. Answers 404 when the file does not exist, is not yours, has expired or was deleted.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'List uploaded files for the authenticated user. Optionally filter by purpose. Only returns non-expired files. Results are ordered by creation date (newest first).',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload a file for persistent storage. Returns a file_id that can be used in subsequent API calls to /v3/universal-ai. Files are stored securely and only accessible by the file owner. Default expiration is 30 days, maximum 30 days.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Returns one group of the organization by its identity-provider id, with the emails of its active members. A group that belongs to another organization returns 404. Requires the `manage:read` scope.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's groups synced from its identity provider (via directory sync), ordered by name, with the emails of their active members. Groups are managed in the identity provider and are read-only here. Requires the `manage:read` scope.",
	},
	'groups.removeRole': {
		riskLevel: 'destructive',
		description:
			"Removes a directory group's role mapping; a team it is mapped to stays. Its members fall back to the role of their next mapped group, or to the default member role. A fallback to a role granting organization or billing administration is refused (403) and nothing changes. Returns the group; `members` is left out for a key without the `manage:read` scope. Requires the `manage:write` scope.",
	},
	'groups.setRole': {
		riskLevel: 'write',
		description:
			'Gives every member of a directory group a role, now and as the identity provider adds members. A member of several mapped groups gets the role of the group with the highest `priority`; left out, the priority is kept (0 for a new mapping), and it cannot be changed here on a group mapped to a team (403). A management key can only map roles limited to member management: roles granting organization or billing administration are refused (403), and so is a change that would let a member fall back to such a role through another mapped group. Returns the group; `members` is left out for a key without the `manage:read` scope. Requires the `manage:write` scope.',
	},
	'guardrails.create': {
		riskLevel: 'write',
		description:
			'Creates a guardrail. It starts active and applies to nothing until it is assigned to a key, a member, a team, or made the organization default. Names are unique within the organization (400). `model_rules` is `{"default": "allow" | "deny", "rules": [{"pattern", "action"}]}`: a pattern is a model (`openai/gpt-4o`), a whole provider (`openai/*`) or a Universal AI id (`audio/tts/google`), and `action` is `allow` or `deny`. `rate_limit` is `N/second`, `N/minute`, `N/hour` or `N/day`, within the plan\'s own limit. `budget_cap` and `budget_period` (`daily`, `weekly`, `monthly`) go together; `budget_alert_percent` (1 to 100) needs them. `pii` is `null` or a list of filters, each with `types` and `action`: `{"types": ["EMAIL_ADDRESS", "IBAN_CODE"], "action": "redact"}`. `types` lists the personal data to look for, from `EMAIL_ADDRESS`, `PHONE_NUMBER`, `CREDIT_CARD`, `IBAN_CODE`, `IP_ADDRESS`, `API_KEY`, `US_SSN` and `FR_NIR`. `action` is `redact`: each value found in an LLM request is replaced by a numbered placeholder such as ``. `detector` is optional and `builtin` is the only one; a read always shows it. `[]` is stored as `null`. A call is held to every filter of every guardrail that applies to it, and their types add up. Requires the `manage:write` scope.',
	},
	'guardrails.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a guardrail. The organization default, a guardrail still assigned to a member, a team or an active key, and one a pending invitation gives cannot be deleted (409): unassign it first, or pause it instead. Requires the `manage:write` scope.',
	},
	'guardrails.get': {
		riskLevel: 'read',
		description:
			'Returns one guardrail of the organization. Requires the `manage:read` scope.',
	},
	'guardrails.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's guardrails, ordered by name. `is_default` marks the organization default and `is_active` is false for a paused guardrail. Requires the `manage:read` scope.",
	},
	'guardrails.setActive': {
		riskLevel: 'write',
		description:
			'Pauses (`is_active: false`) or resumes (`is_active: true`) a guardrail. A paused guardrail keeps its assignments but applies to nobody. Each limit comes from the closest active guardrail that sets it, in the order key, member, team, organization default, so the keys and members a paused guardrail covers fall through to the next one. Requires the `manage:write` scope.',
	},
	'guardrails.update': {
		riskLevel: 'write',
		description:
			'Replaces a guardrail\'s settings as a whole: a field you leave out is cleared. Its assignments and its paused or active state are kept. `model_rules` is `{"default": "allow" | "deny", "rules": [{"pattern", "action"}]}`: a pattern is a model (`openai/gpt-4o`), a whole provider (`openai/*`) or a Universal AI id (`audio/tts/google`), and `action` is `allow` or `deny`. `rate_limit` is `N/second`, `N/minute`, `N/hour` or `N/day`, within the plan\'s own limit. `budget_cap` and `budget_period` (`daily`, `weekly`, `monthly`) go together; `budget_alert_percent` (1 to 100) needs them. `pii` is `null` or a list of filters, each with `types` and `action`: `{"types": ["EMAIL_ADDRESS", "IBAN_CODE"], "action": "redact"}`. `types` lists the personal data to look for, from `EMAIL_ADDRESS`, `PHONE_NUMBER`, `CREDIT_CARD`, `IBAN_CODE`, `IP_ADDRESS`, `API_KEY`, `US_SSN` and `FR_NIR`. `action` is `redact`: each value found in an LLM request is replaced by a numbered placeholder such as ``. `detector` is optional and `builtin` is the only one; a read always shows it. `[]` is stored as `null`. A call is held to every filter of every guardrail that applies to it, and their types add up. Requires the `manage:write` scope.',
	},
	'images.edit': {
		riskLevel: 'destructive',
		description:
			'OpenAI-compatible image-edit endpoint. Accepts either ``application/json`` (gpt-image-style ``images: [{file_id|image_url}]``) or ``multipart/form-data`` (OpenAI SDK classic shape: ``image[]`` UploadFile, optional ``mask`` UploadFile, plus text fields). Content-Type drives dispatch.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description: 'OpenAI-compatible image generation endpoint.',
	},
	'images.listModels': {
		riskLevel: 'read',
		description:
			"List image-generation / image-edit models available in the caller's region.",
	},
	'info.getSubfeature': {
		riskLevel: 'read',
		description:
			"Get detailed information for a specific feature/subfeature. Args: feature: Feature name (e.g., 'text', 'image', 'ocr', 'translation') subfeature: Subfeature name (e.g., 'ai_detection', 'ocr', 'generation') format: Schema output format (simplified or json_schema) Returns: - Feature and subfeature display names - Request body schema (where the input fields and the model go) - Input schema - Output schema - Available providers and their models.",
	},
	'info.listFeatures': {
		riskLevel: 'read',
		description:
			'List all available features and their subfeatures. Returns features that exist in both the registry (technically supported) and database (have available providers). With ``include=schemas`` each subfeature also carries its detail-route schemas, so the whole catalog is one request.',
	},
	'info.listSubfeatures': {
		riskLevel: 'read',
		description:
			"List all subfeatures for a specific feature. Args: feature: Feature name (e.g., 'text', 'image', 'ocr', 'translation') Returns: Feature info with display names and list of subfeatures.",
	},
	'info.listTtsVoices': {
		riskLevel: 'read',
		description:
			'List the voices accepted by the text-to-speech models, with language and gender. Send a listed `id` (or its `name`) as `voice` in the request input. Each voice carries the model identifiers that accept it, in the `audio/tts/{provider}[/{model}]` format.',
	},
	'managementKeys.create': {
		riskLevel: 'write',
		description:
			"Creates a management key with the `manage:read` and/or `manage:write` scopes, so an automated system can manage the organization without a person in the loop. The `manage:mint` scope cannot be granted here; keys with that scope are created from the dashboard. The response includes the key's `secret` exactly once. Returns 409 if the name is already used by an active management key and 403 if the organization's management-key limit is reached. Requires the `manage:mint` scope. Needs an issuer management key (`manage:mint`); a worker key gets 403.",
	},
	'managementKeys.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's management keys, newest first, including revoked ones. Secrets are never returned. Requires the `manage:mint` scope. Needs an issuer management key (`manage:mint`, created in the dashboard under Management Keys); a worker key (`manage:read`/`manage:write`) gets 403.",
	},
	'managementKeys.revoke': {
		riskLevel: 'destructive',
		description:
			'Permanently revokes a `manage:read`/`manage:write` management key of the organization. Keys with the `manage:mint` scope cannot be revoked here and return 403; revoke them from the dashboard. Revoking an already revoked key is a no-op. Returns the revoked key. Requires the `manage:mint` scope. Needs an issuer management key (`manage:mint`); a worker key gets 403.',
	},
	'members.get': {
		riskLevel: 'read',
		description:
			'Returns one member of the organization by email, in the same shape as the list. Requires the `manage:read` scope.',
	},
	'members.invite': {
		riskLevel: 'destructive',
		description:
			"Invites a person to the organization by email, in the organization owner's name, exactly as the dashboard does. Someone without an Eden AI account gets one and an invitation email (201, `invited`); in an SSO organization they sign in through your identity provider. Inviting a member who has not signed in yet sends the invitation again (200, `resent`). Someone who already has an account joins once they accept (201, `pending_acceptance`, `member` null). Returns 409 when the person is already a member, belongs to another organization, or cannot be invited, and 403 when the plan's member limit is reached. A pending invitation holds a seat while its link works (48 hours), and sending one again takes no new seat. Requires the `manage:write` scope.",
	},
	'members.list': {
		riskLevel: 'read',
		description:
			"Lists the organization's active members, including the owner, ordered by email. Each member includes their role, guardrail, own limits, rate limit, directory groups and active API keys; revoked keys are listed by `GET /v3/manage/keys` only. Requires the `manage:read` scope.",
	},
	'members.remove': {
		riskLevel: 'destructive',
		description:
			'Removes a member from the organization, as the dashboard does: their account is closed and its personal data erased, while their past usage stays in your reports. The organization owner cannot be removed (403), nor can a member provisioned by your identity provider (403): remove them there instead. Requires the `manage:write` scope.',
	},
	'members.removeRole': {
		riskLevel: 'destructive',
		description:
			"Removes a member's role. With role-based access control on, a member without a role holds no organization permissions. Same rules as setting a role: RBAC must be enabled (409) and the owner's role cannot be changed (403). Returns the updated member. Requires the `manage:write` scope.",
	},
	'members.setRole': {
		riskLevel: 'write',
		description:
			"Assigns a role to a member of the organization, identified by email, and returns the updated member. Role-based access control must be enabled for the organization (otherwise 409). The organization owner's role cannot be changed (403), and a management key can only assign roles limited to member management: roles granting organization or billing administration are refused (403). Requires the `manage:write` scope.",
	},
	'members.update': {
		riskLevel: 'write',
		description:
			'Sets or clears the guardrail that applies to a member: their budget, rate limit and model access. Only the fields you send are changed. A `guardrail_id` from another organization is refused (400), and so is a change to an owner who is also a member of another organization (409): that organization sets their guardrail. Returns the updated member. Requires the `manage:write` scope.',
	},
	'messages.countTokens': {
		riskLevel: 'read',
		description:
			'Count input tokens for an Anthropic-format request without running the model.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description: 'Anthropic Messages API, native pass-through.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'List available LLM models with extended metadata.',
	},
	'moderations.create': {
		riskLevel: 'destructive',
		description: 'OpenAI-compatible content moderation endpoint.',
	},
	'moderations.listModels': {
		riskLevel: 'read',
		description: 'List available moderation models.',
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			'Returns the settings of the organization the management key belongs to: its name, role-based access control, default guardrail, data retention and region policy, and sign-in requirements. Requires the `manage:read` scope.',
	},
	'organization.update': {
		riskLevel: 'write',
		description:
			"Changes the organization's name, role-based access control, default guardrail, zero data retention, allowed regions or SSO requirement. Only the fields you send are changed. Every change except the default guardrail is recorded in your audit log, as it is from the dashboard. The request is applied whole or not at all: an invalid field (400) changes nothing. Single sign-on itself and directory sync are set up from the dashboard. Requires the `manage:write` scope.",
	},
	'permissions.list': {
		riskLevel: 'read',
		description:
			'Lists the permissions a role can grant, with their codes for `permissions` on a role. Requires the `manage:read` scope.',
	},
	'rerank.create': {
		riskLevel: 'destructive',
		description: 'Rank `documents` by relevance to `query` (Cohere v2 rerank).',
	},
	'rerank.listModels': {
		riskLevel: 'read',
		description: 'List available rerank models.',
	},
	'responses.create': {
		riskLevel: 'destructive',
		description: 'Create a model response.',
	},
	'responses.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stored model response by ID. Takes the full `resp_...` id `responses.create` returned.',
	},
	'responses.get': {
		riskLevel: 'read',
		description:
			'Retrieve a stored model response by ID. Takes the full `resp_...` id `responses.create` returned (a short or made-up id answers 400 "Unsupported response ID version"). Responses made with a Sandbox key are not stored: reading one answers 404.',
	},
	'roles.create': {
		riskLevel: 'write',
		description:
			'Creates a custom role. A management key can only grant member management: a role with `org:manage`, `billing:manage` or `api_keys:manage` is refused (403). Requires the `manage:write` scope. A management key can grant only `org:read` and `members:manage`: other permissions answer 403 (set them in the dashboard).',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a custom role. A role still held by members, or that a pending invitation gives, cannot be deleted (409): give them another role first, or change or withdraw the invitation. System roles cannot be deleted (403). Requires the `manage:write` scope.',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Returns one role. Requires the `manage:read` scope.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			"Lists the roles members can be given, ordered by name: the system roles and the organization's custom roles. Requires the `manage:read` scope.",
	},
	'roles.update': {
		riskLevel: 'write',
		description:
			'Replaces a custom role as a whole: its name, description and permissions. The change applies at once to every member holding the role. System roles cannot be changed (403). A management key can only grant member management: a role with `org:manage`, `billing:manage` or `api_keys:manage` is refused (403). Requires the `manage:write` scope. A management key can grant only `org:read` and `members:manage`: other permissions answer 403 (set them in the dashboard).',
	},
	'routingPolicies.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes the policy in the scope of your credential (the organization's with a management key, your personal one otherwise). Requests naming it as `policy/{name}` are refused from then on, or fall through to the organization's policy of that name when a personal one shadowed it. With a management key, the organization's policies are managed (`manage:read` to read, `manage:write` to write). With your own API key or session token, your personal policies are managed, and the organization's can be read.",
	},
	'routingPolicies.get': {
		riskLevel: 'read',
		description:
			"Returns one routing policy: your personal one of that name if you have one, else the organization's (`scope=organization` reads the organization's even when a personal one shadows it). The `ETag` header carries its version, to send back as `If-Match` on a conditional replace. With a management key, the organization's policies are managed (`manage:read` to read, `manage:write` to write). With your own API key or session token, your personal policies are managed, and the organization's can be read.",
	},
	'routingPolicies.list': {
		riskLevel: 'read',
		description:
			"Lists the routing policies you may use, ordered by name. A policy names the models to try for a request and how to pick among them, and is called from an inference request as `policy/{name}`. Each entry's `scope` says whose it is. With a management key, the organization's policies are managed (`manage:read` to read, `manage:write` to write). With your own API key or session token, your personal policies are managed, and the organization's can be read.",
	},
	'routingPolicies.put': {
		riskLevel: 'write',
		description:
			"Creates the policy (201) or replaces it whole (200), incrementing `version`, in the scope of your credential: the organization's with a management key, your personal one otherwise (a personal policy may share a name with the organization's and then wins on your keys). Send `If-Match: \"<version>\"` to replace only the version you read; a mismatch is a 412 carrying the current version (0 when nothing is stored, and `If-Match: \"0\"` creates only when nothing is stored yet). A body that breaks a rule is a 422 whose `error.fields` names each offending field by path. Targets must be models the catalogue serves, canonical names, or aliases, or another policy of yours as `policy/{name}`, one level deep, with only a `weight`; it runs as if the request had named it. A policy that others name cannot name another policy. `params`, on `defaults` or a target, saves request params that run in place of the caller's own: to let the caller decide a param, don't save it. With a management key, the organization's policies are managed (`manage:read` to read, `manage:write` to write). With your own API key or session token, your personal policies are managed, and the organization's can be read.",
	},
	'search.listModels': {
		riskLevel: 'read',
		description:
			"List the search providers available in the caller's region. Each `id` is the value to pass as `model` to POST /v3/search, or in the path of POST /v3/search/{provider}.",
	},
	'search.run': {
		riskLevel: 'read',
		description:
			'Search the web with a Perplexity-shaped request. Send a `query` and the provider as `model` (`tavily`, `linkup`, `firecrawl`, `deepseek`, `perplexityai`, `zai`; see GET /v3/search/models), optionally `max_results`. Every provider takes `search_domain_filter`; `country` is taken by `tavily`, `perplexityai` and `firecrawl`, any other provider answers it with a 400. Other fields are ignored, except the ones the request body lists as refused. Results come back as `{title, url, snippet}` items; `provider` and `cost` (USD) are Eden AI extensions. With the Perplexity SDK, pass the provider through `extra_body={"model": "tavily"}`.',
	},
	'search.runWithProvider': {
		riskLevel: 'read',
		description:
			"Search the web with the provider named in the path. Same request and response as POST /v3/search, for clients whose body is fixed but whose endpoint URL is configurable (Open WebUI's `perplexity_search` engine: set its URL to `/v3/search/tavily`). A `model` in the body, if present, must name the same provider.",
	},
	'universalAi.run': {
		riskLevel: 'destructive',
		description:
			'Universal AI endpoint for synchronous non-LLM AI features. Model format: feature/subfeature/provider[/model] Supported features: - text/ai_detection, text/moderation, etc. - ocr/ocr, ocr/identity_parser, etc. - image/generation, image/background_removal, etc. For async features (e.g., audio/speech_to_text_async), use POST /v3/universal-ai/async. Request body: - model: Model string in format feature/subfeature/provider[/model] - input: Feature-specific input parameters - fallbacks: Optional list of fallback provider strings (max 3); not supported on audio/tts or image/face_recognition, since a voice or a face collection belongs to one provider - provider_params: Optional provider-specific parameters - show_original_response: Include raw provider response (default: false) Example: ```json { "model": "text/ai_detection/openai/gpt-4", "input": {"text": "Analyze this text"} } ```.',
	},
	'usage.exportRequests': {
		riskLevel: 'read',
		description:
			"Returns the request list as a CSV file, newest first, with one column per tag key. The file holds at most 100,000 rows. Eden AI marks a cut file with the `X-EdenAI-Export-Truncated` header, which this plugin doesn't return (it returns the file's bytes and type only), so a file of 100,000 rows may be cut: export shorter `begin`/`end` windows to get the rest. Filter with `feature`, `subfeature`, `provider`, `api_key` (key ids; `0` for the members' personal keys), `user` (member ids), `team` (team ids: its members' calls and its keys'), `outcome`, `streaming`, and `search`. Eden AI's tag filters (`tag.<key>=value`, `exclude_tag.<key>`) use query names this plugin can't send: filter by tag in the Eden AI dashboard. A text filter takes several values separated by commas, except `session_id` and `trace_id`, which each take one exact id: the session the request declared, and the trace id of its `traceparent` header. `outcome` takes one value and `streaming` a boolean. `begin`/`end` are ISO timestamps; the window defaults to the last 7 days and may not exceed 366 days. Limited to 20 exports an hour per key. Requires the `manage:read` scope.",
	},
	'usage.get': {
		riskLevel: 'read',
		description:
			"Returns the organization's aggregated consumption over a date window, as a time series per API key at the requested granularity. Narrow it by feature, provider, member or API key, or get one total per member with `group_by=user`. Without `begin`/`end` the last 7 days are returned. Requires the `manage:read` scope.",
	},
	'usage.getFacets': {
		riskLevel: 'read',
		description:
			"Returns the values each filter can take over a date window (features, providers, members, API keys, tag keys), named. With `tag_key`, only that tag's values. Requires the `manage:read` scope.",
	},
	'usage.getLlm': {
		riskLevel: 'read',
		description:
			"Returns the organization's LLM measures over a window and per hour or day: cache hit rate, first-token and provider latency percentiles, fallback and error rates, and the token mix. Requires the `manage:read` scope.",
	},
	'usage.getLlmModels': {
		riskLevel: 'read',
		description:
			'Returns the same LLM measures per provider and model, ranked by `sort`, the rest folded into `others`. Requires the `manage:read` scope.',
	},
	'usage.getRequest': {
		riskLevel: 'read',
		description:
			'Returns one request of the organization. Pass the `created_at` the list returned to make the lookup faster. A request of another organization returns 404. Requires the `manage:read` scope.',
	},
	'usage.getRequestVolume': {
		riskLevel: 'read',
		description:
			"Returns how many requests the organization made per hour or per day (`interval`), with the request list's filters. Filter with `feature`, `subfeature`, `provider`, `api_key` (key ids; `0` for the members' personal keys), `user` (member ids), `team` (team ids: its members' calls and its keys'), `outcome`, `streaming`, and `search`. Eden AI's tag filters (`tag.<key>=value`, `exclude_tag.<key>`) use query names this plugin can't send: filter by tag in the Eden AI dashboard. A text filter takes several values separated by commas, except `session_id` and `trace_id`, which each take one exact id: the session the request declared, and the trace id of its `traceparent` header. `outcome` takes one value and `streaming` a boolean. `begin`/`end` are ISO timestamps; the window defaults to the last 7 days and may not exceed 366 days. Requires the `manage:read` scope.",
	},
	'usage.listRequestAttempts': {
		riskLevel: 'read',
		description:
			'Returns each provider call a request made, in order, including the fallbacks: the provider and model, the outcome, the latency, and the tokens for an LLM call. A request of another organization returns 404. Requires the `manage:read` scope.',
	},
	'usage.listRequests': {
		riskLevel: 'read',
		description:
			"Returns the organization's requests one by one, newest first by default: when, which member and API key, the feature, the providers tried, the outcome and what it cost. Filter with `feature`, `subfeature`, `provider`, `api_key` (key ids; `0` for the members' personal keys), `user` (member ids), `team` (team ids: its members' calls and its keys'), `outcome`, `streaming`, and `search`. Eden AI's tag filters (`tag.<key>=value`, `exclude_tag.<key>`) use query names this plugin can't send: filter by tag in the Eden AI dashboard. A text filter takes several values separated by commas, except `session_id` and `trace_id`, which each take one exact id: the session the request declared, and the trace id of its `traceparent` header. `outcome` takes one value and `streaming` a boolean. `begin`/`end` are ISO timestamps; the window defaults to the last 7 days and may not exceed 366 days. Page with `limit` (up to 200) and `offset` (up to 10,000; past it, narrow `begin`/`end`). Requires the `manage:read` scope.",
	},
	'videos.create': {
		riskLevel: 'destructive',
		description:
			'Start a video generation job. Send `model` as `provider/model` (see GET /v3/videos/models), a `prompt`, and optionally `seconds`, `size` and an `input_reference` image. The job runs asynchronously: poll GET /v3/videos/{video_id} until `status` is `completed`, then download the mp4 from GET /v3/videos/{video_id}/content. Accepts `application/json`, or `multipart/form-data` with the reference image as the `input_reference` file part.',
	},
	'videos.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a finished video job. Jobs still in progress cannot be deleted. Answers 409 while the video is still being generated: wait until `videos.get` reports it finished.',
	},
	'videos.download': {
		riskLevel: 'read',
		description:
			'Download the finished mp4. Responds with a redirect to the video file while its link is valid, and with the file bytes afterwards. Available once `status` is `completed`. Answers 400 "The video is still being generated" until the job finishes: poll `videos.get` until `status` is `completed`.',
	},
	'videos.get': {
		riskLevel: 'read',
		description:
			'Get a video job. Poll until `status` is `completed` or `failed`.',
	},
	'videos.list': {
		riskLevel: 'read',
		description: 'List your video generation jobs, newest first.',
	},
	'videos.listModels': {
		riskLevel: 'read',
		description:
			"List the video models available in the caller's region. Each `id` is the `provider/model` value to pass as `model` to POST /v3/videos.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof edenaiEndpointsNested>;
