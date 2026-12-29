// Generated with endpoints/operation-types.ts from Fishaudio's OpenAPI spec:
// one entry per operation in fishaudio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { fishaudioSchemaEntry } from './openapi-schema';
import { createFishaudioOperation as op } from './operations';

export const fishaudioEndpointsNested = {
	agents: {
		clone: op('agents.clone'),
		create: op('agents.create'),
		delete: op('agents.delete'),
		deployments: {
			list: op('agents.deployments.list'),
		},
		get: op('agents.get'),
		getConfig: op('agents.getConfig'),
		getWidget: op('agents.getWidget'),
		list: op('agents.list'),
		publish: op('agents.publish'),
		testBatches: {
			cancel: op('agents.testBatches.cancel'),
			get: op('agents.testBatches.get'),
			list: op('agents.testBatches.list'),
			update: op('agents.testBatches.update'),
		},
		testLlm: op('agents.testLlm'),
		tests: {
			delete: op('agents.tests.delete'),
			replace: op('agents.tests.replace'),
			run: op('agents.tests.run'),
		},
		tools: {
			list: op('agents.tools.list'),
		},
		update: op('agents.update'),
		updateConfig: op('agents.updateConfig'),
		versions: {
			get: op('agents.versions.get'),
			list: op('agents.versions.list'),
			rollback: op('agents.versions.rollback'),
			update: op('agents.versions.update'),
		},
	},
	apiKeys: {
		get: op('apiKeys.get'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	availablePhoneNumbers: {
		list: op('availablePhoneNumbers.list'),
	},
	backgroundSounds: {
		create: op('backgroundSounds.create'),
		delete: op('backgroundSounds.delete'),
		list: op('backgroundSounds.list'),
	},
	knowledgeFolders: {
		create: op('knowledgeFolders.create'),
		delete: op('knowledgeFolders.delete'),
		list: op('knowledgeFolders.list'),
		update: op('knowledgeFolders.update'),
	},
	knowledgeSources: {
		create: op('knowledgeSources.create'),
		delete: op('knowledgeSources.delete'),
		get: op('knowledgeSources.get'),
		list: op('knowledgeSources.list'),
		listAgents: op('knowledgeSources.listAgents'),
		update: op('knowledgeSources.update'),
	},
	llmModels: {
		list: op('llmModels.list'),
	},
	phoneCalls: {
		place: op('phoneCalls.place'),
	},
	phoneNumbers: {
		create: op('phoneNumbers.create'),
		delete: op('phoneNumbers.delete'),
		get: op('phoneNumbers.get'),
		list: op('phoneNumbers.list'),
		update: op('phoneNumbers.update'),
		updateSip: op('phoneNumbers.updateSip'),
	},
	pronunciationDictionaries: {
		create: op('pronunciationDictionaries.create'),
		delete: op('pronunciationDictionaries.delete'),
		get: op('pronunciationDictionaries.get'),
		list: op('pronunciationDictionaries.list'),
		update: op('pronunciationDictionaries.update'),
		versions: {
			compare: op('pronunciationDictionaries.versions.compare'),
			delete: op('pronunciationDictionaries.versions.delete'),
			get: op('pronunciationDictionaries.versions.get'),
			list: op('pronunciationDictionaries.versions.list'),
			publish: op('pronunciationDictionaries.versions.publish'),
		},
	},
	sessions: {
		create: op('sessions.create'),
		end: op('sessions.end'),
		get: op('sessions.get'),
		getRecording: op('sessions.getRecording'),
		list: op('sessions.list'),
		listen: op('sessions.listen'),
		rerunAnalysis: op('sessions.rerunAnalysis'),
	},
	speech: {
		infill: op('speech.infill'),
		synthesize: op('speech.synthesize'),
		synthesizeWithTimestamps: op('speech.synthesizeWithTimestamps'),
		transcribe: op('speech.transcribe'),
	},
	testFolders: {
		create: op('testFolders.create'),
		delete: op('testFolders.delete'),
		list: op('testFolders.list'),
		update: op('testFolders.update'),
	},
	testRuns: {
		get: op('testRuns.get'),
		list: op('testRuns.list'),
	},
	testSettings: {
		get: op('testSettings.get'),
		update: op('testSettings.update'),
	},
	tests: {
		create: op('tests.create'),
		delete: op('tests.delete'),
		get: op('tests.get'),
		list: op('tests.list'),
		update: op('tests.update'),
	},
	tokens: {
		mint: op('tokens.mint'),
	},
	tools: {
		create: op('tools.create'),
		delete: op('tools.delete'),
		deletePreviousSecret: op('tools.deletePreviousSecret'),
		deleteSigningSecret: op('tools.deleteSigningSecret'),
		get: op('tools.get'),
		list: op('tools.list'),
		listAgents: op('tools.listAgents'),
		rotateSigningSecret: op('tools.rotateSigningSecret'),
		test: op('tools.test'),
		update: op('tools.update'),
	},
	voices: {
		create: op('voices.create'),
		delete: op('voices.delete'),
		design: op('voices.design'),
		get: op('voices.get'),
		list: op('voices.list'),
		update: op('voices.update'),
	},
	wallet: {
		getCredits: op('wallet.getCredits'),
		getPackage: op('wallet.getPackage'),
	},
	whatsappAccounts: {
		create: op('whatsappAccounts.create'),
		delete: op('whatsappAccounts.delete'),
		get: op('whatsappAccounts.get'),
		list: op('whatsappAccounts.list'),
	},
} as const;

export const fishaudioEndpointSchemas = {
	'agents.clone': fishaudioSchemaEntry('agents.clone'),
	'agents.create': fishaudioSchemaEntry('agents.create'),
	'agents.delete': fishaudioSchemaEntry('agents.delete'),
	'agents.deployments.list': fishaudioSchemaEntry('agents.deployments.list'),
	'agents.get': fishaudioSchemaEntry('agents.get'),
	'agents.getConfig': fishaudioSchemaEntry('agents.getConfig'),
	'agents.getWidget': fishaudioSchemaEntry('agents.getWidget'),
	'agents.list': fishaudioSchemaEntry('agents.list'),
	'agents.publish': fishaudioSchemaEntry('agents.publish'),
	'agents.testBatches.cancel': fishaudioSchemaEntry(
		'agents.testBatches.cancel',
	),
	'agents.testBatches.get': fishaudioSchemaEntry('agents.testBatches.get'),
	'agents.testBatches.list': fishaudioSchemaEntry('agents.testBatches.list'),
	'agents.testBatches.update': fishaudioSchemaEntry(
		'agents.testBatches.update',
	),
	'agents.testLlm': fishaudioSchemaEntry('agents.testLlm'),
	'agents.tests.delete': fishaudioSchemaEntry('agents.tests.delete'),
	'agents.tests.replace': fishaudioSchemaEntry('agents.tests.replace'),
	'agents.tests.run': fishaudioSchemaEntry('agents.tests.run'),
	'agents.tools.list': fishaudioSchemaEntry('agents.tools.list'),
	'agents.update': fishaudioSchemaEntry('agents.update'),
	'agents.updateConfig': fishaudioSchemaEntry('agents.updateConfig'),
	'agents.versions.get': fishaudioSchemaEntry('agents.versions.get'),
	'agents.versions.list': fishaudioSchemaEntry('agents.versions.list'),
	'agents.versions.rollback': fishaudioSchemaEntry('agents.versions.rollback'),
	'agents.versions.update': fishaudioSchemaEntry('agents.versions.update'),
	'apiKeys.get': fishaudioSchemaEntry('apiKeys.get'),
	'auditLogs.list': fishaudioSchemaEntry('auditLogs.list'),
	'availablePhoneNumbers.list': fishaudioSchemaEntry(
		'availablePhoneNumbers.list',
	),
	'backgroundSounds.create': fishaudioSchemaEntry('backgroundSounds.create'),
	'backgroundSounds.delete': fishaudioSchemaEntry('backgroundSounds.delete'),
	'backgroundSounds.list': fishaudioSchemaEntry('backgroundSounds.list'),
	'knowledgeFolders.create': fishaudioSchemaEntry('knowledgeFolders.create'),
	'knowledgeFolders.delete': fishaudioSchemaEntry('knowledgeFolders.delete'),
	'knowledgeFolders.list': fishaudioSchemaEntry('knowledgeFolders.list'),
	'knowledgeFolders.update': fishaudioSchemaEntry('knowledgeFolders.update'),
	'knowledgeSources.create': fishaudioSchemaEntry('knowledgeSources.create'),
	'knowledgeSources.delete': fishaudioSchemaEntry('knowledgeSources.delete'),
	'knowledgeSources.get': fishaudioSchemaEntry('knowledgeSources.get'),
	'knowledgeSources.list': fishaudioSchemaEntry('knowledgeSources.list'),
	'knowledgeSources.listAgents': fishaudioSchemaEntry(
		'knowledgeSources.listAgents',
	),
	'knowledgeSources.update': fishaudioSchemaEntry('knowledgeSources.update'),
	'llmModels.list': fishaudioSchemaEntry('llmModels.list'),
	'phoneCalls.place': fishaudioSchemaEntry('phoneCalls.place'),
	'phoneNumbers.create': fishaudioSchemaEntry('phoneNumbers.create'),
	'phoneNumbers.delete': fishaudioSchemaEntry('phoneNumbers.delete'),
	'phoneNumbers.get': fishaudioSchemaEntry('phoneNumbers.get'),
	'phoneNumbers.list': fishaudioSchemaEntry('phoneNumbers.list'),
	'phoneNumbers.update': fishaudioSchemaEntry('phoneNumbers.update'),
	'phoneNumbers.updateSip': fishaudioSchemaEntry('phoneNumbers.updateSip'),
	'pronunciationDictionaries.create': fishaudioSchemaEntry(
		'pronunciationDictionaries.create',
	),
	'pronunciationDictionaries.delete': fishaudioSchemaEntry(
		'pronunciationDictionaries.delete',
	),
	'pronunciationDictionaries.get': fishaudioSchemaEntry(
		'pronunciationDictionaries.get',
	),
	'pronunciationDictionaries.list': fishaudioSchemaEntry(
		'pronunciationDictionaries.list',
	),
	'pronunciationDictionaries.update': fishaudioSchemaEntry(
		'pronunciationDictionaries.update',
	),
	'pronunciationDictionaries.versions.compare': fishaudioSchemaEntry(
		'pronunciationDictionaries.versions.compare',
	),
	'pronunciationDictionaries.versions.delete': fishaudioSchemaEntry(
		'pronunciationDictionaries.versions.delete',
	),
	'pronunciationDictionaries.versions.get': fishaudioSchemaEntry(
		'pronunciationDictionaries.versions.get',
	),
	'pronunciationDictionaries.versions.list': fishaudioSchemaEntry(
		'pronunciationDictionaries.versions.list',
	),
	'pronunciationDictionaries.versions.publish': fishaudioSchemaEntry(
		'pronunciationDictionaries.versions.publish',
	),
	'sessions.create': fishaudioSchemaEntry('sessions.create'),
	'sessions.end': fishaudioSchemaEntry('sessions.end'),
	'sessions.get': fishaudioSchemaEntry('sessions.get'),
	'sessions.getRecording': fishaudioSchemaEntry('sessions.getRecording'),
	'sessions.list': fishaudioSchemaEntry('sessions.list'),
	'sessions.listen': fishaudioSchemaEntry('sessions.listen'),
	'sessions.rerunAnalysis': fishaudioSchemaEntry('sessions.rerunAnalysis'),
	'speech.infill': fishaudioSchemaEntry('speech.infill'),
	'speech.synthesize': fishaudioSchemaEntry('speech.synthesize'),
	'speech.synthesizeWithTimestamps': fishaudioSchemaEntry(
		'speech.synthesizeWithTimestamps',
	),
	'speech.transcribe': fishaudioSchemaEntry('speech.transcribe'),
	'testFolders.create': fishaudioSchemaEntry('testFolders.create'),
	'testFolders.delete': fishaudioSchemaEntry('testFolders.delete'),
	'testFolders.list': fishaudioSchemaEntry('testFolders.list'),
	'testFolders.update': fishaudioSchemaEntry('testFolders.update'),
	'testRuns.get': fishaudioSchemaEntry('testRuns.get'),
	'testRuns.list': fishaudioSchemaEntry('testRuns.list'),
	'testSettings.get': fishaudioSchemaEntry('testSettings.get'),
	'testSettings.update': fishaudioSchemaEntry('testSettings.update'),
	'tests.create': fishaudioSchemaEntry('tests.create'),
	'tests.delete': fishaudioSchemaEntry('tests.delete'),
	'tests.get': fishaudioSchemaEntry('tests.get'),
	'tests.list': fishaudioSchemaEntry('tests.list'),
	'tests.update': fishaudioSchemaEntry('tests.update'),
	'tokens.mint': fishaudioSchemaEntry('tokens.mint'),
	'tools.create': fishaudioSchemaEntry('tools.create'),
	'tools.delete': fishaudioSchemaEntry('tools.delete'),
	'tools.deletePreviousSecret': fishaudioSchemaEntry(
		'tools.deletePreviousSecret',
	),
	'tools.deleteSigningSecret': fishaudioSchemaEntry(
		'tools.deleteSigningSecret',
	),
	'tools.get': fishaudioSchemaEntry('tools.get'),
	'tools.list': fishaudioSchemaEntry('tools.list'),
	'tools.listAgents': fishaudioSchemaEntry('tools.listAgents'),
	'tools.rotateSigningSecret': fishaudioSchemaEntry(
		'tools.rotateSigningSecret',
	),
	'tools.test': fishaudioSchemaEntry('tools.test'),
	'tools.update': fishaudioSchemaEntry('tools.update'),
	'voices.create': fishaudioSchemaEntry('voices.create'),
	'voices.delete': fishaudioSchemaEntry('voices.delete'),
	'voices.design': fishaudioSchemaEntry('voices.design'),
	'voices.get': fishaudioSchemaEntry('voices.get'),
	'voices.list': fishaudioSchemaEntry('voices.list'),
	'voices.update': fishaudioSchemaEntry('voices.update'),
	'wallet.getCredits': fishaudioSchemaEntry('wallet.getCredits'),
	'wallet.getPackage': fishaudioSchemaEntry('wallet.getPackage'),
	'whatsappAccounts.create': fishaudioSchemaEntry('whatsappAccounts.create'),
	'whatsappAccounts.delete': fishaudioSchemaEntry('whatsappAccounts.delete'),
	'whatsappAccounts.get': fishaudioSchemaEntry('whatsappAccounts.get'),
	'whatsappAccounts.list': fishaudioSchemaEntry('whatsappAccounts.list'),
} satisfies RequiredPluginEndpointSchemas<typeof fishaudioEndpointsNested>;

export const fishaudioEndpointMeta = {
	'agents.clone': {
		riskLevel: 'write',
		description: 'Clone Agent on the Fish Audio account.',
	},
	'agents.create': {
		riskLevel: 'write',
		description: 'Create Agent on the Fish Audio account.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		description: 'Delete Agent on the Fish Audio account.',
	},
	'agents.deployments.list': {
		riskLevel: 'read',
		description: 'List Deployments on the Fish Audio account.',
	},
	'agents.get': {
		riskLevel: 'read',
		description: 'Get Agent on the Fish Audio account.',
	},
	'agents.getConfig': {
		riskLevel: 'read',
		description: 'Get Draft Config on the Fish Audio account.',
	},
	'agents.getWidget': {
		riskLevel: 'read',
		description: 'Get Widget Config on the Fish Audio account.',
	},
	'agents.list': {
		riskLevel: 'read',
		description: 'List Agents on the Fish Audio account.',
	},
	'agents.publish': {
		riskLevel: 'destructive',
		description: 'Publish Agent on the Fish Audio account.',
	},
	'agents.testBatches.cancel': {
		riskLevel: 'write',
		description: 'Cancel Test Batch on the Fish Audio account.',
	},
	'agents.testBatches.get': {
		riskLevel: 'read',
		description: 'Get Test Batch on the Fish Audio account.',
	},
	'agents.testBatches.list': {
		riskLevel: 'read',
		description: 'List Test Batches on the Fish Audio account.',
	},
	'agents.testBatches.update': {
		riskLevel: 'write',
		description: 'Update Test Batch on the Fish Audio account.',
	},
	'agents.testLlm': {
		riskLevel: 'destructive',
		description: 'Test Custom LLM Endpoint.',
	},
	'agents.tests.delete': {
		riskLevel: 'destructive',
		description: 'Detach Test on the Fish Audio account.',
	},
	'agents.tests.replace': {
		riskLevel: 'write',
		description: 'Attach Test on the Fish Audio account.',
	},
	'agents.tests.run': {
		riskLevel: 'destructive',
		description: 'Run Tests on the Fish Audio account.',
	},
	'agents.tools.list': {
		riskLevel: 'read',
		description: 'List Test Tools on the Fish Audio account.',
	},
	'agents.update': {
		riskLevel: 'write',
		description: 'Update Agent on the Fish Audio account.',
	},
	'agents.updateConfig': {
		riskLevel: 'destructive',
		description: 'Update Draft Config on the Fish Audio account.',
	},
	'agents.versions.get': {
		riskLevel: 'read',
		description: 'Get Agent Version on the Fish Audio account.',
	},
	'agents.versions.list': {
		riskLevel: 'read',
		description: 'List Agent Versions on the Fish Audio account.',
	},
	'agents.versions.rollback': {
		riskLevel: 'destructive',
		description: 'Roll Back To Version.',
	},
	'agents.versions.update': {
		riskLevel: 'write',
		description: 'Update Version Labels.',
	},
	'apiKeys.get': {
		riskLevel: 'read',
		description: 'Introspect the calling API key.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description: 'List audit events on the Fish Audio account.',
	},
	'availablePhoneNumbers.list': {
		riskLevel: 'read',
		description: 'Search Available Phone Numbers.',
	},
	'backgroundSounds.create': {
		riskLevel: 'write',
		description: 'Create Background Sound.',
	},
	'backgroundSounds.delete': {
		riskLevel: 'destructive',
		description: 'Delete Background Sound.',
	},
	'backgroundSounds.list': {
		riskLevel: 'read',
		description: 'List Background Sounds.',
	},
	'knowledgeFolders.create': {
		riskLevel: 'write',
		description: 'Create Knowledge Folder.',
	},
	'knowledgeFolders.delete': {
		riskLevel: 'destructive',
		description: 'Delete Knowledge Folder.',
	},
	'knowledgeFolders.list': {
		riskLevel: 'read',
		description: 'List Knowledge Folders.',
	},
	'knowledgeFolders.update': {
		riskLevel: 'write',
		description: 'Rename Knowledge Folder.',
	},
	'knowledgeSources.create': {
		riskLevel: 'write',
		description: 'Create Knowledge Source.',
	},
	'knowledgeSources.delete': {
		riskLevel: 'destructive',
		description: 'Delete Knowledge Source.',
	},
	'knowledgeSources.get': {
		riskLevel: 'read',
		description: 'Get Knowledge Source.',
	},
	'knowledgeSources.list': {
		riskLevel: 'read',
		description: 'List Knowledge Sources.',
	},
	'knowledgeSources.listAgents': {
		riskLevel: 'read',
		description: 'List Agents Using Knowledge Source.',
	},
	'knowledgeSources.update': {
		riskLevel: 'write',
		description: 'Update Knowledge Source.',
	},
	'llmModels.list': {
		riskLevel: 'read',
		description: 'List LLM Models on the Fish Audio account.',
	},
	'phoneCalls.place': {
		riskLevel: 'destructive',
		description: 'Create Phone Call on the Fish Audio account.',
	},
	'phoneNumbers.create': {
		riskLevel: 'destructive',
		description: 'Purchase or Import Phone Number.',
	},
	'phoneNumbers.delete': {
		riskLevel: 'destructive',
		description: 'Release Phone Number.',
	},
	'phoneNumbers.get': {
		riskLevel: 'read',
		description: 'Get Phone Number on the Fish Audio account.',
	},
	'phoneNumbers.list': {
		riskLevel: 'read',
		description: 'List Phone Numbers on the Fish Audio account.',
	},
	'phoneNumbers.update': {
		riskLevel: 'destructive',
		description: 'Update Phone Number on the Fish Audio account.',
	},
	'phoneNumbers.updateSip': {
		riskLevel: 'destructive',
		description: 'Update SIP Number Config.',
	},
	'pronunciationDictionaries.create': {
		riskLevel: 'write',
		description: 'Create a pronunciation dictionary.',
	},
	'pronunciationDictionaries.delete': {
		riskLevel: 'destructive',
		description: 'Delete (archive) a pronunciation dictionary.',
	},
	'pronunciationDictionaries.get': {
		riskLevel: 'read',
		description: 'Get a pronunciation dictionary.',
	},
	'pronunciationDictionaries.list': {
		riskLevel: 'read',
		description: 'List pronunciation dictionaries.',
	},
	'pronunciationDictionaries.update': {
		riskLevel: 'write',
		description: 'Update a pronunciation dictionary.',
	},
	'pronunciationDictionaries.versions.compare': {
		riskLevel: 'read',
		description: 'Compare two versions.',
	},
	'pronunciationDictionaries.versions.delete': {
		riskLevel: 'destructive',
		description: 'Delete (archive) a version.',
	},
	'pronunciationDictionaries.versions.get': {
		riskLevel: 'read',
		description: 'Get a version on the Fish Audio account.',
	},
	'pronunciationDictionaries.versions.list': {
		riskLevel: 'read',
		description: 'List versions on the Fish Audio account.',
	},
	'pronunciationDictionaries.versions.publish': {
		riskLevel: 'destructive',
		description: 'Publish a version on the Fish Audio account.',
	},
	'sessions.create': {
		riskLevel: 'destructive',
		description: 'Create Agent Session.',
	},
	'sessions.end': {
		riskLevel: 'destructive',
		description: 'End Agent Session on the Fish Audio account.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Get Agent Session on the Fish Audio account.',
	},
	'sessions.getRecording': {
		riskLevel: 'destructive',
		description: 'Get Agent Session Recording.',
	},
	'sessions.list': {
		riskLevel: 'read',
		description: 'List Agent Sessions on the Fish Audio account.',
	},
	'sessions.listen': {
		riskLevel: 'destructive',
		description: 'Listen to Live Agent Session.',
	},
	'sessions.rerunAnalysis': {
		riskLevel: 'destructive',
		description: 'Rerun Session Analysis.',
	},
	'speech.infill': {
		riskLevel: 'destructive',
		description: 'Audio Infill on the Fish Audio account.',
	},
	'speech.synthesize': {
		riskLevel: 'destructive',
		description: 'Text to Speech on the Fish Audio account.',
	},
	'speech.synthesizeWithTimestamps': {
		riskLevel: 'destructive',
		description: 'Text to Speech Stream with Timestamps.',
	},
	'speech.transcribe': {
		riskLevel: 'destructive',
		description: 'Speech to Text on the Fish Audio account.',
	},
	'testFolders.create': {
		riskLevel: 'write',
		description: 'Create Test Folder on the Fish Audio account.',
	},
	'testFolders.delete': {
		riskLevel: 'destructive',
		description: 'Delete Test Folder on the Fish Audio account.',
	},
	'testFolders.list': {
		riskLevel: 'read',
		description: 'List Test Folders on the Fish Audio account.',
	},
	'testFolders.update': {
		riskLevel: 'write',
		description: 'Rename Test Folder on the Fish Audio account.',
	},
	'testRuns.get': {
		riskLevel: 'read',
		description: 'Get Test Run on the Fish Audio account.',
	},
	'testRuns.list': {
		riskLevel: 'read',
		description: 'List Test Runs on the Fish Audio account.',
	},
	'testSettings.get': {
		riskLevel: 'read',
		description: 'Get Test Settings on the Fish Audio account.',
	},
	'testSettings.update': {
		riskLevel: 'write',
		description: 'Update Test Settings.',
	},
	'tests.create': {
		riskLevel: 'write',
		description: 'Create Test on the Fish Audio account.',
	},
	'tests.delete': {
		riskLevel: 'destructive',
		description: 'Delete Test on the Fish Audio account.',
	},
	'tests.get': {
		riskLevel: 'read',
		description: 'Get Test on the Fish Audio account.',
	},
	'tests.list': {
		riskLevel: 'read',
		description: 'List Tests on the Fish Audio account.',
	},
	'tests.update': {
		riskLevel: 'write',
		description: 'Update Test on the Fish Audio account.',
	},
	'tokens.mint': {
		riskLevel: 'destructive',
		description:
			'Mint a short-lived single-use ephemeral token (`ek-fish-...`).',
	},
	'tools.create': {
		riskLevel: 'write',
		description: 'Create Tool on the Fish Audio account.',
	},
	'tools.delete': {
		riskLevel: 'destructive',
		description: 'Delete Tool on the Fish Audio account.',
	},
	'tools.deletePreviousSecret': {
		riskLevel: 'destructive',
		description: 'Revoke Previous Tool Signing Secret.',
	},
	'tools.deleteSigningSecret': {
		riskLevel: 'destructive',
		description: 'Disable Tool Signing.',
	},
	'tools.get': {
		riskLevel: 'read',
		description: 'Get Tool on the Fish Audio account.',
	},
	'tools.list': {
		riskLevel: 'read',
		description: 'List Tools on the Fish Audio account.',
	},
	'tools.listAgents': {
		riskLevel: 'read',
		description: 'List Agents Using Tool.',
	},
	'tools.rotateSigningSecret': {
		riskLevel: 'destructive',
		description: 'Rotate Tool Signing Secret.',
	},
	'tools.test': {
		riskLevel: 'destructive',
		description: 'Test Tool on the Fish Audio account.',
	},
	'tools.update': {
		riskLevel: 'write',
		description: 'Update Tool on the Fish Audio account.',
	},
	'voices.create': {
		riskLevel: 'destructive',
		description: 'Create Model for Users via API.',
	},
	'voices.delete': {
		riskLevel: 'destructive',
		description: 'Delete Model on the Fish Audio account.',
	},
	'voices.design': {
		riskLevel: 'destructive',
		description: 'Voice Design on the Fish Audio account.',
	},
	'voices.get': {
		riskLevel: 'read',
		description: 'Get Model on the Fish Audio account.',
	},
	'voices.list': {
		riskLevel: 'read',
		description: 'List Models on the Fish Audio account.',
	},
	'voices.update': {
		riskLevel: 'destructive',
		description: 'Update Model on the Fish Audio account.',
	},
	'wallet.getCredits': {
		riskLevel: 'read',
		description: 'Get API Credit on the Fish Audio account.',
	},
	'wallet.getPackage': {
		riskLevel: 'read',
		description: 'Get User Package on the Fish Audio account.',
	},
	'whatsappAccounts.create': {
		riskLevel: 'destructive',
		description: 'Connect WhatsApp Number.',
	},
	'whatsappAccounts.delete': {
		riskLevel: 'destructive',
		description: 'Disconnect WhatsApp Account.',
	},
	'whatsappAccounts.get': {
		riskLevel: 'read',
		description: 'Get WhatsApp Account.',
	},
	'whatsappAccounts.list': {
		riskLevel: 'read',
		description: 'List WhatsApp Accounts.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof fishaudioEndpointsNested
>;
