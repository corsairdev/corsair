// Generated with endpoints/operation-types.ts from DeepL's OpenAPI spec:
// one entry per operation in deepl-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { deeplSchemaEntry } from './openapi-schema';
import { createDeepLOperation as op } from './operations';

export const deeplEndpointsNested = {
	admin: {
		getAnalytics: op('admin.getAnalytics'),
		getLanguagePairAnalytics: op('admin.getLanguagePairAnalytics'),
		listCustomTagAnalytics: op('admin.listCustomTagAnalytics'),
	},
	bilingualGlossaries: {
		create: op('bilingualGlossaries.create'),
		delete: op('bilingualGlossaries.delete'),
		get: op('bilingualGlossaries.get'),
		getEntries: op('bilingualGlossaries.getEntries'),
		list: op('bilingualGlossaries.list'),
	},
	developerKeys: {
		create: op('developerKeys.create'),
		deactivate: op('developerKeys.deactivate'),
		list: op('developerKeys.list'),
		rename: op('developerKeys.rename'),
		setUsageLimits: op('developerKeys.setUsageLimits'),
	},
	documents: {
		download: op('documents.download'),
		getStatus: op('documents.getStatus'),
		translate: op('documents.translate'),
	},
	exampleDocuments: {
		delete: op('exampleDocuments.delete'),
		get: op('exampleDocuments.get'),
		getJob: op('exampleDocuments.getJob'),
		list: op('exampleDocuments.list'),
		startImport: op('exampleDocuments.startImport'),
	},
	glossaries: {
		create: op('glossaries.create'),
		delete: op('glossaries.delete'),
		deleteDictionary: op('glossaries.deleteDictionary'),
		get: op('glossaries.get'),
		getEntries: op('glossaries.getEntries'),
		list: op('glossaries.list'),
		replaceDictionary: op('glossaries.replaceDictionary'),
		update: op('glossaries.update'),
	},
	languages: {
		list: op('languages.list'),
		listResources: op('languages.listResources'),
	},
	qualityEvaluations: {
		get: op('qualityEvaluations.get'),
	},
	spokenTerms: {
		create: op('spokenTerms.create'),
		delete: op('spokenTerms.delete'),
		deleteList: op('spokenTerms.deleteList'),
		get: op('spokenTerms.get'),
		getEntries: op('spokenTerms.getEntries'),
		list: op('spokenTerms.list'),
		replaceList: op('spokenTerms.replaceList'),
		update: op('spokenTerms.update'),
	},
	styleProfiles: {
		create: op('styleProfiles.create'),
		delete: op('styleProfiles.delete'),
		get: op('styleProfiles.get'),
		list: op('styleProfiles.list'),
		update: op('styleProfiles.update'),
	},
	styleRules: {
		create: op('styleRules.create'),
		createInstruction: op('styleRules.createInstruction'),
		delete: op('styleRules.delete'),
		deleteInstruction: op('styleRules.deleteInstruction'),
		get: op('styleRules.get'),
		getInstruction: op('styleRules.getInstruction'),
		list: op('styleRules.list'),
		update: op('styleRules.update'),
		updateConfiguredRules: op('styleRules.updateConfiguredRules'),
		updateInstruction: op('styleRules.updateInstruction'),
	},
	text: {
		correct: op('text.correct'),
		rephrase: op('text.rephrase'),
		translate: op('text.translate'),
	},
	translationMemories: {
		delete: op('translationMemories.delete'),
		get: op('translationMemories.get'),
		getJob: op('translationMemories.getJob'),
		list: op('translationMemories.list'),
		listSegments: op('translationMemories.listSegments'),
		startExport: op('translationMemories.startExport'),
		startImport: op('translationMemories.startImport'),
	},
	usage: {
		get: op('usage.get'),
	},
	voice: {
		createRealtimeSession: op('voice.createRealtimeSession'),
		reconnect: op('voice.reconnect'),
	},
} as const;

export const deeplEndpointSchemas = {
	'admin.getAnalytics': deeplSchemaEntry('admin.getAnalytics'),
	'admin.getLanguagePairAnalytics': deeplSchemaEntry(
		'admin.getLanguagePairAnalytics',
	),
	'admin.listCustomTagAnalytics': deeplSchemaEntry(
		'admin.listCustomTagAnalytics',
	),
	'bilingualGlossaries.create': deeplSchemaEntry('bilingualGlossaries.create'),
	'bilingualGlossaries.delete': deeplSchemaEntry('bilingualGlossaries.delete'),
	'bilingualGlossaries.get': deeplSchemaEntry('bilingualGlossaries.get'),
	'bilingualGlossaries.getEntries': deeplSchemaEntry(
		'bilingualGlossaries.getEntries',
	),
	'bilingualGlossaries.list': deeplSchemaEntry('bilingualGlossaries.list'),
	'developerKeys.create': deeplSchemaEntry('developerKeys.create'),
	'developerKeys.deactivate': deeplSchemaEntry('developerKeys.deactivate'),
	'developerKeys.list': deeplSchemaEntry('developerKeys.list'),
	'developerKeys.rename': deeplSchemaEntry('developerKeys.rename'),
	'developerKeys.setUsageLimits': deeplSchemaEntry(
		'developerKeys.setUsageLimits',
	),
	'documents.download': deeplSchemaEntry('documents.download'),
	'documents.getStatus': deeplSchemaEntry('documents.getStatus'),
	'documents.translate': deeplSchemaEntry('documents.translate'),
	'exampleDocuments.delete': deeplSchemaEntry('exampleDocuments.delete'),
	'exampleDocuments.get': deeplSchemaEntry('exampleDocuments.get'),
	'exampleDocuments.getJob': deeplSchemaEntry('exampleDocuments.getJob'),
	'exampleDocuments.list': deeplSchemaEntry('exampleDocuments.list'),
	'exampleDocuments.startImport': deeplSchemaEntry(
		'exampleDocuments.startImport',
	),
	'glossaries.create': deeplSchemaEntry('glossaries.create'),
	'glossaries.delete': deeplSchemaEntry('glossaries.delete'),
	'glossaries.deleteDictionary': deeplSchemaEntry(
		'glossaries.deleteDictionary',
	),
	'glossaries.get': deeplSchemaEntry('glossaries.get'),
	'glossaries.getEntries': deeplSchemaEntry('glossaries.getEntries'),
	'glossaries.list': deeplSchemaEntry('glossaries.list'),
	'glossaries.replaceDictionary': deeplSchemaEntry(
		'glossaries.replaceDictionary',
	),
	'glossaries.update': deeplSchemaEntry('glossaries.update'),
	'languages.list': deeplSchemaEntry('languages.list'),
	'languages.listResources': deeplSchemaEntry('languages.listResources'),
	'qualityEvaluations.get': deeplSchemaEntry('qualityEvaluations.get'),
	'spokenTerms.create': deeplSchemaEntry('spokenTerms.create'),
	'spokenTerms.delete': deeplSchemaEntry('spokenTerms.delete'),
	'spokenTerms.deleteList': deeplSchemaEntry('spokenTerms.deleteList'),
	'spokenTerms.get': deeplSchemaEntry('spokenTerms.get'),
	'spokenTerms.getEntries': deeplSchemaEntry('spokenTerms.getEntries'),
	'spokenTerms.list': deeplSchemaEntry('spokenTerms.list'),
	'spokenTerms.replaceList': deeplSchemaEntry('spokenTerms.replaceList'),
	'spokenTerms.update': deeplSchemaEntry('spokenTerms.update'),
	'styleProfiles.create': deeplSchemaEntry('styleProfiles.create'),
	'styleProfiles.delete': deeplSchemaEntry('styleProfiles.delete'),
	'styleProfiles.get': deeplSchemaEntry('styleProfiles.get'),
	'styleProfiles.list': deeplSchemaEntry('styleProfiles.list'),
	'styleProfiles.update': deeplSchemaEntry('styleProfiles.update'),
	'styleRules.create': deeplSchemaEntry('styleRules.create'),
	'styleRules.createInstruction': deeplSchemaEntry(
		'styleRules.createInstruction',
	),
	'styleRules.delete': deeplSchemaEntry('styleRules.delete'),
	'styleRules.deleteInstruction': deeplSchemaEntry(
		'styleRules.deleteInstruction',
	),
	'styleRules.get': deeplSchemaEntry('styleRules.get'),
	'styleRules.getInstruction': deeplSchemaEntry('styleRules.getInstruction'),
	'styleRules.list': deeplSchemaEntry('styleRules.list'),
	'styleRules.update': deeplSchemaEntry('styleRules.update'),
	'styleRules.updateConfiguredRules': deeplSchemaEntry(
		'styleRules.updateConfiguredRules',
	),
	'styleRules.updateInstruction': deeplSchemaEntry(
		'styleRules.updateInstruction',
	),
	'text.correct': deeplSchemaEntry('text.correct'),
	'text.rephrase': deeplSchemaEntry('text.rephrase'),
	'text.translate': deeplSchemaEntry('text.translate'),
	'translationMemories.delete': deeplSchemaEntry('translationMemories.delete'),
	'translationMemories.get': deeplSchemaEntry('translationMemories.get'),
	'translationMemories.getJob': deeplSchemaEntry('translationMemories.getJob'),
	'translationMemories.list': deeplSchemaEntry('translationMemories.list'),
	'translationMemories.listSegments': deeplSchemaEntry(
		'translationMemories.listSegments',
	),
	'translationMemories.startExport': deeplSchemaEntry(
		'translationMemories.startExport',
	),
	'translationMemories.startImport': deeplSchemaEntry(
		'translationMemories.startImport',
	),
	'usage.get': deeplSchemaEntry('usage.get'),
	'voice.createRealtimeSession': deeplSchemaEntry(
		'voice.createRealtimeSession',
	),
	'voice.reconnect': deeplSchemaEntry('voice.reconnect'),
} satisfies RequiredPluginEndpointSchemas<typeof deeplEndpointsNested>;

export const deeplEndpointMeta = {
	'admin.getAnalytics': {
		riskLevel: 'read',
		description: 'Get usage statistics as an admin.',
	},
	'admin.getLanguagePairAnalytics': {
		riskLevel: 'read',
		description: 'Get language pair usage statistics as an admin.',
	},
	'admin.listCustomTagAnalytics': {
		riskLevel: 'read',
		description: 'Get custom tag usage statistics as an admin.',
	},
	'bilingualGlossaries.create': {
		riskLevel: 'write',
		description:
			'**For new integrations we recommend `POST /v3/glossaries`**, which supports multiple language pairs in a single glossary.',
	},
	'bilingualGlossaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified glossary.',
	},
	'bilingualGlossaries.get': {
		riskLevel: 'read',
		description: 'Retrieve Glossary Details.',
	},
	'bilingualGlossaries.getEntries': {
		riskLevel: 'read',
		description: 'Retrieve Glossary Entries.',
	},
	'bilingualGlossaries.list': {
		riskLevel: 'read',
		description:
			'List all glossaries and their meta-information, but not the glossary entries.',
	},
	'developerKeys.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Create a developer key as an admin.',
	},
	'developerKeys.deactivate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deactivate a developer key as an admin.',
	},
	'developerKeys.list': {
		riskLevel: 'read',
		description: 'Get all developer keys as an admin.',
	},
	'developerKeys.rename': {
		riskLevel: 'write',
		description: 'Rename a developer key as an admin.',
	},
	'developerKeys.setUsageLimits': {
		riskLevel: 'write',
		description: 'Set developer key usage limits as an admin.',
	},
	'documents.download': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Download Translated Document.',
	},
	'documents.getStatus': {
		riskLevel: 'read',
		description: 'Check Document Status.',
	},
	'documents.translate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Upload and Translate a Document.',
	},
	'exampleDocuments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an example document.',
	},
	'exampleDocuments.get': {
		riskLevel: 'read',
		description: 'Retrieve an example document.',
	},
	'exampleDocuments.getJob': {
		riskLevel: 'read',
		description: 'Retrieve an import job.',
	},
	'exampleDocuments.list': {
		riskLevel: 'read',
		description: 'List example documents.',
	},
	'exampleDocuments.startImport': {
		riskLevel: 'write',
		description: 'Import an example document.',
	},
	'glossaries.create': {
		riskLevel: 'write',
		description:
			'Create a glossary containing one or more dictionaries, each holding entries for a single source and target language pair.',
	},
	'glossaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified glossary.',
	},
	'glossaries.deleteDictionary': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the dictionary associated with the given language pair with the given glossary ID.',
	},
	'glossaries.get': {
		riskLevel: 'read',
		description: 'Retrieve Glossary Details.',
	},
	'glossaries.getEntries': {
		riskLevel: 'read',
		description: 'Retrieve Glossary Entries.',
	},
	'glossaries.list': {
		riskLevel: 'read',
		description:
			'List all glossaries and their meta-information, but not the glossary entries.',
	},
	'glossaries.replaceDictionary': {
		riskLevel: 'write',
		description:
			'Replaces or creates a dictionary in the glossary with the specified entries.',
	},
	'glossaries.update': {
		riskLevel: 'write',
		description: 'Edit glossary details.',
	},
	'languages.list': {
		riskLevel: 'read',
		description:
			'Returns languages supported by the specified DeepL API resource.',
	},
	'languages.listResources': {
		riskLevel: 'read',
		description: 'Retrieve Language Resources.',
	},
	'qualityEvaluations.get': {
		riskLevel: 'read',
		description: 'Poll for the evaluation result.',
	},
	'spokenTerms.create': {
		riskLevel: 'write',
		description: 'Create Spoken Terms collection.',
	},
	'spokenTerms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Spoken Terms collection.',
	},
	'spokenTerms.deleteList': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a term list for a specific language from the Spoken Terms collection.',
	},
	'spokenTerms.get': {
		riskLevel: 'read',
		description: 'Retrieve Spoken Terms collection details.',
	},
	'spokenTerms.getEntries': {
		riskLevel: 'read',
		description: 'Retrieve Spoken Terms entries.',
	},
	'spokenTerms.list': {
		riskLevel: 'read',
		description: 'List all Spoken Terms collections.',
	},
	'spokenTerms.replaceList': {
		riskLevel: 'write',
		description: 'Replace or create a term list.',
	},
	'spokenTerms.update': {
		riskLevel: 'write',
		description: 'Edit Spoken Terms collection details.',
	},
	'styleProfiles.create': {
		riskLevel: 'write',
		description: 'Create a style profile.',
	},
	'styleProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a style profile.',
	},
	'styleProfiles.get': {
		riskLevel: 'read',
		description: 'Retrieve a style profile.',
	},
	'styleProfiles.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of style profiles available to the authenticated account, newest first.',
	},
	'styleProfiles.update': {
		riskLevel: 'write',
		description: 'Update a style profile.',
	},
	'styleRules.create': {
		riskLevel: 'write',
		description: 'Create a style rule list.',
	},
	'styleRules.createInstruction': {
		riskLevel: 'write',
		description: 'Create a custom instruction.',
	},
	'styleRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a style rule list.',
	},
	'styleRules.deleteInstruction': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom instruction.',
	},
	'styleRules.get': {
		riskLevel: 'read',
		description: 'Get a style rule list.',
	},
	'styleRules.getInstruction': {
		riskLevel: 'read',
		description: 'Get a custom instruction.',
	},
	'styleRules.list': {
		riskLevel: 'read',
		description: 'Retrieve style rule lists.',
	},
	'styleRules.update': {
		riskLevel: 'write',
		description: "Update a style rule list's name.",
	},
	'styleRules.updateConfiguredRules': {
		riskLevel: 'write',
		description: 'Replace configured rules for a style rule list.',
	},
	'styleRules.updateInstruction': {
		riskLevel: 'write',
		description: 'Replace a custom instruction.',
	},
	'text.correct': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Fix spelling and grammar errors in one or more texts.',
	},
	'text.rephrase': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Rewrite one or more texts to improve fluency and readability, optionally targeting a specific writing style or tone.',
	},
	'text.translate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Translate one or more text strings into a target language.',
	},
	'translationMemories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a translation memory.',
	},
	'translationMemories.get': {
		riskLevel: 'read',
		description: 'Retrieve a translation memory.',
	},
	'translationMemories.getJob': {
		riskLevel: 'read',
		description: 'Retrieve an import or export job.',
	},
	'translationMemories.list': {
		riskLevel: 'read',
		description: 'List translation memories.',
	},
	'translationMemories.listSegments': {
		riskLevel: 'read',
		description: 'List translation memory segments.',
	},
	'translationMemories.startExport': {
		riskLevel: 'write',
		description: 'Export a translation memory.',
	},
	'translationMemories.startImport': {
		riskLevel: 'write',
		description: 'Import a translation memory.',
	},
	'usage.get': {
		riskLevel: 'read',
		description: 'Check Usage and Limits.',
	},
	'voice.createRealtimeSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create a real-time voice session and return the WebSocket URL and ephemeral token used to stream audio.',
	},
	'voice.reconnect': {
		riskLevel: 'destructive',
		description: 'Request Reconnection.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof deeplEndpointsNested>;
