// Generated with endpoints/operation-types.ts from BlockRun's OpenAPI spec:
// one entry per operation in blockrun-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { blockrunSchemaEntry } from './openapi-schema';
import { createBlockRunOperation as op } from './operations';

export const blockrunEndpointsNested = {
	audio: {
		generateEffect: op('audio.generateEffect'),
		listModels: op('audio.listModels'),
		listVoices: op('audio.listVoices'),
		synthesize: op('audio.synthesize'),
	},
	billing: {
		exportUsage: op('billing.exportUsage'),
		getCredits: op('billing.getCredits'),
		getGeneration: op('billing.getGeneration'),
		getKeyUsage: op('billing.getKeyUsage'),
		listActivity: op('billing.listActivity'),
		listUsage: op('billing.listUsage'),
		summarizeUsage: op('billing.summarizeUsage'),
	},
	chat: {
		create: op('chat.create'),
	},
	decisions: {
		create: op('decisions.create'),
	},
	exa: {
		answer: op('exa.answer'),
		findSimilar: op('exa.findSimilar'),
		getContents: op('exa.getContents'),
		search: op('exa.search'),
	},
	images: {
		edit: op('images.edit'),
		generate: op('images.generate'),
		getResult: op('images.getResult'),
		listHistory: op('images.listHistory'),
		listModels: op('images.listModels'),
	},
	messages: {
		create: op('messages.create'),
	},
	models: {
		list: op('models.list'),
	},
	music: {
		generate: op('music.generate'),
		getJob: op('music.getJob'),
	},
	responses: {
		create: op('responses.create'),
	},
	search: {
		live: op('search.live'),
	},
	videos: {
		generate: op('videos.generate'),
		getJob: op('videos.getJob'),
		listModels: op('videos.listModels'),
	},
} as const;

export const blockrunEndpointSchemas = {
	'audio.generateEffect': blockrunSchemaEntry('audio.generateEffect'),
	'audio.listModels': blockrunSchemaEntry('audio.listModels'),
	'audio.listVoices': blockrunSchemaEntry('audio.listVoices'),
	'audio.synthesize': blockrunSchemaEntry('audio.synthesize'),
	'billing.exportUsage': blockrunSchemaEntry('billing.exportUsage'),
	'billing.getCredits': blockrunSchemaEntry('billing.getCredits'),
	'billing.getGeneration': blockrunSchemaEntry('billing.getGeneration'),
	'billing.getKeyUsage': blockrunSchemaEntry('billing.getKeyUsage'),
	'billing.listActivity': blockrunSchemaEntry('billing.listActivity'),
	'billing.listUsage': blockrunSchemaEntry('billing.listUsage'),
	'billing.summarizeUsage': blockrunSchemaEntry('billing.summarizeUsage'),
	'chat.create': blockrunSchemaEntry('chat.create'),
	'decisions.create': blockrunSchemaEntry('decisions.create'),
	'exa.answer': blockrunSchemaEntry('exa.answer'),
	'exa.findSimilar': blockrunSchemaEntry('exa.findSimilar'),
	'exa.getContents': blockrunSchemaEntry('exa.getContents'),
	'exa.search': blockrunSchemaEntry('exa.search'),
	'images.edit': blockrunSchemaEntry('images.edit'),
	'images.generate': blockrunSchemaEntry('images.generate'),
	'images.getResult': blockrunSchemaEntry('images.getResult'),
	'images.listHistory': blockrunSchemaEntry('images.listHistory'),
	'images.listModels': blockrunSchemaEntry('images.listModels'),
	'messages.create': blockrunSchemaEntry('messages.create'),
	'models.list': blockrunSchemaEntry('models.list'),
	'music.generate': blockrunSchemaEntry('music.generate'),
	'music.getJob': blockrunSchemaEntry('music.getJob'),
	'responses.create': blockrunSchemaEntry('responses.create'),
	'search.live': blockrunSchemaEntry('search.live'),
	'videos.generate': blockrunSchemaEntry('videos.generate'),
	'videos.getJob': blockrunSchemaEntry('videos.getJob'),
	'videos.listModels': blockrunSchemaEntry('videos.listModels'),
} satisfies RequiredPluginEndpointSchemas<typeof blockrunEndpointsNested>;

export const blockrunEndpointMeta = {
	'audio.generateEffect': {
		riskLevel: 'destructive',
		description:
			'Generate a sound effect from a description and receive the generated audio URL. This operation can charge the account attached to the API key.',
	},
	'audio.listModels': {
		riskLevel: 'read',
		description:
			'Read the available audio model IDs and published prices for the current API key.',
	},
	'audio.listVoices': {
		riskLevel: 'read',
		description: 'Find a voice ID or alias to use when synthesizing speech.',
	},
	'audio.synthesize': {
		riskLevel: 'destructive',
		description:
			'Generate speech from text. Use a voice ID or alias from the BlockRun voice catalogue. This operation can charge the account attached to the API key.',
	},
	'billing.exportUsage': {
		riskLevel: 'read',
		description:
			'Download the whole usage window as a CSV file. Check the cost state before counting charges and include corrections in the total.',
	},
	'billing.getCredits': {
		riskLevel: 'read',
		description:
			'Read the current credit balance and whether the next paid call is blocked. A null remaining balance indicates no set ceiling.',
	},
	'billing.getGeneration': {
		riskLevel: 'read',
		description:
			'Find charges by a response ID or BlockRun request ID from the last two UTC days. A pending cost state means the total can still change.',
	},
	'billing.getKeyUsage': {
		riskLevel: 'read',
		description:
			'Read spend and account limits for the key used to connect. Use effective_budget for the limit with the least headroom.',
	},
	'billing.listActivity': {
		riskLevel: 'read',
		description:
			'Read completed UTC days by model and endpoint. Optionally provide a date or the SHA-256 hash of one of the account keys.',
	},
	'billing.listUsage': {
		riskLevel: 'read',
		description:
			'Read billed calls in reverse chronological order. Pass the previous next_cursor as cursor until the response returns null.',
	},
	'billing.summarizeUsage': {
		riskLevel: 'read',
		description:
			'Read spend and call totals by day, model, endpoint and key within the window. Check unavailable days before treating the result as complete.',
	},
	'chat.create': {
		riskLevel: 'destructive',
		description:
			'Send messages to a compatible model and receive a single completion as JSON. Look up available model IDs before calling. This operation can charge the account attached to the API key.',
	},
	'decisions.create': {
		riskLevel: 'destructive',
		description:
			'Ask rubric or choice questions about one input and receive probabilities for the selected decisions. This operation can charge the account attached to the API key.',
	},
	'exa.answer': {
		riskLevel: 'destructive',
		description:
			'Answer a question with sources selected from web search results. This operation can charge the account attached to the API key.',
	},
	'exa.findSimilar': {
		riskLevel: 'destructive',
		description:
			'Find pages similar to the supplied source URL, with optional filters and contents. This operation can charge the account attached to the API key.',
	},
	'exa.getContents': {
		riskLevel: 'destructive',
		description:
			'Retrieve extractable content and highlights from a list of URLs, up to 100 per call. This operation can charge the account attached to the API key.',
	},
	'exa.search': {
		riskLevel: 'destructive',
		description:
			'Find web pages by meaning and optionally request page content and highlights. This operation can charge the account attached to the API key.',
	},
	'images.edit': {
		riskLevel: 'destructive',
		description:
			'Edit a source image using the supplied prompt. Send the source image as a base64 data URI. This operation can charge the account attached to the API key.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description:
			'Generate an image from a text prompt and wait for the result. After a timeout, use the image history before submitting again. This operation can charge the account attached to the API key.',
	},
	'images.getResult': {
		riskLevel: 'read',
		description:
			'Read a previously generated image by its request ID, including after the generation request timed out.',
	},
	'images.listHistory': {
		riskLevel: 'read',
		description:
			'Read the account image history, newest first. Use next_cursor to get another page before resubmitting a timed-out generation.',
	},
	'images.listModels': {
		riskLevel: 'read',
		description:
			'Read the available image model IDs and published prices for the current API key.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Send Anthropic-compatible messages and receive a JSON message with typed content blocks. This operation can charge the account attached to the API key.',
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'Read the available text model IDs and published prices for the current API key.',
	},
	'music.generate': {
		riskLevel: 'destructive',
		description:
			'Generate a track from a prompt and use the returned ID to poll when the response is queued. This operation can charge the account attached to the API key.',
	},
	'music.getJob': {
		riskLevel: 'read',
		description:
			'Use the ID from a queued music response to return status or the resulting media. Call again after the job moves out of its queued state.',
	},
	'responses.create': {
		riskLevel: 'destructive',
		description:
			'Run a stateless OpenAI-compatible response with the context supplied in input. This operation returns one JSON response. This operation can charge the account attached to the API key.',
	},
	'search.live': {
		riskLevel: 'destructive',
		description:
			'Search the live web with Grok and obtain a summary and citations for the requested sources. This operation can charge the account attached to the API key.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description:
			'Queue a video generation and use the returned job ID to check its status. The selected model, resolution and references determine the charge. This operation can charge the account attached to the API key.',
	},
	'videos.getJob': {
		riskLevel: 'read',
		description:
			'Use the ID from a queued video response to return status or the resulting media. Call again after the job moves out of its queued state.',
	},
	'videos.listModels': {
		riskLevel: 'read',
		description:
			'Read the available video model IDs and published prices for the current API key.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof blockrunEndpointsNested>;
