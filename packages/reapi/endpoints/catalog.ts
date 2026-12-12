// Generated with endpoints/operation-types.ts from Reapi's OpenAPI spec:
// one entry per operation in reapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { reapiSchemaEntry } from './openapi-schema';
import { createReapiOperation as op } from './operations';

export const reapiEndpointsNested = {
	audio: {
		generate: op('audio.generate'),
	},
	chat: {
		complete: op('chat.complete'),
	},
	gemini: {
		generateContent: op('gemini.generateContent'),
	},
	images: {
		generate: op('images.generate'),
	},
	messages: {
		create: op('messages.create'),
	},
	tasks: {
		get: op('tasks.get'),
	},
	text: {
		detect: op('text.detect'),
		generateEssay: op('text.generateEssay'),
		humanize: op('text.humanize'),
		moderate: op('text.moderate'),
	},
	videos: {
		generate: op('videos.generate'),
	},
} as const;

export const reapiEndpointSchemas = {
	'audio.generate': reapiSchemaEntry('audio.generate'),
	'chat.complete': reapiSchemaEntry('chat.complete'),
	'gemini.generateContent': reapiSchemaEntry('gemini.generateContent'),
	'images.generate': reapiSchemaEntry('images.generate'),
	'messages.create': reapiSchemaEntry('messages.create'),
	'tasks.get': reapiSchemaEntry('tasks.get'),
	'text.detect': reapiSchemaEntry('text.detect'),
	'text.generateEssay': reapiSchemaEntry('text.generateEssay'),
	'text.humanize': reapiSchemaEntry('text.humanize'),
	'text.moderate': reapiSchemaEntry('text.moderate'),
	'videos.generate': reapiSchemaEntry('videos.generate'),
} satisfies RequiredPluginEndpointSchemas<typeof reapiEndpointsNested>;

export const reapiEndpointMeta = {
	'audio.generate': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output.',
	},
	'chat.complete': {
		riskLevel: 'destructive',
		description:
			'Create an OpenAI-compatible Chat Completion as a single JSON response. Choose a model from the reAPI catalog.',
	},
	'gemini.generateContent': {
		riskLevel: 'destructive',
		description:
			'Generate Gemini content as a single JSON response. Choose a model from the reAPI catalog.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Create an Anthropic Message as a single JSON response. Choose a model from the reAPI catalog.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get task status and output',
	},
	'text.detect': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output.',
	},
	'text.generateEssay': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output.',
	},
	'text.humanize': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output.',
	},
	'text.moderate': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description:
			'Submit an asynchronous reAPI task. Poll GET /tasks/{id} for status and output. Wan 3.0 (wan3.0-video) and Wan 3.0 Prime (wan3.0-video-prime) require an API key; Playground generation is disabled for all users. Ordinary keys ignore content_filter and nsfw_checker and always use the NSFW channel. Administrator-owned keys honor boolean content_filter: true enables filtering, false disables it. When omitted, admin keys default to true for Wan 3.0 and false for Prime. 2K/4K require filtering disabled and do not support document or web-page references; Wan 3.0 also disallows watermark: true at these resolutions. Administrator key permissions are cached for up to 5 minutes.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof reapiEndpointsNested>;
