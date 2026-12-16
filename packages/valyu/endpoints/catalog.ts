// Generated with endpoints/operation-types.ts from Valyu's OpenAPI spec:
// one entry per operation in valyu-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { valyuSchemaEntry } from './openapi-schema';
import { createValyuOperation as op } from './operations';

export const valyuEndpointsNested = {
	batches: {
		addTasks: op('batches.addTasks'),
		cancel: op('batches.cancel'),
		create: op('batches.create'),
		get: op('batches.get'),
		list: op('batches.list'),
		listTasks: op('batches.listTasks'),
	},
	contents: {
		extract: op('contents.extract'),
		getJob: op('contents.getJob'),
	},
	datasources: {
		list: op('datasources.list'),
		listCategories: op('datasources.listCategories'),
		search: op('datasources.search'),
	},
	deepResearch: {
		addInstruction: op('deepResearch.addInstruction'),
		cancel: op('deepResearch.cancel'),
		create: op('deepResearch.create'),
		delete: op('deepResearch.delete'),
		edits: {
			create: op('deepResearch.edits.create'),
			get: op('deepResearch.edits.get'),
			list: op('deepResearch.edits.list'),
		},
		get: op('deepResearch.get'),
		getSharing: op('deepResearch.getSharing'),
		list: op('deepResearch.list'),
		respond: op('deepResearch.respond'),
		setPublic: op('deepResearch.setPublic'),
		share: op('deepResearch.share'),
		versions: {
			list: op('deepResearch.versions.list'),
			restore: op('deepResearch.versions.restore'),
		},
	},
	search: {
		run: op('search.run'),
	},
	workflows: {
		create: op('workflows.create'),
		delete: op('workflows.delete'),
		get: op('workflows.get'),
		getVersion: op('workflows.getVersion'),
		list: op('workflows.list'),
		listVersions: op('workflows.listVersions'),
		preview: op('workflows.preview'),
		update: op('workflows.update'),
	},
} as const;

export const valyuEndpointSchemas = {
	'batches.addTasks': valyuSchemaEntry('batches.addTasks'),
	'batches.cancel': valyuSchemaEntry('batches.cancel'),
	'batches.create': valyuSchemaEntry('batches.create'),
	'batches.get': valyuSchemaEntry('batches.get'),
	'batches.list': valyuSchemaEntry('batches.list'),
	'batches.listTasks': valyuSchemaEntry('batches.listTasks'),
	'contents.extract': valyuSchemaEntry('contents.extract'),
	'contents.getJob': valyuSchemaEntry('contents.getJob'),
	'datasources.list': valyuSchemaEntry('datasources.list'),
	'datasources.listCategories': valyuSchemaEntry('datasources.listCategories'),
	'datasources.search': valyuSchemaEntry('datasources.search'),
	'deepResearch.addInstruction': valyuSchemaEntry(
		'deepResearch.addInstruction',
	),
	'deepResearch.cancel': valyuSchemaEntry('deepResearch.cancel'),
	'deepResearch.create': valyuSchemaEntry('deepResearch.create'),
	'deepResearch.delete': valyuSchemaEntry('deepResearch.delete'),
	'deepResearch.edits.create': valyuSchemaEntry('deepResearch.edits.create'),
	'deepResearch.edits.get': valyuSchemaEntry('deepResearch.edits.get'),
	'deepResearch.edits.list': valyuSchemaEntry('deepResearch.edits.list'),
	'deepResearch.get': valyuSchemaEntry('deepResearch.get'),
	'deepResearch.getSharing': valyuSchemaEntry('deepResearch.getSharing'),
	'deepResearch.list': valyuSchemaEntry('deepResearch.list'),
	'deepResearch.respond': valyuSchemaEntry('deepResearch.respond'),
	'deepResearch.setPublic': valyuSchemaEntry('deepResearch.setPublic'),
	'deepResearch.share': valyuSchemaEntry('deepResearch.share'),
	'deepResearch.versions.list': valyuSchemaEntry('deepResearch.versions.list'),
	'deepResearch.versions.restore': valyuSchemaEntry(
		'deepResearch.versions.restore',
	),
	'search.run': valyuSchemaEntry('search.run'),
	'workflows.create': valyuSchemaEntry('workflows.create'),
	'workflows.delete': valyuSchemaEntry('workflows.delete'),
	'workflows.get': valyuSchemaEntry('workflows.get'),
	'workflows.getVersion': valyuSchemaEntry('workflows.getVersion'),
	'workflows.list': valyuSchemaEntry('workflows.list'),
	'workflows.listVersions': valyuSchemaEntry('workflows.listVersions'),
	'workflows.preview': valyuSchemaEntry('workflows.preview'),
	'workflows.update': valyuSchemaEntry('workflows.update'),
} satisfies RequiredPluginEndpointSchemas<typeof valyuEndpointsNested>;

export const valyuEndpointMeta = {
	'batches.addTasks': {
		riskLevel: 'destructive',
		description:
			"Add up to 100 research tasks to an existing batch. The batch must be in `open` or `processing` status. Billing. The mode price for every task in the request is held against your balance in one all-or-nothing step. If the balance (minus amounts held for your other tasks) can't cover all of them, or the monthly usage limit would be exceeded, the request returns 402 and no tasks are added. If billing can't be checked, it returns 503 and nothing is added. A task that waits in the queue for more than 48 hours needs balance again when it starts; if the balance no longer covers it, the task ends as `failed` and is not charged.",
	},
	'batches.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel all queued and running tasks in a batch. The batch must be in `open` or `processing` status.',
	},
	'batches.create': {
		riskLevel: 'destructive',
		description:
			'Create a batch for running multiple DeepResearch tasks with shared configuration. After creation, add tasks with batches.addTasks. The batch transitions from `open` to `processing` when tasks are added. Creating the batch costs nothing; batches.addTasks starts and charges its tasks. Marked destructive (X63): `webhook_url` makes Valyu POST the batch to that URL once, when it ends (`completed`, `completed_with_errors` or `cancelled`). The `webhook_secret` Valyu returns for it is left out of the result.',
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Retrieve the current status, task counts, and aggregated cost of a batch.',
	},
	'batches.list': {
		riskLevel: 'read',
		description: 'Retrieve all batches for the authenticated API key.',
	},
	'batches.listTasks': {
		riskLevel: 'read',
		description:
			"Retrieve tasks within a batch with optional status filtering and cursor-based pagination. Use `include_output=true` to get full output, sources, images, and cost for each task. When `include_output` is false (default), returns a lightweight listing with status only. With `include_output`, each deliverable's token-signed download `url` is left out. Pass the response's `pagination.last_key` as `last_key` for the next page.",
	},
	'contents.extract': {
		riskLevel: 'destructive',
		description:
			'Extract content from URLs, with optional summaries, structured extraction and screenshots. Access or extraction can fail for individual URLs. - Synchronous: Submit up to 10 URLs and receive results directly. - Asynchronous: Set `async: true` for up to 50 URLs, save the returned `job_id` and poll contents.getJob. Requests with more than 10 URLs must use `async: true`. - Partial success: Inspect the result for each URL rather than treating the request as all-or-nothing. Pricing: 0.2 credits per successfully extracted URL. When `summary` is enabled (text summary or structured extraction), the price is 0.6 credits per URL in total. This applies to synchronous and async requests. Failed URLs are free. `total_cost_dollars` is the amount charged. Marked destructive because `summary` (a text summary or structured extraction) adds an AI step billed at 0.4 credits per URL, like the other AI calls in this plugin. The `webhook_secret` Valyu returns for `webhook_url` is left out of the result.',
	},
	'contents.getJob': {
		riskLevel: 'read',
		description:
			'Check the status and retrieve results of an async content extraction job.',
	},
	'datasources.list': {
		riskLevel: 'read',
		description:
			"Discover all data sources available through Valyu's search API. Each datasource includes metadata, example queries (optimized for few-shot prompting), pricing information, and response schemas. Use this operation to build dynamic tool manifests for AI agents instead of hardcoding knowledge of available datasets.",
	},
	'datasources.listCategories': {
		riskLevel: 'read',
		description:
			'Retrieve all available datasource categories. Use these to filter datasources.list. Categories include: `research`, `healthcare`, `markets`, `company`, `economic`, `predictions`, `transportation`, `legal`, `politics`, `patents`.',
	},
	'datasources.search': {
		riskLevel: 'read',
		description:
			'Find datasets by describing what you need in natural language, e.g. `Wiley medical literature`, `FDA drug labels`, `insider transactions`, `CPI inflation`. Ranking is semantic (embedding similarity) blended with exact-term matching, so both descriptive phrases and terse acronyms work. Use the returned `id` values as `included_sources` on the Search API. Results are ranked best-first with a `relevance_score` in the range 0-1; a query matching nothing in the catalog returns an empty list rather than a weak guess. Only datasets your key can search are returned (the same visibility rules as datasources.list).',
	},
	'deepResearch.addInstruction': {
		riskLevel: 'destructive',
		description:
			'Send a follow-up instruction to a running DeepResearch task. The instruction can only be added before the writing phase begins. Use this to steer the research in a specific direction based on intermediate findings. Marked destructive: it changes what a paid research task does.',
	},
	'deepResearch.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a DeepResearch task that is `running`, `queued`, `awaiting_input` or `paused`. Completed, failed or already cancelled tasks cannot be cancelled. Billing: cancelling a `running` or `awaiting_input` task charges the full mode price. Cancelling a `queued` or `paused` task is free. Marked destructive: it stops the task for good, and cancelling a `running` or `awaiting_input` task still charges the full mode price.',
	},
	'deepResearch.create': {
		riskLevel: 'destructive',
		description:
			"Start an asynchronous investigation that retrieves information and produces a cited report, with optional generated files. Provide the research question, source controls and output requirements. Save the returned task ID and poll deepResearch.get, or set `webhook_url` for a completion webhook. Execution time depends on the mode and task; handle queued, running and terminal states rather than relying on a fixed duration. Billing. When the task is created, its mode's base price is held against your balance. The hold is released when the task is charged, or when it ends without a charge. If your balance, minus amounts held for your other queued and running tasks, is below the price, or the charge would exceed your monthly usage limit, the request returns 402 and no task is created. If billing can't be checked, it returns 503 with no task created; retry with backoff. Completed tasks are charged the mode price plus tool add-ons. Failed tasks are free. Cancelling a `running` or `awaiting_input` task charges the full mode price; cancelling a `queued` or `paused` task is free. The `webhook_secret` Valyu returns for `webhook_url` is left out of the result.",
	},
	'deepResearch.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a DeepResearch task and its associated data (output, sources, PDF, images). Running or queued tasks must be cancelled first.',
	},
	'deepResearch.edits.create': {
		riskLevel: 'destructive',
		description:
			"Submit a small, targeted natural-language edit to a completed DeepResearch markdown report or one of its generated deliverable files. Edits apply exact replacements so untouched text stays byte-for-byte identical, and new citations only point to sources the task already gathered. Set `wait_seconds` (0 to 20) to wait inline: the result is the edit record, and while its `status` is `running` you poll deepResearch.edits.get with its `edit_id` until `status` is `applied`, `declined` or `failed`. Send `idempotency_key` (Valyu's `Idempotency-Key` header) so retries return the same edit. Only the task owner can submit edits. The task must be completed and must be a markdown report (not a structured JSON-schema output). Only one edit or restore runs at a time per task. Marked destructive: an edit runs a model on the report and changes its current version (deepResearch.versions.restore brings an earlier one back).",
	},
	'deepResearch.edits.get': {
		riskLevel: 'read',
		description:
			"Retrieve the status and full record of a single DeepResearch edit. Poll this operation while deepResearch.edits.create's result has `status` `running`, until `status` is `applied`, `declined`, or `failed`. Only the task owner can read edit records.",
	},
	'deepResearch.edits.list': {
		riskLevel: 'read',
		description:
			'List edit records submitted for a DeepResearch task. Only the task owner can list edits.',
	},
	'deepResearch.get': {
		riskLevel: 'read',
		description:
			"Retrieve the current status, progress, and results of a DeepResearch task. Poll this operation to track research progress and retrieve the final output. Each deliverable's token-signed download `url` is left out of the result (it opens the file without a key); download deliverables from the Valyu platform.",
	},
	'deepResearch.getSharing': {
		riskLevel: 'read',
		description:
			'List the people and company domains a DeepResearch report is shared with, with the share link and whether the report is public. Only the API key that created the task can call this operation.',
	},
	'deepResearch.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all DeepResearch tasks for the authenticated API key.',
	},
	'deepResearch.respond': {
		riskLevel: 'destructive',
		description:
			"Respond to a human-in-the-loop checkpoint. The task must be in `awaiting_input` or `paused` status. Pass the `interaction_id` from the task's `interaction` field along with the response data matching the checkpoint type. A `paused` task needs enough balance to cover its mode price when it resumes. If the balance no longer covers it, the task ends as `failed` and is not charged. Marked destructive: an answer lets a paused task resume, which charges its mode price.",
	},
	'deepResearch.setPublic': {
		riskLevel: 'destructive',
		description:
			'Toggle the public visibility of a DeepResearch task. When set to `true`, the task results become accessible via a public share link without authentication. Only the task owner can modify the public flag.',
	},
	'deepResearch.share': {
		riskLevel: 'destructive',
		description:
			'Add or remove people and company domains who can open a DeepResearch report. A private report (the default) stays private: only the people and domains it is shared with, and members of your organization, can open it after signing in to Valyu with a verified email address. Additions and removals apply together or not at all. Each person you add is emailed a link unless `notify` is `false`; domains are never emailed. A report can be shared with up to 100 people and domains. Only the API key that created the task can call this operation. Sharing is independent of the `public` flag set with deepResearch.setPublic. A public report stays readable by anyone with its link, so set `public: false` first to limit access to the share list.',
	},
	'deepResearch.versions.list': {
		riskLevel: 'read',
		description:
			"List all versions of a DeepResearch task (`original`, `edit`, and `restore`) along with the current `head` version number. Read a specific version's full output, sources, PDF, and files with deepResearch.get and `version` N. Only the task owner can list versions.",
	},
	'deepResearch.versions.restore': {
		riskLevel: 'write',
		description:
			'Synchronously restore a completed DeepResearch task to a previous version `n` with no model call. Creates a new head version equal to version `n`; version history is never deleted. Only the task owner can restore versions, and only one edit or restore can run at a time per task.',
	},
	'search.run': {
		riskLevel: 'read',
		description:
			'Search web pages and available academic, financial and specialist datasets. Returns ranked results with source URLs and extracted content for your application. Use source controls to choose the retrieval scope and inspect the catalog for source availability. Use Search when you control downstream reasoning. Use DeepResearch (https://docs.valyu.ai/guides/deepresearch) when you want to delegate an investigation and receive a report. Worst-case spend: one call returns at most 20 results (`max_num_results`, default 5). Web and news results cost 0.1 credits each, so a web search costs at most 2 credits; arXiv, PubMed, bioRxiv and medRxiv results 0.05 each; other datasets charge their own price per 1,000 results (`pricing.cpm` in datasources.list). `max_price` caps the whole request.',
	},
	'workflows.create': {
		riskLevel: 'write',
		description:
			"Beta. Create a private workflow owned by your organization. Subject to your org's workflow quota (default 100). Returns `409 workflow_quota_exceeded` when the quota is reached.",
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		description:
			'Beta. Soft-delete an organization workflow. Valyu-curated workflows cannot be deleted and return `403 cannot_delete_valyu_workflow`. Marked destructive: there is no operation to bring a deleted workflow back.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Beta. Retrieve a single workflow with its resolved version. By default returns the current version; pass `version` to fetch a specific one.',
	},
	'workflows.getVersion': {
		riskLevel: 'read',
		description:
			'Beta. Retrieve a workflow resolved at a specific immutable version. Returns the same flat workflow object as workflows.get with `version` n.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			"Beta. List workflows visible to your organization. Includes both your org's private workflows and curated Valyu workflows. Run a workflow by passing its `slug` as `workflow_id` to deepResearch.create.",
	},
	'workflows.listVersions': {
		riskLevel: 'read',
		description:
			'Beta. List all immutable versions of a workflow, newest first.',
	},
	'workflows.preview': {
		riskLevel: 'read',
		description:
			"Beta. Resolve a workflow's prompt template against supplied `workflow_params` without running it. Returns the resolved prompt, research strategy, report format, deliverables, recommended mode, and tools - exactly what a run would use. Useful for validating parameters before incurring a DeepResearch cost. Runs nothing and costs nothing.",
	},
	'workflows.update': {
		riskLevel: 'write',
		description:
			'Beta. Edit an organization workflow, publishing a new immutable version. A new `version` body needs its `changelog` (`changelog_required` otherwise); an edit of the metadata only (title, description, tags) needs none. Valyu-curated workflows are read-only and return `403 cannot_edit_valyu_workflow`. Checked live 2026-12-08: a title-only edit without `changelog` succeeded and still published a new version (1 to 2); an edit with a new `version` body and its `changelog` published the next one. Earlier versions stay readable with workflows.getVersion.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof valyuEndpointsNested>;
