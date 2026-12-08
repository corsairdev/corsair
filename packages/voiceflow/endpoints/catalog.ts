// Generated with endpoints/operation-types.ts from Voiceflow's OpenAPI spec:
// one entry per operation in voiceflow-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { voiceflowSchemaEntry } from './openapi-schema';
import { createVoiceflowOperation as op } from './operations';

export const voiceflowEndpointsNested = {
	agent: {
		addToolMessage: op('agent.addToolMessage'),
		deleteToolMessage: op('agent.deleteToolMessage'),
		get: op('agent.get'),
		getInitializationWorkflow: op('agent.getInitializationWorkflow'),
		getInstructions: op('agent.getInstructions'),
		getPrompt: op('agent.getPrompt'),
		searchInstructions: op('agent.searchInstructions'),
		searchPrompt: op('agent.searchPrompt'),
		searchVoices: op('agent.searchVoices'),
		setInitializationWorkflow: op('agent.setInitializationWorkflow'),
		update: op('agent.update'),
		updateInstructions: op('agent.updateInstructions'),
		updatePrompt: op('agent.updatePrompt'),
		updatePronunciation: op('agent.updatePronunciation'),
		updateToolMessage: op('agent.updateToolMessage'),
		updateVoices: op('agent.updateVoices'),
	},
	analytics: {
		queryApiToolUsage: op('analytics.queryApiToolUsage'),
		queryCallCount: op('analytics.queryCallCount'),
		queryCallDuration: op('analytics.queryCallDuration'),
		queryDailyTokenUsage: op('analytics.queryDailyTokenUsage'),
		queryFunctionUsage: op('analytics.queryFunctionUsage'),
		queryHourlyTokenUsageByOrganization: op(
			'analytics.queryHourlyTokenUsageByOrganization',
		),
		queryHourlyTokenUsageByProject: op(
			'analytics.queryHourlyTokenUsageByProject',
		),
		queryIntegrationUsage: op('analytics.queryIntegrationUsage'),
		queryIntentUsage: op('analytics.queryIntentUsage'),
		queryInteractionCountByWorkspace: op(
			'analytics.queryInteractionCountByWorkspace',
		),
		queryInteractionsByProject: op('analytics.queryInteractionsByProject'),
		queryKnowledgeBaseDocumentUsage: op(
			'analytics.queryKnowledgeBaseDocumentUsage',
		),
		queryMcpToolUsage: op('analytics.queryMcpToolUsage'),
		queryObjectiveMetrics: op('analytics.queryObjectiveMetrics'),
		queryPlaybookUsage: op('analytics.queryPlaybookUsage'),
		queryPromptUsage: op('analytics.queryPromptUsage'),
		queryTokenUsageByCategory: op('analytics.queryTokenUsageByCategory'),
		queryTokenUsageByEntity: op('analytics.queryTokenUsageByEntity'),
		queryTokenUsageByOrganization: op(
			'analytics.queryTokenUsageByOrganization',
		),
		queryTokenUsageByProject: op('analytics.queryTokenUsageByProject'),
		queryTokenUsageByWorkspace: op('analytics.queryTokenUsageByWorkspace'),
		queryTranscriptCost: op('analytics.queryTranscriptCost'),
		queryTranscriptCountByProject: op(
			'analytics.queryTranscriptCountByProject',
		),
		queryTranscriptCountByWorkspace: op(
			'analytics.queryTranscriptCountByWorkspace',
		),
		queryUniqueUserCount: op('analytics.queryUniqueUserCount'),
		queryWorkflowUsage: op('analytics.queryWorkflowUsage'),
	},
	apiToolVariables: {
		create: op('apiToolVariables.create'),
		createMany: op('apiToolVariables.createMany'),
		delete: op('apiToolVariables.delete'),
		get: op('apiToolVariables.get'),
		list: op('apiToolVariables.list'),
		update: op('apiToolVariables.update'),
	},
	apiTools: {
		create: op('apiTools.create'),
		createMany: op('apiTools.createMany'),
		delete: op('apiTools.delete'),
		execute: op('apiTools.execute'),
		get: op('apiTools.get'),
		getSchema: op('apiTools.getSchema'),
		list: op('apiTools.list'),
		update: op('apiTools.update'),
	},
	conversationState: {
		delete: op('conversationState.delete'),
		get: op('conversationState.get'),
		update: op('conversationState.update'),
		updateVariables: op('conversationState.updateVariables'),
	},
	conversations: {
		runScript: op('conversations.runScript'),
		send: op('conversations.send'),
	},
	documentFolders: {
		create: op('documentFolders.create'),
		delete: op('documentFolders.delete'),
		list: op('documentFolders.list'),
		update: op('documentFolders.update'),
	},
	documents: {
		createManagedSitemap: op('documents.createManagedSitemap'),
		createSitemap: op('documents.createSitemap'),
		createTable: op('documents.createTable'),
		createText: op('documents.createText'),
		createUrl: op('documents.createUrl'),
		delete: op('documents.delete'),
		get: op('documents.get'),
		list: op('documents.list'),
		listChanges: op('documents.listChanges'),
		previewSitemap: op('documents.previewSitemap'),
		update: op('documents.update'),
		updateManagedSitemap: op('documents.updateManagedSitemap'),
	},
	environments: {
		auditWiring: op('environments.auditWiring'),
		clone: op('environments.clone'),
		compile: op('environments.compile'),
		delete: op('environments.delete'),
		diff: op('environments.diff'),
		export: op('environments.export'),
		get: op('environments.get'),
		list: op('environments.list'),
		merge: op('environments.merge'),
		publish: op('environments.publish'),
		searchText: op('environments.searchText'),
		update: op('environments.update'),
		updateTrafficSplit: op('environments.updateTrafficSplit'),
	},
	evaluations: {
		create: op('evaluations.create'),
		delete: op('evaluations.delete'),
		get: op('evaluations.get'),
		list: op('evaluations.list'),
		queueRuns: op('evaluations.queueRuns'),
		run: op('evaluations.run'),
		update: op('evaluations.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	functionPaths: {
		create: op('functionPaths.create'),
		createMany: op('functionPaths.createMany'),
		delete: op('functionPaths.delete'),
		get: op('functionPaths.get'),
		list: op('functionPaths.list'),
		update: op('functionPaths.update'),
	},
	functionVariables: {
		create: op('functionVariables.create'),
		createMany: op('functionVariables.createMany'),
		delete: op('functionVariables.delete'),
		get: op('functionVariables.get'),
		list: op('functionVariables.list'),
		update: op('functionVariables.update'),
	},
	functions: {
		check: op('functions.check'),
		create: op('functions.create'),
		createMany: op('functions.createMany'),
		delete: op('functions.delete'),
		execute: op('functions.execute'),
		get: op('functions.get'),
		getSchema: op('functions.getSchema'),
		list: op('functions.list'),
		update: op('functions.update'),
	},
	integrations: {
		addTool: op('integrations.addTool'),
		connect: op('integrations.connect'),
		disconnect: op('integrations.disconnect'),
		execute: op('integrations.execute'),
		getSchema: op('integrations.getSchema'),
		list: op('integrations.list'),
	},
	knowledgeBase: {
		query: op('knowledgeBase.query'),
	},
	mcpServers: {
		create: op('mcpServers.create'),
		delete: op('mcpServers.delete'),
		get: op('mcpServers.get'),
		list: op('mcpServers.list'),
		sync: op('mcpServers.sync'),
		update: op('mcpServers.update'),
	},
	mcpTools: {
		execute: op('mcpTools.execute'),
		get: op('mcpTools.get'),
		getSchema: op('mcpTools.getSchema'),
		list: op('mcpTools.list'),
	},
	messages: {
		addVariant: op('messages.addVariant'),
		create: op('messages.create'),
		createMany: op('messages.createMany'),
		delete: op('messages.delete'),
		deleteVariant: op('messages.deleteVariant'),
		get: op('messages.get'),
		getMany: op('messages.getMany'),
		update: op('messages.update'),
		updateVariant: op('messages.updateVariant'),
	},
	personas: {
		create: op('personas.create'),
		delete: op('personas.delete'),
		get: op('personas.get'),
		list: op('personas.list'),
		update: op('personas.update'),
	},
	phoneNumbers: {
		assign: op('phoneNumbers.assign'),
		create: op('phoneNumbers.create'),
		delete: op('phoneNumbers.delete'),
		get: op('phoneNumbers.get'),
		list: op('phoneNumbers.list'),
		unassign: op('phoneNumbers.unassign'),
		update: op('phoneNumbers.update'),
	},
	playbookPaths: {
		create: op('playbookPaths.create'),
		delete: op('playbookPaths.delete'),
		list: op('playbookPaths.list'),
		update: op('playbookPaths.update'),
	},
	playbooks: {
		addToolMessage: op('playbooks.addToolMessage'),
		create: op('playbooks.create'),
		createMany: op('playbooks.createMany'),
		delete: op('playbooks.delete'),
		deleteToolMessage: op('playbooks.deleteToolMessage'),
		duplicate: op('playbooks.duplicate'),
		get: op('playbooks.get'),
		getInstructions: op('playbooks.getInstructions'),
		list: op('playbooks.list'),
		searchInstructions: op('playbooks.searchInstructions'),
		update: op('playbooks.update'),
		updateInstructions: op('playbooks.updateInstructions'),
		updateToolMessage: op('playbooks.updateToolMessage'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	prompts: {
		create: op('prompts.create'),
		delete: op('prompts.delete'),
		get: op('prompts.get'),
		getMany: op('prompts.getMany'),
		update: op('prompts.update'),
		updateSettings: op('prompts.updateSettings'),
	},
	secrets: {
		create: op('secrets.create'),
		delete: op('secrets.delete'),
		list: op('secrets.list'),
		listOverrides: op('secrets.listOverrides'),
		setValue: op('secrets.setValue'),
	},
	testChecks: {
		create: op('testChecks.create'),
		createMany: op('testChecks.createMany'),
		delete: op('testChecks.delete'),
		get: op('testChecks.get'),
		list: op('testChecks.list'),
		update: op('testChecks.update'),
	},
	testRuns: {
		cancel: op('testRuns.cancel'),
		create: op('testRuns.create'),
		createMany: op('testRuns.createMany'),
		get: op('testRuns.get'),
		queryLogs: op('testRuns.queryLogs'),
		search: op('testRuns.search'),
		wait: op('testRuns.wait'),
	},
	testTurns: {
		create: op('testTurns.create'),
		createMany: op('testTurns.createMany'),
		delete: op('testTurns.delete'),
		get: op('testTurns.get'),
		list: op('testTurns.list'),
		update: op('testTurns.update'),
	},
	tests: {
		create: op('tests.create'),
		createMany: op('tests.createMany'),
		delete: op('tests.delete'),
		get: op('tests.get'),
		list: op('tests.list'),
		update: op('tests.update'),
	},
	tools: {
		create: op('tools.create'),
		createMany: op('tools.createMany'),
		delete: op('tools.delete'),
		get: op('tools.get'),
		list: op('tools.list'),
		move: op('tools.move'),
		update: op('tools.update'),
	},
	transcriptProperties: {
		create: op('transcriptProperties.create'),
		delete: op('transcriptProperties.delete'),
		get: op('transcriptProperties.get'),
		list: op('transcriptProperties.list'),
		setValue: op('transcriptProperties.setValue'),
		update: op('transcriptProperties.update'),
	},
	transcripts: {
		get: op('transcripts.get'),
		grep: op('transcripts.grep'),
		listFiles: op('transcripts.listFiles'),
		queryLogs: op('transcripts.queryLogs'),
		search: op('transcripts.search'),
	},
	variables: {
		create: op('variables.create'),
		createMany: op('variables.createMany'),
		delete: op('variables.delete'),
		get: op('variables.get'),
		list: op('variables.list'),
		update: op('variables.update'),
	},
	widget: {
		get: op('widget.get'),
		getSnippet: op('widget.getSnippet'),
		update: op('widget.update'),
	},
	workflows: {
		addActions: op('workflows.addActions'),
		addBlocks: op('workflows.addBlocks'),
		addBranch: op('workflows.addBranch'),
		arrangeBlocks: op('workflows.arrangeBlocks'),
		create: op('workflows.create'),
		createBlock: op('workflows.createBlock'),
		delete: op('workflows.delete'),
		deleteBlock: op('workflows.deleteBlock'),
		deleteBranch: op('workflows.deleteBranch'),
		deleteStep: op('workflows.deleteStep'),
		duplicate: op('workflows.duplicate'),
		get: op('workflows.get'),
		getRaw: op('workflows.getRaw'),
		getStep: op('workflows.getStep'),
		insertStep: op('workflows.insertStep'),
		link: op('workflows.link'),
		linkMany: op('workflows.linkMany'),
		list: op('workflows.list'),
		reorderActions: op('workflows.reorderActions'),
		replaceAction: op('workflows.replaceAction'),
		splitBlock: op('workflows.splitBlock'),
		unlink: op('workflows.unlink'),
		update: op('workflows.update'),
		updateBlock: op('workflows.updateBlock'),
		updateBranch: op('workflows.updateBranch'),
		updateStep: op('workflows.updateStep'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const voiceflowEndpointSchemas = {
	'agent.addToolMessage': voiceflowSchemaEntry('agent.addToolMessage'),
	'agent.deleteToolMessage': voiceflowSchemaEntry('agent.deleteToolMessage'),
	'agent.get': voiceflowSchemaEntry('agent.get'),
	'agent.getInitializationWorkflow': voiceflowSchemaEntry(
		'agent.getInitializationWorkflow',
	),
	'agent.getInstructions': voiceflowSchemaEntry('agent.getInstructions'),
	'agent.getPrompt': voiceflowSchemaEntry('agent.getPrompt'),
	'agent.searchInstructions': voiceflowSchemaEntry('agent.searchInstructions'),
	'agent.searchPrompt': voiceflowSchemaEntry('agent.searchPrompt'),
	'agent.searchVoices': voiceflowSchemaEntry('agent.searchVoices'),
	'agent.setInitializationWorkflow': voiceflowSchemaEntry(
		'agent.setInitializationWorkflow',
	),
	'agent.update': voiceflowSchemaEntry('agent.update'),
	'agent.updateInstructions': voiceflowSchemaEntry('agent.updateInstructions'),
	'agent.updatePrompt': voiceflowSchemaEntry('agent.updatePrompt'),
	'agent.updatePronunciation': voiceflowSchemaEntry(
		'agent.updatePronunciation',
	),
	'agent.updateToolMessage': voiceflowSchemaEntry('agent.updateToolMessage'),
	'agent.updateVoices': voiceflowSchemaEntry('agent.updateVoices'),
	'analytics.queryApiToolUsage': voiceflowSchemaEntry(
		'analytics.queryApiToolUsage',
	),
	'analytics.queryCallCount': voiceflowSchemaEntry('analytics.queryCallCount'),
	'analytics.queryCallDuration': voiceflowSchemaEntry(
		'analytics.queryCallDuration',
	),
	'analytics.queryDailyTokenUsage': voiceflowSchemaEntry(
		'analytics.queryDailyTokenUsage',
	),
	'analytics.queryFunctionUsage': voiceflowSchemaEntry(
		'analytics.queryFunctionUsage',
	),
	'analytics.queryHourlyTokenUsageByOrganization': voiceflowSchemaEntry(
		'analytics.queryHourlyTokenUsageByOrganization',
	),
	'analytics.queryHourlyTokenUsageByProject': voiceflowSchemaEntry(
		'analytics.queryHourlyTokenUsageByProject',
	),
	'analytics.queryIntegrationUsage': voiceflowSchemaEntry(
		'analytics.queryIntegrationUsage',
	),
	'analytics.queryIntentUsage': voiceflowSchemaEntry(
		'analytics.queryIntentUsage',
	),
	'analytics.queryInteractionCountByWorkspace': voiceflowSchemaEntry(
		'analytics.queryInteractionCountByWorkspace',
	),
	'analytics.queryInteractionsByProject': voiceflowSchemaEntry(
		'analytics.queryInteractionsByProject',
	),
	'analytics.queryKnowledgeBaseDocumentUsage': voiceflowSchemaEntry(
		'analytics.queryKnowledgeBaseDocumentUsage',
	),
	'analytics.queryMcpToolUsage': voiceflowSchemaEntry(
		'analytics.queryMcpToolUsage',
	),
	'analytics.queryObjectiveMetrics': voiceflowSchemaEntry(
		'analytics.queryObjectiveMetrics',
	),
	'analytics.queryPlaybookUsage': voiceflowSchemaEntry(
		'analytics.queryPlaybookUsage',
	),
	'analytics.queryPromptUsage': voiceflowSchemaEntry(
		'analytics.queryPromptUsage',
	),
	'analytics.queryTokenUsageByCategory': voiceflowSchemaEntry(
		'analytics.queryTokenUsageByCategory',
	),
	'analytics.queryTokenUsageByEntity': voiceflowSchemaEntry(
		'analytics.queryTokenUsageByEntity',
	),
	'analytics.queryTokenUsageByOrganization': voiceflowSchemaEntry(
		'analytics.queryTokenUsageByOrganization',
	),
	'analytics.queryTokenUsageByProject': voiceflowSchemaEntry(
		'analytics.queryTokenUsageByProject',
	),
	'analytics.queryTokenUsageByWorkspace': voiceflowSchemaEntry(
		'analytics.queryTokenUsageByWorkspace',
	),
	'analytics.queryTranscriptCost': voiceflowSchemaEntry(
		'analytics.queryTranscriptCost',
	),
	'analytics.queryTranscriptCountByProject': voiceflowSchemaEntry(
		'analytics.queryTranscriptCountByProject',
	),
	'analytics.queryTranscriptCountByWorkspace': voiceflowSchemaEntry(
		'analytics.queryTranscriptCountByWorkspace',
	),
	'analytics.queryUniqueUserCount': voiceflowSchemaEntry(
		'analytics.queryUniqueUserCount',
	),
	'analytics.queryWorkflowUsage': voiceflowSchemaEntry(
		'analytics.queryWorkflowUsage',
	),
	'apiToolVariables.create': voiceflowSchemaEntry('apiToolVariables.create'),
	'apiToolVariables.createMany': voiceflowSchemaEntry(
		'apiToolVariables.createMany',
	),
	'apiToolVariables.delete': voiceflowSchemaEntry('apiToolVariables.delete'),
	'apiToolVariables.get': voiceflowSchemaEntry('apiToolVariables.get'),
	'apiToolVariables.list': voiceflowSchemaEntry('apiToolVariables.list'),
	'apiToolVariables.update': voiceflowSchemaEntry('apiToolVariables.update'),
	'apiTools.create': voiceflowSchemaEntry('apiTools.create'),
	'apiTools.createMany': voiceflowSchemaEntry('apiTools.createMany'),
	'apiTools.delete': voiceflowSchemaEntry('apiTools.delete'),
	'apiTools.execute': voiceflowSchemaEntry('apiTools.execute'),
	'apiTools.get': voiceflowSchemaEntry('apiTools.get'),
	'apiTools.getSchema': voiceflowSchemaEntry('apiTools.getSchema'),
	'apiTools.list': voiceflowSchemaEntry('apiTools.list'),
	'apiTools.update': voiceflowSchemaEntry('apiTools.update'),
	'conversationState.delete': voiceflowSchemaEntry('conversationState.delete'),
	'conversationState.get': voiceflowSchemaEntry('conversationState.get'),
	'conversationState.update': voiceflowSchemaEntry('conversationState.update'),
	'conversationState.updateVariables': voiceflowSchemaEntry(
		'conversationState.updateVariables',
	),
	'conversations.runScript': voiceflowSchemaEntry('conversations.runScript'),
	'conversations.send': voiceflowSchemaEntry('conversations.send'),
	'documentFolders.create': voiceflowSchemaEntry('documentFolders.create'),
	'documentFolders.delete': voiceflowSchemaEntry('documentFolders.delete'),
	'documentFolders.list': voiceflowSchemaEntry('documentFolders.list'),
	'documentFolders.update': voiceflowSchemaEntry('documentFolders.update'),
	'documents.createManagedSitemap': voiceflowSchemaEntry(
		'documents.createManagedSitemap',
	),
	'documents.createSitemap': voiceflowSchemaEntry('documents.createSitemap'),
	'documents.createTable': voiceflowSchemaEntry('documents.createTable'),
	'documents.createText': voiceflowSchemaEntry('documents.createText'),
	'documents.createUrl': voiceflowSchemaEntry('documents.createUrl'),
	'documents.delete': voiceflowSchemaEntry('documents.delete'),
	'documents.get': voiceflowSchemaEntry('documents.get'),
	'documents.list': voiceflowSchemaEntry('documents.list'),
	'documents.listChanges': voiceflowSchemaEntry('documents.listChanges'),
	'documents.previewSitemap': voiceflowSchemaEntry('documents.previewSitemap'),
	'documents.update': voiceflowSchemaEntry('documents.update'),
	'documents.updateManagedSitemap': voiceflowSchemaEntry(
		'documents.updateManagedSitemap',
	),
	'environments.auditWiring': voiceflowSchemaEntry('environments.auditWiring'),
	'environments.clone': voiceflowSchemaEntry('environments.clone'),
	'environments.compile': voiceflowSchemaEntry('environments.compile'),
	'environments.delete': voiceflowSchemaEntry('environments.delete'),
	'environments.diff': voiceflowSchemaEntry('environments.diff'),
	'environments.export': voiceflowSchemaEntry('environments.export'),
	'environments.get': voiceflowSchemaEntry('environments.get'),
	'environments.list': voiceflowSchemaEntry('environments.list'),
	'environments.merge': voiceflowSchemaEntry('environments.merge'),
	'environments.publish': voiceflowSchemaEntry('environments.publish'),
	'environments.searchText': voiceflowSchemaEntry('environments.searchText'),
	'environments.update': voiceflowSchemaEntry('environments.update'),
	'environments.updateTrafficSplit': voiceflowSchemaEntry(
		'environments.updateTrafficSplit',
	),
	'evaluations.create': voiceflowSchemaEntry('evaluations.create'),
	'evaluations.delete': voiceflowSchemaEntry('evaluations.delete'),
	'evaluations.get': voiceflowSchemaEntry('evaluations.get'),
	'evaluations.list': voiceflowSchemaEntry('evaluations.list'),
	'evaluations.queueRuns': voiceflowSchemaEntry('evaluations.queueRuns'),
	'evaluations.run': voiceflowSchemaEntry('evaluations.run'),
	'evaluations.update': voiceflowSchemaEntry('evaluations.update'),
	'events.create': voiceflowSchemaEntry('events.create'),
	'events.delete': voiceflowSchemaEntry('events.delete'),
	'events.get': voiceflowSchemaEntry('events.get'),
	'events.list': voiceflowSchemaEntry('events.list'),
	'events.update': voiceflowSchemaEntry('events.update'),
	'functionPaths.create': voiceflowSchemaEntry('functionPaths.create'),
	'functionPaths.createMany': voiceflowSchemaEntry('functionPaths.createMany'),
	'functionPaths.delete': voiceflowSchemaEntry('functionPaths.delete'),
	'functionPaths.get': voiceflowSchemaEntry('functionPaths.get'),
	'functionPaths.list': voiceflowSchemaEntry('functionPaths.list'),
	'functionPaths.update': voiceflowSchemaEntry('functionPaths.update'),
	'functionVariables.create': voiceflowSchemaEntry('functionVariables.create'),
	'functionVariables.createMany': voiceflowSchemaEntry(
		'functionVariables.createMany',
	),
	'functionVariables.delete': voiceflowSchemaEntry('functionVariables.delete'),
	'functionVariables.get': voiceflowSchemaEntry('functionVariables.get'),
	'functionVariables.list': voiceflowSchemaEntry('functionVariables.list'),
	'functionVariables.update': voiceflowSchemaEntry('functionVariables.update'),
	'functions.check': voiceflowSchemaEntry('functions.check'),
	'functions.create': voiceflowSchemaEntry('functions.create'),
	'functions.createMany': voiceflowSchemaEntry('functions.createMany'),
	'functions.delete': voiceflowSchemaEntry('functions.delete'),
	'functions.execute': voiceflowSchemaEntry('functions.execute'),
	'functions.get': voiceflowSchemaEntry('functions.get'),
	'functions.getSchema': voiceflowSchemaEntry('functions.getSchema'),
	'functions.list': voiceflowSchemaEntry('functions.list'),
	'functions.update': voiceflowSchemaEntry('functions.update'),
	'integrations.addTool': voiceflowSchemaEntry('integrations.addTool'),
	'integrations.connect': voiceflowSchemaEntry('integrations.connect'),
	'integrations.disconnect': voiceflowSchemaEntry('integrations.disconnect'),
	'integrations.execute': voiceflowSchemaEntry('integrations.execute'),
	'integrations.getSchema': voiceflowSchemaEntry('integrations.getSchema'),
	'integrations.list': voiceflowSchemaEntry('integrations.list'),
	'knowledgeBase.query': voiceflowSchemaEntry('knowledgeBase.query'),
	'mcpServers.create': voiceflowSchemaEntry('mcpServers.create'),
	'mcpServers.delete': voiceflowSchemaEntry('mcpServers.delete'),
	'mcpServers.get': voiceflowSchemaEntry('mcpServers.get'),
	'mcpServers.list': voiceflowSchemaEntry('mcpServers.list'),
	'mcpServers.sync': voiceflowSchemaEntry('mcpServers.sync'),
	'mcpServers.update': voiceflowSchemaEntry('mcpServers.update'),
	'mcpTools.execute': voiceflowSchemaEntry('mcpTools.execute'),
	'mcpTools.get': voiceflowSchemaEntry('mcpTools.get'),
	'mcpTools.getSchema': voiceflowSchemaEntry('mcpTools.getSchema'),
	'mcpTools.list': voiceflowSchemaEntry('mcpTools.list'),
	'messages.addVariant': voiceflowSchemaEntry('messages.addVariant'),
	'messages.create': voiceflowSchemaEntry('messages.create'),
	'messages.createMany': voiceflowSchemaEntry('messages.createMany'),
	'messages.delete': voiceflowSchemaEntry('messages.delete'),
	'messages.deleteVariant': voiceflowSchemaEntry('messages.deleteVariant'),
	'messages.get': voiceflowSchemaEntry('messages.get'),
	'messages.getMany': voiceflowSchemaEntry('messages.getMany'),
	'messages.update': voiceflowSchemaEntry('messages.update'),
	'messages.updateVariant': voiceflowSchemaEntry('messages.updateVariant'),
	'personas.create': voiceflowSchemaEntry('personas.create'),
	'personas.delete': voiceflowSchemaEntry('personas.delete'),
	'personas.get': voiceflowSchemaEntry('personas.get'),
	'personas.list': voiceflowSchemaEntry('personas.list'),
	'personas.update': voiceflowSchemaEntry('personas.update'),
	'phoneNumbers.assign': voiceflowSchemaEntry('phoneNumbers.assign'),
	'phoneNumbers.create': voiceflowSchemaEntry('phoneNumbers.create'),
	'phoneNumbers.delete': voiceflowSchemaEntry('phoneNumbers.delete'),
	'phoneNumbers.get': voiceflowSchemaEntry('phoneNumbers.get'),
	'phoneNumbers.list': voiceflowSchemaEntry('phoneNumbers.list'),
	'phoneNumbers.unassign': voiceflowSchemaEntry('phoneNumbers.unassign'),
	'phoneNumbers.update': voiceflowSchemaEntry('phoneNumbers.update'),
	'playbookPaths.create': voiceflowSchemaEntry('playbookPaths.create'),
	'playbookPaths.delete': voiceflowSchemaEntry('playbookPaths.delete'),
	'playbookPaths.list': voiceflowSchemaEntry('playbookPaths.list'),
	'playbookPaths.update': voiceflowSchemaEntry('playbookPaths.update'),
	'playbooks.addToolMessage': voiceflowSchemaEntry('playbooks.addToolMessage'),
	'playbooks.create': voiceflowSchemaEntry('playbooks.create'),
	'playbooks.createMany': voiceflowSchemaEntry('playbooks.createMany'),
	'playbooks.delete': voiceflowSchemaEntry('playbooks.delete'),
	'playbooks.deleteToolMessage': voiceflowSchemaEntry(
		'playbooks.deleteToolMessage',
	),
	'playbooks.duplicate': voiceflowSchemaEntry('playbooks.duplicate'),
	'playbooks.get': voiceflowSchemaEntry('playbooks.get'),
	'playbooks.getInstructions': voiceflowSchemaEntry(
		'playbooks.getInstructions',
	),
	'playbooks.list': voiceflowSchemaEntry('playbooks.list'),
	'playbooks.searchInstructions': voiceflowSchemaEntry(
		'playbooks.searchInstructions',
	),
	'playbooks.update': voiceflowSchemaEntry('playbooks.update'),
	'playbooks.updateInstructions': voiceflowSchemaEntry(
		'playbooks.updateInstructions',
	),
	'playbooks.updateToolMessage': voiceflowSchemaEntry(
		'playbooks.updateToolMessage',
	),
	'projects.create': voiceflowSchemaEntry('projects.create'),
	'projects.delete': voiceflowSchemaEntry('projects.delete'),
	'projects.get': voiceflowSchemaEntry('projects.get'),
	'projects.list': voiceflowSchemaEntry('projects.list'),
	'projects.update': voiceflowSchemaEntry('projects.update'),
	'prompts.create': voiceflowSchemaEntry('prompts.create'),
	'prompts.delete': voiceflowSchemaEntry('prompts.delete'),
	'prompts.get': voiceflowSchemaEntry('prompts.get'),
	'prompts.getMany': voiceflowSchemaEntry('prompts.getMany'),
	'prompts.update': voiceflowSchemaEntry('prompts.update'),
	'prompts.updateSettings': voiceflowSchemaEntry('prompts.updateSettings'),
	'secrets.create': voiceflowSchemaEntry('secrets.create'),
	'secrets.delete': voiceflowSchemaEntry('secrets.delete'),
	'secrets.list': voiceflowSchemaEntry('secrets.list'),
	'secrets.listOverrides': voiceflowSchemaEntry('secrets.listOverrides'),
	'secrets.setValue': voiceflowSchemaEntry('secrets.setValue'),
	'testChecks.create': voiceflowSchemaEntry('testChecks.create'),
	'testChecks.createMany': voiceflowSchemaEntry('testChecks.createMany'),
	'testChecks.delete': voiceflowSchemaEntry('testChecks.delete'),
	'testChecks.get': voiceflowSchemaEntry('testChecks.get'),
	'testChecks.list': voiceflowSchemaEntry('testChecks.list'),
	'testChecks.update': voiceflowSchemaEntry('testChecks.update'),
	'testRuns.cancel': voiceflowSchemaEntry('testRuns.cancel'),
	'testRuns.create': voiceflowSchemaEntry('testRuns.create'),
	'testRuns.createMany': voiceflowSchemaEntry('testRuns.createMany'),
	'testRuns.get': voiceflowSchemaEntry('testRuns.get'),
	'testRuns.queryLogs': voiceflowSchemaEntry('testRuns.queryLogs'),
	'testRuns.search': voiceflowSchemaEntry('testRuns.search'),
	'testRuns.wait': voiceflowSchemaEntry('testRuns.wait'),
	'testTurns.create': voiceflowSchemaEntry('testTurns.create'),
	'testTurns.createMany': voiceflowSchemaEntry('testTurns.createMany'),
	'testTurns.delete': voiceflowSchemaEntry('testTurns.delete'),
	'testTurns.get': voiceflowSchemaEntry('testTurns.get'),
	'testTurns.list': voiceflowSchemaEntry('testTurns.list'),
	'testTurns.update': voiceflowSchemaEntry('testTurns.update'),
	'tests.create': voiceflowSchemaEntry('tests.create'),
	'tests.createMany': voiceflowSchemaEntry('tests.createMany'),
	'tests.delete': voiceflowSchemaEntry('tests.delete'),
	'tests.get': voiceflowSchemaEntry('tests.get'),
	'tests.list': voiceflowSchemaEntry('tests.list'),
	'tests.update': voiceflowSchemaEntry('tests.update'),
	'tools.create': voiceflowSchemaEntry('tools.create'),
	'tools.createMany': voiceflowSchemaEntry('tools.createMany'),
	'tools.delete': voiceflowSchemaEntry('tools.delete'),
	'tools.get': voiceflowSchemaEntry('tools.get'),
	'tools.list': voiceflowSchemaEntry('tools.list'),
	'tools.move': voiceflowSchemaEntry('tools.move'),
	'tools.update': voiceflowSchemaEntry('tools.update'),
	'transcriptProperties.create': voiceflowSchemaEntry(
		'transcriptProperties.create',
	),
	'transcriptProperties.delete': voiceflowSchemaEntry(
		'transcriptProperties.delete',
	),
	'transcriptProperties.get': voiceflowSchemaEntry('transcriptProperties.get'),
	'transcriptProperties.list': voiceflowSchemaEntry(
		'transcriptProperties.list',
	),
	'transcriptProperties.setValue': voiceflowSchemaEntry(
		'transcriptProperties.setValue',
	),
	'transcriptProperties.update': voiceflowSchemaEntry(
		'transcriptProperties.update',
	),
	'transcripts.get': voiceflowSchemaEntry('transcripts.get'),
	'transcripts.grep': voiceflowSchemaEntry('transcripts.grep'),
	'transcripts.listFiles': voiceflowSchemaEntry('transcripts.listFiles'),
	'transcripts.queryLogs': voiceflowSchemaEntry('transcripts.queryLogs'),
	'transcripts.search': voiceflowSchemaEntry('transcripts.search'),
	'variables.create': voiceflowSchemaEntry('variables.create'),
	'variables.createMany': voiceflowSchemaEntry('variables.createMany'),
	'variables.delete': voiceflowSchemaEntry('variables.delete'),
	'variables.get': voiceflowSchemaEntry('variables.get'),
	'variables.list': voiceflowSchemaEntry('variables.list'),
	'variables.update': voiceflowSchemaEntry('variables.update'),
	'widget.get': voiceflowSchemaEntry('widget.get'),
	'widget.getSnippet': voiceflowSchemaEntry('widget.getSnippet'),
	'widget.update': voiceflowSchemaEntry('widget.update'),
	'workflows.addActions': voiceflowSchemaEntry('workflows.addActions'),
	'workflows.addBlocks': voiceflowSchemaEntry('workflows.addBlocks'),
	'workflows.addBranch': voiceflowSchemaEntry('workflows.addBranch'),
	'workflows.arrangeBlocks': voiceflowSchemaEntry('workflows.arrangeBlocks'),
	'workflows.create': voiceflowSchemaEntry('workflows.create'),
	'workflows.createBlock': voiceflowSchemaEntry('workflows.createBlock'),
	'workflows.delete': voiceflowSchemaEntry('workflows.delete'),
	'workflows.deleteBlock': voiceflowSchemaEntry('workflows.deleteBlock'),
	'workflows.deleteBranch': voiceflowSchemaEntry('workflows.deleteBranch'),
	'workflows.deleteStep': voiceflowSchemaEntry('workflows.deleteStep'),
	'workflows.duplicate': voiceflowSchemaEntry('workflows.duplicate'),
	'workflows.get': voiceflowSchemaEntry('workflows.get'),
	'workflows.getRaw': voiceflowSchemaEntry('workflows.getRaw'),
	'workflows.getStep': voiceflowSchemaEntry('workflows.getStep'),
	'workflows.insertStep': voiceflowSchemaEntry('workflows.insertStep'),
	'workflows.link': voiceflowSchemaEntry('workflows.link'),
	'workflows.linkMany': voiceflowSchemaEntry('workflows.linkMany'),
	'workflows.list': voiceflowSchemaEntry('workflows.list'),
	'workflows.reorderActions': voiceflowSchemaEntry('workflows.reorderActions'),
	'workflows.replaceAction': voiceflowSchemaEntry('workflows.replaceAction'),
	'workflows.splitBlock': voiceflowSchemaEntry('workflows.splitBlock'),
	'workflows.unlink': voiceflowSchemaEntry('workflows.unlink'),
	'workflows.update': voiceflowSchemaEntry('workflows.update'),
	'workflows.updateBlock': voiceflowSchemaEntry('workflows.updateBlock'),
	'workflows.updateBranch': voiceflowSchemaEntry('workflows.updateBranch'),
	'workflows.updateStep': voiceflowSchemaEntry('workflows.updateStep'),
	'workspaces.create': voiceflowSchemaEntry('workspaces.create'),
	'workspaces.delete': voiceflowSchemaEntry('workspaces.delete'),
	'workspaces.get': voiceflowSchemaEntry('workspaces.get'),
	'workspaces.list': voiceflowSchemaEntry('workspaces.list'),
	'workspaces.update': voiceflowSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof voiceflowEndpointsNested>;

export const voiceflowEndpointMeta = {
	'agent.addToolMessage': {
		riskLevel: 'write',
		description: 'Add agent tool message.',
	},
	'agent.deleteToolMessage': {
		riskLevel: 'destructive',
		description: 'Delete agent tool message.',
	},
	'agent.get': {
		riskLevel: 'read',
		description:
			"Returns the environment's agent: the global prompt, the instructions that route a turn, and the settings wrapping both. The prompt and instructions are plain Markdown strings, and each entry in the agent's playbook and workflow lists can carry a condition.",
	},
	'agent.getInitializationWorkflow': {
		riskLevel: 'read',
		description: 'Get initialization workflow.',
	},
	'agent.getInstructions': {
		riskLevel: 'read',
		description: 'Read agent instructions.',
	},
	'agent.getPrompt': {
		riskLevel: 'read',
		description: 'Read the global prompt.',
	},
	'agent.searchInstructions': {
		riskLevel: 'read',
		description: 'Search agent instructions.',
	},
	'agent.searchPrompt': {
		riskLevel: 'read',
		description: 'Search the global prompt.',
	},
	'agent.searchVoices': {
		riskLevel: 'read',
		description: 'Search the ElevenLabs and Cartesia voice catalog.',
	},
	'agent.setInitializationWorkflow': {
		riskLevel: 'write',
		description: 'Set initialization workflow.',
	},
	'agent.update': {
		riskLevel: 'write',
		description:
			'Changes the agent that shapes every turn - its global prompt, its routing instructions, or its settings - in the environment named by the request. The prompt and instructions are sent as plain Markdown strings.',
	},
	'agent.updateInstructions': {
		riskLevel: 'write',
		description: 'Patch agent instructions.',
	},
	'agent.updatePrompt': {
		riskLevel: 'write',
		description: 'Patch the global prompt.',
	},
	'agent.updatePronunciation': {
		riskLevel: 'write',
		description: 'Patch pronunciation dictionary.',
	},
	'agent.updateToolMessage': {
		riskLevel: 'write',
		description: 'Update agent tool message.',
	},
	'agent.updateVoices': {
		riskLevel: 'write',
		description:
			"Set the agent's default voice, or add, change or remove one language voice, from the voice catalog.",
	},
	'analytics.queryApiToolUsage': {
		riskLevel: 'read',
		description: 'Query API tool usage.',
	},
	'analytics.queryCallCount': {
		riskLevel: 'read',
		description:
			'Reports how many voice calls were placed, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take.',
	},
	'analytics.queryCallDuration': {
		riskLevel: 'read',
		description:
			'Reports how much time was spent on voice calls, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take.',
	},
	'analytics.queryDailyTokenUsage': {
		riskLevel: 'read',
		description: 'Query daily token usage.',
	},
	'analytics.queryFunctionUsage': {
		riskLevel: 'read',
		description: 'Query function usage.',
	},
	'analytics.queryHourlyTokenUsageByOrganization': {
		riskLevel: 'read',
		description: 'Query hourly organization token usage.',
	},
	'analytics.queryHourlyTokenUsageByProject': {
		riskLevel: 'read',
		description: 'Query hourly project token usage.',
	},
	'analytics.queryIntegrationUsage': {
		riskLevel: 'read',
		description: 'Query integration usage.',
	},
	'analytics.queryIntentUsage': {
		riskLevel: 'read',
		description:
			'Reports how often each intent matched, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take.',
	},
	'analytics.queryInteractionCountByWorkspace': {
		riskLevel: 'read',
		description: 'Query workspace interaction count.',
	},
	'analytics.queryInteractionsByProject': {
		riskLevel: 'read',
		description: 'Query project interaction count.',
	},
	'analytics.queryKnowledgeBaseDocumentUsage': {
		riskLevel: 'read',
		description: 'Query knowledge base document usage.',
	},
	'analytics.queryMcpToolUsage': {
		riskLevel: 'read',
		description: 'Query MCP tool usage.',
	},
	'analytics.queryObjectiveMetrics': {
		riskLevel: 'read',
		description: 'Query objective metrics.',
	},
	'analytics.queryPlaybookUsage': {
		riskLevel: 'read',
		description: 'Query playbook usage.',
	},
	'analytics.queryPromptUsage': {
		riskLevel: 'read',
		description:
			'Reports how often each prompt was used, for one project over a date range. The request body takes `startDate`, `endDate` and an `interval`, the same shape the other analytics measures take.',
	},
	'analytics.queryTokenUsageByCategory': {
		riskLevel: 'read',
		description: 'Query category token usage.',
	},
	'analytics.queryTokenUsageByEntity': {
		riskLevel: 'read',
		description: 'Query entity token usage.',
	},
	'analytics.queryTokenUsageByOrganization': {
		riskLevel: 'read',
		description: 'Query organization token usage.',
	},
	'analytics.queryTokenUsageByProject': {
		riskLevel: 'read',
		description: 'Query project token usage.',
	},
	'analytics.queryTokenUsageByWorkspace': {
		riskLevel: 'read',
		description: 'Query workspace token usage.',
	},
	'analytics.queryTranscriptCost': {
		riskLevel: 'read',
		description: 'Query transcript cost.',
	},
	'analytics.queryTranscriptCountByProject': {
		riskLevel: 'read',
		description: 'Query project transcript count.',
	},
	'analytics.queryTranscriptCountByWorkspace': {
		riskLevel: 'read',
		description: 'Query workspace transcript count.',
	},
	'analytics.queryUniqueUserCount': {
		riskLevel: 'read',
		description: 'Query unique user count.',
	},
	'analytics.queryWorkflowUsage': {
		riskLevel: 'read',
		description: 'Query workflow usage.',
	},
	'apiToolVariables.create': {
		riskLevel: 'write',
		description:
			'Adds an API tool variable to its API tool, an input an API tool substitutes into its request. The response carries the ID that later calls address it by.',
	},
	'apiToolVariables.createMany': {
		riskLevel: 'write',
		description: 'Create many variables.',
	},
	'apiToolVariables.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single API tool variable by ID. An API tool variable is an input an API tool substitutes into its request. The response carries only a confirmation message, so refetch the API tool variables to see what is left.',
	},
	'apiToolVariables.get': {
		riskLevel: 'read',
		description:
			'Returns a single API tool variable by ID, with the fields that define it. An API tool variable is an input an API tool substitutes into its request.',
	},
	'apiToolVariables.list': {
		riskLevel: 'read',
		description:
			'Returns every API tool variable in its API tool. An API tool variable is an input an API tool substitutes into its request. The call takes no paging parameters, so one request yields the whole set.',
	},
	'apiToolVariables.update': {
		riskLevel: 'write',
		description:
			'Changes an existing API tool variable in place. The response carries only a confirmation message, so refetch the API tool variable to read its new values.',
	},
	'apiTools.create': {
		riskLevel: 'write',
		description:
			"Adds an API tool to the environment, a saved HTTP request an agent can make. The URL, header values, and query parameter values are plain strings that reference the tool's inputs as {input_name}, and the response carries the ID that later calls address it by.",
	},
	'apiTools.createMany': {
		riskLevel: 'write',
		description: 'Create many API tools.',
	},
	'apiTools.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single API tool by ID. An API tool is a saved HTTP request an agent can make. The response carries only a confirmation message, so refetch the API tools to see what is left.',
	},
	'apiTools.execute': {
		riskLevel: 'destructive',
		description:
			"Sends an API tool's saved request once, filling its input placeholders from the inputs in the body. The call stops at the tool's timeout or 18 seconds, whichever is shorter, and nothing is saved.",
	},
	'apiTools.get': {
		riskLevel: 'read',
		description:
			'Returns a single API tool by ID, with the fields that define it. An API tool is a saved HTTP request an agent can make; its URL, header values, and query parameter values come back as plain strings.',
	},
	'apiTools.getSchema': {
		riskLevel: 'read',
		description:
			'Returns the input variables an API tool declares, which are the names the execute call needs a value for. Call it before executing so the request body has every input.',
	},
	'apiTools.list': {
		riskLevel: 'read',
		description:
			"Returns every API tool in the environment. An API tool is a saved HTTP request an agent can make; its URL, header values, and query parameter values are plain strings that reference the tool's inputs as {input_name}. The call takes no paging parameters, so one request yields the whole set.",
	},
	'apiTools.update': {
		riskLevel: 'write',
		description:
			"Changes an existing API tool in place, taking URL and header values as plain strings that reference the tool's inputs as {input_name}. The response lists any references that did not resolve; read the API tool again to see its new values.",
	},
	'conversationState.delete': {
		riskLevel: 'destructive',
		description:
			'Discards the stored state for one conversation, so the next turn on that `userID` begins from the start. The response carries only a confirmation message.',
	},
	'conversationState.get': {
		riskLevel: 'read',
		description:
			'Returns the stored state for one conversation - where it stands and what its variables hold - addressed by the same `userID` used to run it.',
	},
	'conversationState.update': {
		riskLevel: 'write',
		description:
			'Changes the stored state of a live conversation, which is how a caller seeds or corrects variables between turns without replaying the conversation.',
	},
	'conversationState.updateVariables': {
		riskLevel: 'write',
		description:
			'Updates variables in the conversation state by merging with the properties in the request body.',
	},
	'conversations.runScript': {
		riskLevel: 'destructive',
		description:
			'Starts a fresh conversation against the agent, sends up to 10 messages in sequence, and condenses every turn into a short digest instead of full traces. Compile the environment first after an edit, because the script runs against the last compiled version.',
	},
	'conversations.send': {
		riskLevel: 'destructive',
		description:
			'Advances a conversation by one turn: the body carries the action to apply, and the response carries the traces the agent produced in reply.',
	},
	'documentFolders.create': {
		riskLevel: 'write',
		description: 'Create document folder.',
	},
	'documentFolders.delete': {
		riskLevel: 'destructive',
		description: 'Delete document folder.',
	},
	'documentFolders.list': {
		riskLevel: 'read',
		description: 'List document folders.',
	},
	'documentFolders.update': {
		riskLevel: 'write',
		description: 'Update document folder.',
	},
	'documents.createManagedSitemap': {
		riskLevel: 'write',
		description: 'Create managed sitemap.',
	},
	'documents.createSitemap': {
		riskLevel: 'write',
		description: 'Create documents from sitemap.',
	},
	'documents.createTable': {
		riskLevel: 'write',
		description: 'Create table document.',
	},
	'documents.createText': {
		riskLevel: 'write',
		description: 'Create text document.',
	},
	'documents.createUrl': {
		riskLevel: 'write',
		description:
			'Adds a document to the knowledge base, a source the knowledge base retrieves from. The response carries the ID that later calls address it by.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single document by ID. A document is a source the knowledge base retrieves from. The response carries only a confirmation message, so refetch the documents to see what is left.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Returns a single document by ID, with the fields that define it. A document is a source the knowledge base retrieves from.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Returns every document in the knowledge base. A document is a source the knowledge base retrieves from. The call takes no paging parameters, so one request yields the whole set.',
	},
	'documents.listChanges': {
		riskLevel: 'read',
		description: 'List document changes.',
	},
	'documents.previewSitemap': {
		riskLevel: 'read',
		description: 'Preview sitemap URLs.',
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Replace the complete content of a text or Markdown document, update metadata tags or move it to another Knowledge base folder in the selected Environment draft. Content isolation is workspace-gated. Replacing a document shared by another draft or published version can create a separate copy with a new ID. Read the response message, list documents again in that Environment to resolve its current ID, then Get document until status is SUCCESS. Set folderID to null to move the document to the top level.',
	},
	'documents.updateManagedSitemap': {
		riskLevel: 'write',
		description: 'Update managed sitemap.',
	},
	'environments.auditWiring': {
		riskLevel: 'read',
		description: 'Audit environment wiring.',
	},
	'environments.clone': {
		riskLevel: 'write',
		description:
			'Copies an environment into a new one under an alias you choose, giving somewhere to change the agent without touching the environment being cloned.',
	},
	'environments.compile': {
		riskLevel: 'write',
		description:
			'Rebuilds the environment’s runtime form from its current definition, which is what a conversation actually executes against.',
	},
	'environments.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single environment by ID. An environment is one draft-and-published copy of the agent. The response carries only a confirmation message, so refetch the environments to see what is left.',
	},
	'environments.diff': {
		riskLevel: 'read',
		description: "Compare an environment's draft with its last publish.",
	},
	'environments.export': {
		riskLevel: 'read',
		description:
			'Serializes the whole environment - its agent, playbooks, tools and knowledge base - into a single document you can archive or move to another project. Rich text comes back as plain strings with `{name}` references.',
	},
	'environments.get': {
		riskLevel: 'read',
		description:
			'Returns a single environment by ID, with the fields that define it. An environment is one draft-and-published copy of the agent.',
	},
	'environments.list': {
		riskLevel: 'read',
		description:
			'Returns every environment in the project. An environment is one draft-and-published copy of the agent. The call takes no paging parameters, so one request yields the whole set.',
	},
	'environments.merge': {
		riskLevel: 'destructive',
		description:
			'Folds the contents of one environment into another, so work done in a clone can be brought back to the environment it was cloned from.',
	},
	'environments.publish': {
		riskLevel: 'destructive',
		description:
			'Promotes the environment’s draft to its published version, which is the copy real traffic reaches. The request names the release so it can be told apart in the history.',
	},
	'environments.searchText': {
		riskLevel: 'read',
		description:
			"Finds a word, phrase, ID or regular expression across the text of the whole environment and returns where each match is. Results are paged with limit and offset: pass the previous response's nextOffset as offset to get the next page.",
	},
	'environments.update': {
		riskLevel: 'write',
		description:
			'Changes an existing environment in place. The response carries only a confirmation message, so refetch the environment to read its new values.',
	},
	'environments.updateTrafficSplit': {
		riskLevel: 'destructive',
		description: 'Update traffic split.',
	},
	'evaluations.create': {
		riskLevel: 'write',
		description:
			'Adds a evaluation to the project, a criterion a model scores past conversations against. The response carries the ID that later calls address it by.',
	},
	'evaluations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single evaluation by ID. An evaluation is a criterion a model scores past conversations against. The response carries only a confirmation message, so refetch the evaluations to see what is left.',
	},
	'evaluations.get': {
		riskLevel: 'read',
		description:
			'Returns a single evaluation by ID, with the fields that define it. An evaluation is a criterion a model scores past conversations against.',
	},
	'evaluations.list': {
		riskLevel: 'read',
		description:
			'List all evaluations by project ID, without their judge prompts.',
	},
	'evaluations.queueRuns': {
		riskLevel: 'destructive',
		description: 'Queue evaluation runs.',
	},
	'evaluations.run': {
		riskLevel: 'destructive',
		description:
			'Scores one finished conversation against an evaluation. The response carries the verdict together with the reasoning behind it, so a low score says why.',
	},
	'evaluations.update': {
		riskLevel: 'write',
		description:
			'Changes an existing evaluation in place. The response carries only a confirmation message, so refetch the evaluation to read its new values.',
	},
	'events.create': {
		riskLevel: 'write',
		description: 'Create event from Voiceflow.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description: 'Delete an event by ID.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get event from Voiceflow.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List all events by project ID.',
	},
	'events.update': {
		riskLevel: 'write',
		description: 'Update an event by ID.',
	},
	'functionPaths.create': {
		riskLevel: 'write',
		description:
			'Adds a function path to its function, one of the named exits a function can return through. The response carries the ID that later calls address it by.',
	},
	'functionPaths.createMany': {
		riskLevel: 'write',
		description:
			'Adds several function paths to its function in one request, each taking the fields the single-create call takes. The response carries the created function paths in the same shape the list call returns.',
	},
	'functionPaths.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single function path by ID. A function path is one of the named exits a function can return through. The response carries only a confirmation message, so refetch the function paths to see what is left.',
	},
	'functionPaths.get': {
		riskLevel: 'read',
		description:
			'Returns a single function path by ID, with the fields that define it. A function path is one of the named exits a function can return through.',
	},
	'functionPaths.list': {
		riskLevel: 'read',
		description:
			'Returns every function path in its function. A function path is one of the named exits a function can return through. The call takes no paging parameters, so one request yields the whole set.',
	},
	'functionPaths.update': {
		riskLevel: 'write',
		description:
			'Changes an existing function path in place. The response carries only a confirmation message, so refetch the function path to read its new values.',
	},
	'functionVariables.create': {
		riskLevel: 'write',
		description:
			'Adds a function variable to its function, an input or output a function declares. The response carries the ID that later calls address it by.',
	},
	'functionVariables.createMany': {
		riskLevel: 'write',
		description: 'Create many variables.',
	},
	'functionVariables.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single function variable by ID. A function variable is an input or output a function declares. The response carries only a confirmation message, so refetch the function variables to see what is left.',
	},
	'functionVariables.get': {
		riskLevel: 'read',
		description:
			'Returns a single function variable by ID, with the fields that define it. A function variable is an input or output a function declares.',
	},
	'functionVariables.list': {
		riskLevel: 'read',
		description:
			'Returns every function variable in its function. A function variable is an input or output a function declares. The call takes no paging parameters, so one request yields the whole set.',
	},
	'functionVariables.update': {
		riskLevel: 'write',
		description:
			'Changes an existing function variable in place. The response carries only a confirmation message, so refetch the function variable to read its new values.',
	},
	'functions.check': {
		riskLevel: 'destructive',
		description:
			"Run a function's saved code on test cases and compare the results.",
	},
	'functions.create': {
		riskLevel: 'write',
		description:
			'Adds a function to the environment, custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. The response carries the ID that later calls address it by.',
	},
	'functions.createMany': {
		riskLevel: 'write',
		description: 'Create many functions.',
	},
	'functions.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single function by ID. A function is custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. The response carries only a confirmation message, so refetch the functions to see what is left.',
	},
	'functions.execute': {
		riskLevel: 'destructive',
		description:
			"Runs the saved draft of a function once with the inputs in the body, without compiling the agent or starting a conversation. The run stops at the function's timeout or 18 seconds, whichever is shorter, and nothing is saved.",
	},
	'functions.get': {
		riskLevel: 'read',
		description:
			'Returns a single function by ID, with the fields that define it. A function is custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path.',
	},
	'functions.getSchema': {
		riskLevel: 'read',
		description:
			"Returns what a function takes and gives back: its input variables, its output variables, and its exit paths, read from the environment's draft. Call it before executing to learn the input names.",
	},
	'functions.list': {
		riskLevel: 'read',
		description:
			'Returns every function in the environment. A function is custom JavaScript that runs in Voiceflow’s sandbox and returns through a named path. The call takes no paging parameters, so one request yields the whole set.',
	},
	'functions.update': {
		riskLevel: 'write',
		description:
			'Changes an existing function in place. The response carries only a confirmation message, so refetch the function to read its new values.',
	},
	'integrations.addTool': {
		riskLevel: 'write',
		description: 'Add integration tool.',
	},
	'integrations.connect': {
		riskLevel: 'write',
		description:
			'Stores the credentials for one `api-key` integration on the project, in the shape that integration expects; `oauth` and `app` integrations connect through the Voiceflow UI instead. The response carries only a confirmation message, so refetch the integration list to see the connection.',
	},
	'integrations.disconnect': {
		riskLevel: 'destructive',
		description: 'Disconnect integration.',
	},
	'integrations.execute': {
		riskLevel: 'destructive',
		description: 'Execute integration tool.',
	},
	'integrations.getSchema': {
		riskLevel: 'read',
		description: 'Get integration tool schemas.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'Returns the integrations a project can use and whether each is connected. `connectionType` says how credentials arrive: `api-key` ones connect through this API, `oauth` and `app` ones only through the Voiceflow UI. The call is unpaginated: it takes no paging parameters, so one request yields the whole set.',
	},
	'knowledgeBase.query': {
		riskLevel: 'destructive',
		description: 'Query knowledge base.',
	},
	'mcpServers.create': {
		riskLevel: 'write',
		description:
			'Adds an MCP server to the environment, a registered Model Context Protocol server whose tools an agent can call. The URL and header values are plain strings that can reference a project secret as {secret_name}, and the response carries the ID that later calls address it by.',
	},
	'mcpServers.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single MCP server by ID. A MCP server is a registered Model Context Protocol server whose tools an agent can call. The response carries only a confirmation message, so refetch the MCP servers to see what is left.',
	},
	'mcpServers.get': {
		riskLevel: 'read',
		description:
			'Returns a single MCP server by ID, with the fields that define it. An MCP server is a registered Model Context Protocol server whose tools an agent can call; its header values read back as [redacted].',
	},
	'mcpServers.list': {
		riskLevel: 'read',
		description:
			'Returns every MCP server in the environment. An MCP server is a registered Model Context Protocol server whose tools an agent can call; header values read back as [redacted]. The call takes no paging parameters, so one request yields the whole set.',
	},
	'mcpServers.sync': {
		riskLevel: 'write',
		description:
			'Refreshes the stored list of tools an MCP server advertises, which is how MCP tools come to exist rather than being created by hand.',
	},
	'mcpServers.update': {
		riskLevel: 'write',
		description:
			'Changes an existing MCP server in place, taking URL and header values as plain strings that can reference a project secret as {secret_name}. The response lists any references that did not resolve; read the server again to see its new values.',
	},
	'mcpTools.execute': {
		riskLevel: 'destructive',
		description:
			"Calls one MCP tool on its server with the arguments in the body, using the server's saved URL, headers, and authorization. No conversation is involved.",
	},
	'mcpTools.get': {
		riskLevel: 'read',
		description:
			'Returns a single MCP tool by ID, with the fields that define it. A MCP tool is a tool an MCP server advertises, populated by syncing the server rather than by hand.',
	},
	'mcpTools.getSchema': {
		riskLevel: 'read',
		description:
			"Returns the arguments an MCP tool takes, both as a flat list of its top-level arguments and as its full JSON Schema. Call it before executing so the arguments match the tool's types.",
	},
	'mcpTools.list': {
		riskLevel: 'read',
		description:
			'Returns every MCP tool in its server. A MCP tool is a tool an MCP server advertises, populated by syncing the server rather than by hand. The call takes no paging parameters, so one request yields the whole set.',
	},
	'messages.addVariant': {
		riskLevel: 'write',
		description:
			'Adds another alternative text to an existing message, placed after the variants it already has. The runtime says one variant of a message, not all of them in turn.',
	},
	'messages.create': {
		riskLevel: 'write',
		description:
			'Creates a message, which is a set of variants that say the same thing in different words, and returns it with its ID. The message belongs to nothing until a tool slot, workflow step, or reprompt holds its ID.',
	},
	'messages.createMany': {
		riskLevel: 'write',
		description: 'Create many messages.',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a message and its variants. The call does not check which tool slot, step or reprompt holds the ID, so clear those owners first. The response carries only a confirmation message, so refetch the messages to see what is left.',
	},
	'messages.deleteVariant': {
		riskLevel: 'destructive',
		description: 'Delete message variant.',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Returns one message with all of its variants. A message is a set of alternative texts for one slot, and the runtime says one of them.',
	},
	'messages.getMany': {
		riskLevel: 'read',
		description:
			'Reads several messages by ID in one call. An ID that matches no message in the environment is reported instead of failing the request.',
	},
	'messages.update': {
		riskLevel: 'write',
		description: 'Reorder message variants.',
	},
	'messages.updateVariant': {
		riskLevel: 'write',
		description: 'Update message variant.',
	},
	'personas.create': {
		riskLevel: 'write',
		description: 'Create a new persona.',
	},
	'personas.delete': {
		riskLevel: 'destructive',
		description: 'Delete a persona by ID.',
	},
	'personas.get': {
		riskLevel: 'read',
		description: 'Get a persona by ID.',
	},
	'personas.list': {
		riskLevel: 'read',
		description: 'List all personas by project ID.',
	},
	'personas.update': {
		riskLevel: 'write',
		description: 'Update a persona by ID.',
	},
	'phoneNumbers.assign': {
		riskLevel: 'write',
		description:
			'Points the voice side or the SMS side of a phone number at a project, optionally pinning an environment and a version. Only the side named by `target` changes, so moving a number that uses both sides takes one call per side.',
	},
	'phoneNumbers.create': {
		riskLevel: 'destructive',
		description:
			'Adds a phone number to a workspace, either by buying one through Voiceflow or by connecting a number you already own with its provider credentials. A new number is assigned to nothing and answers nothing until you assign it.',
	},
	'phoneNumbers.delete': {
		riskLevel: 'destructive',
		description:
			'Removes a phone number from the workspace, so it stops answering calls and messages; unassign it instead to keep the number. The response carries only a confirmation message, so refetch the phone numbers to see what is left.',
	},
	'phoneNumbers.get': {
		riskLevel: 'read',
		description:
			'Returns one phone number with its provider and the targets each side answers as. The `phoneNumberID` is the ID Voiceflow gives the number, not the number itself.',
	},
	'phoneNumbers.list': {
		riskLevel: 'read',
		description:
			'Returns every phone number of one workspace in one response, or only those assigned to one project, each with the `voice` and `sms` targets it answers as.',
	},
	'phoneNumbers.unassign': {
		riskLevel: 'write',
		description: 'Unassign phone number.',
	},
	'phoneNumbers.update': {
		riskLevel: 'write',
		description:
			'Renames a phone number. The name is a label shown in the workspace; it does not change the number, its provider, or where it routes.',
	},
	'playbookPaths.create': {
		riskLevel: 'write',
		description:
			"Adds an exit path to a playbook; the model leaves the playbook through it when the path's description holds. Exit paths take effect when the playbook runs from a Playbook or Operator step in a workflow, where the new path appears as a port with no link.",
	},
	'playbookPaths.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes one exit path from a playbook, together with its required variables. The response carries only a confirmation message, so refetch the playbook's paths to see what is left.",
	},
	'playbookPaths.list': {
		riskLevel: 'read',
		description:
			"Returns every exit path of one playbook in one response. An exit path is a named way out of a playbook that the model takes when its exit condition holds, and workflows use its ID to link the path's port.",
	},
	'playbookPaths.update': {
		riskLevel: 'write',
		description:
			'Changes the name, the exit condition, or both on an exit path. Workflow ports follow the path by ID, so links made on it stay in place.',
	},
	'playbooks.addToolMessage': {
		riskLevel: 'write',
		description: 'Add playbook tool message.',
	},
	'playbooks.create': {
		riskLevel: 'write',
		description:
			'Adds a playbook to the environment, a set of instructions that drives an agent toward a goal, calling tools as it needs them. The instructions are sent as a plain Markdown string, and the response carries the ID that later calls address the playbook by.',
	},
	'playbooks.createMany': {
		riskLevel: 'write',
		description: 'Create many playbooks.',
	},
	'playbooks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single playbook by ID. A playbook is a set of instructions that drives an agent toward a goal, calling tools as it needs them. The response carries only a confirmation message, so refetch the playbooks to see what is left.',
	},
	'playbooks.deleteToolMessage': {
		riskLevel: 'destructive',
		description: 'Delete playbook tool message.',
	},
	'playbooks.duplicate': {
		riskLevel: 'write',
		description:
			'Copy a playbook with its exit paths, messages and every tool but a workflow tool.',
	},
	'playbooks.get': {
		riskLevel: 'read',
		description:
			'Returns a single playbook by ID, with the fields that define it. A playbook is a set of instructions that drives an agent toward a goal, calling tools as it needs them, and its instructions come back as a plain Markdown string.',
	},
	'playbooks.getInstructions': {
		riskLevel: 'read',
		description: 'Read playbook instructions.',
	},
	'playbooks.list': {
		riskLevel: 'read',
		description:
			"Returns every playbook in the environment. A playbook is a set of instructions that drives an agent toward a goal, calling tools as it needs them. The call takes no paging parameters, so one request yields the whole set, with each playbook's instructions as a plain Markdown string.",
	},
	'playbooks.searchInstructions': {
		riskLevel: 'read',
		description: 'Search playbook instructions.',
	},
	'playbooks.update': {
		riskLevel: 'write',
		description:
			'Changes an existing playbook in place, with its instructions sent as a plain Markdown string. The response lists any references or mentions that did not resolve; read the playbook again to see its new values.',
	},
	'playbooks.updateInstructions': {
		riskLevel: 'write',
		description: 'Patch playbook instructions.',
	},
	'playbooks.updateToolMessage': {
		riskLevel: 'write',
		description: 'Update playbook tool message.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Adds a project to the workspace, the container that owns exactly one agent. The response carries the ID that later calls address it by.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single project by ID. A project is the container that owns exactly one agent. The response carries only a confirmation message, so refetch the projects to see what is left.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Returns a single project by ID, with the fields that define it. A project is the container that owns exactly one agent.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Returns every project in the workspace. A project is the container that owns exactly one agent. The call takes no paging parameters, so one request yields the whole set.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Changes an existing project in place. The response carries only a confirmation message, so refetch the project to read its new values.',
	},
	'prompts.create': {
		riskLevel: 'write',
		description:
			'Creates a prompt, which is a system message plus optional model settings that a workflow step in prompt mode sends to the model. The prompt belongs to nothing until a step holds its ID.',
	},
	'prompts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a prompt and the messages it holds. The call does not check which workflow step or condition holds the ID, so confirm nothing uses it first. The response carries only a confirmation message, so refetch the prompts to see what is left.',
	},
	'prompts.get': {
		riskLevel: 'read',
		description:
			'Returns one prompt by ID. A prompt is the system text and model settings a workflow step in prompt mode sends to the model.',
	},
	'prompts.getMany': {
		riskLevel: 'read',
		description:
			'Reads several prompts by ID in one call. An ID that matches no prompt in the environment is reported instead of failing the request.',
	},
	'prompts.update': {
		riskLevel: 'write',
		description:
			"Changes a prompt's name, its system text, or its whole settings object, and edits it in place so the step that uses it keeps pointing at the same ID. The `settings` value you send replaces the stored one, and an empty object returns it to the project defaults.",
	},
	'prompts.updateSettings': {
		riskLevel: 'write',
		description: 'Update prompt settings.',
	},
	'secrets.create': {
		riskLevel: 'write',
		description:
			"Creates a project secret, optionally with a value written to the `main` environment's published version and never read back. Names take letters, digits and underscores, because a `{secret_name}` token binds by name. Omit the value to leave a placeholder; MCP clients must.",
	},
	'secrets.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a secret by ID, taking every value stored for it, on every version of every environment, with it. The response carries only a confirmation message, so refetch the secret list to see what is left.',
	},
	'secrets.list': {
		riskLevel: 'read',
		description:
			'Returns every secret on the project in one response, with its name, visibility and whether a value is stored, never the value. A tool field binds a secret by name in a `{secret_name}` token.',
	},
	'secrets.listOverrides': {
		riskLevel: 'read',
		description: 'List secret overrides.',
	},
	'secrets.setValue': {
		riskLevel: 'write',
		description:
			"Sets a secret's value on one environment version. Without `environmentAlias` it writes `main`'s published version, or its draft when `versionVariant` is `draft`; with it, `versionVariant` names the version. The value is never read back; MCP clients cannot call this.",
	},
	'testChecks.create': {
		riskLevel: 'write',
		description:
			'Adds a test check to its turn, one assertion about an agent turn, comparing the reply or the behaviour behind it. The response carries the ID that later calls address it by.',
	},
	'testChecks.createMany': {
		riskLevel: 'write',
		description:
			'Adds several test checks to its turn in one request, each taking the fields the single-create call takes. The response carries the created test checks in the same shape the list call returns.',
	},
	'testChecks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single test check by ID. A test check is one assertion about an agent turn, comparing the reply or the behaviour behind it. The response carries only a confirmation message, so refetch the test checks to see what is left.',
	},
	'testChecks.get': {
		riskLevel: 'read',
		description:
			'Returns a single test check by ID, with the fields that define it. A test check is one assertion about an agent turn, comparing the reply or the behaviour behind it.',
	},
	'testChecks.list': {
		riskLevel: 'read',
		description:
			'Returns every test check in its turn. A test check is one assertion about an agent turn, comparing the reply or the behaviour behind it. The call takes no paging parameters, so one request yields the whole set.',
	},
	'testChecks.update': {
		riskLevel: 'write',
		description:
			'Changes an existing test check in place. The response carries only a confirmation message, so refetch the test check to read its new values.',
	},
	'testRuns.cancel': {
		riskLevel: 'write',
		description:
			'Stops test runs that have not finished, including queued runs, which are then no longer scheduled. The response names the runs it stopped, the ones that had already finished, and any IDs it could not find.',
	},
	'testRuns.create': {
		riskLevel: 'destructive',
		description:
			'Adds a test run to the environment, one execution of a test, carrying how many of its checks passed. The response carries the ID that later calls address it by.',
	},
	'testRuns.createMany': {
		riskLevel: 'destructive',
		description:
			'Adds several test runs to the environment in one request, each taking the fields the single-create call takes. The response carries the created test runs in the same shape the list call returns.',
	},
	'testRuns.get': {
		riskLevel: 'read',
		description:
			'Returns a single test run by ID, with the fields that define it. A test run is one execution of a test, carrying how many of its checks passed.',
	},
	'testRuns.queryLogs': {
		riskLevel: 'read',
		description:
			"Searches the log of one test run, filtering entries by kind, level, debug kind, turn or text, a page at a time. Each page also reports the log's total entry count and token use per model; send `nextOffset` back for the next page.",
	},
	'testRuns.search': {
		riskLevel: 'read',
		description:
			'Finds past runs of a test, each carrying how many of its checks passed. The body takes `take` and `skip`, so results arrive a page at a time rather than all at once.',
	},
	'testRuns.wait': {
		riskLevel: 'read',
		description: 'Wait until runs finish or the time is up.',
	},
	'testTurns.create': {
		riskLevel: 'write',
		description:
			'Adds a test turn to its test, one side of a scripted conversation, either what the user says or the agent reply the checks assert on. The response carries the ID that later calls address it by.',
	},
	'testTurns.createMany': {
		riskLevel: 'write',
		description:
			'Adds several test turns to its test in one request, each taking the fields the single-create call takes. The response carries the created test turns in the same shape the list call returns.',
	},
	'testTurns.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single test turn by ID. A test turn is one side of a scripted conversation, either what the user says or the agent reply the checks assert on. The response carries only a confirmation message, so refetch the test turns to see what is left.',
	},
	'testTurns.get': {
		riskLevel: 'read',
		description:
			'Returns a single test turn by ID, with the fields that define it. A test turn is one side of a scripted conversation, either what the user says or the agent reply the checks assert on.',
	},
	'testTurns.list': {
		riskLevel: 'read',
		description:
			'Returns every test turn in its test. A test turn is one side of a scripted conversation, either what the user says or the agent reply the checks assert on. The call takes no paging parameters, so one request yields the whole set.',
	},
	'testTurns.update': {
		riskLevel: 'write',
		description:
			'Changes an existing test turn in place. The response carries only a confirmation message, so refetch the test turn to read its new values.',
	},
	'tests.create': {
		riskLevel: 'write',
		description:
			'Adds a test to the environment, a scripted conversation replayed against the agent. The response carries the ID that later calls address it by.',
	},
	'tests.createMany': {
		riskLevel: 'write',
		description:
			'Adds several tests to the environment in one request, each taking the fields the single-create call takes. The response carries the created tests in the same shape the list call returns.',
	},
	'tests.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single test by ID. A test is a scripted conversation replayed against the agent. The response carries only a confirmation message, so refetch the tests to see what is left.',
	},
	'tests.get': {
		riskLevel: 'read',
		description:
			'Returns a single test by ID, with the fields that define it. A test is a scripted conversation replayed against the agent.',
	},
	'tests.list': {
		riskLevel: 'read',
		description:
			'Returns every test in the environment. A test is a scripted conversation replayed against the agent. The call takes no paging parameters, so one request yields the whole set.',
	},
	'tests.update': {
		riskLevel: 'write',
		description:
			'Changes an existing test in place. The response carries only a confirmation message, so refetch the test to read its new values.',
	},
	'tools.create': {
		riskLevel: 'write',
		description:
			'Adds a tool to the environment, or gives the agent a workflow tool. A tool is something a playbook can call during a conversation. Message text and default input values are plain strings, and the response carries the ID that later calls address it by.',
	},
	'tools.createMany': {
		riskLevel: 'write',
		description:
			'Adds several tools to the environment in one request, each taking the fields the single-create call takes, with message text and default input values as plain strings. The response carries the created tools in the same shape the list call returns.',
	},
	'tools.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single tool by ID, including a workflow tool. A tool is something a playbook can call during a conversation. The response carries only a confirmation message, so refetch the tools to see what is left.',
	},
	'tools.get': {
		riskLevel: 'read',
		description:
			'Returns a single tool by ID, including a workflow tool, with the fields that define it. A tool is something a playbook can call during a conversation.',
	},
	'tools.list': {
		riskLevel: 'read',
		description:
			'Returns every tool in the environment, including workflow tools. A tool is something a playbook can call during a conversation. The call takes no paging parameters, so one request yields the whole set.',
	},
	'tools.move': {
		riskLevel: 'write',
		description:
			'Move a tool attachment to the agent or to a playbook. It keeps its ID, its fields and its messages.',
	},
	'tools.update': {
		riskLevel: 'write',
		description:
			'Changes an existing tool attachment in place, taking message text and default input values as plain strings. The response lists any references that did not resolve; read the tool again to see its new values.',
	},
	'transcriptProperties.create': {
		riskLevel: 'write',
		description:
			'Adds a transcript property to the project, a label you define once and then set on individual conversations. The response carries the ID that later calls address it by.',
	},
	'transcriptProperties.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single transcript property by ID. A transcript property is a label you define once and then set on individual conversations. The response carries only a confirmation message, so refetch the transcript properties to see what is left.',
	},
	'transcriptProperties.get': {
		riskLevel: 'read',
		description:
			'Returns a single transcript property by ID, with the fields that define it. A transcript property is a label you define once and then set on individual conversations.',
	},
	'transcriptProperties.list': {
		riskLevel: 'read',
		description:
			'Returns every transcript property in the project. A transcript property is a label you define once and then set on individual conversations. The call takes no paging parameters, so one request yields the whole set.',
	},
	'transcriptProperties.setValue': {
		riskLevel: 'write',
		description:
			'Sets a property’s value on one conversation. Defining the property and setting it are separate calls, so the definition is reused across every transcript that carries it.',
	},
	'transcriptProperties.update': {
		riskLevel: 'write',
		description:
			'Changes an existing transcript property in place. The response carries only a confirmation message, so refetch the transcript property to read its new values.',
	},
	'transcripts.get': {
		riskLevel: 'read',
		description: 'Get a transcript by ID, in the chosen view.',
	},
	'transcripts.grep': {
		riskLevel: 'read',
		description: 'Find a pattern in the dialogue of many transcripts.',
	},
	'transcripts.listFiles': {
		riskLevel: 'read',
		description: 'List transcript files.',
	},
	'transcripts.queryLogs': {
		riskLevel: 'read',
		description: 'Query transcript logs.',
	},
	'transcripts.search': {
		riskLevel: 'read',
		description:
			'Search transcripts by project ID, one compact row per transcript.',
	},
	'variables.create': {
		riskLevel: 'write',
		description:
			'Adds a variable to the project, a named slot of project state an agent can read and write. The name takes letters, digits and underscores only, up to 64 characters, and must not already be used by a variable or entity in the environment. The response carries the ID that later calls address it by.',
	},
	'variables.createMany': {
		riskLevel: 'write',
		description: 'Create many variables.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single variable by ID. A variable is a named slot of project state an agent can read and write. The response carries only a confirmation message, so refetch the variables to see what is left.',
	},
	'variables.get': {
		riskLevel: 'read',
		description:
			'Returns a single variable by ID, with the fields that define it. A variable is a named slot of project state an agent can read and write.',
	},
	'variables.list': {
		riskLevel: 'read',
		description:
			'Returns every variable in the project. A variable is a named slot of project state an agent can read and write. The call takes no paging parameters, so one request yields the whole set.',
	},
	'variables.update': {
		riskLevel: 'write',
		description:
			'Changes an existing variable in place. Send `name` only when renaming, because a new name must use letters, digits and underscores and be unused by any variable or entity in the environment. The response carries only a confirmation message, so refetch the variable to read its new values.',
	},
	'widget.get': {
		riskLevel: 'read',
		description:
			"Returns the widget configuration stored on the environment's draft version: which surface the embed runs and the settings of each surface. Visitors see the published version, so this can differ from the live site until the environment is published.",
	},
	'widget.getSnippet': {
		riskLevel: 'read',
		description:
			"Returns the script tag that embeds the chat widget on a website, filled in for this project and environment, to place before each page's closing body tag.",
	},
	'widget.update': {
		riskLevel: 'write',
		description:
			"Changes the widget configuration on the environment's draft version, such as its surface, colors, launcher, disclaimers, or approved domains. The change reaches visitors once the environment is published.",
	},
	'workflows.addActions': {
		riskLevel: 'write',
		description:
			"Adds port actions to one exit of a step. They run in order when the conversation leaves through that exit, before the path reaches the next block. Add 1 to 10 at a time, and send the exit's current action IDs as `expectedActions`.",
	},
	'workflows.addBlocks': {
		riskLevel: 'write',
		description:
			'Creates up to 20 blocks with their steps in one write, links them to each other and to existing blocks, and can link existing ports to them. The server places the new blocks, so the request carries no coordinates.',
	},
	'workflows.addBranch': {
		riskLevel: 'write',
		description:
			'Gives a Condition, Buttons, Card, Carousel, Code or Crew step one more way out. When you send `to`, the call also links the new branch to a block.',
	},
	'workflows.arrangeBlocks': {
		riskLevel: 'write',
		description: 'Arrange workflow blocks.',
	},
	'workflows.create': {
		riskLevel: 'write',
		description:
			"Builds a whole workflow in one request, including its blocks, steps, branches and the links between blocks. The new workflow is not reachable by the agent until you add it to the agent's workflows and write a routing rule for it.",
	},
	'workflows.createBlock': {
		riskLevel: 'write',
		description:
			'Adds a block of 1 to 20 steps to an existing workflow, placed next to `placement.afterBlockID`. When you send `from`, the call also links that port to the new block and replaces the block that port led to. If other edits keep changing the workflow while the call saves, it returns 409 and writes nothing.',
	},
	'workflows.delete': {
		riskLevel: 'destructive',
		description:
			"Removes the workflow from the environment. The agent's routing can still name it, so check the agent's rules. The response carries only a confirmation message, so refetch the workflows to see what is left.",
	},
	'workflows.deleteBlock': {
		riskLevel: 'destructive',
		description: 'Delete workflow block.',
	},
	'workflows.deleteBranch': {
		riskLevel: 'destructive',
		description: 'Delete workflow branch.',
	},
	'workflows.deleteStep': {
		riskLevel: 'destructive',
		description: 'Delete workflow step.',
	},
	'workflows.duplicate': {
		riskLevel: 'write',
		description:
			'Copies a workflow under the name you give. The copy gets its own copies of the messages, prompts, playbooks and Operator agents its steps use, while block and step IDs stay the same.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'Reads a workflow as blocks of steps, each with its kind, content and links. Messages and prompts appear as IDs, not their text. Read it before any edit to get the block and step IDs.',
	},
	'workflows.getRaw': {
		riskLevel: 'read',
		description:
			"Returns the workflow's canvas nodes as they are stored, with real coordinates, as a map keyed by node ID. Pass blockIDs to narrow the read to some blocks; it is larger than the standard workflow read, so use it only when that read cannot answer.",
	},
	'workflows.getStep': {
		riskLevel: 'read',
		description:
			"Reads a single step without fetching the whole workflow. An action ID from an exit's actions reads the same way.",
	},
	'workflows.insertStep': {
		riskLevel: 'write',
		description: 'Insert workflow step.',
	},
	'workflows.link': {
		riskLevel: 'write',
		description:
			'Wires an exit of a step to a block, replacing whatever the port led to before. If other edits keep changing the workflow while the call saves, it returns 409 and writes nothing; read the workflow again and resend.',
	},
	'workflows.linkMany': {
		riskLevel: 'write',
		description:
			'Points up to 50 ports at blocks in one write. Every link is checked before anything is saved, and they save together; a port that led elsewhere now leads to the new block and keeps its actions.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			"Returns a page of the environment's workflows with the IDs the other workflow operations take. A workflow is a graph of blocks and steps the agent can run; send `nextCursor` as `cursor` for the next page.",
	},
	'workflows.reorderActions': {
		riskLevel: 'write',
		description: 'Reorder port actions.',
	},
	'workflows.replaceAction': {
		riskLevel: 'write',
		description:
			'Replaces one action on a block exit with a new action of any kind, keeping its place in the run order. The new action gets a new ID, and an action that ends the path drops the link the exit had.',
	},
	'workflows.splitBlock': {
		riskLevel: 'write',
		description: 'Split workflow block.',
	},
	'workflows.unlink': {
		riskLevel: 'destructive',
		description:
			'Disconnects an exit so the path stops there. No step or block is deleted, and any actions on the exit stay.',
	},
	'workflows.update': {
		riskLevel: 'write',
		description:
			"Changes a workflow's name, description or folder. It does not edit blocks or steps; use the block and step operations for that.",
	},
	'workflows.updateBlock': {
		riskLevel: 'write',
		description:
			"Changes a block's name or color. Its steps and links stay as they are.",
	},
	'workflows.updateBranch': {
		riskLevel: 'write',
		description: 'Update workflow branch.',
	},
	'workflows.updateStep': {
		riskLevel: 'write',
		description: 'Update workflow step.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'Adds a workspace to the account, the container that groups projects and the people who work on them. The response carries the ID that later calls address it by.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a single workspace by ID. A workspace is the container that groups projects and the people who work on them. The response carries only a confirmation message, so refetch the workspaces to see what is left.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			'Returns a single workspace by ID, with the fields that define it. A workspace is the container that groups projects and the people who work on them.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'Returns every workspace in the account. A workspace is the container that groups projects and the people who work on them. The call takes no paging parameters, so one request yields the whole set.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description:
			'Changes an existing workspace in place. The response carries only a confirmation message, so refetch the workspace to read its new values.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof voiceflowEndpointsNested
>;
