// Generated with endpoints/operation-types.ts from Stepfun's OpenAPI spec:
// one entry per operation in stepfun-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { stepfunSchemaEntry } from './openapi-schema';
import { createStepfunOperation as op } from './operations';

export const stepfunEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	audio: {
		generate: op('audio.generate'),
		synthesize: op('audio.synthesize'),
	},
	chat: {
		complete: op('chat.complete'),
	},
	messages: {
		create: op('messages.create'),
	},
	models: {
		get: op('models.get'),
		list: op('models.list'),
	},
	music: {
		get: op('music.get'),
		submit: op('music.submit'),
	},
	responses: {
		create: op('responses.create'),
	},
	tokens: {
		count: op('tokens.count'),
	},
	voices: {
		listCloned: op('voices.listCloned'),
		listSystem: op('voices.listSystem'),
	},
} as const;

export const stepfunEndpointSchemas = {
	'account.get': stepfunSchemaEntry('account.get'),
	'audio.generate': stepfunSchemaEntry('audio.generate'),
	'audio.synthesize': stepfunSchemaEntry('audio.synthesize'),
	'chat.complete': stepfunSchemaEntry('chat.complete'),
	'messages.create': stepfunSchemaEntry('messages.create'),
	'models.get': stepfunSchemaEntry('models.get'),
	'models.list': stepfunSchemaEntry('models.list'),
	'music.get': stepfunSchemaEntry('music.get'),
	'music.submit': stepfunSchemaEntry('music.submit'),
	'responses.create': stepfunSchemaEntry('responses.create'),
	'tokens.count': stepfunSchemaEntry('tokens.count'),
	'voices.listCloned': stepfunSchemaEntry('voices.listCloned'),
	'voices.listSystem': stepfunSchemaEntry('voices.listSystem'),
} satisfies RequiredPluginEndpointSchemas<typeof stepfunEndpointsNested>;

export const stepfunEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Get the account balance and cash and voucher totals.',
	},
	'audio.generate': {
		riskLevel: 'destructive',
		description:
			'Generate designed speech or sounds and return the temporary audio URL.',
	},
	'audio.synthesize': {
		riskLevel: 'destructive',
		description: 'Synthesize speech and return the temporary audio URL.',
	},
	'chat.complete': {
		riskLevel: 'destructive',
		description: 'Create a non-streaming OpenAI-compatible chat completion.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description: 'Create a non-streaming Anthropic-compatible message.',
	},
	'models.get': {
		riskLevel: 'read',
		description: 'Get a model by ID.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'List models available to this key.',
	},
	'music.get': {
		riskLevel: 'read',
		description: 'Query an existing music generation task by ID.',
	},
	'music.submit': {
		riskLevel: 'destructive',
		description: 'Start an asynchronous music generation task.',
	},
	'responses.create': {
		riskLevel: 'destructive',
		description: 'Create a non-streaming OpenAI-compatible Responses result.',
	},
	'tokens.count': {
		riskLevel: 'read',
		description: 'Count tokens in a model conversation.',
	},
	'voices.listCloned': {
		riskLevel: 'read',
		description:
			'List the account’s existing cloned voices, with cursor pagination.',
	},
	'voices.listSystem': {
		riskLevel: 'read',
		description:
			'List built-in voices supported by the StepAudio 2.5 TTS model.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof stepfunEndpointsNested>;
