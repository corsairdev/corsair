// Generated with endpoints/operation-types.ts from AssemblyAI's OpenAPI spec:
// one entry per operation in assemblyai-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { assemblyaiSchemaEntry } from './openapi-schema';
import { createAssemblyAIOperation as op } from './operations';

export const assemblyaiEndpointsNested = {
	dictation: {
		transcribeRecording: op('dictation.transcribeRecording'),
		warm: op('dictation.warm'),
	},
	gateway: {
		createChatCompletion: op('gateway.createChatCompletion'),
		createDecision: op('gateway.createDecision'),
		createSavedPrompt: op('gateway.createSavedPrompt'),
		createSpeechUnderstanding: op('gateway.createSpeechUnderstanding'),
		deleteSavedPrompt: op('gateway.deleteSavedPrompt'),
		getSavedPrompt: op('gateway.getSavedPrompt'),
		listAvailableModels: op('gateway.listAvailableModels'),
		updateSavedPrompt: op('gateway.updateSavedPrompt'),
	},
	speech: {
		generate: op('speech.generate'),
		generateOpenAi: op('speech.generateOpenAi'),
		getWordTimings: op('speech.getWordTimings'),
		listOpenAiModels: op('speech.listOpenAiModels'),
		listOpenRouterModels: op('speech.listOpenRouterModels'),
	},
	sync: {
		transcribe: op('sync.transcribe'),
		warm: op('sync.warm'),
	},
	tokens: {
		create: op('tokens.create'),
	},
	transcripts: {
		create: op('transcripts.create'),
		delete: op('transcripts.delete'),
		get: op('transcripts.get'),
		getRedactedAudio: op('transcripts.getRedactedAudio'),
		getSubtitles: op('transcripts.getSubtitles'),
		list: op('transcripts.list'),
		listParagraphs: op('transcripts.listParagraphs'),
		listSentences: op('transcripts.listSentences'),
		searchWords: op('transcripts.searchWords'),
		upload: op('transcripts.upload'),
	},
} as const;

export const assemblyaiEndpointSchemas = {
	'dictation.transcribeRecording': assemblyaiSchemaEntry(
		'dictation.transcribeRecording',
	),
	'dictation.warm': assemblyaiSchemaEntry('dictation.warm'),
	'gateway.createChatCompletion': assemblyaiSchemaEntry(
		'gateway.createChatCompletion',
	),
	'gateway.createDecision': assemblyaiSchemaEntry('gateway.createDecision'),
	'gateway.createSavedPrompt': assemblyaiSchemaEntry(
		'gateway.createSavedPrompt',
	),
	'gateway.createSpeechUnderstanding': assemblyaiSchemaEntry(
		'gateway.createSpeechUnderstanding',
	),
	'gateway.deleteSavedPrompt': assemblyaiSchemaEntry(
		'gateway.deleteSavedPrompt',
	),
	'gateway.getSavedPrompt': assemblyaiSchemaEntry('gateway.getSavedPrompt'),
	'gateway.listAvailableModels': assemblyaiSchemaEntry(
		'gateway.listAvailableModels',
	),
	'gateway.updateSavedPrompt': assemblyaiSchemaEntry(
		'gateway.updateSavedPrompt',
	),
	'speech.generate': assemblyaiSchemaEntry('speech.generate'),
	'speech.generateOpenAi': assemblyaiSchemaEntry('speech.generateOpenAi'),
	'speech.getWordTimings': assemblyaiSchemaEntry('speech.getWordTimings'),
	'speech.listOpenAiModels': assemblyaiSchemaEntry('speech.listOpenAiModels'),
	'speech.listOpenRouterModels': assemblyaiSchemaEntry(
		'speech.listOpenRouterModels',
	),
	'sync.transcribe': assemblyaiSchemaEntry('sync.transcribe'),
	'sync.warm': assemblyaiSchemaEntry('sync.warm'),
	'tokens.create': assemblyaiSchemaEntry('tokens.create'),
	'transcripts.create': assemblyaiSchemaEntry('transcripts.create'),
	'transcripts.delete': assemblyaiSchemaEntry('transcripts.delete'),
	'transcripts.get': assemblyaiSchemaEntry('transcripts.get'),
	'transcripts.getRedactedAudio': assemblyaiSchemaEntry(
		'transcripts.getRedactedAudio',
	),
	'transcripts.getSubtitles': assemblyaiSchemaEntry('transcripts.getSubtitles'),
	'transcripts.list': assemblyaiSchemaEntry('transcripts.list'),
	'transcripts.listParagraphs': assemblyaiSchemaEntry(
		'transcripts.listParagraphs',
	),
	'transcripts.listSentences': assemblyaiSchemaEntry(
		'transcripts.listSentences',
	),
	'transcripts.searchWords': assemblyaiSchemaEntry('transcripts.searchWords'),
	'transcripts.upload': assemblyaiSchemaEntry('transcripts.upload'),
} satisfies RequiredPluginEndpointSchemas<typeof assemblyaiEndpointsNested>;

export const assemblyaiEndpointMeta = {
	'dictation.transcribeRecording': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Transcribe a finished recording.',
	},
	'dictation.warm': {
		riskLevel: 'read',
		description: 'Pre-warm a connection.',
	},
	'gateway.createChatCompletion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a chat completion.',
	},
	'gateway.createDecision': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Answers a list of typed questions about one input.',
	},
	'gateway.createSavedPrompt': {
		riskLevel: 'write',
		description: 'Create a saved prompt.',
	},
	'gateway.createSpeechUnderstanding': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Process speech understanding.',
	},
	'gateway.deleteSavedPrompt': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a saved prompt.',
	},
	'gateway.getSavedPrompt': {
		riskLevel: 'read',
		description:
			"<Note>To use our EU server for LLM Gateway, replace `llm-gateway.assemblyai.com` with `llm-gateway.eu.assemblyai.com`.</Note> Returns one of your account's saved prompts.",
	},
	'gateway.listAvailableModels': {
		riskLevel: 'read',
		description: 'List available models.',
	},
	'gateway.updateSavedPrompt': {
		riskLevel: 'write',
		description: 'Update a saved prompt.',
	},
	'speech.generate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Synthesize `text` and return the audio as the response body.',
	},
	'speech.generateOpenAi': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create speech (OpenAI compatible).',
	},
	'speech.getWordTimings': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Stream speech with word timings.',
	},
	'speech.listOpenAiModels': {
		riskLevel: 'read',
		description: 'List models (OpenAI compatible).',
	},
	'speech.listOpenRouterModels': {
		riskLevel: 'read',
		description: 'List models (OpenRouter).',
	},
	'sync.transcribe': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Transcribe a short audio file.',
	},
	'sync.warm': {
		riskLevel: 'read',
		description: 'Pre-warm a connection.',
	},
	'tokens.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Generate temporary streaming token.',
	},
	'transcripts.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'<Note>To use our EU server for transcription, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Create a transcript from a media file that is accessible via a URL.',
	},
	'transcripts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'<Note>To delete your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Remove the data from the transcript and mark it as deleted.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description:
			'<Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Get the transcript resource.',
	},
	'transcripts.getRedactedAudio': {
		riskLevel: 'read',
		description:
			'<Note>To retrieve the redacted audio on the EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com` in the `GET` request above.</Note> <Note>Redacted audio files are only available for 24 hours.',
	},
	'transcripts.getSubtitles': {
		riskLevel: 'read',
		description: 'Get subtitles for transcript.',
	},
	'transcripts.list': {
		riskLevel: 'read',
		description:
			'<Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Retrieve a list of transcripts you created.',
	},
	'transcripts.listParagraphs': {
		riskLevel: 'read',
		description: 'Get paragraphs in transcript.',
	},
	'transcripts.listSentences': {
		riskLevel: 'read',
		description: 'Get sentences in transcript.',
	},
	'transcripts.searchWords': {
		riskLevel: 'read',
		description: 'Search words in transcript.',
	},
	'transcripts.upload': {
		riskLevel: 'write',
		description: "Upload a media file to AssemblyAI's servers.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof assemblyaiEndpointsNested
>;
