// Generated with endpoints/operation-types.ts from Bland's OpenAPI spec:
// one entry per operation in blandai-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { blandaiSchemaEntry } from './openapi-schema';
import { createBlandaiOperation as op } from './operations';

export const blandaiEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	agentBranches: {
		create: op('agentBranches.create'),
		delete: op('agentBranches.delete'),
		list: op('agentBranches.list'),
		merge: op('agentBranches.merge'),
		previewRebase: op('agentBranches.previewRebase'),
		rebase: op('agentBranches.rebase'),
	},
	agentChecks: {
		cancelRun: op('agentChecks.cancelRun'),
		delete: op('agentChecks.delete'),
		get: op('agentChecks.get'),
		getRun: op('agentChecks.getRun'),
		listRuns: op('agentChecks.listRuns'),
		removeEval: op('agentChecks.removeEval'),
		set: op('agentChecks.set'),
		startRun: op('agentChecks.startRun'),
	},
	agentExperiments: {
		create: op('agentExperiments.create'),
		get: op('agentExperiments.get'),
		list: op('agentExperiments.list'),
		stop: op('agentExperiments.stop'),
		update: op('agentExperiments.update'),
	},
	agentIdentity: {
		downloadContactCard: op('agentIdentity.downloadContactCard'),
		get: op('agentIdentity.get'),
		sendTestContactCard: op('agentIdentity.sendTestContactCard'),
		update: op('agentIdentity.update'),
		uploadLogo: op('agentIdentity.uploadLogo'),
	},
	agentLibrary: {
		archiveNode: op('agentLibrary.archiveNode'),
		deleteArchivedNode: op('agentLibrary.deleteArchivedNode'),
		fileScenario: op('agentLibrary.fileScenario'),
		listArchivedNodes: op('agentLibrary.listArchivedNodes'),
		listScenarioFolders: op('agentLibrary.listScenarioFolders'),
		listScenarios: op('agentLibrary.listScenarios'),
	},
	agentMigrations: {
		cancelTranslation: op('agentMigrations.cancelTranslation'),
		getTranslation: op('agentMigrations.getTranslation'),
		migratePathway: op('agentMigrations.migratePathway'),
		migratePathways: op('agentMigrations.migratePathways'),
		migratePersona: op('agentMigrations.migratePersona'),
		startTranslation: op('agentMigrations.startTranslation'),
	},
	agentOnboarding: {
		approve: op('agentOnboarding.approve'),
	},
	agentVariables: {
		delete: op('agentVariables.delete'),
		list: op('agentVariables.list'),
		set: op('agentVariables.set'),
	},
	agentVersions: {
		create: op('agentVersions.create'),
		get: op('agentVersions.get'),
		getLatest: op('agentVersions.getLatest'),
		list: op('agentVersions.list'),
	},
	agents: {
		attachNumbers: op('agents.attachNumbers'),
		create: op('agents.create'),
		delete: op('agents.delete'),
		detachNumbers: op('agents.detachNumbers'),
		get: op('agents.get'),
		getMemorySchema: op('agents.getMemorySchema'),
		getNumberBinding: op('agents.getNumberBinding'),
		getScenarioHistory: op('agents.getScenarioHistory'),
		inferMemorySchema: op('agents.inferMemorySchema'),
		list: op('agents.list'),
		listDeployments: op('agents.listDeployments'),
		listEnvironments: op('agents.listEnvironments'),
		promote: op('agents.promote'),
		publish: op('agents.publish'),
		rollback: op('agents.rollback'),
		update: op('agents.update'),
	},
	alarms: {
		create: op('alarms.create'),
		delete: op('alarms.delete'),
		get: op('alarms.get'),
		list: op('alarms.list'),
		listEvents: op('alarms.listEvents'),
		testNotifications: op('alarms.testNotifications'),
		toggle: op('alarms.toggle'),
		trigger: op('alarms.trigger'),
		update: op('alarms.update'),
	},
	apiKeys: {
		create: op('apiKeys.create'),
		delete: op('apiKeys.delete'),
		list: op('apiKeys.list'),
		rename: op('apiKeys.rename'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	batches: {
		create: op('batches.create'),
		get: op('batches.get'),
		getLogs: op('batches.getLogs'),
		list: op('batches.list'),
		stop: op('batches.stop'),
	},
	billing: {
		cancelAgentPhonePlan: op('billing.cancelAgentPhonePlan'),
		submitCancellationFeedback: op('billing.submitCancellationFeedback'),
	},
	blockedNumbers: {
		create: op('blockedNumbers.create'),
		delete: op('blockedNumbers.delete'),
		get: op('blockedNumbers.get'),
		list: op('blockedNumbers.list'),
		update: op('blockedNumbers.update'),
	},
	calls: {
		analyze: op('calls.analyze'),
		get: op('calls.get'),
		getCorrectedTranscript: op('calls.getCorrectedTranscript'),
		getRecording: op('calls.getRecording'),
		getTranscriptStreamUrl: op('calls.getTranscriptStreamUrl'),
		list: op('calls.list'),
		listActive: op('calls.listActive'),
		listEvents: op('calls.listEvents'),
		listPathwayEvents: op('calls.listPathwayEvents'),
		listen: op('calls.listen'),
		send: op('calls.send'),
		stop: op('calls.stop'),
		stopAll: op('calls.stopAll'),
		transfer: op('calls.transfer'),
	},
	citationSchemas: {
		backfill: op('citationSchemas.backfill'),
		create: op('citationSchemas.create'),
		get: op('citationSchemas.get'),
		list: op('citationSchemas.list'),
		update: op('citationSchemas.update'),
	},
	contactMemory: {
		create: op('contactMemory.create'),
		get: op('contactMemory.get'),
		listMessages: op('contactMemory.listMessages'),
		reset: op('contactMemory.reset'),
		updateFacts: op('contactMemory.updateFacts'),
		updateSummary: op('contactMemory.updateSummary'),
	},
	contacts: {
		find: op('contacts.find'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		merge: op('contacts.merge'),
		resolve: op('contacts.resolve'),
		update: op('contacts.update'),
	},
	customTools: {
		create: op('customTools.create'),
		delete: op('customTools.delete'),
		get: op('customTools.get'),
		list: op('customTools.list'),
		update: op('customTools.update'),
	},
	dialingPools: {
		create: op('dialingPools.create'),
		get: op('dialingPools.get'),
		list: op('dialingPools.list'),
		update: op('dialingPools.update'),
	},
	dispositionBackfills: {
		cancel: op('dispositionBackfills.cancel'),
		create: op('dispositionBackfills.create'),
		get: op('dispositionBackfills.get'),
		getActive: op('dispositionBackfills.getActive'),
	},
	dispositionExtractors: {
		create: op('dispositionExtractors.create'),
		get: op('dispositionExtractors.get'),
		getVersion: op('dispositionExtractors.getVersion'),
		list: op('dispositionExtractors.list'),
		publish: op('dispositionExtractors.publish'),
		updateDraft: op('dispositionExtractors.updateDraft'),
	},
	dispositionRuns: {
		align: op('dispositionRuns.align'),
		correctValue: op('dispositionRuns.correctValue'),
		create: op('dispositionRuns.create'),
		exportCsv: op('dispositionRuns.exportCsv'),
		get: op('dispositionRuns.get'),
		list: op('dispositionRuns.list'),
		listCorrections: op('dispositionRuns.listCorrections'),
		listRows: op('dispositionRuns.listRows'),
	},
	dispositions: {
		create: op('dispositions.create'),
		delete: op('dispositions.delete'),
		disable: op('dispositions.disable'),
		estimate: op('dispositions.estimate'),
		get: op('dispositions.get'),
		getDraft: op('dispositions.getDraft'),
		getExtractorCatalog: op('dispositions.getExtractorCatalog'),
		getJudgeCatalog: op('dispositions.getJudgeCatalog'),
		getJudgeVersion: op('dispositions.getJudgeVersion'),
		getModelProfileCatalog: op('dispositions.getModelProfileCatalog'),
		getVariableCatalog: op('dispositions.getVariableCatalog'),
		getVersion: op('dispositions.getVersion'),
		list: op('dispositions.list'),
		listCallRuns: op('dispositions.listCallRuns'),
		listVersions: op('dispositions.listVersions'),
		publish: op('dispositions.publish'),
		updateDraft: op('dispositions.updateDraft'),
	},
	evalAgentTemplates: {
		get: op('evalAgentTemplates.get'),
		list: op('evalAgentTemplates.list'),
	},
	evalAgents: {
		create: op('evalAgents.create'),
		createVersion: op('evalAgents.createVersion'),
		delete: op('evalAgents.delete'),
		get: op('evalAgents.get'),
		getVersion: op('evalAgents.getVersion'),
		list: op('evalAgents.list'),
		listVersions: op('evalAgents.listVersions'),
		publish: op('evalAgents.publish'),
		update: op('evalAgents.update'),
		updateVersion: op('evalAgents.updateVersion'),
	},
	evalRuns: {
		cancel: op('evalRuns.cancel'),
		create: op('evalRuns.create'),
		estimate: op('evalRuns.estimate'),
		get: op('evalRuns.get'),
		getStatus: op('evalRuns.getStatus'),
		list: op('evalRuns.list'),
		listAgentResults: op('evalRuns.listAgentResults'),
		listAgentSnapshots: op('evalRuns.listAgentSnapshots'),
		listCallResults: op('evalRuns.listCallResults'),
	},
	evalTemplates: {
		create: op('evalTemplates.create'),
		delete: op('evalTemplates.delete'),
		get: op('evalTemplates.get'),
		list: op('evalTemplates.list'),
		update: op('evalTemplates.update'),
	},
	guardRails: {
		create: op('guardRails.create'),
		delete: op('guardRails.delete'),
		get: op('guardRails.get'),
		list: op('guardRails.list'),
		update: op('guardRails.update'),
	},
	knowledge: {
		chat: op('knowledge.chat'),
		createSuggestion: op('knowledge.createSuggestion'),
		delete: op('knowledge.delete'),
		discoverUrls: op('knowledge.discoverUrls'),
		get: op('knowledge.get'),
		learn: op('knowledge.learn'),
		list: op('knowledge.list'),
		update: op('knowledge.update'),
	},
	memory: {
		addCall: op('memory.addCall'),
		addUser: op('memory.addUser'),
		create: op('memory.create'),
		delete: op('memory.delete'),
		get: op('memory.get'),
		getContext: op('memory.getContext'),
		getUser: op('memory.getUser'),
		list: op('memory.list'),
		listChanges: op('memory.listChanges'),
		removeCall: op('memory.removeCall'),
		removeUser: op('memory.removeUser'),
		searchUserCalls: op('memory.searchUserCalls'),
		setEnabled: op('memory.setEnabled'),
		update: op('memory.update'),
		updateUser: op('memory.updateUser'),
	},
	migrationSplits: {
		delete: op('migrationSplits.delete'),
		get: op('migrationSplits.get'),
		set: op('migrationSplits.set'),
		updatePolicy: op('migrationSplits.updatePolicy'),
	},
	models: {
		list: op('models.list'),
		listTts: op('models.listTts'),
		listVoiceModels: op('models.listVoiceModels'),
	},
	nodeTests: {
		get: op('nodeTests.get'),
		run: op('nodeTests.run'),
	},
	numberPorts: {
		cancel: op('numberPorts.cancel'),
		checkPortability: op('numberPorts.checkPortability'),
		initiate: op('numberPorts.initiate'),
		list: op('numberPorts.list'),
		uploadDocument: op('numberPorts.uploadDocument'),
	},
	numbers: {
		createInboundSession: op('numbers.createInboundSession'),
		delete: op('numbers.delete'),
		get: op('numbers.get'),
		getVoicePool: op('numbers.getVoicePool'),
		import: op('numbers.import'),
		list: op('numbers.list'),
		purchase: op('numbers.purchase'),
		setVoicePool: op('numbers.setVoicePool'),
		update: op('numbers.update'),
		updateLabel: op('numbers.updateLabel'),
	},
	orgs: {
		create: op('orgs.create'),
		delete: op('orgs.delete'),
		get: op('orgs.get'),
		getBilling: op('orgs.getBilling'),
		getRefill: op('orgs.getRefill'),
		getServiceVersion: op('orgs.getServiceVersion'),
		leave: op('orgs.leave'),
		listMembers: op('orgs.listMembers'),
		listMemberships: op('orgs.listMemberships'),
		listServiceVersions: op('orgs.listServiceVersions'),
		setServiceVersion: op('orgs.setServiceVersion'),
		updateMemberPermissions: op('orgs.updateMemberPermissions'),
		updateMembers: op('orgs.updateMembers'),
		updateProperties: op('orgs.updateProperties'),
	},
	outcomes: {
		create: op('outcomes.create'),
		delete: op('outcomes.delete'),
		get: op('outcomes.get'),
		getRun: op('outcomes.getRun'),
		list: op('outcomes.list'),
		listRuns: op('outcomes.listRuns'),
		run: op('outcomes.run'),
		update: op('outcomes.update'),
	},
	pathwayChats: {
		create: op('pathwayChats.create'),
		get: op('pathwayChats.get'),
		send: op('pathwayChats.send'),
	},
	pathwayFolders: {
		create: op('pathwayFolders.create'),
		delete: op('pathwayFolders.delete'),
		list: op('pathwayFolders.list'),
		listPathways: op('pathwayFolders.listPathways'),
		movePathway: op('pathwayFolders.movePathway'),
		update: op('pathwayFolders.update'),
	},
	pathwayVersions: {
		create: op('pathwayVersions.create'),
		delete: op('pathwayVersions.delete'),
		get: op('pathwayVersions.get'),
		list: op('pathwayVersions.list'),
		update: op('pathwayVersions.update'),
	},
	pathways: {
		create: op('pathways.create'),
		delete: op('pathways.delete'),
		generate: op('pathways.generate'),
		get: op('pathways.get'),
		getGenerationStatus: op('pathways.getGenerationStatus'),
		getSessionToken: op('pathways.getSessionToken'),
		list: op('pathways.list'),
		promote: op('pathways.promote'),
		update: op('pathways.update'),
	},
	personas: {
		attachNumbers: op('personas.attachNumbers'),
		create: op('personas.create'),
		delete: op('personas.delete'),
		detachNumbers: op('personas.detachNumbers'),
		get: op('personas.get'),
		getVersion: op('personas.getVersion'),
		list: op('personas.list'),
		listVersions: op('personas.listVersions'),
		promoteVersion: op('personas.promoteVersion'),
		update: op('personas.update'),
		updateNumberSettings: op('personas.updateNumberSettings'),
	},
	postCallWebhooks: {
		create: op('postCallWebhooks.create'),
		get: op('postCallWebhooks.get'),
		resend: op('postCallWebhooks.resend'),
	},
	prompts: {
		create: op('prompts.create'),
		get: op('prompts.get'),
		list: op('prompts.list'),
	},
	simulationSets: {
		create: op('simulationSets.create'),
		get: op('simulationSets.get'),
	},
	sip: {
		attach: op('sip.attach'),
		detach: op('sip.detach'),
		discover: op('sip.discover'),
		generatePassword: op('sip.generatePassword'),
		getConfig: op('sip.getConfig'),
		getDiscoveryStatus: op('sip.getDiscoveryStatus'),
		getOutboundSetup: op('sip.getOutboundSetup'),
		getTestCallStatus: op('sip.getTestCallStatus'),
		getTrunkHealth: op('sip.getTrunkHealth'),
		listCalls: op('sip.listCalls'),
		listFirewallIps: op('sip.listFirewallIps'),
		listNumbers: op('sip.listNumbers'),
		parseDestination: op('sip.parseDestination'),
		sendTestCall: op('sip.sendTestCall'),
		updateConfig: op('sip.updateConfig'),
		updateDirection: op('sip.updateDirection'),
	},
	sms: {
		analyze: op('sms.analyze'),
		clearConversation: op('sms.clearConversation'),
		getA2pStatus: op('sms.getA2pStatus'),
		listMessages: op('sms.listMessages'),
		listNumbers: op('sms.listNumbers'),
		registerA2p: op('sms.registerA2p'),
		send: op('sms.send'),
		sendBatch: op('sms.sendBatch'),
		updateConfig: op('sms.updateConfig'),
		updateNumber: op('sms.updateNumber'),
		updateWebhook: op('sms.updateWebhook'),
	},
	smsConversations: {
		create: op('smsConversations.create'),
		delete: op('smsConversations.delete'),
		deleteMessages: op('smsConversations.deleteMessages'),
		end: op('smsConversations.end'),
		get: op('smsConversations.get'),
		getWebhook: op('smsConversations.getWebhook'),
		handOff: op('smsConversations.handOff'),
		list: op('smsConversations.list'),
		resume: op('smsConversations.resume'),
		sendMessage: op('smsConversations.sendMessage'),
		update: op('smsConversations.update'),
	},
	testAnalytics: {
		get: op('testAnalytics.get'),
		getEnhanced: op('testAnalytics.getEnhanced'),
	},
	testRuns: {
		analyze: op('testRuns.analyze'),
		get: op('testRuns.get'),
		list: op('testRuns.list'),
	},
	testScenarios: {
		create: op('testScenarios.create'),
		delete: op('testScenarios.delete'),
		generateFromCall: op('testScenarios.generateFromCall'),
		get: op('testScenarios.get'),
		getBatch: op('testScenarios.getBatch'),
		list: op('testScenarios.list'),
		run: op('testScenarios.run'),
		runBatch: op('testScenarios.runBatch'),
		update: op('testScenarios.update'),
	},
	testTemplates: {
		clone: op('testTemplates.clone'),
		list: op('testTemplates.list'),
	},
	tools: {
		create: op('tools.create'),
		getLogStats: op('tools.getLogStats'),
		list: op('tools.list'),
		listLogs: op('tools.listLogs'),
		update: op('tools.update'),
	},
	tornado: {
		cancel: op('tornado.cancel'),
		getActive: op('tornado.getActive'),
		getStatus: op('tornado.getStatus'),
		start: op('tornado.start'),
	},
	translationSessions: {
		create: op('translationSessions.create'),
		end: op('translationSessions.end'),
		get: op('translationSessions.get'),
	},
	triage: {
		createCategory: op('triage.createCategory'),
		listAgents: op('triage.listAgents'),
		listCategories: op('triage.listCategories'),
		listFlagTypes: op('triage.listFlagTypes'),
	},
	triageIssues: {
		addComment: op('triageIssues.addComment'),
		addFlag: op('triageIssues.addFlag'),
		addRelation: op('triageIssues.addRelation'),
		attachCall: op('triageIssues.attachCall'),
		attachResource: op('triageIssues.attachResource'),
		create: op('triageIssues.create'),
		createAgentSession: op('triageIssues.createAgentSession'),
		delete: op('triageIssues.delete'),
		detachCall: op('triageIssues.detachCall'),
		get: op('triageIssues.get'),
		getAffected: op('triageIssues.getAffected'),
		list: op('triageIssues.list'),
		listActivity: op('triageIssues.listActivity'),
		listFlags: op('triageIssues.listFlags'),
		listRelations: op('triageIssues.listRelations'),
		listResources: op('triageIssues.listResources'),
		markViewed: op('triageIssues.markViewed'),
		promptAgentSession: op('triageIssues.promptAgentSession'),
		removeFlag: op('triageIssues.removeFlag'),
		removeRelation: op('triageIssues.removeRelation'),
		removeResource: op('triageIssues.removeResource'),
		update: op('triageIssues.update'),
	},
	tts: {
		createSpeech: op('tts.createSpeech'),
		createStreamInputToken: op('tts.createStreamInputToken'),
		getGeneration: op('tts.getGeneration'),
		listGenerations: op('tts.listGenerations'),
		synthesize: op('tts.synthesize'),
	},
	twilioAccounts: {
		create: op('twilioAccounts.create'),
		delete: op('twilioAccounts.delete'),
	},
	vectorStores: {
		create: op('vectorStores.create'),
		delete: op('vectorStores.delete'),
		get: op('vectorStores.get'),
		list: op('vectorStores.list'),
		update: op('vectorStores.update'),
		uploadMedia: op('vectorStores.uploadMedia'),
		uploadText: op('vectorStores.uploadText'),
	},
	voices: {
		addFromLibrary: op('voices.addFromLibrary'),
		addSample: op('voices.addSample'),
		checkNameAvailability: op('voices.checkNameAvailability'),
		clone: op('voices.clone'),
		delete: op('voices.delete'),
		deleteSamples: op('voices.deleteSamples'),
		get: op('voices.get'),
		getSample: op('voices.getSample'),
		getSettings: op('voices.getSettings'),
		list: op('voices.list'),
		listSamples: op('voices.listSamples'),
		listShared: op('voices.listShared'),
		rate: op('voices.rate'),
		rename: op('voices.rename'),
		updateConfig: op('voices.updateConfig'),
		updateSamples: op('voices.updateSamples'),
		updateSettings: op('voices.updateSettings'),
	},
	webAgents: {
		authorize: op('webAgents.authorize'),
		create: op('webAgents.create'),
		delete: op('webAgents.delete'),
		list: op('webAgents.list'),
		update: op('webAgents.update'),
	},
	widgetComponents: {
		create: op('widgetComponents.create'),
		delete: op('widgetComponents.delete'),
		list: op('widgetComponents.list'),
		update: op('widgetComponents.update'),
	},
	widgets: {
		create: op('widgets.create'),
		get: op('widgets.get'),
		list: op('widgets.list'),
		listThreads: op('widgets.listThreads'),
		sendLiveAgentMessage: op('widgets.sendLiveAgentMessage'),
		update: op('widgets.update'),
	},
	workbenchSetups: {
		create: op('workbenchSetups.create'),
		createVersion: op('workbenchSetups.createVersion'),
		delete: op('workbenchSetups.delete'),
		get: op('workbenchSetups.get'),
		getVersion: op('workbenchSetups.getVersion'),
		list: op('workbenchSetups.list'),
		listVersions: op('workbenchSetups.listVersions'),
		publish: op('workbenchSetups.publish'),
		update: op('workbenchSetups.update'),
		updateVersion: op('workbenchSetups.updateVersion'),
	},
} as const;

export const blandaiEndpointSchemas = {
	'account.get': blandaiSchemaEntry('account.get'),
	'agentBranches.create': blandaiSchemaEntry('agentBranches.create'),
	'agentBranches.delete': blandaiSchemaEntry('agentBranches.delete'),
	'agentBranches.list': blandaiSchemaEntry('agentBranches.list'),
	'agentBranches.merge': blandaiSchemaEntry('agentBranches.merge'),
	'agentBranches.previewRebase': blandaiSchemaEntry(
		'agentBranches.previewRebase',
	),
	'agentBranches.rebase': blandaiSchemaEntry('agentBranches.rebase'),
	'agentChecks.cancelRun': blandaiSchemaEntry('agentChecks.cancelRun'),
	'agentChecks.delete': blandaiSchemaEntry('agentChecks.delete'),
	'agentChecks.get': blandaiSchemaEntry('agentChecks.get'),
	'agentChecks.getRun': blandaiSchemaEntry('agentChecks.getRun'),
	'agentChecks.listRuns': blandaiSchemaEntry('agentChecks.listRuns'),
	'agentChecks.removeEval': blandaiSchemaEntry('agentChecks.removeEval'),
	'agentChecks.set': blandaiSchemaEntry('agentChecks.set'),
	'agentChecks.startRun': blandaiSchemaEntry('agentChecks.startRun'),
	'agentExperiments.create': blandaiSchemaEntry('agentExperiments.create'),
	'agentExperiments.get': blandaiSchemaEntry('agentExperiments.get'),
	'agentExperiments.list': blandaiSchemaEntry('agentExperiments.list'),
	'agentExperiments.stop': blandaiSchemaEntry('agentExperiments.stop'),
	'agentExperiments.update': blandaiSchemaEntry('agentExperiments.update'),
	'agentIdentity.downloadContactCard': blandaiSchemaEntry(
		'agentIdentity.downloadContactCard',
	),
	'agentIdentity.get': blandaiSchemaEntry('agentIdentity.get'),
	'agentIdentity.sendTestContactCard': blandaiSchemaEntry(
		'agentIdentity.sendTestContactCard',
	),
	'agentIdentity.update': blandaiSchemaEntry('agentIdentity.update'),
	'agentIdentity.uploadLogo': blandaiSchemaEntry('agentIdentity.uploadLogo'),
	'agentLibrary.archiveNode': blandaiSchemaEntry('agentLibrary.archiveNode'),
	'agentLibrary.deleteArchivedNode': blandaiSchemaEntry(
		'agentLibrary.deleteArchivedNode',
	),
	'agentLibrary.fileScenario': blandaiSchemaEntry('agentLibrary.fileScenario'),
	'agentLibrary.listArchivedNodes': blandaiSchemaEntry(
		'agentLibrary.listArchivedNodes',
	),
	'agentLibrary.listScenarioFolders': blandaiSchemaEntry(
		'agentLibrary.listScenarioFolders',
	),
	'agentLibrary.listScenarios': blandaiSchemaEntry(
		'agentLibrary.listScenarios',
	),
	'agentMigrations.cancelTranslation': blandaiSchemaEntry(
		'agentMigrations.cancelTranslation',
	),
	'agentMigrations.getTranslation': blandaiSchemaEntry(
		'agentMigrations.getTranslation',
	),
	'agentMigrations.migratePathway': blandaiSchemaEntry(
		'agentMigrations.migratePathway',
	),
	'agentMigrations.migratePathways': blandaiSchemaEntry(
		'agentMigrations.migratePathways',
	),
	'agentMigrations.migratePersona': blandaiSchemaEntry(
		'agentMigrations.migratePersona',
	),
	'agentMigrations.startTranslation': blandaiSchemaEntry(
		'agentMigrations.startTranslation',
	),
	'agentOnboarding.approve': blandaiSchemaEntry('agentOnboarding.approve'),
	'agentVariables.delete': blandaiSchemaEntry('agentVariables.delete'),
	'agentVariables.list': blandaiSchemaEntry('agentVariables.list'),
	'agentVariables.set': blandaiSchemaEntry('agentVariables.set'),
	'agentVersions.create': blandaiSchemaEntry('agentVersions.create'),
	'agentVersions.get': blandaiSchemaEntry('agentVersions.get'),
	'agentVersions.getLatest': blandaiSchemaEntry('agentVersions.getLatest'),
	'agentVersions.list': blandaiSchemaEntry('agentVersions.list'),
	'agents.attachNumbers': blandaiSchemaEntry('agents.attachNumbers'),
	'agents.create': blandaiSchemaEntry('agents.create'),
	'agents.delete': blandaiSchemaEntry('agents.delete'),
	'agents.detachNumbers': blandaiSchemaEntry('agents.detachNumbers'),
	'agents.get': blandaiSchemaEntry('agents.get'),
	'agents.getMemorySchema': blandaiSchemaEntry('agents.getMemorySchema'),
	'agents.getNumberBinding': blandaiSchemaEntry('agents.getNumberBinding'),
	'agents.getScenarioHistory': blandaiSchemaEntry('agents.getScenarioHistory'),
	'agents.inferMemorySchema': blandaiSchemaEntry('agents.inferMemorySchema'),
	'agents.list': blandaiSchemaEntry('agents.list'),
	'agents.listDeployments': blandaiSchemaEntry('agents.listDeployments'),
	'agents.listEnvironments': blandaiSchemaEntry('agents.listEnvironments'),
	'agents.promote': blandaiSchemaEntry('agents.promote'),
	'agents.publish': blandaiSchemaEntry('agents.publish'),
	'agents.rollback': blandaiSchemaEntry('agents.rollback'),
	'agents.update': blandaiSchemaEntry('agents.update'),
	'alarms.create': blandaiSchemaEntry('alarms.create'),
	'alarms.delete': blandaiSchemaEntry('alarms.delete'),
	'alarms.get': blandaiSchemaEntry('alarms.get'),
	'alarms.list': blandaiSchemaEntry('alarms.list'),
	'alarms.listEvents': blandaiSchemaEntry('alarms.listEvents'),
	'alarms.testNotifications': blandaiSchemaEntry('alarms.testNotifications'),
	'alarms.toggle': blandaiSchemaEntry('alarms.toggle'),
	'alarms.trigger': blandaiSchemaEntry('alarms.trigger'),
	'alarms.update': blandaiSchemaEntry('alarms.update'),
	'apiKeys.create': blandaiSchemaEntry('apiKeys.create'),
	'apiKeys.delete': blandaiSchemaEntry('apiKeys.delete'),
	'apiKeys.list': blandaiSchemaEntry('apiKeys.list'),
	'apiKeys.rename': blandaiSchemaEntry('apiKeys.rename'),
	'auditLogs.list': blandaiSchemaEntry('auditLogs.list'),
	'batches.create': blandaiSchemaEntry('batches.create'),
	'batches.get': blandaiSchemaEntry('batches.get'),
	'batches.getLogs': blandaiSchemaEntry('batches.getLogs'),
	'batches.list': blandaiSchemaEntry('batches.list'),
	'batches.stop': blandaiSchemaEntry('batches.stop'),
	'billing.cancelAgentPhonePlan': blandaiSchemaEntry(
		'billing.cancelAgentPhonePlan',
	),
	'billing.submitCancellationFeedback': blandaiSchemaEntry(
		'billing.submitCancellationFeedback',
	),
	'blockedNumbers.create': blandaiSchemaEntry('blockedNumbers.create'),
	'blockedNumbers.delete': blandaiSchemaEntry('blockedNumbers.delete'),
	'blockedNumbers.get': blandaiSchemaEntry('blockedNumbers.get'),
	'blockedNumbers.list': blandaiSchemaEntry('blockedNumbers.list'),
	'blockedNumbers.update': blandaiSchemaEntry('blockedNumbers.update'),
	'calls.analyze': blandaiSchemaEntry('calls.analyze'),
	'calls.get': blandaiSchemaEntry('calls.get'),
	'calls.getCorrectedTranscript': blandaiSchemaEntry(
		'calls.getCorrectedTranscript',
	),
	'calls.getRecording': blandaiSchemaEntry('calls.getRecording'),
	'calls.getTranscriptStreamUrl': blandaiSchemaEntry(
		'calls.getTranscriptStreamUrl',
	),
	'calls.list': blandaiSchemaEntry('calls.list'),
	'calls.listActive': blandaiSchemaEntry('calls.listActive'),
	'calls.listEvents': blandaiSchemaEntry('calls.listEvents'),
	'calls.listPathwayEvents': blandaiSchemaEntry('calls.listPathwayEvents'),
	'calls.listen': blandaiSchemaEntry('calls.listen'),
	'calls.send': blandaiSchemaEntry('calls.send'),
	'calls.stop': blandaiSchemaEntry('calls.stop'),
	'calls.stopAll': blandaiSchemaEntry('calls.stopAll'),
	'calls.transfer': blandaiSchemaEntry('calls.transfer'),
	'citationSchemas.backfill': blandaiSchemaEntry('citationSchemas.backfill'),
	'citationSchemas.create': blandaiSchemaEntry('citationSchemas.create'),
	'citationSchemas.get': blandaiSchemaEntry('citationSchemas.get'),
	'citationSchemas.list': blandaiSchemaEntry('citationSchemas.list'),
	'citationSchemas.update': blandaiSchemaEntry('citationSchemas.update'),
	'contactMemory.create': blandaiSchemaEntry('contactMemory.create'),
	'contactMemory.get': blandaiSchemaEntry('contactMemory.get'),
	'contactMemory.listMessages': blandaiSchemaEntry(
		'contactMemory.listMessages',
	),
	'contactMemory.reset': blandaiSchemaEntry('contactMemory.reset'),
	'contactMemory.updateFacts': blandaiSchemaEntry('contactMemory.updateFacts'),
	'contactMemory.updateSummary': blandaiSchemaEntry(
		'contactMemory.updateSummary',
	),
	'contacts.find': blandaiSchemaEntry('contacts.find'),
	'contacts.get': blandaiSchemaEntry('contacts.get'),
	'contacts.list': blandaiSchemaEntry('contacts.list'),
	'contacts.merge': blandaiSchemaEntry('contacts.merge'),
	'contacts.resolve': blandaiSchemaEntry('contacts.resolve'),
	'contacts.update': blandaiSchemaEntry('contacts.update'),
	'customTools.create': blandaiSchemaEntry('customTools.create'),
	'customTools.delete': blandaiSchemaEntry('customTools.delete'),
	'customTools.get': blandaiSchemaEntry('customTools.get'),
	'customTools.list': blandaiSchemaEntry('customTools.list'),
	'customTools.update': blandaiSchemaEntry('customTools.update'),
	'dialingPools.create': blandaiSchemaEntry('dialingPools.create'),
	'dialingPools.get': blandaiSchemaEntry('dialingPools.get'),
	'dialingPools.list': blandaiSchemaEntry('dialingPools.list'),
	'dialingPools.update': blandaiSchemaEntry('dialingPools.update'),
	'dispositionBackfills.cancel': blandaiSchemaEntry(
		'dispositionBackfills.cancel',
	),
	'dispositionBackfills.create': blandaiSchemaEntry(
		'dispositionBackfills.create',
	),
	'dispositionBackfills.get': blandaiSchemaEntry('dispositionBackfills.get'),
	'dispositionBackfills.getActive': blandaiSchemaEntry(
		'dispositionBackfills.getActive',
	),
	'dispositionExtractors.create': blandaiSchemaEntry(
		'dispositionExtractors.create',
	),
	'dispositionExtractors.get': blandaiSchemaEntry('dispositionExtractors.get'),
	'dispositionExtractors.getVersion': blandaiSchemaEntry(
		'dispositionExtractors.getVersion',
	),
	'dispositionExtractors.list': blandaiSchemaEntry(
		'dispositionExtractors.list',
	),
	'dispositionExtractors.publish': blandaiSchemaEntry(
		'dispositionExtractors.publish',
	),
	'dispositionExtractors.updateDraft': blandaiSchemaEntry(
		'dispositionExtractors.updateDraft',
	),
	'dispositionRuns.align': blandaiSchemaEntry('dispositionRuns.align'),
	'dispositionRuns.correctValue': blandaiSchemaEntry(
		'dispositionRuns.correctValue',
	),
	'dispositionRuns.create': blandaiSchemaEntry('dispositionRuns.create'),
	'dispositionRuns.exportCsv': blandaiSchemaEntry('dispositionRuns.exportCsv'),
	'dispositionRuns.get': blandaiSchemaEntry('dispositionRuns.get'),
	'dispositionRuns.list': blandaiSchemaEntry('dispositionRuns.list'),
	'dispositionRuns.listCorrections': blandaiSchemaEntry(
		'dispositionRuns.listCorrections',
	),
	'dispositionRuns.listRows': blandaiSchemaEntry('dispositionRuns.listRows'),
	'dispositions.create': blandaiSchemaEntry('dispositions.create'),
	'dispositions.delete': blandaiSchemaEntry('dispositions.delete'),
	'dispositions.disable': blandaiSchemaEntry('dispositions.disable'),
	'dispositions.estimate': blandaiSchemaEntry('dispositions.estimate'),
	'dispositions.get': blandaiSchemaEntry('dispositions.get'),
	'dispositions.getDraft': blandaiSchemaEntry('dispositions.getDraft'),
	'dispositions.getExtractorCatalog': blandaiSchemaEntry(
		'dispositions.getExtractorCatalog',
	),
	'dispositions.getJudgeCatalog': blandaiSchemaEntry(
		'dispositions.getJudgeCatalog',
	),
	'dispositions.getJudgeVersion': blandaiSchemaEntry(
		'dispositions.getJudgeVersion',
	),
	'dispositions.getModelProfileCatalog': blandaiSchemaEntry(
		'dispositions.getModelProfileCatalog',
	),
	'dispositions.getVariableCatalog': blandaiSchemaEntry(
		'dispositions.getVariableCatalog',
	),
	'dispositions.getVersion': blandaiSchemaEntry('dispositions.getVersion'),
	'dispositions.list': blandaiSchemaEntry('dispositions.list'),
	'dispositions.listCallRuns': blandaiSchemaEntry('dispositions.listCallRuns'),
	'dispositions.listVersions': blandaiSchemaEntry('dispositions.listVersions'),
	'dispositions.publish': blandaiSchemaEntry('dispositions.publish'),
	'dispositions.updateDraft': blandaiSchemaEntry('dispositions.updateDraft'),
	'evalAgentTemplates.get': blandaiSchemaEntry('evalAgentTemplates.get'),
	'evalAgentTemplates.list': blandaiSchemaEntry('evalAgentTemplates.list'),
	'evalAgents.create': blandaiSchemaEntry('evalAgents.create'),
	'evalAgents.createVersion': blandaiSchemaEntry('evalAgents.createVersion'),
	'evalAgents.delete': blandaiSchemaEntry('evalAgents.delete'),
	'evalAgents.get': blandaiSchemaEntry('evalAgents.get'),
	'evalAgents.getVersion': blandaiSchemaEntry('evalAgents.getVersion'),
	'evalAgents.list': blandaiSchemaEntry('evalAgents.list'),
	'evalAgents.listVersions': blandaiSchemaEntry('evalAgents.listVersions'),
	'evalAgents.publish': blandaiSchemaEntry('evalAgents.publish'),
	'evalAgents.update': blandaiSchemaEntry('evalAgents.update'),
	'evalAgents.updateVersion': blandaiSchemaEntry('evalAgents.updateVersion'),
	'evalRuns.cancel': blandaiSchemaEntry('evalRuns.cancel'),
	'evalRuns.create': blandaiSchemaEntry('evalRuns.create'),
	'evalRuns.estimate': blandaiSchemaEntry('evalRuns.estimate'),
	'evalRuns.get': blandaiSchemaEntry('evalRuns.get'),
	'evalRuns.getStatus': blandaiSchemaEntry('evalRuns.getStatus'),
	'evalRuns.list': blandaiSchemaEntry('evalRuns.list'),
	'evalRuns.listAgentResults': blandaiSchemaEntry('evalRuns.listAgentResults'),
	'evalRuns.listAgentSnapshots': blandaiSchemaEntry(
		'evalRuns.listAgentSnapshots',
	),
	'evalRuns.listCallResults': blandaiSchemaEntry('evalRuns.listCallResults'),
	'evalTemplates.create': blandaiSchemaEntry('evalTemplates.create'),
	'evalTemplates.delete': blandaiSchemaEntry('evalTemplates.delete'),
	'evalTemplates.get': blandaiSchemaEntry('evalTemplates.get'),
	'evalTemplates.list': blandaiSchemaEntry('evalTemplates.list'),
	'evalTemplates.update': blandaiSchemaEntry('evalTemplates.update'),
	'guardRails.create': blandaiSchemaEntry('guardRails.create'),
	'guardRails.delete': blandaiSchemaEntry('guardRails.delete'),
	'guardRails.get': blandaiSchemaEntry('guardRails.get'),
	'guardRails.list': blandaiSchemaEntry('guardRails.list'),
	'guardRails.update': blandaiSchemaEntry('guardRails.update'),
	'knowledge.chat': blandaiSchemaEntry('knowledge.chat'),
	'knowledge.createSuggestion': blandaiSchemaEntry(
		'knowledge.createSuggestion',
	),
	'knowledge.delete': blandaiSchemaEntry('knowledge.delete'),
	'knowledge.discoverUrls': blandaiSchemaEntry('knowledge.discoverUrls'),
	'knowledge.get': blandaiSchemaEntry('knowledge.get'),
	'knowledge.learn': blandaiSchemaEntry('knowledge.learn'),
	'knowledge.list': blandaiSchemaEntry('knowledge.list'),
	'knowledge.update': blandaiSchemaEntry('knowledge.update'),
	'memory.addCall': blandaiSchemaEntry('memory.addCall'),
	'memory.addUser': blandaiSchemaEntry('memory.addUser'),
	'memory.create': blandaiSchemaEntry('memory.create'),
	'memory.delete': blandaiSchemaEntry('memory.delete'),
	'memory.get': blandaiSchemaEntry('memory.get'),
	'memory.getContext': blandaiSchemaEntry('memory.getContext'),
	'memory.getUser': blandaiSchemaEntry('memory.getUser'),
	'memory.list': blandaiSchemaEntry('memory.list'),
	'memory.listChanges': blandaiSchemaEntry('memory.listChanges'),
	'memory.removeCall': blandaiSchemaEntry('memory.removeCall'),
	'memory.removeUser': blandaiSchemaEntry('memory.removeUser'),
	'memory.searchUserCalls': blandaiSchemaEntry('memory.searchUserCalls'),
	'memory.setEnabled': blandaiSchemaEntry('memory.setEnabled'),
	'memory.update': blandaiSchemaEntry('memory.update'),
	'memory.updateUser': blandaiSchemaEntry('memory.updateUser'),
	'migrationSplits.delete': blandaiSchemaEntry('migrationSplits.delete'),
	'migrationSplits.get': blandaiSchemaEntry('migrationSplits.get'),
	'migrationSplits.set': blandaiSchemaEntry('migrationSplits.set'),
	'migrationSplits.updatePolicy': blandaiSchemaEntry(
		'migrationSplits.updatePolicy',
	),
	'models.list': blandaiSchemaEntry('models.list'),
	'models.listTts': blandaiSchemaEntry('models.listTts'),
	'models.listVoiceModels': blandaiSchemaEntry('models.listVoiceModels'),
	'nodeTests.get': blandaiSchemaEntry('nodeTests.get'),
	'nodeTests.run': blandaiSchemaEntry('nodeTests.run'),
	'numberPorts.cancel': blandaiSchemaEntry('numberPorts.cancel'),
	'numberPorts.checkPortability': blandaiSchemaEntry(
		'numberPorts.checkPortability',
	),
	'numberPorts.initiate': blandaiSchemaEntry('numberPorts.initiate'),
	'numberPorts.list': blandaiSchemaEntry('numberPorts.list'),
	'numberPorts.uploadDocument': blandaiSchemaEntry(
		'numberPorts.uploadDocument',
	),
	'numbers.createInboundSession': blandaiSchemaEntry(
		'numbers.createInboundSession',
	),
	'numbers.delete': blandaiSchemaEntry('numbers.delete'),
	'numbers.get': blandaiSchemaEntry('numbers.get'),
	'numbers.getVoicePool': blandaiSchemaEntry('numbers.getVoicePool'),
	'numbers.import': blandaiSchemaEntry('numbers.import'),
	'numbers.list': blandaiSchemaEntry('numbers.list'),
	'numbers.purchase': blandaiSchemaEntry('numbers.purchase'),
	'numbers.setVoicePool': blandaiSchemaEntry('numbers.setVoicePool'),
	'numbers.update': blandaiSchemaEntry('numbers.update'),
	'numbers.updateLabel': blandaiSchemaEntry('numbers.updateLabel'),
	'orgs.create': blandaiSchemaEntry('orgs.create'),
	'orgs.delete': blandaiSchemaEntry('orgs.delete'),
	'orgs.get': blandaiSchemaEntry('orgs.get'),
	'orgs.getBilling': blandaiSchemaEntry('orgs.getBilling'),
	'orgs.getRefill': blandaiSchemaEntry('orgs.getRefill'),
	'orgs.getServiceVersion': blandaiSchemaEntry('orgs.getServiceVersion'),
	'orgs.leave': blandaiSchemaEntry('orgs.leave'),
	'orgs.listMembers': blandaiSchemaEntry('orgs.listMembers'),
	'orgs.listMemberships': blandaiSchemaEntry('orgs.listMemberships'),
	'orgs.listServiceVersions': blandaiSchemaEntry('orgs.listServiceVersions'),
	'orgs.setServiceVersion': blandaiSchemaEntry('orgs.setServiceVersion'),
	'orgs.updateMemberPermissions': blandaiSchemaEntry(
		'orgs.updateMemberPermissions',
	),
	'orgs.updateMembers': blandaiSchemaEntry('orgs.updateMembers'),
	'orgs.updateProperties': blandaiSchemaEntry('orgs.updateProperties'),
	'outcomes.create': blandaiSchemaEntry('outcomes.create'),
	'outcomes.delete': blandaiSchemaEntry('outcomes.delete'),
	'outcomes.get': blandaiSchemaEntry('outcomes.get'),
	'outcomes.getRun': blandaiSchemaEntry('outcomes.getRun'),
	'outcomes.list': blandaiSchemaEntry('outcomes.list'),
	'outcomes.listRuns': blandaiSchemaEntry('outcomes.listRuns'),
	'outcomes.run': blandaiSchemaEntry('outcomes.run'),
	'outcomes.update': blandaiSchemaEntry('outcomes.update'),
	'pathwayChats.create': blandaiSchemaEntry('pathwayChats.create'),
	'pathwayChats.get': blandaiSchemaEntry('pathwayChats.get'),
	'pathwayChats.send': blandaiSchemaEntry('pathwayChats.send'),
	'pathwayFolders.create': blandaiSchemaEntry('pathwayFolders.create'),
	'pathwayFolders.delete': blandaiSchemaEntry('pathwayFolders.delete'),
	'pathwayFolders.list': blandaiSchemaEntry('pathwayFolders.list'),
	'pathwayFolders.listPathways': blandaiSchemaEntry(
		'pathwayFolders.listPathways',
	),
	'pathwayFolders.movePathway': blandaiSchemaEntry(
		'pathwayFolders.movePathway',
	),
	'pathwayFolders.update': blandaiSchemaEntry('pathwayFolders.update'),
	'pathwayVersions.create': blandaiSchemaEntry('pathwayVersions.create'),
	'pathwayVersions.delete': blandaiSchemaEntry('pathwayVersions.delete'),
	'pathwayVersions.get': blandaiSchemaEntry('pathwayVersions.get'),
	'pathwayVersions.list': blandaiSchemaEntry('pathwayVersions.list'),
	'pathwayVersions.update': blandaiSchemaEntry('pathwayVersions.update'),
	'pathways.create': blandaiSchemaEntry('pathways.create'),
	'pathways.delete': blandaiSchemaEntry('pathways.delete'),
	'pathways.generate': blandaiSchemaEntry('pathways.generate'),
	'pathways.get': blandaiSchemaEntry('pathways.get'),
	'pathways.getGenerationStatus': blandaiSchemaEntry(
		'pathways.getGenerationStatus',
	),
	'pathways.getSessionToken': blandaiSchemaEntry('pathways.getSessionToken'),
	'pathways.list': blandaiSchemaEntry('pathways.list'),
	'pathways.promote': blandaiSchemaEntry('pathways.promote'),
	'pathways.update': blandaiSchemaEntry('pathways.update'),
	'personas.attachNumbers': blandaiSchemaEntry('personas.attachNumbers'),
	'personas.create': blandaiSchemaEntry('personas.create'),
	'personas.delete': blandaiSchemaEntry('personas.delete'),
	'personas.detachNumbers': blandaiSchemaEntry('personas.detachNumbers'),
	'personas.get': blandaiSchemaEntry('personas.get'),
	'personas.getVersion': blandaiSchemaEntry('personas.getVersion'),
	'personas.list': blandaiSchemaEntry('personas.list'),
	'personas.listVersions': blandaiSchemaEntry('personas.listVersions'),
	'personas.promoteVersion': blandaiSchemaEntry('personas.promoteVersion'),
	'personas.update': blandaiSchemaEntry('personas.update'),
	'personas.updateNumberSettings': blandaiSchemaEntry(
		'personas.updateNumberSettings',
	),
	'postCallWebhooks.create': blandaiSchemaEntry('postCallWebhooks.create'),
	'postCallWebhooks.get': blandaiSchemaEntry('postCallWebhooks.get'),
	'postCallWebhooks.resend': blandaiSchemaEntry('postCallWebhooks.resend'),
	'prompts.create': blandaiSchemaEntry('prompts.create'),
	'prompts.get': blandaiSchemaEntry('prompts.get'),
	'prompts.list': blandaiSchemaEntry('prompts.list'),
	'simulationSets.create': blandaiSchemaEntry('simulationSets.create'),
	'simulationSets.get': blandaiSchemaEntry('simulationSets.get'),
	'sip.attach': blandaiSchemaEntry('sip.attach'),
	'sip.detach': blandaiSchemaEntry('sip.detach'),
	'sip.discover': blandaiSchemaEntry('sip.discover'),
	'sip.generatePassword': blandaiSchemaEntry('sip.generatePassword'),
	'sip.getConfig': blandaiSchemaEntry('sip.getConfig'),
	'sip.getDiscoveryStatus': blandaiSchemaEntry('sip.getDiscoveryStatus'),
	'sip.getOutboundSetup': blandaiSchemaEntry('sip.getOutboundSetup'),
	'sip.getTestCallStatus': blandaiSchemaEntry('sip.getTestCallStatus'),
	'sip.getTrunkHealth': blandaiSchemaEntry('sip.getTrunkHealth'),
	'sip.listCalls': blandaiSchemaEntry('sip.listCalls'),
	'sip.listFirewallIps': blandaiSchemaEntry('sip.listFirewallIps'),
	'sip.listNumbers': blandaiSchemaEntry('sip.listNumbers'),
	'sip.parseDestination': blandaiSchemaEntry('sip.parseDestination'),
	'sip.sendTestCall': blandaiSchemaEntry('sip.sendTestCall'),
	'sip.updateConfig': blandaiSchemaEntry('sip.updateConfig'),
	'sip.updateDirection': blandaiSchemaEntry('sip.updateDirection'),
	'sms.analyze': blandaiSchemaEntry('sms.analyze'),
	'sms.clearConversation': blandaiSchemaEntry('sms.clearConversation'),
	'sms.getA2pStatus': blandaiSchemaEntry('sms.getA2pStatus'),
	'sms.listMessages': blandaiSchemaEntry('sms.listMessages'),
	'sms.listNumbers': blandaiSchemaEntry('sms.listNumbers'),
	'sms.registerA2p': blandaiSchemaEntry('sms.registerA2p'),
	'sms.send': blandaiSchemaEntry('sms.send'),
	'sms.sendBatch': blandaiSchemaEntry('sms.sendBatch'),
	'sms.updateConfig': blandaiSchemaEntry('sms.updateConfig'),
	'sms.updateNumber': blandaiSchemaEntry('sms.updateNumber'),
	'sms.updateWebhook': blandaiSchemaEntry('sms.updateWebhook'),
	'smsConversations.create': blandaiSchemaEntry('smsConversations.create'),
	'smsConversations.delete': blandaiSchemaEntry('smsConversations.delete'),
	'smsConversations.deleteMessages': blandaiSchemaEntry(
		'smsConversations.deleteMessages',
	),
	'smsConversations.end': blandaiSchemaEntry('smsConversations.end'),
	'smsConversations.get': blandaiSchemaEntry('smsConversations.get'),
	'smsConversations.getWebhook': blandaiSchemaEntry(
		'smsConversations.getWebhook',
	),
	'smsConversations.handOff': blandaiSchemaEntry('smsConversations.handOff'),
	'smsConversations.list': blandaiSchemaEntry('smsConversations.list'),
	'smsConversations.resume': blandaiSchemaEntry('smsConversations.resume'),
	'smsConversations.sendMessage': blandaiSchemaEntry(
		'smsConversations.sendMessage',
	),
	'smsConversations.update': blandaiSchemaEntry('smsConversations.update'),
	'testAnalytics.get': blandaiSchemaEntry('testAnalytics.get'),
	'testAnalytics.getEnhanced': blandaiSchemaEntry('testAnalytics.getEnhanced'),
	'testRuns.analyze': blandaiSchemaEntry('testRuns.analyze'),
	'testRuns.get': blandaiSchemaEntry('testRuns.get'),
	'testRuns.list': blandaiSchemaEntry('testRuns.list'),
	'testScenarios.create': blandaiSchemaEntry('testScenarios.create'),
	'testScenarios.delete': blandaiSchemaEntry('testScenarios.delete'),
	'testScenarios.generateFromCall': blandaiSchemaEntry(
		'testScenarios.generateFromCall',
	),
	'testScenarios.get': blandaiSchemaEntry('testScenarios.get'),
	'testScenarios.getBatch': blandaiSchemaEntry('testScenarios.getBatch'),
	'testScenarios.list': blandaiSchemaEntry('testScenarios.list'),
	'testScenarios.run': blandaiSchemaEntry('testScenarios.run'),
	'testScenarios.runBatch': blandaiSchemaEntry('testScenarios.runBatch'),
	'testScenarios.update': blandaiSchemaEntry('testScenarios.update'),
	'testTemplates.clone': blandaiSchemaEntry('testTemplates.clone'),
	'testTemplates.list': blandaiSchemaEntry('testTemplates.list'),
	'tools.create': blandaiSchemaEntry('tools.create'),
	'tools.getLogStats': blandaiSchemaEntry('tools.getLogStats'),
	'tools.list': blandaiSchemaEntry('tools.list'),
	'tools.listLogs': blandaiSchemaEntry('tools.listLogs'),
	'tools.update': blandaiSchemaEntry('tools.update'),
	'tornado.cancel': blandaiSchemaEntry('tornado.cancel'),
	'tornado.getActive': blandaiSchemaEntry('tornado.getActive'),
	'tornado.getStatus': blandaiSchemaEntry('tornado.getStatus'),
	'tornado.start': blandaiSchemaEntry('tornado.start'),
	'translationSessions.create': blandaiSchemaEntry(
		'translationSessions.create',
	),
	'translationSessions.end': blandaiSchemaEntry('translationSessions.end'),
	'translationSessions.get': blandaiSchemaEntry('translationSessions.get'),
	'triage.createCategory': blandaiSchemaEntry('triage.createCategory'),
	'triage.listAgents': blandaiSchemaEntry('triage.listAgents'),
	'triage.listCategories': blandaiSchemaEntry('triage.listCategories'),
	'triage.listFlagTypes': blandaiSchemaEntry('triage.listFlagTypes'),
	'triageIssues.addComment': blandaiSchemaEntry('triageIssues.addComment'),
	'triageIssues.addFlag': blandaiSchemaEntry('triageIssues.addFlag'),
	'triageIssues.addRelation': blandaiSchemaEntry('triageIssues.addRelation'),
	'triageIssues.attachCall': blandaiSchemaEntry('triageIssues.attachCall'),
	'triageIssues.attachResource': blandaiSchemaEntry(
		'triageIssues.attachResource',
	),
	'triageIssues.create': blandaiSchemaEntry('triageIssues.create'),
	'triageIssues.createAgentSession': blandaiSchemaEntry(
		'triageIssues.createAgentSession',
	),
	'triageIssues.delete': blandaiSchemaEntry('triageIssues.delete'),
	'triageIssues.detachCall': blandaiSchemaEntry('triageIssues.detachCall'),
	'triageIssues.get': blandaiSchemaEntry('triageIssues.get'),
	'triageIssues.getAffected': blandaiSchemaEntry('triageIssues.getAffected'),
	'triageIssues.list': blandaiSchemaEntry('triageIssues.list'),
	'triageIssues.listActivity': blandaiSchemaEntry('triageIssues.listActivity'),
	'triageIssues.listFlags': blandaiSchemaEntry('triageIssues.listFlags'),
	'triageIssues.listRelations': blandaiSchemaEntry(
		'triageIssues.listRelations',
	),
	'triageIssues.listResources': blandaiSchemaEntry(
		'triageIssues.listResources',
	),
	'triageIssues.markViewed': blandaiSchemaEntry('triageIssues.markViewed'),
	'triageIssues.promptAgentSession': blandaiSchemaEntry(
		'triageIssues.promptAgentSession',
	),
	'triageIssues.removeFlag': blandaiSchemaEntry('triageIssues.removeFlag'),
	'triageIssues.removeRelation': blandaiSchemaEntry(
		'triageIssues.removeRelation',
	),
	'triageIssues.removeResource': blandaiSchemaEntry(
		'triageIssues.removeResource',
	),
	'triageIssues.update': blandaiSchemaEntry('triageIssues.update'),
	'tts.createSpeech': blandaiSchemaEntry('tts.createSpeech'),
	'tts.createStreamInputToken': blandaiSchemaEntry(
		'tts.createStreamInputToken',
	),
	'tts.getGeneration': blandaiSchemaEntry('tts.getGeneration'),
	'tts.listGenerations': blandaiSchemaEntry('tts.listGenerations'),
	'tts.synthesize': blandaiSchemaEntry('tts.synthesize'),
	'twilioAccounts.create': blandaiSchemaEntry('twilioAccounts.create'),
	'twilioAccounts.delete': blandaiSchemaEntry('twilioAccounts.delete'),
	'vectorStores.create': blandaiSchemaEntry('vectorStores.create'),
	'vectorStores.delete': blandaiSchemaEntry('vectorStores.delete'),
	'vectorStores.get': blandaiSchemaEntry('vectorStores.get'),
	'vectorStores.list': blandaiSchemaEntry('vectorStores.list'),
	'vectorStores.update': blandaiSchemaEntry('vectorStores.update'),
	'vectorStores.uploadMedia': blandaiSchemaEntry('vectorStores.uploadMedia'),
	'vectorStores.uploadText': blandaiSchemaEntry('vectorStores.uploadText'),
	'voices.addFromLibrary': blandaiSchemaEntry('voices.addFromLibrary'),
	'voices.addSample': blandaiSchemaEntry('voices.addSample'),
	'voices.checkNameAvailability': blandaiSchemaEntry(
		'voices.checkNameAvailability',
	),
	'voices.clone': blandaiSchemaEntry('voices.clone'),
	'voices.delete': blandaiSchemaEntry('voices.delete'),
	'voices.deleteSamples': blandaiSchemaEntry('voices.deleteSamples'),
	'voices.get': blandaiSchemaEntry('voices.get'),
	'voices.getSample': blandaiSchemaEntry('voices.getSample'),
	'voices.getSettings': blandaiSchemaEntry('voices.getSettings'),
	'voices.list': blandaiSchemaEntry('voices.list'),
	'voices.listSamples': blandaiSchemaEntry('voices.listSamples'),
	'voices.listShared': blandaiSchemaEntry('voices.listShared'),
	'voices.rate': blandaiSchemaEntry('voices.rate'),
	'voices.rename': blandaiSchemaEntry('voices.rename'),
	'voices.updateConfig': blandaiSchemaEntry('voices.updateConfig'),
	'voices.updateSamples': blandaiSchemaEntry('voices.updateSamples'),
	'voices.updateSettings': blandaiSchemaEntry('voices.updateSettings'),
	'webAgents.authorize': blandaiSchemaEntry('webAgents.authorize'),
	'webAgents.create': blandaiSchemaEntry('webAgents.create'),
	'webAgents.delete': blandaiSchemaEntry('webAgents.delete'),
	'webAgents.list': blandaiSchemaEntry('webAgents.list'),
	'webAgents.update': blandaiSchemaEntry('webAgents.update'),
	'widgetComponents.create': blandaiSchemaEntry('widgetComponents.create'),
	'widgetComponents.delete': blandaiSchemaEntry('widgetComponents.delete'),
	'widgetComponents.list': blandaiSchemaEntry('widgetComponents.list'),
	'widgetComponents.update': blandaiSchemaEntry('widgetComponents.update'),
	'widgets.create': blandaiSchemaEntry('widgets.create'),
	'widgets.get': blandaiSchemaEntry('widgets.get'),
	'widgets.list': blandaiSchemaEntry('widgets.list'),
	'widgets.listThreads': blandaiSchemaEntry('widgets.listThreads'),
	'widgets.sendLiveAgentMessage': blandaiSchemaEntry(
		'widgets.sendLiveAgentMessage',
	),
	'widgets.update': blandaiSchemaEntry('widgets.update'),
	'workbenchSetups.create': blandaiSchemaEntry('workbenchSetups.create'),
	'workbenchSetups.createVersion': blandaiSchemaEntry(
		'workbenchSetups.createVersion',
	),
	'workbenchSetups.delete': blandaiSchemaEntry('workbenchSetups.delete'),
	'workbenchSetups.get': blandaiSchemaEntry('workbenchSetups.get'),
	'workbenchSetups.getVersion': blandaiSchemaEntry(
		'workbenchSetups.getVersion',
	),
	'workbenchSetups.list': blandaiSchemaEntry('workbenchSetups.list'),
	'workbenchSetups.listVersions': blandaiSchemaEntry(
		'workbenchSetups.listVersions',
	),
	'workbenchSetups.publish': blandaiSchemaEntry('workbenchSetups.publish'),
	'workbenchSetups.update': blandaiSchemaEntry('workbenchSetups.update'),
	'workbenchSetups.updateVersion': blandaiSchemaEntry(
		'workbenchSetups.updateVersion',
	),
} satisfies RequiredPluginEndpointSchemas<typeof blandaiEndpointsNested>;

export const blandaiEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Returns call data for your account.',
	},
	'agentBranches.create': {
		riskLevel: 'write',
		description: "Create a branch off the agent's dev head.",
	},
	'agentBranches.delete': {
		riskLevel: 'destructive',
		description: 'Abandon an open branch without merging it.',
	},
	'agentBranches.list': {
		riskLevel: 'read',
		description: "List an agent's open branches.",
	},
	'agentBranches.merge': {
		riskLevel: 'write',
		description: "Fast-forward a branch into the agent's dev timeline.",
	},
	'agentBranches.previewRebase': {
		riskLevel: 'read',
		description: 'Preview a branch rebase onto the current dev head.',
	},
	'agentBranches.rebase': {
		riskLevel: 'write',
		description: 'Rebase a branch onto the dev head with resolutions.',
	},
	'agentChecks.cancelRun': {
		riskLevel: 'write',
		description: 'Cancel a pending or running check run.',
	},
	'agentChecks.delete': {
		riskLevel: 'destructive',
		description: "Remove an environment's check config.",
	},
	'agentChecks.get': {
		riskLevel: 'read',
		description: "Retrieve an environment's check config.",
	},
	'agentChecks.getRun': {
		riskLevel: 'read',
		description: 'Retrieve a check run and its verdicts.',
	},
	'agentChecks.listRuns': {
		riskLevel: 'read',
		description: "List an agent's check runs for one environment.",
	},
	'agentChecks.removeEval': {
		riskLevel: 'destructive',
		description: "Drop one eval from an environment's promotion checks.",
	},
	'agentChecks.set': {
		riskLevel: 'write',
		description: "Replace an environment's check config.",
	},
	'agentChecks.startRun': {
		riskLevel: 'destructive',
		description:
			"Start a check run against a candidate version. Runs the environment's eval checks, billed like an eval run.",
	},
	'agentExperiments.create': {
		riskLevel: 'destructive',
		description: 'Start an A/B experiment on a variant version.',
	},
	'agentExperiments.get': {
		riskLevel: 'read',
		description: 'Retrieve one experiment and its live progress.',
	},
	'agentExperiments.list': {
		riskLevel: 'read',
		description: "List an agent's experiments, newest first.",
	},
	'agentExperiments.stop': {
		riskLevel: 'destructive',
		description: 'End an active experiment and return traffic to baseline.',
	},
	'agentExperiments.update': {
		riskLevel: 'destructive',
		description: "Adjust an active experiment's split or conditions.",
	},
	'agentIdentity.downloadContactCard': {
		riskLevel: 'read',
		description:
			"Download the agent's contact card as a vCard file. Returns the contact card as a vCard file.",
	},
	'agentIdentity.get': {
		riskLevel: 'read',
		description:
			"Read the agent's branded contact card and its delivery settings.",
	},
	'agentIdentity.sendTestContactCard': {
		riskLevel: 'destructive',
		description:
			"Send the agent's contact card to one number to check how it arrives. Sends the contact card to one phone number as a real message, billed like any outbound message.",
	},
	'agentIdentity.update': {
		riskLevel: 'destructive',
		description:
			"Change the agent's contact card fields and delivery settings. Marked destructive (X24): `vcf_delivery_enabled` sends the contact card to callers automatically, like agentIdentity.sendTestContactCard.",
	},
	'agentIdentity.uploadLogo': {
		riskLevel: 'write',
		description: "Upload the logo shown on the agent's contact card.",
	},
	'agentLibrary.archiveNode': {
		riskLevel: 'write',
		description: 'Copy a node from an agent into the organization archive.',
	},
	'agentLibrary.deleteArchivedNode': {
		riskLevel: 'destructive',
		description: 'Permanently remove an entry from the node archive.',
	},
	'agentLibrary.fileScenario': {
		riskLevel: 'write',
		description:
			"Move one of your agents' scenarios into a folder, or take it out.",
	},
	'agentLibrary.listArchivedNodes': {
		riskLevel: 'read',
		description: "List nodes archived from your organization's agents.",
	},
	'agentLibrary.listScenarioFolders': {
		riskLevel: 'read',
		description: "See which folder each of your agents' scenarios is filed in.",
	},
	'agentLibrary.listScenarios': {
		riskLevel: 'read',
		description: 'List reusable scenarios from your other agents.',
	},
	'agentMigrations.cancelTranslation': {
		riskLevel: 'write',
		description: 'Cancel a pending or running translation job.',
	},
	'agentMigrations.getTranslation': {
		riskLevel: 'read',
		description: 'Poll the status and result of a translation job.',
	},
	'agentMigrations.migratePathway': {
		riskLevel: 'write',
		description: 'Plan and build an agent from a legacy pathway graph.',
	},
	'agentMigrations.migratePathways': {
		riskLevel: 'write',
		description: 'Convert stored or inline pathways into agent scenarios.',
	},
	'agentMigrations.migratePersona': {
		riskLevel: 'write',
		description: 'Build an agent from a persona and its attached pathways.',
	},
	'agentMigrations.startTranslation': {
		riskLevel: 'write',
		description: 'Start an async job translating pathways into scenarios.',
	},
	'agentOnboarding.approve': {
		riskLevel: 'destructive',
		description:
			'Claim a device-authorization code after the owner signs up in the browser. Called by the Bland dashboard, not by the bot.',
	},
	'agentVariables.delete': {
		riskLevel: 'destructive',
		description: 'Delete an environment variable from an agent.',
	},
	'agentVariables.list': {
		riskLevel: 'read',
		description: "List an environment's variables for an agent.",
	},
	'agentVariables.set': {
		riskLevel: 'destructive',
		description:
			'Set an environment variable on an agent. Marked destructive (X45): with `is_secret` it replaces a stored secret.',
	},
	'agentVersions.create': {
		riskLevel: 'write',
		description: 'Save an agent configuration snapshot as a new version.',
	},
	'agentVersions.get': {
		riskLevel: 'read',
		description: 'Retrieve a published version by its semantic version.',
	},
	'agentVersions.getLatest': {
		riskLevel: 'read',
		description: 'Retrieve the newest saved version with its full snapshot.',
	},
	'agentVersions.list': {
		riskLevel: 'read',
		description: "List an agent's saved versions, newest first.",
	},
	'agents.attachNumbers': {
		riskLevel: 'destructive',
		description:
			'Route inbound calls on your phone numbers to an agent. Marked destructive: live calls to these numbers reach this agent from now on, like agents.promote.',
	},
	'agents.create': {
		riskLevel: 'write',
		description:
			'Create an agent with empty dev, staging, and production environments.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		description: 'Soft-delete an agent. Versions and history are kept.',
	},
	'agents.detachNumbers': {
		riskLevel: 'destructive',
		description:
			'Stop routing inbound calls on phone numbers to an agent. Marked destructive: live calls to these numbers stop reaching this agent.',
	},
	'agents.get': {
		riskLevel: 'read',
		description: 'Retrieve an agent and its environment pointers.',
	},
	'agents.getMemorySchema': {
		riskLevel: 'read',
		description:
			'Read what the agent remembers about each contact between calls.',
	},
	'agents.getNumberBinding': {
		riskLevel: 'read',
		description:
			'Check which phone numbers are attached to an agent and whether each one answers on the production or staging environment.',
	},
	'agents.getScenarioHistory': {
		riskLevel: 'read',
		description: 'List how one scenario changed across saved versions.',
	},
	'agents.inferMemorySchema': {
		riskLevel: 'write',
		description: 'Generate a suggested memory schema by reading the agent.',
	},
	'agents.list': {
		riskLevel: 'read',
		description:
			'List the agents in your organization, most recently updated first.',
	},
	'agents.listDeployments': {
		riskLevel: 'read',
		description: "List an environment's deployment history, newest first.",
	},
	'agents.listEnvironments': {
		riskLevel: 'read',
		description: "List an agent's environments with their pinned versions.",
	},
	'agents.promote': {
		riskLevel: 'destructive',
		description:
			'Pin production to the version in staging, or to a version you name. Moves a version to production, where real calls use it.',
	},
	'agents.publish': {
		riskLevel: 'write',
		description: 'Publish a version to the staging environment.',
	},
	'agents.rollback': {
		riskLevel: 'destructive',
		description: 'Repoint production at a previously deployed version.',
	},
	'agents.update': {
		riskLevel: 'write',
		description: "Change an agent's display name.",
	},
	'alarms.create': {
		riskLevel: 'destructive',
		description:
			'Create an alarm configuration for your organization. Marked destructive (X63): when the alarm fires it posts to `webhook_config.url` (with its `headers`) and texts or emails everyone in `sms_numbers` and `email_addresses`.',
	},
	'alarms.delete': {
		riskLevel: 'destructive',
		description: 'Delete an alarm configuration.',
	},
	'alarms.get': {
		riskLevel: 'destructive',
		description:
			'Get a single alarm configuration by ID. Marked destructive (X6): `webhook_config.headers` is returned as set, and can carry a token.',
	},
	'alarms.list': {
		riskLevel: 'destructive',
		description:
			"List alarm configurations for your organization. Marked destructive (X6): each alarm's `webhook_config.headers` is returned as set, and can carry a token.",
	},
	'alarms.listEvents': {
		riskLevel: 'read',
		description:
			'Get recent alarm events across all alarms in your organization.',
	},
	'alarms.testNotifications': {
		riskLevel: 'destructive',
		description: 'Send a test alarm or recovery notification.',
	},
	'alarms.toggle': {
		riskLevel: 'write',
		description: 'Enable or disable an alarm.',
	},
	'alarms.trigger': {
		riskLevel: 'destructive',
		description: 'Manually trigger alarm evaluation with current data.',
	},
	'alarms.update': {
		riskLevel: 'destructive',
		description:
			'Update an alarm configuration. Marked destructive (X63): changes who the alarm texts, emails or posts to when it fires.',
	},
	'apiKeys.create': {
		riskLevel: 'destructive',
		description:
			'Create a full-access or restricted API key for your organization. Returns the new key once.',
	},
	'apiKeys.delete': {
		riskLevel: 'destructive',
		description:
			'Revoke an API key. Deleting a key revokes it immediately. Any request still using it will fail.',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description:
			"List your organization's API keys and the permissions each one holds. Each `key` is the key's first 14 characters, never the key (live 2026-12-08). `type: org` needs `target_id`, the organization id (orgs.listMemberships).",
	},
	'apiKeys.rename': {
		riskLevel: 'write',
		description: 'Change the name of an API key.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated, filterable list of audit events for your organization. Designed for SIEM integration and compliance workflows. Audit logs are an enterprise feature and not yet available for all accounts. To enable audit logging for your organization, contact your Bland representative or reach out to sales (https://www.bland.ai/book-a-demo).',
	},
	'batches.create': {
		riskLevel: 'destructive',
		description:
			'Create a new batch of calls using direct input. Dispatches one call per entry in `call_objects`, billed per connected minute.',
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Retrieve metadata for a specific batch. This does not include logs, use the logs endpoint for that.',
	},
	'batches.getLogs': {
		riskLevel: 'read',
		description: 'Retrieve logs for a specific batch.',
	},
	'batches.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all batches created by your organization.',
	},
	'batches.stop': {
		riskLevel: 'destructive',
		description: 'Stop a batch that is currently running or scheduled.',
	},
	'billing.cancelAgentPhonePlan': {
		riskLevel: 'destructive',
		description:
			"Cancel your organization's Agent Phone Plan at the end of its billing period, with an optional offboarding survey.",
	},
	'billing.submitCancellationFeedback': {
		riskLevel: 'write',
		description:
			"Answer the optional Agent Phone Plan offboarding survey after you've canceled.",
	},
	'blockedNumbers.create': {
		riskLevel: 'write',
		description:
			'Create one or more block rules to prevent specific phone numbers from reaching your inbound numbers. Call Blocking – Blocked numbers will be rejected before reaching any agent. Blocking can apply globally or to specific inbound lines.',
	},
	'blockedNumbers.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a block rule.',
	},
	'blockedNumbers.get': {
		riskLevel: 'read',
		description: 'Retrieve the details of a specific block rule.',
	},
	'blockedNumbers.list': {
		riskLevel: 'read',
		description:
			'Retrieve block rules associated with your inbound numbers. Block Rule Management – This endpoint returns block rules for either all global blocks or a specific inbound number, depending on the query parameters.',
	},
	'blockedNumbers.update': {
		riskLevel: 'write',
		description:
			'Update attributes of an existing block rule. You can only update fields like `reason` or `is_active`. Phone numbers and scope (global/inbound) are immutable after creation.',
	},
	'calls.analyze': {
		riskLevel: 'destructive',
		description:
			'Analyzes a call of calls based using questions and goals. Runs a billed AI analysis over the call transcript.',
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			"Retrieve detailed information, metadata and transcripts for a call. Returns the call's transcript, recording link, summary, variables and price once the call ends (`completed` true); poll a few seconds apart while it runs.",
	},
	'calls.getCorrectedTranscript': {
		riskLevel: 'read',
		description: "Get the corrected transcript from your call's recording.",
	},
	'calls.getRecording': {
		riskLevel: 'read',
		description:
			'Retrieve an audio stream for a call recording. Returns the recording as a WAV file.',
	},
	'calls.getTranscriptStreamUrl': {
		riskLevel: 'destructive',
		description:
			"Get a short-lived, ready-to-connect WebSocket URL for a call's live post-transfer transcript stream. Returns a short-lived WebSocket URL (a bearer token in the URL) for the live transcript after a transfer to a human.",
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Returns a set of metadata for each call dispatched by your account.',
	},
	'calls.listActive': {
		riskLevel: 'read',
		description:
			'Retrieve all currently active calls for your organization. Active calls include both queued and in-progress calls that have not yet completed. Needs `org_id` (the `x-bland-org-id` header): your organization id (orgs.listMemberships lists them).',
	},
	'calls.listEvents': {
		riskLevel: 'read',
		description: 'Retrieve stream of events that occurred during the call.',
	},
	'calls.listPathwayEvents': {
		riskLevel: 'read',
		description:
			'Retrieve the pathway event timeline for a call — transcripts, node transitions, webhooks, tools, variable extraction, and every other side effect.',
	},
	'calls.listen': {
		riskLevel: 'destructive',
		description:
			'Initiate a live listen session for an active call. Starts a live listen session for an active call, returning a WebSocket URL for real-time audio streaming. Returns a WebSocket URL that streams the live audio of an active call to whoever opens it.',
	},
	'calls.send': {
		riskLevel: 'destructive',
		description:
			"Send an AI phone call with a custom objective and actions. Places a real phone call to `phone_number`, billed per connected minute (Start plan $0.14/min). Run it through exactly one of `agent_id`, `persona_id`, `pathway_id` or `task`; `from` (the caller ID) never selects an agent. The response carries `call_id`; read the outcome with calls.get. One attempt only: Bland answers 429 for calls to one number less than 10 seconds apart, for a blacklisted number and at the plan's daily call cap.",
	},
	'calls.stop': {
		riskLevel: 'destructive',
		description:
			'"End an active phone call by call_id. This endpoint can also be used to cancel scheduled calls.',
	},
	'calls.stopAll': {
		riskLevel: 'destructive',
		description: 'End all active phone calls on your account.',
	},
	'calls.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfer an in-progress call to a different phone number. Transfers a live call to another phone number, which then rings.',
	},
	'citationSchemas.backfill': {
		riskLevel: 'destructive',
		description:
			'Retroactively apply one or more citation schemas to extract data from existing call transcripts.',
	},
	'citationSchemas.create': {
		riskLevel: 'write',
		description:
			'Create a new citation schema for extracting structured data from call transcripts.',
	},
	'citationSchemas.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific citation schema by ID.',
	},
	'citationSchemas.list': {
		riskLevel: 'read',
		description:
			"Retrieve all citation schemas for your organization, including each schema's variables, groupings, and conditions.",
	},
	'citationSchemas.update': {
		riskLevel: 'write',
		description:
			"Update an existing citation schema's name, description, or schema configuration.",
	},
	'contactMemory.create': {
		riskLevel: 'write',
		description:
			'Create a memory record for a contact scoped to a persona or agent number. If a record already exists for that pair, it is returned instead of creating a duplicate.',
	},
	'contactMemory.get': {
		riskLevel: 'read',
		description:
			"Retrieve a contact's full memory record by ID, including their conversation summary, structured facts, recent messages, and open items.",
	},
	'contactMemory.listMessages': {
		riskLevel: 'read',
		description:
			'Retrieve the recent message history for a contact memory. Returns cross-channel messages (voice and SMS) in chronological order.',
	},
	'contactMemory.reset': {
		riskLevel: 'destructive',
		description:
			'Permanently delete all memory for a contact scoped to a specific persona or agent number. All conversation history, facts, summaries, and entities for that pair are removed. This cannot be undone. This action is irreversible. All memory data (recent messages, summary, facts, entities) for this contact/persona pair will be permanently deleted.',
	},
	'contactMemory.updateFacts': {
		riskLevel: 'write',
		description:
			"Merge new facts into a contact's memory record. Existing keys are updated and new keys are added, but no keys are deleted. Facts are structured key-value pairs (e.g. name, plan, timezone) that persist across all conversations.",
	},
	'contactMemory.updateSummary': {
		riskLevel: 'write',
		description:
			'Overwrite the conversation summary for a contact memory. The summary is a plain-text overview of past interactions that the agent uses for context at the start of each conversation.',
	},
	'contacts.find': {
		riskLevel: 'read',
		description:
			'Find a contact by phone number, email, or external ID. Returns the contact with all identifiers, contact_memories (per persona/agent), and memory entities.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a contact by its unique ID, including all identifiers, contact_memories (per persona/agent), and memory entities.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List all contacts for your organization. Each contact includes identifiers, contact_memories (per persona/agent), and memory entities. Paginated.',
	},
	'contacts.merge': {
		riskLevel: 'destructive',
		description:
			'Merge two contacts into one. All data from the duplicate contact is moved to the primary contact, and the duplicate is deleted.',
	},
	'contacts.resolve': {
		riskLevel: 'write',
		description: 'Find an existing contact or create a new one.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: "Update an existing contact's information.",
	},
	'customTools.create': {
		riskLevel: 'destructive',
		description:
			'Create a Custom Tool that can take AI input and call external APIs. Marked destructive (X45): `headers` stores a credential for the API the tool calls, and the agent sends call data to `url`.',
	},
	'customTools.delete': {
		riskLevel: 'destructive',
		description: 'Delete your Custom Tool.',
	},
	'customTools.get': {
		riskLevel: 'destructive',
		description:
			"Retrieve a Custom Tool you've created. Marked destructive (X6): the tool's request `headers` are returned as set, and can carry a token for the API it calls.",
	},
	'customTools.list': {
		riskLevel: 'destructive',
		description:
			"Retrieve Custom Tools you've created. Marked destructive (X6): each tool's request `headers` are returned as set, and can carry a token for the API it calls.",
	},
	'customTools.update': {
		riskLevel: 'destructive',
		description:
			"Change your Custom Tool's parameters and characteristics. Marked destructive (X45): `headers` replaces a stored credential, and the agent sends call data to `url`.",
	},
	'dialingPools.create': {
		riskLevel: 'destructive',
		description:
			'Create a new custom dialing pool with phone numbers for optimized call routing. Enterprise Feature - Custom dialing is only available on Enterprise plans. Contact your Bland representative for access. Custom dialing pools allow you to create collections of phone numbers that will be automatically selected based on geographic proximity to optimize call pickup rates.',
	},
	'dialingPools.get': {
		riskLevel: 'destructive',
		description:
			"Retrieve a specific custom dialing pool by its ID. Enterprise Feature - Custom dialing is only available on Enterprise plans. Contact your Bland representative for access. Retrieve details for a specific custom dialing pool using its unique identifier. Marked destructive: the response carries the pool's Twilio `encrypted_key`.",
	},
	'dialingPools.list': {
		riskLevel: 'destructive',
		description:
			'Retrieve all custom dialing pools for your organization. Enterprise Feature - Custom dialing is only available on Enterprise plans. Retrieve a list of all custom dialing pools that belong to your organization. Marked destructive: each pool carries the `encrypted_key` of the Twilio account it dials from.',
	},
	'dialingPools.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing custom dialing pool with new phone numbers or credentials. Enterprise Feature - Custom dialing is only available on Enterprise plans. Contact your Bland representative for access. Update an existing custom dialing pool by replacing its phone numbers and/or Twilio credentials. This operation will completely replace the existing phone numbers with the new ones provided.',
	},
	'dispositionBackfills.cancel': {
		riskLevel: 'write',
		description: 'Stop a queued or running backfill.',
	},
	'dispositionBackfills.create': {
		riskLevel: 'destructive',
		description: "Run a published disposition on an agent's past calls.",
	},
	'dispositionBackfills.get': {
		riskLevel: 'read',
		description: "Check a backfill's status, progress, and cost.",
	},
	'dispositionBackfills.getActive': {
		riskLevel: 'read',
		description:
			'Find the newest backfill of a disposition version without its ID.',
	},
	'dispositionExtractors.create': {
		riskLevel: 'write',
		description: 'Create an extractor with its first editable version.',
	},
	'dispositionExtractors.get': {
		riskLevel: 'read',
		description: 'Retrieve an extractor with its draft and published versions.',
	},
	'dispositionExtractors.getVersion': {
		riskLevel: 'read',
		description: 'Retrieve one version of an extractor.',
	},
	'dispositionExtractors.list': {
		riskLevel: 'read',
		description: "List the extractors available to an agent's dispositions.",
	},
	'dispositionExtractors.publish': {
		riskLevel: 'destructive',
		description: 'Publish an extractor draft as an immutable version.',
	},
	'dispositionExtractors.updateDraft': {
		riskLevel: 'write',
		description: "Edit an extractor's editable draft version.",
	},
	'dispositionRuns.align': {
		riskLevel: 'destructive',
		description: "Propose definition edits from a test run's corrections.",
	},
	'dispositionRuns.correctValue': {
		riskLevel: 'write',
		description: 'Record a corrected value for one call in a test run.',
	},
	'dispositionRuns.create': {
		riskLevel: 'destructive',
		description: 'Run a disposition against completed production calls.',
	},
	'dispositionRuns.exportCsv': {
		riskLevel: 'read',
		description:
			"Download a test run's results as CSV. Returns the whole test run as a CSV file.",
	},
	'dispositionRuns.get': {
		riskLevel: 'read',
		description: 'Retrieve a test run with live progress counts.',
	},
	'dispositionRuns.list': {
		riskLevel: 'read',
		description: 'List test runs for a disposition.',
	},
	'dispositionRuns.listCorrections': {
		riskLevel: 'read',
		description: 'List correction revisions for one call and value.',
	},
	'dispositionRuns.listRows': {
		riskLevel: 'read',
		description: "Page through a test run's per-call results.",
	},
	'dispositions.create': {
		riskLevel: 'destructive',
		description:
			'Create a disposition with an initial draft definition. Marked destructive (X45): `values[].source.secrets` stores credentials the extractor uses.',
	},
	'dispositions.delete': {
		riskLevel: 'destructive',
		description:
			'Retire a disposition so it stops classifying new calls. Dispositions are enabled per organization. If your organization does not have them, every route under `/dispositions` returns `404`.',
	},
	'dispositions.disable': {
		riskLevel: 'write',
		description: 'Stop a disposition from running on new calls.',
	},
	'dispositions.estimate': {
		riskLevel: 'read',
		description:
			"Estimate a disposition's cost before publishing it or backfilling past calls.",
	},
	'dispositions.get': {
		riskLevel: 'read',
		description: "Retrieve a disposition's summary and lifecycle state.",
	},
	'dispositions.getDraft': {
		riskLevel: 'read',
		description: "Retrieve a disposition's live draft definition.",
	},
	'dispositions.getExtractorCatalog': {
		riskLevel: 'read',
		description: 'List the published extractors a disposition can pin.',
	},
	'dispositions.getJudgeCatalog': {
		riskLevel: 'read',
		description: 'List the judges a disposition can pin for this agent.',
	},
	'dispositions.getJudgeVersion': {
		riskLevel: 'read',
		description: "Retrieve one version of a judge's rubric.",
	},
	'dispositions.getModelProfileCatalog': {
		riskLevel: 'read',
		description: 'List the model profiles available to extractors.',
	},
	'dispositions.getVariableCatalog': {
		riskLevel: 'read',
		description: 'List the agent variables a disposition can re-extract.',
	},
	'dispositions.getVersion': {
		riskLevel: 'read',
		description: 'Retrieve one published disposition version.',
	},
	'dispositions.list': {
		riskLevel: 'read',
		description: 'List the dispositions defined on an agent.',
	},
	'dispositions.listCallRuns': {
		riskLevel: 'read',
		description:
			"Get the latest production disposition results for up to 100 of an agent's calls, with each run's values, status, and delivery timing.",
	},
	'dispositions.listVersions': {
		riskLevel: 'read',
		description: "List a disposition's published versions, newest first.",
	},
	'dispositions.publish': {
		riskLevel: 'destructive',
		description:
			'Publish a disposition draft as an immutable version. Publishes the draft; it then runs after every call at a recurring cost. Pass the `id` from dispositions.estimate to acknowledge that cost.',
	},
	'dispositions.updateDraft': {
		riskLevel: 'destructive',
		description:
			"Replace a disposition's draft definition. Marked destructive (X45): `values[].source.secrets` replaces stored credentials.",
	},
	'evalAgentTemplates.get': {
		riskLevel: 'read',
		description: 'Fetch a single shipped eval agent template by its key.',
	},
	'evalAgentTemplates.list': {
		riskLevel: 'read',
		description: 'List the read-only library of shipped eval agent templates.',
	},
	'evalAgents.create': {
		riskLevel: 'write',
		description: 'Create a new eval agent, optionally seeded from a template.',
	},
	'evalAgents.createVersion': {
		riskLevel: 'write',
		description: 'Fork a new editable draft version of an eval agent.',
	},
	'evalAgents.delete': {
		riskLevel: 'destructive',
		description: 'Soft-delete an eval agent.',
	},
	'evalAgents.get': {
		riskLevel: 'read',
		description: 'Fetch one eval agent and its current draft version.',
	},
	'evalAgents.getVersion': {
		riskLevel: 'read',
		description: 'Fetch one version of an eval agent.',
	},
	'evalAgents.list': {
		riskLevel: 'read',
		description: 'List the eval agents in your organization.',
	},
	'evalAgents.listVersions': {
		riskLevel: 'read',
		description: 'List all versions of an eval agent.',
	},
	'evalAgents.publish': {
		riskLevel: 'write',
		description: "Publish the agent's current draft as a new active version.",
	},
	'evalAgents.update': {
		riskLevel: 'write',
		description:
			"Update an eval agent's metadata or repoint its active version.",
	},
	'evalAgents.updateVersion': {
		riskLevel: 'write',
		description: "Edit a draft version's prompt, levels, targets, or weight.",
	},
	'evalRuns.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a pending, queued, or running eval run. Cancels an eval run in the `PENDING`, `QUEUED`, or `RUNNING` status. Runs in a terminal status return a `409` error.',
	},
	'evalRuns.create': {
		riskLevel: 'destructive',
		description:
			'Start a new eval run over a batch of calls. Runs the eval agents over the selected calls, billed per token; check the price first with evalRuns.estimate.',
	},
	'evalRuns.estimate': {
		riskLevel: 'read',
		description: 'Preview the size and cost of a run before starting it.',
	},
	'evalRuns.get': {
		riskLevel: 'read',
		description: 'Fetch one eval run and its current status and summary.',
	},
	'evalRuns.getStatus': {
		riskLevel: 'read',
		description:
			'Check whether the Evals feature is enabled for your organization.',
	},
	'evalRuns.list': {
		riskLevel: 'read',
		description: 'List eval runs in your organization, with optional filters.',
	},
	'evalRuns.listAgentResults': {
		riskLevel: 'read',
		description: 'List every individual judge verdict in an eval run.',
	},
	'evalRuns.listAgentSnapshots': {
		riskLevel: 'read',
		description: 'List the frozen agent configurations a run scored against.',
	},
	'evalRuns.listCallResults': {
		riskLevel: 'read',
		description: 'List the per-call results for an eval run.',
	},
	'evalTemplates.create': {
		riskLevel: 'destructive',
		description:
			'Save a new eval agent template, from scratch or by snapshotting an existing eval agent. Marked destructive (X50): `visibility: public` makes the template visible to everyone.',
	},
	'evalTemplates.delete': {
		riskLevel: 'destructive',
		description: 'Soft-delete a saved eval agent template.',
	},
	'evalTemplates.get': {
		riskLevel: 'read',
		description: "Fetch one of your organization's saved eval agent templates.",
	},
	'evalTemplates.list': {
		riskLevel: 'read',
		description: "List your organization's saved eval agent templates.",
	},
	'evalTemplates.update': {
		riskLevel: 'destructive',
		description:
			'Update a saved eval agent template. The source pointers cannot be changed. Marked destructive (X50): `visibility: public` makes the template visible to everyone.',
	},
	'guardRails.create': {
		riskLevel: 'write',
		description:
			'Create a new guard rail for compliance monitoring. Guard rails monitor AI responses during calls to catch compliance violations and trigger automated actions. Learn more in the Guard Rails documentation (https://docs.bland.ai/tutorials/guard-rails).',
	},
	'guardRails.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a guard rail. Deleting a guard rail will remove it from all attached sources (personas, pathways, inbound numbers). Calls using those sources will no longer be monitored by this guard rail.',
	},
	'guardRails.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific guard rail by ID.',
	},
	'guardRails.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all guard rails in your organization.',
	},
	'guardRails.update': {
		riskLevel: 'write',
		description:
			'Update an existing guard rail configuration. The `type` field cannot be changed after creation. To change the type, delete the guard rail and create a new one.',
	},
	'knowledge.chat': {
		riskLevel: 'destructive',
		description:
			'Performs a conversational query against knowledge base items with context. Query a knowledge base item using natural language and receive contextual responses. This endpoint supports both direct queries and conversational context through message history.',
	},
	'knowledge.createSuggestion': {
		riskLevel: 'write',
		description:
			"Creates a new suggestion (Q&A pair) for a knowledge base item. Add a question and answer pair to improve a knowledge base item. These suggestions help enhance the knowledge base item's ability to respond to specific queries that may not be well-covered by the existing content.",
	},
	'knowledge.delete': {
		riskLevel: 'destructive',
		description:
			'Soft deletes a knowledge base item by setting its status to \'DELETED\'. Marks a knowledge base item as deleted by setting its status to `"DELETED"`. This is a soft delete operation - the knowledge base item data is retained but becomes inaccessible for normal operations.',
	},
	'knowledge.discoverUrls': {
		riskLevel: 'read',
		description:
			"Discovers URLs from a website's sitemap for web scraping. Analyzes a website to discover available URLs from its sitemap. This is useful for finding all the pages available on a website before creating a web scraping knowledge base item.",
	},
	'knowledge.get': {
		riskLevel: 'read',
		description:
			'Retrieves a specific knowledge base item by ID. Returns detailed information about a specific knowledge base item, including its current status, metadata, and file information (if applicable).',
	},
	'knowledge.learn': {
		riskLevel: 'write',
		description:
			'Creates a new knowledge base item by uploading a file. Upload a file to create a knowledge base item that can be used to provide contextual information to your AI agents. Supported file formats include PDF, Word documents, text files, and more.',
	},
	'knowledge.list': {
		riskLevel: 'read',
		description:
			'Retrieves a paginated list of knowledge base items for the authenticated organization. Returns all knowledge base items in your organization with pagination support. Use this endpoint to browse your available knowledge base items and their current status.',
	},
	'knowledge.update': {
		riskLevel: 'write',
		description:
			"Updates a knowledge base item's name and/or description. Updates the metadata (name and description) of an existing knowledge base item. This endpoint does not modify the content of the knowledge base item, only its descriptive information.",
	},
	'memory.addCall': {
		riskLevel: 'write',
		description: 'Add an existing call to a memory.',
	},
	'memory.addUser': {
		riskLevel: 'write',
		description: 'Add a new user/phone number to an existing memory.',
	},
	'memory.create': {
		riskLevel: 'write',
		description:
			'Create a new memory to organize and track call interactions by phone numbers.',
	},
	'memory.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete an entire memory and all associated data including users, calls, and metadata.',
	},
	'memory.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a specific memory store and its users.',
	},
	'memory.getContext': {
		riskLevel: 'read',
		description:
			'Retrieve the full memory context for a contact scoped to a persona or agent number. Returns everything the agent sees at the start of a conversation: summary, facts, recent messages, entities, and open items.',
	},
	'memory.getUser': {
		riskLevel: 'read',
		description:
			'Retrieve detailed memory information for a specific user or phone number in a memory store.',
	},
	'memory.list': {
		riskLevel: 'read',
		description: 'Retrieve all memory stores associated with your account.',
	},
	'memory.listChanges': {
		riskLevel: 'read',
		description:
			'Retrieve what memory was captured or updated during a specific call or SMS conversation. Shows the memory state before and after the interaction.',
	},
	'memory.removeCall': {
		riskLevel: 'destructive',
		description: 'Remove a specific call from a memory.',
	},
	'memory.removeUser': {
		riskLevel: 'destructive',
		description:
			'Remove a specific user/phone number and all their associated data from a memory.',
	},
	'memory.searchUserCalls': {
		riskLevel: 'read',
		description:
			'Retrieve call history and data for a specific user/phone number within a memory.',
	},
	'memory.setEnabled': {
		riskLevel: 'write',
		description: 'Enable or disable memory for a pathway or persona version.',
	},
	'memory.update': {
		riskLevel: 'write',
		description: 'Update the name of an existing memory.',
	},
	'memory.updateUser': {
		riskLevel: 'write',
		description:
			'Update the metadata and summary information for a specific user within a memory.',
	},
	'migrationSplits.delete': {
		riskLevel: 'destructive',
		description:
			"Remove a pathway's migration split so all its traffic runs on the pathway. Removes the migration split from a V1 pathway. From the next call, all of the pathway's traffic runs on the pathway. A rollout over the split never blocks this request, and the rollout ends. The request succeeds even when the pathway has no split. Delete the split before you attach the pathway's numbers to an agent or a persona: while a split exists, even at `0%`, Attach Numbers to Agent (https://docs.bland.ai/api-v2/post/agents-id-inbound-attach) and Attach Phone Numbers to Persona (https://docs.bland.ai/api-v1/post/personas-id-inbound-attach) return `409 MIGRATION_EXPERIMENT_NUMBER` for those numbers. To keep the split but send no traffic, use Set Migration Split (https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) with `v2_percentage` set to `0`. Requires an admin, owner, or operator role.",
	},
	'migrationSplits.get': {
		riskLevel: 'read',
		description:
			"Check how much of a V1 pathway's traffic goes to a V2 agent. Returns the migration split on a V1 pathway, or `null` when the pathway has none. A split sends a share of the pathway's inbound calls, Send Call (https://docs.bland.ai/api-v1/post/calls) requests, and new text conversations to a V2 agent. Set Migration Split (https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) describes exactly which traffic it routes. A split at `0%` still exists and is returned.",
	},
	'migrationSplits.set': {
		riskLevel: 'destructive',
		description:
			"Send a share of a V1 pathway's calls and texts to a V2 agent. Creates or replaces the migration split on a V1 pathway. A split sends `v2_percentage` percent of the pathway's traffic to a V2 agent, which runs its `production` version. The rest runs on the pathway exactly as before. Your requests and phone numbers keep naming the pathway. A pathway has at most one split, so a `PUT` to a pathway that already has one replaces its agent and share. Changes apply from the next call. Set `v2_percentage` to `0` to roll back. A rollback skips every agent check below and is accepted while a rollout is running. To remove the split entirely, use Delete Migration Split (https://docs.bland.ai/api-v1/delete/convo-pathway-id-migration-split). For a walkthrough, see Migrate an API integration without changing its request (https://docs.bland.ai/platform/migrate-api-integrations).",
	},
	'migrationSplits.updatePolicy': {
		riskLevel: 'destructive',
		description:
			"Change whether the request's call settings or the agent's win on traffic a migration split sends to an agent. Changes only the `request_policy` of an existing migration split. The share of traffic and the agent stay as they are, so this request is accepted while a rollout is moving the pathway's share. The new policy applies from the next call. Set Migration Split (https://docs.bland.ai/api-v1/put/convo-pathway-id-migration-split) describes what each policy does. Requires an admin, owner, or operator role.",
	},
	'models.list': {
		riskLevel: 'read',
		description:
			"List Bland's TTS models in an OpenAI-compatible catalog. No API key required, so tooling can discover models before authenticating.",
	},
	'models.listTts': {
		riskLevel: 'read',
		description: 'List what each TTS model supports.',
	},
	'models.listVoiceModels': {
		riskLevel: 'read',
		description:
			'List the voice model generations used for cloning and the v1 voice catalog.',
	},
	'nodeTests.get': {
		riskLevel: 'read',
		description: 'Retrieve a node test run.',
	},
	'nodeTests.run': {
		riskLevel: 'destructive',
		description:
			'Start a node test run for a given node and pathway with a new prompt and sample conversations.',
	},
	'numberPorts.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an in-progress number porting request.',
	},
	'numberPorts.checkPortability': {
		riskLevel: 'read',
		description:
			'Check whether phone numbers are eligible for porting to Bland.',
	},
	'numberPorts.initiate': {
		riskLevel: 'destructive',
		description:
			'Submit a number porting request to transfer phone numbers from another carrier to Bland.',
	},
	'numberPorts.list': {
		riskLevel: 'read',
		description: 'List all number porting requests for your organization.',
	},
	'numberPorts.uploadDocument': {
		riskLevel: 'write',
		description:
			'Upload a Letter of Authorization (LOA) or proof of ownership document for number porting.',
	},
	'numbers.createInboundSession': {
		riskLevel: 'destructive',
		description:
			'Create a session token that can be used to pass variables to inbound calls via SIP headers. This allows you to tie specific data to a call session before the call is initiated. This endpoint creates a session token that can be used to pass variables to inbound calls when connecting via SIP. When you create a session using this endpoint, you receive a token that can be passed as the `x-bland-session-id` SIP header. Any call made to your inbound number with this header will automatically include the variables you specified when creating the session. Use Case: This is particularly useful when you need to pass context or variables to an inbound call before the caller connects. For example, you might want to include customer information, campaign data, or other relevant context that your pathway can access during the call.',
	},
	'numbers.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an inbound number that was uploaded through your own Twilio account. See Custom Twilio Integration for more information.',
	},
	'numbers.get': {
		riskLevel: 'read',
		description: 'Retrieve settings for your inbound phone number.',
	},
	'numbers.getVoicePool': {
		riskLevel: 'read',
		description: "List the voices in an inbound number's voice pool.",
	},
	'numbers.import': {
		riskLevel: 'write',
		description:
			'Add inbound numbers to Bland from your own Twilio account. See Custom Twilio Integration for more information.',
	},
	'numbers.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all inbound phone numbers configured for your account, along with their associated settings.',
	},
	'numbers.purchase': {
		riskLevel: 'destructive',
		description:
			'Purchase a new phone number (inbound/outbound). ($15/mo. subscription using your stored payment method). Buys a phone number, billed to the organization.',
	},
	'numbers.setVoicePool': {
		riskLevel: 'destructive',
		description:
			'Replace the voice pool on an inbound number. Marked destructive: changes the voices live callers on the number hear.',
	},
	'numbers.update': {
		riskLevel: 'destructive',
		description:
			"Update your inbound agent's settings, prompt and other details. Marked destructive (X63): `webhook` sends every inbound call's transcript and details on this number to that URL.",
	},
	'numbers.updateLabel': {
		riskLevel: 'write',
		description:
			'Update the label shown for one of your inbound phone numbers.',
	},
	'orgs.create': {
		riskLevel: 'write',
		description: 'Create a new organization.',
	},
	'orgs.delete': {
		riskLevel: 'destructive',
		description: 'Delete an organization.',
	},
	'orgs.get': {
		riskLevel: 'read',
		description: 'Retrieve details of an organization.',
	},
	'orgs.getBilling': {
		riskLevel: 'read',
		description: 'Retrieve the current billing details for an organization.',
	},
	'orgs.getRefill': {
		riskLevel: 'read',
		description: "Retrieve the recharge amount for an organization's billing.",
	},
	'orgs.getServiceVersion': {
		riskLevel: 'read',
		description:
			'Retrieve the current version of a specified service for an organization.',
	},
	'orgs.leave': {
		riskLevel: 'destructive',
		description: 'Remove the authenticated user from an organization.',
	},
	'orgs.listMembers': {
		riskLevel: 'read',
		description: 'Retrieve the list of members in an organization.',
	},
	'orgs.listMemberships': {
		riskLevel: 'read',
		description:
			'Retrieve a list of organizations the authenticated user is a member of.',
	},
	'orgs.listServiceVersions': {
		riskLevel: 'read',
		description:
			'Retrieve a list of available versions for a specified service within an organization.',
	},
	'orgs.setServiceVersion': {
		riskLevel: 'write',
		description:
			'Update the current version of a specified service for an organization.',
	},
	'orgs.updateMemberPermissions': {
		riskLevel: 'destructive',
		description:
			'Modify the permissions of an existing member within an organization.',
	},
	'orgs.updateMembers': {
		riskLevel: 'destructive',
		description: 'Add or remove members from an organization.',
	},
	'orgs.updateProperties': {
		riskLevel: 'write',
		description: 'Modify specific properties of an organization.',
	},
	'outcomes.create': {
		riskLevel: 'write',
		description:
			'Create an outcome script for your organization. An outcome is a JavaScript script that reads a finished call or SMS conversation and returns structured data. The API calls outcomes dispositions. Pass outcome IDs in `disposition_ids` on Send Call (https://docs.bland.ai/api-v1/post/calls) or Send SMS (https://docs.bland.ai/api-v1/post/sms-send), and they run when the conversation ends. See Outcomes (https://docs.bland.ai/tutorials/outcomes) for how they work. Outcomes are available on enterprise plans. Creating, updating, deleting and running an outcome requires the Owner, Admin or Operator role. Dispositions on V2 agents are a separate feature with their own endpoints (https://docs.bland.ai/api-v2/get/agents-id-dispositions).',
	},
	'outcomes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an outcome. A deleted outcome stops running and no longer appears in List Outcomes (https://docs.bland.ai/api-v1/get/dispositions).',
	},
	'outcomes.get': {
		riskLevel: 'read',
		description: 'Get an outcome and its current script.',
	},
	'outcomes.getRun': {
		riskLevel: 'read',
		description: 'Get one saved run of an outcome.',
	},
	'outcomes.list': {
		riskLevel: 'read',
		description:
			"List your organization's outcomes. Returns your outcomes, newest first. Deleted outcomes aren't included.",
	},
	'outcomes.listRuns': {
		riskLevel: 'read',
		description:
			"List the saved runs of an outcome. Returns the outcome's runs, newest first.",
	},
	'outcomes.run': {
		riskLevel: 'destructive',
		description:
			"Run an outcome on one call or SMS conversation. Runs the outcome's current script on a single conversation and returns the result. Use it to test a script, or to re-run an outcome on a past call. To run it on more conversations, send one request per conversation. Each run is saved, so you can read it back later with List Outcome Runs (https://docs.bland.ai/api-v1/get/dispositions-id-run).",
	},
	'outcomes.update': {
		riskLevel: 'write',
		description:
			'Rename an outcome, replace its script or change its metadata. Send only the fields you want to change. Updating `script` saves a new version and increases `snippet_version` by 1. Runs after that use the new version.',
	},
	'pathwayChats.create': {
		riskLevel: 'write',
		description:
			'Create an instance of a pathway chat, which can be used to send and receive messages to the pathway.',
	},
	'pathwayChats.get': {
		riskLevel: 'read',
		description: 'Get conversation history for a pathway chat.',
	},
	'pathwayChats.send': {
		riskLevel: 'destructive',
		description: 'Send a message to a pathway and receive a response.',
	},
	'pathwayFolders.create': {
		riskLevel: 'write',
		description: 'Creates a new folder for the authenticated user.',
	},
	'pathwayFolders.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a specific folder for the authenticated user. The folder must be empty to be deleted.',
	},
	'pathwayFolders.list': {
		riskLevel: 'read',
		description:
			'Retrieves all folders for the authenticated user, including folder ID, name, and parent folder ID.',
	},
	'pathwayFolders.listPathways': {
		riskLevel: 'read',
		description:
			'Retrieves all pathways within a specific folder for the authenticated user.',
	},
	'pathwayFolders.movePathway': {
		riskLevel: 'write',
		description: 'Moves a pathway to a different folder or to the root level.',
	},
	'pathwayFolders.update': {
		riskLevel: 'write',
		description:
			'Updates the name of a specific folder for the authenticated user.',
	},
	'pathwayVersions.create': {
		riskLevel: 'write',
		description:
			'Creates a new version of a specific pathway, including its name, nodes, and edges.',
	},
	'pathwayVersions.delete': {
		riskLevel: 'destructive',
		description:
			'Marks a specific version of a pathway as archived, effectively deleting it from active use.',
	},
	'pathwayVersions.get': {
		riskLevel: 'read',
		description:
			'Retrieves a specific version of a pathway, including its name, nodes, edges, version number, and latest status.',
	},
	'pathwayVersions.list': {
		riskLevel: 'read',
		description:
			'Retrieves all versions of a specific pathway, including version number, creation date, name, and latest status.',
	},
	'pathwayVersions.update': {
		riskLevel: 'write',
		description:
			'Updates a specific version of a pathway, including its version name, nodes, and edges.',
	},
	'pathways.create': {
		riskLevel: 'write',
		description: 'Create a new conversational pathway.',
	},
	'pathways.delete': {
		riskLevel: 'destructive',
		description: 'Delete your conversational pathway.',
	},
	'pathways.generate': {
		riskLevel: 'destructive',
		description:
			'Create an asynchronous pathway generation job from a detailed prompt.',
	},
	'pathways.get': {
		riskLevel: 'read',
		description:
			'Returns a set of information about the conversational pathway in your account - including the name, description, nodes and edges.',
	},
	'pathways.getGenerationStatus': {
		riskLevel: 'read',
		description:
			'Poll pathway generation status and retrieve the generated pathway ID when ready.',
	},
	'pathways.getSessionToken': {
		riskLevel: 'destructive',
		description:
			'Creates a new pathway session token for the authenticated user. This token can be used to access pathway chat and expires after 1 hour. Marked destructive: it returns a session token for pathway chat (valid 1 hour).',
	},
	'pathways.list': {
		riskLevel: 'read',
		description:
			'Returns a set of information about all the conversational pathways in your account - including the name, description, nodes and edges.',
	},
	'pathways.promote': {
		riskLevel: 'destructive',
		description:
			'Promote a pathway version for a pathway ID to either staging or production environment.',
	},
	'pathways.update': {
		riskLevel: 'write',
		description:
			"Update a conversational pathway's fields - including name, description, nodes and edges.",
	},
	'personas.attachNumbers': {
		riskLevel: 'destructive',
		description:
			"Attach one or more inbound phone numbers to a persona. The same endpoint handles voice, SMS, and WhatsApp numbers — channel capability is determined by the number's own configuration, not by this call. Marked destructive: live calls to these numbers reach this persona from now on.",
	},
	'personas.create': {
		riskLevel: 'write',
		description: 'Create a new persona.',
	},
	'personas.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a persona. Deleting a persona will remove all versions and configuration data permanently. Any phone numbers currently using this persona will need to be reconfigured with a different persona or direct configuration.',
	},
	'personas.detachNumbers': {
		riskLevel: 'destructive',
		description:
			"Detach one or more inbound phone numbers from a persona. Detached numbers will no longer use the persona's configuration and will have their persona settings cleared. Marked destructive: live calls to these numbers stop reaching this persona.",
	},
	'personas.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific persona.',
	},
	'personas.getVersion': {
		riskLevel: 'read',
		description: 'Retrieve a specific persona version.',
	},
	'personas.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of all personas in your organization.',
	},
	'personas.listVersions': {
		riskLevel: 'read',
		description: 'Retrieve all versions of a specific persona.',
	},
	'personas.promoteVersion': {
		riskLevel: 'destructive',
		description: "Promote a persona's draft version to production.",
	},
	'personas.update': {
		riskLevel: 'write',
		description: 'Update an existing persona configuration.',
	},
	'personas.updateNumberSettings': {
		riskLevel: 'write',
		description:
			"Update persona-specific settings for a phone number attached to a persona. Use this to configure per-number pathway overrides while still using the persona's base configuration.",
	},
	'postCallWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create and send post call webhooks for specified calls. Sends the post-call webhook for the given calls now, to the webhook URL in the request.',
	},
	'postCallWebhooks.get': {
		riskLevel: 'read',
		description: 'Get the post call webhook data for a specific call.',
	},
	'postCallWebhooks.resend': {
		riskLevel: 'destructive',
		description:
			'Resend post call webhooks for specified calls. Sends the post-call webhook for the given calls again, to the URL each call has.',
	},
	'prompts.create': {
		riskLevel: 'write',
		description: 'Create and store a prompt for future use.',
	},
	'prompts.get': {
		riskLevel: 'read',
		description: 'Retrieves data for a specific prompt_id.',
	},
	'prompts.list': {
		riskLevel: 'read',
		description: 'Retrieves all your saved prompts.',
	},
	'simulationSets.create': {
		riskLevel: 'write',
		description:
			'Create a simulation set that runs each scenario multiple times to detect flaky behavior. Returns immediately while simulations execute asynchronously.',
	},
	'simulationSets.get': {
		riskLevel: 'read',
		description:
			'Retrieve a simulation set with its statistics including pass rates, flakiness detection, and score distributions.',
	},
	'sip.attach': {
		riskLevel: 'destructive',
		description:
			'Attach SIP configuration to one or more phone numbers for inbound and/or outbound routing. Marked destructive: live calls on the number go through this SIP trunk, with its auth and headers.',
	},
	'sip.detach': {
		riskLevel: 'destructive',
		description:
			'Remove SIP configuration from a phone number for specified directions. Marked destructive: live calls on the number stop going through the SIP trunk.',
	},
	'sip.discover': {
		riskLevel: 'read',
		description:
			'Auto-discover optimal SIP connection settings by probing your endpoint with DNS resolution and SIP OPTIONS.',
	},
	'sip.generatePassword': {
		riskLevel: 'destructive',
		description:
			"Generate a strong, PBX-safe SIP password for register-based authentication, at a configurable length. Generates a cryptographically-random password suitable for a trunk's `register_auth.password`. The character set is unambiguous (no `0`/`O`/`1`/`l`/`I`) and avoids characters that need escaping in PBX configs or SIP URIs, so it pastes safely into Asterisk / FreeSWITCH / 3CX. The result always satisfies the 8–256 length bounds the attach (https://docs.bland.ai/api-v1/post/sip-attach) schema enforces. Marked destructive: it returns a new SIP password.",
	},
	'sip.getConfig': {
		riskLevel: 'destructive',
		description:
			"Retrieve the current SIP configuration for a phone number. Marked destructive (X6): the trunk's custom SIP `headers` are returned as set, and can carry a token.",
	},
	'sip.getDiscoveryStatus': {
		riskLevel: 'read',
		description:
			'Poll the status and results of a SIP endpoint discovery session.',
	},
	'sip.getOutboundSetup': {
		riskLevel: 'read',
		description:
			"Get Bland's SIP server details and PBX configuration instructions for outbound call routing.",
	},
	'sip.getTestCallStatus': {
		riskLevel: 'read',
		description: 'Poll the status and trace of a SIP test call.',
	},
	'sip.getTrunkHealth': {
		riskLevel: 'read',
		description:
			'Get the health status of a SIP trunk by probing the endpoint with SIP OPTIONS.',
	},
	'sip.listCalls': {
		riskLevel: 'read',
		description:
			'Retrieve SIP call logs for a phone number with cursor-based pagination.',
	},
	'sip.listFirewallIps': {
		riskLevel: 'read',
		description:
			"Get Bland's static SIP signaling and media IP addresses and ports for your region. Use these to configure your firewall and SBC.",
	},
	'sip.listNumbers': {
		riskLevel: 'read',
		description:
			'List all phone numbers with SIP configurations for your organization.',
	},
	'sip.parseDestination': {
		riskLevel: 'read',
		description:
			'Parse and validate a raw SIP destination string into its host, port, user, and transport before attaching it to a trunk.',
	},
	'sip.sendTestCall': {
		riskLevel: 'destructive',
		description:
			'Place a live test call to your SIP endpoint to verify connectivity. Rate limited to 10 calls per 15 minutes.',
	},
	'sip.updateConfig': {
		riskLevel: 'write',
		description:
			'Update advanced SIP configuration including failover, codecs, and alerts.',
	},
	'sip.updateDirection': {
		riskLevel: 'write',
		description: 'Update an existing SIP routing direction for a phone number.',
	},
	'sms.analyze': {
		riskLevel: 'destructive',
		description:
			'Answer questions and extract information from an SMS conversation.',
	},
	'sms.clearConversation': {
		riskLevel: 'destructive',
		description:
			"Hides all messages in an SMS conversation from the AI's future responses (without permanently deleting them). For development/debugging. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.",
	},
	'sms.getA2pStatus': {
		riskLevel: 'read',
		description:
			'Check the status of an A2P registration. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'sms.listMessages': {
		riskLevel: 'read',
		description:
			'Get the list of SMS messages for a given conversation. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'sms.listNumbers': {
		riskLevel: 'read',
		description:
			'Retrieve all phone numbers configured for SMS, along with their configuration and conversation counts. Pass `?channel=whatsapp` or `?channel=imessage` to return WhatsApp or iMessage configurations instead of SMS. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'sms.registerA2p': {
		riskLevel: 'destructive',
		description:
			"Learn how to register your A2P brand using our API. This guide covers all you need to know about making a POST request, including required parameters, error handling, and response expectations. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. # Registering an A2P Brand via API. This documentation provides detailed information on how to register an Application-to-Person (A2P) brand by making a POST request to our API. The process involves submitting your brand's details for registration and verification purposes.",
	},
	'sms.send': {
		riskLevel: 'destructive',
		description:
			'Send an SMS message from an agent to a user. This creates or resumes a conversation and triggers processing workflows. SMS is available on Enterprise plans and on the Agent Phone Plan (https://docs.bland.ai/platform/agent-phone-plan). WhatsApp and iMessage are Enterprise only. Contact your Bland representative for Enterprise access. Sends a real text message from one of your Bland numbers. Send `idempotency_key` (the `idempotency-key` header) to make a retry safe. One attempt only.',
	},
	'sms.sendBatch': {
		riskLevel: 'destructive',
		description:
			"Send SMS messages to a large list of recipients from a pre-uploaded CSV file. Processing is handled asynchronously via a background workflow. Enterprise Feature - SMS batch sending is only available on Enterprise plans. Contact your Bland representative for access. Each conversation runs whatever `agent_number` is assigned to. A batch takes no pathway, persona, or agent of its own, and migration splits don't apply to it. To send a batch from a V2 agent, attach `agent_number` to the agent with Attach Numbers to Agent (https://docs.bland.ai/api-v2/post/agents-id-inbound-attach). If that agent's Messages channel is turned off, for the agent or for this number, the request fails with `403` and error code `CHANNEL_DISABLED`. Sends a real text message to every recipient.",
	},
	'sms.updateConfig': {
		riskLevel: 'destructive',
		description:
			"Update the SMS configuration for a phone number owned by the authenticated user. Updating a number's messaging settings requires an Enterprise plan or an Agent Phone Plan. This endpoint doesn't attach a number to a V2 agent. It has no `agent_id` parameter and drops one without an error. To run an agent on the number, use Attach Numbers to Agent (https://docs.bland.ai/api-v2/post/agents-id-inbound-attach). On a number attached to an agent or a persona, replies don't use `objective`, `tools`, `temperature`, `pathway_id`, `pathway_version`, or `start_node_id`. `webhook`, the timeout fields, and `summary_prompt` still apply. `disposition_ids` and `citation_schema_ids` don't run on a conversation that runs an agent. The agent's Dispositions (https://docs.bland.ai/agents/dispositions) run instead. Marked destructive (X63): `webhook` receives every agent reply on the number with the chat history.",
	},
	'sms.updateNumber': {
		riskLevel: 'write',
		description:
			"Update your SMS agent's configuration. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.",
	},
	'sms.updateWebhook': {
		riskLevel: 'destructive',
		description:
			'Update the webhook for a given phone number. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access. Marked destructive (X63): the URL receives every SMS event on the number (incoming messages, agent replies, status changes).',
	},
	'smsConversations.create': {
		riskLevel: 'write',
		description:
			'Create an SMS conversation with specific pathway state without triggering immediate message sending. Creates the conversation without sending a message.',
	},
	'smsConversations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific conversation and all of its associated messages. This action is permanent. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'smsConversations.deleteMessages': {
		riskLevel: 'destructive',
		description:
			'Delete SMS conversations by their IDs. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'smsConversations.end': {
		riskLevel: 'destructive',
		description:
			'Close a conversation for good, typically when a human rep is done with it. Enterprise Feature - SMS is only available on Enterprise plans. Ends the conversation without handing it back to the agent. Use it when a human rep has finished a thread they took over (https://docs.bland.ai/api-v1/post/sms-conversations-handoff) and the agent should not resume, or whenever your platform wants to close an active thread cleanly. It also works on threads that were never handed off.',
	},
	'smsConversations.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single SMS conversation and its messages by its ID. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'smsConversations.getWebhook': {
		riskLevel: 'read',
		description:
			'Retrieve the webhook delivery log for an SMS conversation, including the payload, URL, response codes, and timing. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'smsConversations.handOff': {
		riskLevel: 'destructive',
		description:
			'Pause the agent on a conversation so a human can take over the thread. Enterprise Feature - SMS is only available on Enterprise plans. Hands a live messaging thread to a human. After this call:. - The agent stops replying on this conversation. Inbound messages are still stored, and each one still fires the message webhook (https://docs.bland.ai/tutorials/post-call-webhooks#sms-webhooks) with `sender: "USER"`, so your system sees every reply in real time. - The inactivity timeout is suspended. - Your human replies on the same thread, from the same number, with Send Message on Conversation (https://docs.bland.ai/api-v1/post/sms-conversations-messages). - A `status: "human_handoff"` webhook fires once at the transition. Marked destructive (X63): the agent stops answering, and `webhook` replaces where the conversation\'s messages go.',
	},
	'smsConversations.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of SMS conversations for the authenticated user, with filtering, sorting, and metadata. Enterprise Feature - SMS is only available on Enterprise plans. Contact your Bland representative for access.',
	},
	'smsConversations.resume': {
		riskLevel: 'destructive',
		description:
			'Hand a conversation back to the agent after a human handoff. Enterprise Feature - SMS is only available on Enterprise plans. Clears the human handoff so the agent replies again on the next inbound message. Optionally moves the pathway to a specific node first, and optionally sends a message or generates one right away. A `status: "human_handoff_ended"` webhook fires. If the pathway is still sitting on the Transfer to Human node, pass `node_id` so the agent continues somewhere useful. Otherwise the next inbound message re-enters that node and hands the thread off again. Hands the conversation back to the agent, which then answers incoming texts again.',
	},
	'smsConversations.sendMessage': {
		riskLevel: 'destructive',
		description:
			'Send a message on an existing conversation from the agent number, as a human rep or as the agent. Enterprise Feature - SMS is only available on Enterprise plans. Sends a fixed message on a specific conversation. The message goes out from the conversation\'s agent number to the user\'s number, is stored on the thread, and fires the message webhook with `sender` set to `"HUMAN"` (default) or `"AGENT"`. Unlike Send SMS (https://docs.bland.ai/api-v1/post/sms-send), this is keyed on the conversation ID rather than the number pair, so it always lands on this thread, including while the conversation is handed off to a human. Sends a real text message in the conversation. Send `idempotency_key` (the `idempotency-key` header) to make a retry safe. One attempt only.',
	},
	'smsConversations.update': {
		riskLevel: 'write',
		description:
			'Updates properties of an existing SMS conversation. Enterprise Feature - This endpoint is available for enterprise customers only.',
	},
	'testAnalytics.get': {
		riskLevel: 'read',
		description:
			'Get basic testing analytics for a pathway over a time window.',
	},
	'testAnalytics.getEnhanced': {
		riskLevel: 'read',
		description:
			'Get enhanced testing analytics including node failure heatmap, weakest link, trend analysis, and Sankey flow data.',
	},
	'testRuns.analyze': {
		riskLevel: 'destructive',
		description:
			'Run AI-powered analysis on a failed test run to get root cause and fix suggestions.',
	},
	'testRuns.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed results for a specific test run including chat history, assertion results, and scores.',
	},
	'testRuns.list': {
		riskLevel: 'read',
		description: 'List test runs with optional filtering and pagination.',
	},
	'testScenarios.create': {
		riskLevel: 'write',
		description:
			'Create a new test scenario with assertions for a pathway or persona.',
	},
	'testScenarios.delete': {
		riskLevel: 'destructive',
		description: 'Delete a test scenario and all related data.',
	},
	'testScenarios.generateFromCall': {
		riskLevel: 'destructive',
		description:
			'Generate a test scenario from a historical call transcript using AI analysis.',
	},
	'testScenarios.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific test scenario with its assertions.',
	},
	'testScenarios.getBatch': {
		riskLevel: 'read',
		description: 'Retrieve a test batch and all its runs.',
	},
	'testScenarios.list': {
		riskLevel: 'read',
		description: 'List all test scenarios for your organization.',
	},
	'testScenarios.run': {
		riskLevel: 'destructive',
		description:
			'Execute a single test scenario. Returns immediately with a run ID while the test executes asynchronously.',
	},
	'testScenarios.runBatch': {
		riskLevel: 'destructive',
		description:
			'Execute multiple test scenarios as a batch. Returns immediately with a batch ID while tests execute asynchronously.',
	},
	'testScenarios.update': {
		riskLevel: 'write',
		description:
			'Update an existing test scenario. If assertions are provided, they replace all existing assertions.',
	},
	'testTemplates.clone': {
		riskLevel: 'write',
		description:
			'Clone a template to create a new scenario bound to your pathway or persona.',
	},
	'testTemplates.list': {
		riskLevel: 'read',
		description:
			'List out-of-box test scenario templates. Templates are automatically seeded on first access.',
	},
	'tools.create': {
		riskLevel: 'destructive',
		description:
			'Create a new tool. Tools connect to built-in integrations (e.g. Slack, OpenAPI) and are invoked automatically by your agent during calls and SMS conversations. Marked destructive (X50): `public` makes the tool visible to everyone.',
	},
	'tools.getLogStats': {
		riskLevel: 'read',
		description:
			'Retrieve aggregated execution statistics for your tools, grouped and filtered by integration, status, date, and more. Maximum date range is 90 days.',
	},
	'tools.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of your tools. Returns tools that are not tied to a specific resource connection.',
	},
	'tools.listLogs': {
		riskLevel: 'read',
		description:
			'Retrieve per-execution logs for your tools with optional filtering and pagination.',
	},
	'tools.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing tool. All fields are optional. Only the fields you provide will be updated. Marked destructive (X50): `public` makes the tool visible to everyone.',
	},
	'tornado.cancel': {
		riskLevel: 'write',
		description: 'Cancel a running tornado session.',
	},
	'tornado.getActive': {
		riskLevel: 'read',
		description: 'Get the currently active tornado session for a pathway.',
	},
	'tornado.getStatus': {
		riskLevel: 'read',
		description:
			'Get detailed progress for a tornado session including iteration data and fix plans.',
	},
	'tornado.start': {
		riskLevel: 'destructive',
		description:
			'Start an iterative fix loop that runs tests, analyzes failures, applies fixes, and retests until all scenarios pass. Returns immediately while the loop executes asynchronously.',
	},
	'translationSessions.create': {
		riskLevel: 'destructive',
		description:
			'Create a real-time translation session and receive a WebSocket URL for streaming audio. Creates a translation session and returns a single-use WebSocket URL. Stream audio in your source language and receive translated speech back in real time — along with transcript events for every translated utterance. See the Live Translation API tutorial (https://docs.bland.ai/tutorials/translation) for the full streaming protocol, audio formats, and integration walkthrough. Billed per connected minute; returns a WebSocket URL with its token.',
	},
	'translationSessions.end': {
		riskLevel: 'destructive',
		description:
			"Terminate a translation session from the server side. Ends a translation session. If the WebSocket is connected, it receives a final `session_ended` control message and is closed. Pending sessions (created but never connected) are also cleaned up — useful for releasing a concurrency slot you no longer need. Terminating an already-ended session is a no-op and returns the session's final state.",
	},
	'translationSessions.get': {
		riskLevel: 'read',
		description:
			'Retrieve the status, duration, and billing details of a translation session. Returns the current state of a translation session — useful for checking whether a session connected, how long it ran, and how many minutes were billed.',
	},
	'triage.createCategory': {
		riskLevel: 'write',
		description: 'Create a custom issue category.',
	},
	'triage.listAgents': {
		riskLevel: 'read',
		description: 'List triage agent profiles.',
	},
	'triage.listCategories': {
		riskLevel: 'read',
		description: 'List issue categories.',
	},
	'triage.listFlagTypes': {
		riskLevel: 'read',
		description: 'List reusable flag types in your org.',
	},
	'triageIssues.addComment': {
		riskLevel: 'write',
		description:
			'Comment on an issue. Mention @norm to dispatch a Norm investigation.',
	},
	'triageIssues.addFlag': {
		riskLevel: 'write',
		description: 'Flag a moment on an attached call.',
	},
	'triageIssues.addRelation': {
		riskLevel: 'write',
		description: 'Link an issue to another issue.',
	},
	'triageIssues.attachCall': {
		riskLevel: 'write',
		description: 'Attach a call to an issue.',
	},
	'triageIssues.attachResource': {
		riskLevel: 'write',
		description: 'Attach a call, SMS conversation, or file to an issue.',
	},
	'triageIssues.create': {
		riskLevel: 'write',
		description: 'Create a triage issue.',
	},
	'triageIssues.createAgentSession': {
		riskLevel: 'destructive',
		description: 'Create a Norm agent session on an issue.',
	},
	'triageIssues.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a triage issue.',
	},
	'triageIssues.detachCall': {
		riskLevel: 'destructive',
		description: 'Detach a call from an issue.',
	},
	'triageIssues.get': {
		riskLevel: 'read',
		description: 'Get a triage issue by ID.',
	},
	'triageIssues.getAffected': {
		riskLevel: 'read',
		description: 'Calls, pathways, and personas affected by an issue.',
	},
	'triageIssues.list': {
		riskLevel: 'read',
		description: 'List triage issues with filters and keyset pagination.',
	},
	'triageIssues.listActivity': {
		riskLevel: 'read',
		description: 'Activity feed for an issue.',
	},
	'triageIssues.listFlags': {
		riskLevel: 'read',
		description: 'List flags on an issue.',
	},
	'triageIssues.listRelations': {
		riskLevel: 'read',
		description: 'List relations on an issue.',
	},
	'triageIssues.listResources': {
		riskLevel: 'read',
		description: 'List resources attached to an issue.',
	},
	'triageIssues.markViewed': {
		riskLevel: 'write',
		description: 'Mark an issue as viewed by the calling user.',
	},
	'triageIssues.promptAgentSession': {
		riskLevel: 'destructive',
		description: 'Send a prompt to Norm. Returns 202 with a run ID.',
	},
	'triageIssues.removeFlag': {
		riskLevel: 'destructive',
		description: 'Remove a flag from an issue.',
	},
	'triageIssues.removeRelation': {
		riskLevel: 'destructive',
		description:
			'Remove a link between two triage issues (the relation, by its id). The issues themselves stay.',
	},
	'triageIssues.removeResource': {
		riskLevel: 'destructive',
		description: 'Detach a resource from an issue.',
	},
	'triageIssues.update': {
		riskLevel: 'write',
		description: 'Update a triage issue. All fields optional.',
	},
	'tts.createSpeech': {
		riskLevel: 'destructive',
		description:
			'Use Bland voices through the OpenAI text-to-speech request and error shapes. OpenAI-compatible speech endpoint; returns audio, billed per character.',
	},
	'tts.createStreamInputToken': {
		riskLevel: 'destructive',
		description:
			'Mint a short-lived JWT for browser clients connecting to the streaming WebSocket.',
	},
	'tts.getGeneration': {
		riskLevel: 'read',
		description: 'Retrieve a single stored text-to-speech generation.',
	},
	'tts.listGenerations': {
		riskLevel: 'read',
		description: 'List your stored text-to-speech generations.',
	},
	'tts.synthesize': {
		riskLevel: 'destructive',
		description:
			'Generate speech from a complete input string over HTTP. Returns WAV audio (or raw frames with `output: raw`), billed per character.',
	},
	'twilioAccounts.create': {
		riskLevel: 'destructive',
		description:
			'Integrate your own Twilio account with Bland. See Custom Twilio Integration for more information.',
	},
	'twilioAccounts.delete': {
		riskLevel: 'destructive',
		description:
			'Disable an encrypted key for a Twilio account integration. See Custom Twilio Integration for more information.',
	},
	'vectorStores.create': {
		riskLevel: 'write',
		description:
			"Create a new knowledge base item. Usage: Pass the `vector_id` into your agent's `tools` to enable the agent to use the vector store.",
	},
	'vectorStores.delete': {
		riskLevel: 'destructive',
		description: 'Remove a knowledge base item from your account.',
	},
	'vectorStores.get': {
		riskLevel: 'read',
		description: 'View the details for a specific knowledge base item.',
	},
	'vectorStores.list': {
		riskLevel: 'read',
		description: 'List all knowledge base items in your account.',
	},
	'vectorStores.update': {
		riskLevel: 'write',
		description:
			"Update a knowledge base item. Usage: Pass the `vector_id` into your agent's `tools` to enable the agent to use the knowledge base item.",
	},
	'vectorStores.uploadMedia': {
		riskLevel: 'write',
		description:
			'Upload a media file as a new knowledge base item. Upload media files along with optional metadata like name and description.',
	},
	'vectorStores.uploadText': {
		riskLevel: 'write',
		description:
			'Upload a text file as a new knowledge base item. Upload text files along with optional metadata like name and description.',
	},
	'voices.addFromLibrary': {
		riskLevel: 'write',
		description:
			'Add a shared library voice to your org so it can be used in your calls and TTS.',
	},
	'voices.addSample': {
		riskLevel: 'destructive',
		description:
			"Append training samples to an existing voice clone you own. Marked destructive (X70): uploads a recording of a person's voice.",
	},
	'voices.checkNameAvailability': {
		riskLevel: 'read',
		description: 'Check whether a voice name is available before cloning.',
	},
	'voices.clone': {
		riskLevel: 'destructive',
		description:
			"Create a custom voice clone from audio samples. Marked destructive (X70): uploads recordings of a person's voice and makes a voice from them.",
	},
	'voices.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a voice you own.',
	},
	'voices.deleteSamples': {
		riskLevel: 'destructive',
		description:
			'Remove one or more training samples from a voice clone you own.',
	},
	'voices.get': {
		riskLevel: 'read',
		description: 'Get details on a single voice.',
	},
	'voices.getSample': {
		riskLevel: 'read',
		description: 'Download a single training sample as audio or JSON metadata.',
	},
	'voices.getSettings': {
		riskLevel: 'read',
		description:
			'Get the current consistency/expressiveness defaults on a voice you own.',
	},
	'voices.list': {
		riskLevel: 'read',
		description: 'List all voices available to your account.',
	},
	'voices.listSamples': {
		riskLevel: 'read',
		description: 'List the training samples attached to a voice clone you own.',
	},
	'voices.listShared': {
		riskLevel: 'read',
		description: 'Browse the public Bland voice library.',
	},
	'voices.rate': {
		riskLevel: 'write',
		description: 'Give a public library voice a 1-5 star rating.',
	},
	'voices.rename': {
		riskLevel: 'write',
		description: 'Change the display name of a cloned voice you own.',
	},
	'voices.updateConfig': {
		riskLevel: 'write',
		description: 'Update default synthesis settings on a voice you own.',
	},
	'voices.updateSamples': {
		riskLevel: 'write',
		description:
			'Update the transcription text on one or more training samples.',
	},
	'voices.updateSettings': {
		riskLevel: 'write',
		description:
			'Update the consistency/expressiveness defaults on a voice you own.',
	},
	'webAgents.authorize': {
		riskLevel: 'destructive',
		description:
			'Create a single-use session token for a client to talk with your web agent.',
	},
	'webAgents.create': {
		riskLevel: 'destructive',
		description:
			'Configure all of the settings for a new web agent. Marked destructive (X63): `webhook` receives the data of every web call the agent takes.',
	},
	'webAgents.delete': {
		riskLevel: 'destructive',
		description: 'Delete a web agent (v1). Web calls that use it stop working.',
	},
	'webAgents.list': {
		riskLevel: 'read',
		description:
			"Retrieves each web agent you've created, along with their settings.",
	},
	'webAgents.update': {
		riskLevel: 'destructive',
		description:
			"Update your web agent's settings, prompt and other details. Marked destructive (X63): `webhook` receives the data of every web call the agent takes.",
	},
	'widgetComponents.create': {
		riskLevel: 'write',
		description: 'Create a new custom component.',
	},
	'widgetComponents.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a specific custom component by ID.',
	},
	'widgetComponents.list': {
		riskLevel: 'read',
		description: 'Retrieves a specific custom component by ID.',
	},
	'widgetComponents.update': {
		riskLevel: 'write',
		description: 'Retrieves a specific custom component by ID.',
	},
	'widgets.create': {
		riskLevel: 'destructive',
		description:
			"Creates a new widget. Marked destructive (X63): `webhook_url` receives the widget's conversations.",
	},
	'widgets.get': {
		riskLevel: 'read',
		description: 'Retrieves a specific widget by ID.',
	},
	'widgets.list': {
		riskLevel: 'read',
		description: 'Retrieves all widgets associated with your account.',
	},
	'widgets.listThreads': {
		riskLevel: 'read',
		description:
			'Retrieves all conversation threads for a specific widget. Returns threads ordered by creation date (newest first) with associated messages ordered chronologically.',
	},
	'widgets.sendLiveAgentMessage': {
		riskLevel: 'destructive',
		description:
			'Send a message from a live agent to the user, or end the conversation. Use this endpoint to send messages from your live agent platform back to the user in the widget. This is the counterpart to the webhooks Bland sends to your system during a live agent escalation (https://docs.bland.ai/tutorials/chat-widget#escalate-to-live-agents).',
	},
	'widgets.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing widget. All fields in the request body are optional. Marked destructive (X63): `webhook_url` receives the widget's conversations.",
	},
	'workbenchSetups.create': {
		riskLevel: 'write',
		description: 'Create a new workbench setup with an empty draft version.',
	},
	'workbenchSetups.createVersion': {
		riskLevel: 'write',
		description: 'Fork a new editable draft version of a workbench setup.',
	},
	'workbenchSetups.delete': {
		riskLevel: 'destructive',
		description: 'Soft-delete a workbench setup.',
	},
	'workbenchSetups.get': {
		riskLevel: 'read',
		description: 'Fetch one workbench setup and its current draft version.',
	},
	'workbenchSetups.getVersion': {
		riskLevel: 'read',
		description: 'Fetch one version of a workbench setup.',
	},
	'workbenchSetups.list': {
		riskLevel: 'read',
		description: 'List the workbench setups in your organization.',
	},
	'workbenchSetups.listVersions': {
		riskLevel: 'read',
		description: 'List all versions of a workbench setup.',
	},
	'workbenchSetups.publish': {
		riskLevel: 'write',
		description:
			"Publish the setup's current draft as a new active version. A setup must have at least one attached agent before it can be published. Each attached agent must also have at least one target level key assigned.",
	},
	'workbenchSetups.update': {
		riskLevel: 'write',
		description:
			"Update a workbench setup's metadata or repoint its active version. This endpoint updates setup-level fields only. To edit attached agents, the pass threshold, or run mode, update the setup's draft version using the Update Workbench Setup Version endpoint.",
	},
	'workbenchSetups.updateVersion': {
		riskLevel: 'write',
		description:
			"Edit a draft version's attached agents, threshold, run mode, or default calls. Only versions in the `editable` state can be updated. To make changes to a published (`archived`) version, fork a new draft from it first using the Create Workbench Setup Version endpoint.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof blandaiEndpointsNested>;
