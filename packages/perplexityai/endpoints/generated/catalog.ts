// Generated from Perplexity's OpenAPI 1.0.0 (docs.perplexity.ai/openapi.json). Run the Perplexity generator (corsair-brain kits/plugin-gen/perplexity) to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createPerplexityAiOperation as op } from '../operations';
export const perplexityAiGeneratedEndpointsNested = {
	agent: {
		ask: op('agent.ask'),
		cancel: op('agent.cancel'),
		cancelChild: op('agent.cancelChild'),
		create: op('agent.create'),
		createLiveView: op('agent.createLiveView'),
		downloadFile: op('agent.downloadFile'),
		get: op('agent.get'),
		getAnswer: op('agent.getAnswer'),
		getChild: op('agent.getChild'),
		listFiles: op('agent.listFiles'),
		research: op('agent.research'),
	},
	batches: {
		cancel: op('batches.cancel'),
		create: op('batches.create'),
		get: op('batches.get'),
		list: op('batches.list'),
	},
	context: {
		fetch: op('context.fetch'),
	},
	decisions: {
		create: op('decisions.create'),
	},
	embeddings: {
		create: op('embeddings.create'),
		createContextualized: op('embeddings.createContextualized'),
	},
	files: {
		delete: op('files.delete'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	models: {
		list: op('models.list'),
	},
	monitors: {
		create: op('monitors.create'),
		delete: op('monitors.delete'),
		get: op('monitors.get'),
		getRun: op('monitors.getRun'),
		list: op('monitors.list'),
		listRuns: op('monitors.listRuns'),
		pause: op('monitors.pause'),
		resume: op('monitors.resume'),
		run: op('monitors.run'),
		testWebhook: op('monitors.testWebhook'),
		update: op('monitors.update'),
	},
	orchestrator: {
		createChatCompletion: op('orchestrator.createChatCompletion'),
		getModel: op('orchestrator.getModel'),
		listModels: op('orchestrator.listModels'),
	},
	search: {
		images: op('search.images'),
		videos: op('search.videos'),
		web: op('search.web'),
	},
	skills: {
		create: op('skills.create'),
		delete: op('skills.delete'),
		get: op('skills.get'),
		getDownloadUrl: op('skills.getDownloadUrl'),
		list: op('skills.list'),
		listRevisions: op('skills.listRevisions'),
		update: op('skills.update'),
	},
} as const;
export const perplexityAiGeneratedEndpointSchemas = {
	'agent.ask': schemaEntry('agent.ask'),
	'agent.cancel': schemaEntry('agent.cancel'),
	'agent.cancelChild': schemaEntry('agent.cancelChild'),
	'agent.create': schemaEntry('agent.create'),
	'agent.createLiveView': schemaEntry('agent.createLiveView'),
	'agent.downloadFile': schemaEntry('agent.downloadFile'),
	'agent.get': schemaEntry('agent.get'),
	'agent.getAnswer': schemaEntry('agent.getAnswer'),
	'agent.getChild': schemaEntry('agent.getChild'),
	'agent.listFiles': schemaEntry('agent.listFiles'),
	'agent.research': schemaEntry('agent.research'),
	'batches.cancel': schemaEntry('batches.cancel'),
	'batches.create': schemaEntry('batches.create'),
	'batches.get': schemaEntry('batches.get'),
	'batches.list': schemaEntry('batches.list'),
	'context.fetch': schemaEntry('context.fetch'),
	'decisions.create': schemaEntry('decisions.create'),
	'embeddings.create': schemaEntry('embeddings.create'),
	'embeddings.createContextualized': schemaEntry(
		'embeddings.createContextualized',
	),
	'files.delete': schemaEntry('files.delete'),
	'files.download': schemaEntry('files.download'),
	'files.get': schemaEntry('files.get'),
	'files.list': schemaEntry('files.list'),
	'files.upload': schemaEntry('files.upload'),
	'models.list': schemaEntry('models.list'),
	'monitors.create': schemaEntry('monitors.create'),
	'monitors.delete': schemaEntry('monitors.delete'),
	'monitors.get': schemaEntry('monitors.get'),
	'monitors.getRun': schemaEntry('monitors.getRun'),
	'monitors.list': schemaEntry('monitors.list'),
	'monitors.listRuns': schemaEntry('monitors.listRuns'),
	'monitors.pause': schemaEntry('monitors.pause'),
	'monitors.resume': schemaEntry('monitors.resume'),
	'monitors.run': schemaEntry('monitors.run'),
	'monitors.testWebhook': schemaEntry('monitors.testWebhook'),
	'monitors.update': schemaEntry('monitors.update'),
	'orchestrator.createChatCompletion': schemaEntry(
		'orchestrator.createChatCompletion',
	),
	'orchestrator.getModel': schemaEntry('orchestrator.getModel'),
	'orchestrator.listModels': schemaEntry('orchestrator.listModels'),
	'search.images': schemaEntry('search.images'),
	'search.videos': schemaEntry('search.videos'),
	'search.web': schemaEntry('search.web'),
	'skills.create': schemaEntry('skills.create'),
	'skills.delete': schemaEntry('skills.delete'),
	'skills.get': schemaEntry('skills.get'),
	'skills.getDownloadUrl': schemaEntry('skills.getDownloadUrl'),
	'skills.list': schemaEntry('skills.list'),
	'skills.listRevisions': schemaEntry('skills.listRevisions'),
	'skills.update': schemaEntry('skills.update'),
} satisfies RequiredPluginEndpointSchemas<
	typeof perplexityAiGeneratedEndpointsNested
>;
export const perplexityAiGeneratedEndpointMeta = {
	'agent.ask': {
		description:
			"Ask Perplexity a question and get an answer with web sources in seconds. Set effort: fast for one fact, low for everyday questions. It searches and reads the web and can't act on it. For deep research use agent.research. Billed per token and per search. Perplexity keeps the answer unless store is false.",
		riskLevel: 'read',
	},
	'agent.cancel': {
		description:
			'Stop an agent run that is still going. It stops shortly after: agent.getAnswer then says cancelled. Work already done is billed. A finished run answers 400.',
		riskLevel: 'write',
	},
	'agent.cancelChild': {
		description: 'Stop one child agent of a multi-agent run. The rest goes on.',
		riskLevel: 'write',
	},
	'agent.create': {
		description:
			'Run a Perplexity agent with any tool. Unlike agent.ask and agent.research it can open a browser and click or submit on websites, call your Perplexity connectors (such as Slack or GitHub) and outside MCP servers, and run code with internet access; calls to connectors and MCP servers run without asking unless require_approval is "always". effort high, xhigh and ultra bring the browser and the sandbox by themselves. Runs can take many minutes and cost dollars, so it comes back at once as a job: wait for the job, or read agent.getAnswer again while status is queued or in_progress. With background false or store false it waits for the answer instead. If a call fails without an id, the run may still be going, and Perplexity has no list to find it: don\'t start it again without asking.',
		riskLevel: 'destructive',
		job: {
			idPath: 'id',
			status: {
				op: 'agent.getAnswer',
				idArg: 'id',
				statusPath: 'status',
				done: ['completed'],
				failed: ['failed', 'incomplete', 'cancelled'],
			},
			cancel: { op: 'agent.cancel', idArg: 'id' },
		},
	},
	'agent.createLiveView': {
		description:
			'Make a link that shows the browser of a running agent live. Anyone with the link can watch, without signing in, for one hour. Each call makes a new link.',
		riskLevel: 'destructive',
	},
	'agent.downloadFile': {
		description:
			'Download a file an agent run shared (file_id from agent.listFiles).',
		riskLevel: 'read',
	},
	'agent.get': {
		description:
			"Get the whole record of an agent run by id: every search result with its text, each tool call and the answer. Often over 100,000 characters, so to read an answer use agent.getAnswer. Runs made with store false can't be read.",
		riskLevel: 'read',
	},
	'agent.getAnswer': {
		description:
			'Read the answer or report of an agent run by id: its status, the text, the pages it cites and what it cost. answer is null while it is queued or in_progress: ask again later. agent.get has the whole record.',
		riskLevel: 'read',
	},
	'agent.getChild': {
		description:
			'Get one child agent of a multi-agent run: its status and output.',
		riskLevel: 'read',
	},
	'agent.listFiles': {
		description: 'List the files an agent run made in its sandbox and shared.',
		riskLevel: 'read',
	},
	'agent.research': {
		description:
			"Do deep research on a question: many searches, reading the pages, then a report with sources. It takes one to several minutes, so it comes back at once as a job: wait for the job, or read agent.getAnswer again while status is queued or in_progress. Don't start it twice. It searches and reads the web and can't act on it. A report usually costs 2 to 30 cents, more with a large model or more steps.",
		riskLevel: 'write',
		job: {
			idPath: 'id',
			status: {
				op: 'agent.getAnswer',
				idArg: 'id',
				statusPath: 'status',
				done: ['completed'],
				failed: ['failed', 'incomplete', 'cancelled'],
			},
			cancel: { op: 'agent.cancel', idArg: 'id' },
		},
	},
	'batches.cancel': {
		description:
			'Stop a batch. Finished items stay in the output file and are billed.',
		riskLevel: 'write',
	},
	'batches.create': {
		description:
			"Run every request in an uploaded JSONL file (files.upload, up to 50,000 lines) within 24 hours. Each line names its model (an effort alone is refused). Each line is billed like its own agent or decisions call, and agent lines can use any tool, a browser and connectors included. batches.cancel stops what hasn't run. A repeated Idempotency-Key returns the first batch.",
		riskLevel: 'destructive',
		job: {
			idPath: 'id',
			status: {
				op: 'batches.get',
				idArg: 'batch_id',
				statusPath: 'status',
				done: ['completed'],
				failed: ['failed', 'expired', 'cancelled'],
			},
			cancel: { op: 'batches.cancel', idArg: 'batch_id' },
		},
	},
	'batches.get': {
		description:
			'Get a batch: its status, counts and the ids of its output and error files.',
		riskLevel: 'read',
	},
	'batches.list': {
		description: 'List batches, newest first.',
		riskLevel: 'read',
	},
	'context.fetch': {
		description:
			"Read 1 to 50 web pages by URL as Markdown, HTML, links or the passages that match a query. One result per URL, in order: check each result's status, since one page can fail while the rest work. $0.001 per page returned.",
		riskLevel: 'read',
	},
	'decisions.create': {
		description:
			'Ask named questions about a text, page or image (state) and get a typed answer with a probability for each: yes or no, one of several choices, a score, or where something is. Each question needs instructions or criteria. Use model pplx-decider-latest. mode web_grounding also searches the web, $0.001 per question. Otherwise billed per input token.',
		riskLevel: 'read',
	},
	'embeddings.create': {
		description:
			'Turn texts, chunked documents or images into vectors for semantic search. Vectors come back base64-encoded. Billed per token.',
		riskLevel: 'read',
	},
	'embeddings.createContextualized': {
		description:
			'Turn the chunks of a document into vectors that know the rest of the document (one list of chunks per document). Vectors come back base64-encoded. Billed per token.',
		riskLevel: 'read',
	},
	'files.delete': {
		description:
			"Delete a batch file. Batches already made from it go on. This can't be undone.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'files.download': {
		description: 'Download a batch input, output or error file.',
		riskLevel: 'read',
	},
	'files.get': {
		description: "Get a batch file's name, size and dates.",
		riskLevel: 'read',
	},
	'files.list': {
		description: 'List batch files: uploads, outputs and error files.',
		riskLevel: 'read',
	},
	'files.upload': {
		description:
			'Upload a JSONL file of requests for batches.create (up to 200 MB; purpose is batch). Every line is checked first. Kept 30 days.',
		riskLevel: 'write',
	},
	'models.list': {
		description: 'List the models the agent calls can use, with token prices.',
		riskLevel: 'read',
	},
	'monitors.create': {
		description:
			'Start a monitor that runs on a schedule until it is paused or deleted: one search, up to 10 pages to watch for changes, or an agent task. Every run is billed: $0.001 per search run or page, an agent task as agent.create at its effort. The first run starts at once. Read findings with monitors.listRuns. With a webhook, send your own secret if the first delivery must be verified; without one, the answer holds a new secret, once.',
		riskLevel: 'destructive',
	},
	'monitors.delete': {
		description:
			"Delete a monitor with its run history and saved state. This can't be undone; monitors.pause keeps them.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'monitors.get': {
		description:
			'Get a monitor: settings, status, next run and last finished run. A paused one says why in pause_reason.',
		riskLevel: 'read',
	},
	'monitors.getRun': {
		description:
			'Get one run of a monitor: status, what it found and page errors.',
		riskLevel: 'read',
	},
	'monitors.list': {
		description: 'List monitors, newest first.',
		riskLevel: 'read',
	},
	'monitors.listRuns': {
		description:
			"List a monitor's runs with what each found (changes) and page errors, newest first. Kept 90 days.",
		riskLevel: 'read',
	},
	'monitors.pause': {
		description:
			"Stop a monitor's scheduled runs and keep its state. A run already going finishes. State is kept 90 days.",
		riskLevel: 'write',
	},
	'monitors.resume': {
		description:
			"Start a paused monitor's schedule again from now. Missed runs are not made up. Every run is billed again.",
		riskLevel: 'destructive',
	},
	'monitors.run': {
		description:
			'Run a monitor once now, beside its schedule. Billed as one run. Follow it with monitors.getRun. Answers 409 while a run is going or the monitor is paused.',
		riskLevel: 'destructive',
	},
	'monitors.testWebhook': {
		description:
			"Send one signed test event to a monitor's webhook address and return what the receiver answered.",
		riskLevel: 'write',
	},
	'monitors.update': {
		description:
			'Change a monitor. Each field sent replaces the whole old value (targets, schedule, webhook, metadata); fields left out stay. null clears goal, metadata or webhook. A shorter schedule or an agent target costs more. A new webhook secret works beside the old one for 24 hours.',
		riskLevel: 'destructive',
	},
	'orchestrator.createChatCompletion': {
		description:
			"Send a conversation to a model from OpenAI, Anthropic, Google and others through Perplexity (ids from orchestrator.listModels). No web search: for that use agent.ask. Billed per token at the model's price.",
		riskLevel: 'read',
	},
	'orchestrator.getModel': {
		description:
			'Get one orchestrator model and its token prices. The id has a slash, such as perplexity/kimi-k3.',
		riskLevel: 'read',
	},
	'orchestrator.listModels': {
		description:
			'List the models orchestrator.createChatCompletion can use, with token prices.',
		riskLevel: 'read',
	},
	'search.images': {
		description:
			'Search for images: title, page URL, source, preview and size of each. size is how many to return. Billed as one web search, also with no hits.',
		riskLevel: 'read',
	},
	'search.videos': {
		description:
			'Search for videos: title, URL, source, text extract, channel and length of each. size is how many to return. Billed as one web search, also with no hits.',
		riskLevel: 'read',
	},
	'search.web': {
		description:
			'Search the web and get ranked results with title, URL, dates and page text (no written answer). Takes one query or up to 5. search_type fast is quicker and cheaper; people finds professionals. Filter by domain, language, country or date. $0.005 a call, $0.001 with fast.',
		riskLevel: 'read',
	},
	'skills.create': {
		description:
			"Upload a skill for Perplexity's agents: a zip with a SKILL.md that gives its name and description.",
		riskLevel: 'write',
	},
	'skills.delete': {
		description:
			"Delete a skill with all its revisions. expected_revision is the current one: if someone changed the skill since, it answers 409 and nothing is deleted. This can't be undone.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'skills.get': {
		description: 'Get a skill, or an older revision of it.',
		riskLevel: 'read',
	},
	'skills.getDownloadUrl': {
		description: "Get a short-lived link to download a skill's zip.",
		riskLevel: 'read',
	},
	'skills.list': {
		description: 'List the skills in the Perplexity project, newest first.',
		riskLevel: 'read',
	},
	'skills.listRevisions': {
		description: "List a skill's revisions, newest first.",
		riskLevel: 'read',
	},
	'skills.update': {
		description:
			'Upload a new zip as the next revision of a skill. expected_revision is the current one: if someone changed the skill since, it answers 409 and nothing changes. Older revisions are kept.',
		riskLevel: 'write',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof perplexityAiGeneratedEndpointsNested
>;
