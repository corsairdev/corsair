// Generated with endpoints/operation-types.ts from Egnyte's OpenAPI spec:
// one entry per operation in egnyte-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { egnyteSchemaEntry } from './openapi-schema';
import { createEgnyteOperation as op } from './operations';

export const egnyteEndpointsNested = {
	ai: {
		agentsAsk: {
			create: op('ai.agentsAsk.create'),
			getStatus: op('ai.agentsAsk.getStatus'),
		},
		agentsList: {
			list: op('ai.agentsList.list'),
		},
		assistant: {
			getStatus: op('ai.assistant.getStatus'),
		},
		assistantAsk: {
			create: op('ai.assistantAsk.create'),
		},
		documentAsk: {
			create: op('ai.documentAsk.create'),
		},
		documentSummary: {
			create: op('ai.documentSummary.create'),
		},
	},
	audit: {
		etmf: {
			create: op('audit.etmf.create'),
		},
		files: {
			create: op('audit.files.create'),
		},
		get: op('audit.get'),
		groups: {
			create: op('audit.groups.create'),
		},
		jobs: {
			get: op('audit.jobs.get'),
		},
		logins: {
			create: op('audit.logins.create'),
		},
		permissions: {
			create: op('audit.permissions.create'),
		},
		qualityDocs: {
			create: op('audit.qualityDocs.create'),
		},
		qualityDocsCategories: {
			create: op('audit.qualityDocsCategories.create'),
		},
		qualityDocsCourses: {
			create: op('audit.qualityDocsCourses.create'),
		},
		snapshotRestore: {
			create: op('audit.snapshotRestore.create'),
		},
		stream: op('audit.stream'),
		streamFiltered: op('audit.streamFiltered'),
		uploadRequests: {
			create: op('audit.uploadRequests.create'),
		},
		users: {
			create: op('audit.users.create'),
		},
		workflowTemplates: {
			create: op('audit.workflowTemplates.create'),
		},
		workflows: {
			create: op('audit.workflows.create'),
		},
		workgroupSettings: {
			create: op('audit.workgroupSettings.create'),
		},
	},
	bookmarks: {
		create: op('bookmarks.create'),
		delete: op('bookmarks.delete'),
		get: op('bookmarks.get'),
		list: op('bookmarks.list'),
	},
	controlledDocs: {
		assignments: {
			import: op('controlledDocs.assignments.import'),
		},
		documents: {
			import: op('controlledDocs.documents.import'),
		},
	},
	documentPortal: {
		settings: {
			get: op('documentPortal.settings.get'),
		},
		workspaces: {
			create: op('documentPortal.workspaces.create'),
			list: op('documentPortal.workspaces.list'),
		},
	},
	egnyteSign: {
		signatureRequests: {
			cancel: op('egnyteSign.signatureRequests.cancel'),
			create: op('egnyteSign.signatureRequests.create'),
		},
		signatureRequestsMyRequests: {
			list: op('egnyteSign.signatureRequestsMyRequests.list'),
		},
		signatureRequestsSentRequests: {
			list: op('egnyteSign.signatureRequestsSentRequests.list'),
		},
		templates: {
			get: op('egnyteSign.templates.get'),
			list: op('egnyteSign.templates.list'),
		},
	},
	etmf: {
		studies: {
			list: op('etmf.studies.list'),
		},
		studiesArtifacts: {
			list: op('etmf.studiesArtifacts.list'),
		},
		studiesDocuments: {
			create: op('etmf.studiesDocuments.create'),
		},
		studiesDocumentsListing: {
			create: op('etmf.studiesDocumentsListing.create'),
		},
		studiesFilingLevels: {
			list: op('etmf.studiesFilingLevels.list'),
		},
	},
	events: {
		cursor: {
			get: op('events.cursor.get'),
		},
		list: op('events.list'),
		listWithDetails: op('events.listWithDetails'),
	},
	files: {
		delete: op('files.delete'),
		deleteById: op('files.deleteById'),
		download: op('files.download'),
		downloadById: op('files.downloadById'),
		get: op('files.get'),
		getById: op('files.getById'),
		getFolderStats: op('files.getFolderStats'),
		perform: op('files.perform'),
		performById: op('files.performById'),
		updateOptions: op('files.updateOptions'),
		upload: op('files.upload'),
		uploadChunk: op('files.uploadChunk'),
		uploadChunkById: op('files.uploadChunkById'),
	},
	fs: {
		create: op('fs.create'),
		get: op('fs.get'),
		idsFileProperties: {
			get: op('fs.idsFileProperties.get'),
			replace: op('fs.idsFileProperties.replace'),
		},
		idsFolderProperties: {
			get: op('fs.idsFolderProperties.get'),
			replace: op('fs.idsFolderProperties.replace'),
		},
		trash: {
			create: op('fs.trash.create'),
			list: op('fs.trash.list'),
		},
		trashTotalcount: {
			get: op('fs.trashTotalcount.get'),
		},
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		replace: op('groups.replace'),
		update: op('groups.update'),
	},
	hybridSearch: {
		create: op('hybridSearch.create'),
	},
	insights: {
		files: {
			list: op('insights.files.list'),
		},
	},
	links: {
		create: op('links.create'),
		createWithDetails: op('links.createWithDetails'),
		delete: op('links.delete'),
		get: op('links.get'),
		getDetails: op('links.getDetails'),
		list: op('links.list'),
		listIds: op('links.listIds'),
	},
	notes: {
		create: op('notes.create'),
		deleteByNoteId: op('notes.deleteByNoteId'),
		deleteByUUID: op('notes.deleteByUUID'),
		getByNoteId: op('notes.getByNoteId'),
		getByUUID: op('notes.getByUUID'),
		list: op('notes.list'),
	},
	perms: {
		create: op('perms.create'),
		get: op('perms.get'),
		user: {
			get: op('perms.user.get'),
		},
	},
	procore: {
		companyProjects: {
			list: op('procore.companyProjects.list'),
		},
		sync: {
			create: op('procore.sync.create'),
			delete: op('procore.sync.delete'),
			get: op('procore.sync.get'),
			list: op('procore.sync.list'),
			update: op('procore.sync.update'),
		},
	},
	projectFolders: {
		create: op('projectFolders.create'),
		get: op('projectFolders.get'),
		list: op('projectFolders.list'),
	},
	properties: {
		namespace: {
			create: op('properties.namespace.create'),
			delete: op('properties.namespace.delete'),
			get: op('properties.namespace.get'),
			list: op('properties.namespace.list'),
			update: op('properties.namespace.update'),
		},
		namespaceKeys: {
			create: op('properties.namespaceKeys.create'),
			delete: op('properties.namespaceKeys.delete'),
			update: op('properties.namespaceKeys.update'),
		},
		namespaceKeysData: {
			update: op('properties.namespaceKeysData.update'),
			updateMany: op('properties.namespaceKeysData.updateMany'),
		},
		projectTagCustomFields: {
			create: op('properties.projectTagCustomFields.create'),
			delete: op('properties.projectTagCustomFields.delete'),
			list: op('properties.projectTagCustomFields.list'),
			update: op('properties.projectTagCustomFields.update'),
		},
		projectTagCustomFieldsData: {
			update: op('properties.projectTagCustomFieldsData.update'),
		},
	},
	scim: {
		groups: {
			create: op('scim.groups.create'),
			get: op('scim.groups.get'),
			replace: op('scim.groups.replace'),
			update: op('scim.groups.update'),
		},
		users: {
			create: op('scim.users.create'),
			get: op('scim.users.get'),
			replace: op('scim.users.replace'),
			update: op('scim.users.update'),
		},
	},
	search: {
		list: op('search.list'),
		query: op('search.query'),
		queryBasic: op('search.queryBasic'),
	},
	sfdc: {
		foldermap: {
			get: op('sfdc.foldermap.get'),
		},
	},
	uploadRequests: {
		create: op('uploadRequests.create'),
		templates: {
			list: op('uploadRequests.templates.list'),
		},
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getStatus: op('webhooks.getStatus'),
		list: op('webhooks.list'),
		replace: op('webhooks.replace'),
		setStatus: op('webhooks.setStatus'),
	},
	workflows: {
		cancel: op('workflows.cancel'),
		create: op('workflows.create'),
		get: op('workflows.get'),
		list: op('workflows.list'),
		tasks: {
			list: op('workflows.tasks.list'),
		},
		tasksCompletionSignal: {
			create: op('workflows.tasksCompletionSignal.create'),
		},
	},
} as const;

export const egnyteEndpointSchemas = {
	'ai.agentsAsk.create': egnyteSchemaEntry('ai.agentsAsk.create'),
	'ai.agentsAsk.getStatus': egnyteSchemaEntry('ai.agentsAsk.getStatus'),
	'ai.agentsList.list': egnyteSchemaEntry('ai.agentsList.list'),
	'ai.assistant.getStatus': egnyteSchemaEntry('ai.assistant.getStatus'),
	'ai.assistantAsk.create': egnyteSchemaEntry('ai.assistantAsk.create'),
	'ai.documentAsk.create': egnyteSchemaEntry('ai.documentAsk.create'),
	'ai.documentSummary.create': egnyteSchemaEntry('ai.documentSummary.create'),
	'audit.etmf.create': egnyteSchemaEntry('audit.etmf.create'),
	'audit.files.create': egnyteSchemaEntry('audit.files.create'),
	'audit.get': egnyteSchemaEntry('audit.get'),
	'audit.groups.create': egnyteSchemaEntry('audit.groups.create'),
	'audit.jobs.get': egnyteSchemaEntry('audit.jobs.get'),
	'audit.logins.create': egnyteSchemaEntry('audit.logins.create'),
	'audit.permissions.create': egnyteSchemaEntry('audit.permissions.create'),
	'audit.qualityDocs.create': egnyteSchemaEntry('audit.qualityDocs.create'),
	'audit.qualityDocsCategories.create': egnyteSchemaEntry(
		'audit.qualityDocsCategories.create',
	),
	'audit.qualityDocsCourses.create': egnyteSchemaEntry(
		'audit.qualityDocsCourses.create',
	),
	'audit.snapshotRestore.create': egnyteSchemaEntry(
		'audit.snapshotRestore.create',
	),
	'audit.stream': egnyteSchemaEntry('audit.stream'),
	'audit.streamFiltered': egnyteSchemaEntry('audit.streamFiltered'),
	'audit.uploadRequests.create': egnyteSchemaEntry(
		'audit.uploadRequests.create',
	),
	'audit.users.create': egnyteSchemaEntry('audit.users.create'),
	'audit.workflowTemplates.create': egnyteSchemaEntry(
		'audit.workflowTemplates.create',
	),
	'audit.workflows.create': egnyteSchemaEntry('audit.workflows.create'),
	'audit.workgroupSettings.create': egnyteSchemaEntry(
		'audit.workgroupSettings.create',
	),
	'bookmarks.create': egnyteSchemaEntry('bookmarks.create'),
	'bookmarks.delete': egnyteSchemaEntry('bookmarks.delete'),
	'bookmarks.get': egnyteSchemaEntry('bookmarks.get'),
	'bookmarks.list': egnyteSchemaEntry('bookmarks.list'),
	'controlledDocs.assignments.import': egnyteSchemaEntry(
		'controlledDocs.assignments.import',
	),
	'controlledDocs.documents.import': egnyteSchemaEntry(
		'controlledDocs.documents.import',
	),
	'documentPortal.settings.get': egnyteSchemaEntry(
		'documentPortal.settings.get',
	),
	'documentPortal.workspaces.create': egnyteSchemaEntry(
		'documentPortal.workspaces.create',
	),
	'documentPortal.workspaces.list': egnyteSchemaEntry(
		'documentPortal.workspaces.list',
	),
	'egnyteSign.signatureRequests.cancel': egnyteSchemaEntry(
		'egnyteSign.signatureRequests.cancel',
	),
	'egnyteSign.signatureRequests.create': egnyteSchemaEntry(
		'egnyteSign.signatureRequests.create',
	),
	'egnyteSign.signatureRequestsMyRequests.list': egnyteSchemaEntry(
		'egnyteSign.signatureRequestsMyRequests.list',
	),
	'egnyteSign.signatureRequestsSentRequests.list': egnyteSchemaEntry(
		'egnyteSign.signatureRequestsSentRequests.list',
	),
	'egnyteSign.templates.get': egnyteSchemaEntry('egnyteSign.templates.get'),
	'egnyteSign.templates.list': egnyteSchemaEntry('egnyteSign.templates.list'),
	'etmf.studies.list': egnyteSchemaEntry('etmf.studies.list'),
	'etmf.studiesArtifacts.list': egnyteSchemaEntry('etmf.studiesArtifacts.list'),
	'etmf.studiesDocuments.create': egnyteSchemaEntry(
		'etmf.studiesDocuments.create',
	),
	'etmf.studiesDocumentsListing.create': egnyteSchemaEntry(
		'etmf.studiesDocumentsListing.create',
	),
	'etmf.studiesFilingLevels.list': egnyteSchemaEntry(
		'etmf.studiesFilingLevels.list',
	),
	'events.cursor.get': egnyteSchemaEntry('events.cursor.get'),
	'events.list': egnyteSchemaEntry('events.list'),
	'events.listWithDetails': egnyteSchemaEntry('events.listWithDetails'),
	'files.delete': egnyteSchemaEntry('files.delete'),
	'files.deleteById': egnyteSchemaEntry('files.deleteById'),
	'files.download': egnyteSchemaEntry('files.download'),
	'files.downloadById': egnyteSchemaEntry('files.downloadById'),
	'files.get': egnyteSchemaEntry('files.get'),
	'files.getById': egnyteSchemaEntry('files.getById'),
	'files.getFolderStats': egnyteSchemaEntry('files.getFolderStats'),
	'files.perform': egnyteSchemaEntry('files.perform'),
	'files.performById': egnyteSchemaEntry('files.performById'),
	'files.updateOptions': egnyteSchemaEntry('files.updateOptions'),
	'files.upload': egnyteSchemaEntry('files.upload'),
	'files.uploadChunk': egnyteSchemaEntry('files.uploadChunk'),
	'files.uploadChunkById': egnyteSchemaEntry('files.uploadChunkById'),
	'fs.create': egnyteSchemaEntry('fs.create'),
	'fs.get': egnyteSchemaEntry('fs.get'),
	'fs.idsFileProperties.get': egnyteSchemaEntry('fs.idsFileProperties.get'),
	'fs.idsFileProperties.replace': egnyteSchemaEntry(
		'fs.idsFileProperties.replace',
	),
	'fs.idsFolderProperties.get': egnyteSchemaEntry('fs.idsFolderProperties.get'),
	'fs.idsFolderProperties.replace': egnyteSchemaEntry(
		'fs.idsFolderProperties.replace',
	),
	'fs.trash.create': egnyteSchemaEntry('fs.trash.create'),
	'fs.trash.list': egnyteSchemaEntry('fs.trash.list'),
	'fs.trashTotalcount.get': egnyteSchemaEntry('fs.trashTotalcount.get'),
	'groups.create': egnyteSchemaEntry('groups.create'),
	'groups.delete': egnyteSchemaEntry('groups.delete'),
	'groups.get': egnyteSchemaEntry('groups.get'),
	'groups.list': egnyteSchemaEntry('groups.list'),
	'groups.replace': egnyteSchemaEntry('groups.replace'),
	'groups.update': egnyteSchemaEntry('groups.update'),
	'hybridSearch.create': egnyteSchemaEntry('hybridSearch.create'),
	'insights.files.list': egnyteSchemaEntry('insights.files.list'),
	'links.create': egnyteSchemaEntry('links.create'),
	'links.createWithDetails': egnyteSchemaEntry('links.createWithDetails'),
	'links.delete': egnyteSchemaEntry('links.delete'),
	'links.get': egnyteSchemaEntry('links.get'),
	'links.getDetails': egnyteSchemaEntry('links.getDetails'),
	'links.list': egnyteSchemaEntry('links.list'),
	'links.listIds': egnyteSchemaEntry('links.listIds'),
	'notes.create': egnyteSchemaEntry('notes.create'),
	'notes.deleteByNoteId': egnyteSchemaEntry('notes.deleteByNoteId'),
	'notes.deleteByUUID': egnyteSchemaEntry('notes.deleteByUUID'),
	'notes.getByNoteId': egnyteSchemaEntry('notes.getByNoteId'),
	'notes.getByUUID': egnyteSchemaEntry('notes.getByUUID'),
	'notes.list': egnyteSchemaEntry('notes.list'),
	'perms.create': egnyteSchemaEntry('perms.create'),
	'perms.get': egnyteSchemaEntry('perms.get'),
	'perms.user.get': egnyteSchemaEntry('perms.user.get'),
	'procore.companyProjects.list': egnyteSchemaEntry(
		'procore.companyProjects.list',
	),
	'procore.sync.create': egnyteSchemaEntry('procore.sync.create'),
	'procore.sync.delete': egnyteSchemaEntry('procore.sync.delete'),
	'procore.sync.get': egnyteSchemaEntry('procore.sync.get'),
	'procore.sync.list': egnyteSchemaEntry('procore.sync.list'),
	'procore.sync.update': egnyteSchemaEntry('procore.sync.update'),
	'projectFolders.create': egnyteSchemaEntry('projectFolders.create'),
	'projectFolders.get': egnyteSchemaEntry('projectFolders.get'),
	'projectFolders.list': egnyteSchemaEntry('projectFolders.list'),
	'properties.namespace.create': egnyteSchemaEntry(
		'properties.namespace.create',
	),
	'properties.namespace.delete': egnyteSchemaEntry(
		'properties.namespace.delete',
	),
	'properties.namespace.get': egnyteSchemaEntry('properties.namespace.get'),
	'properties.namespace.list': egnyteSchemaEntry('properties.namespace.list'),
	'properties.namespace.update': egnyteSchemaEntry(
		'properties.namespace.update',
	),
	'properties.namespaceKeys.create': egnyteSchemaEntry(
		'properties.namespaceKeys.create',
	),
	'properties.namespaceKeys.delete': egnyteSchemaEntry(
		'properties.namespaceKeys.delete',
	),
	'properties.namespaceKeys.update': egnyteSchemaEntry(
		'properties.namespaceKeys.update',
	),
	'properties.namespaceKeysData.update': egnyteSchemaEntry(
		'properties.namespaceKeysData.update',
	),
	'properties.namespaceKeysData.updateMany': egnyteSchemaEntry(
		'properties.namespaceKeysData.updateMany',
	),
	'properties.projectTagCustomFields.create': egnyteSchemaEntry(
		'properties.projectTagCustomFields.create',
	),
	'properties.projectTagCustomFields.delete': egnyteSchemaEntry(
		'properties.projectTagCustomFields.delete',
	),
	'properties.projectTagCustomFields.list': egnyteSchemaEntry(
		'properties.projectTagCustomFields.list',
	),
	'properties.projectTagCustomFields.update': egnyteSchemaEntry(
		'properties.projectTagCustomFields.update',
	),
	'properties.projectTagCustomFieldsData.update': egnyteSchemaEntry(
		'properties.projectTagCustomFieldsData.update',
	),
	'scim.groups.create': egnyteSchemaEntry('scim.groups.create'),
	'scim.groups.get': egnyteSchemaEntry('scim.groups.get'),
	'scim.groups.replace': egnyteSchemaEntry('scim.groups.replace'),
	'scim.groups.update': egnyteSchemaEntry('scim.groups.update'),
	'scim.users.create': egnyteSchemaEntry('scim.users.create'),
	'scim.users.get': egnyteSchemaEntry('scim.users.get'),
	'scim.users.replace': egnyteSchemaEntry('scim.users.replace'),
	'scim.users.update': egnyteSchemaEntry('scim.users.update'),
	'search.list': egnyteSchemaEntry('search.list'),
	'search.query': egnyteSchemaEntry('search.query'),
	'search.queryBasic': egnyteSchemaEntry('search.queryBasic'),
	'sfdc.foldermap.get': egnyteSchemaEntry('sfdc.foldermap.get'),
	'uploadRequests.create': egnyteSchemaEntry('uploadRequests.create'),
	'uploadRequests.templates.list': egnyteSchemaEntry(
		'uploadRequests.templates.list',
	),
	'users.create': egnyteSchemaEntry('users.create'),
	'users.delete': egnyteSchemaEntry('users.delete'),
	'users.get': egnyteSchemaEntry('users.get'),
	'users.getCurrent': egnyteSchemaEntry('users.getCurrent'),
	'users.list': egnyteSchemaEntry('users.list'),
	'users.update': egnyteSchemaEntry('users.update'),
	'webhooks.create': egnyteSchemaEntry('webhooks.create'),
	'webhooks.delete': egnyteSchemaEntry('webhooks.delete'),
	'webhooks.get': egnyteSchemaEntry('webhooks.get'),
	'webhooks.getStatus': egnyteSchemaEntry('webhooks.getStatus'),
	'webhooks.list': egnyteSchemaEntry('webhooks.list'),
	'webhooks.replace': egnyteSchemaEntry('webhooks.replace'),
	'webhooks.setStatus': egnyteSchemaEntry('webhooks.setStatus'),
	'workflows.cancel': egnyteSchemaEntry('workflows.cancel'),
	'workflows.create': egnyteSchemaEntry('workflows.create'),
	'workflows.get': egnyteSchemaEntry('workflows.get'),
	'workflows.list': egnyteSchemaEntry('workflows.list'),
	'workflows.tasks.list': egnyteSchemaEntry('workflows.tasks.list'),
	'workflows.tasksCompletionSignal.create': egnyteSchemaEntry(
		'workflows.tasksCompletionSignal.create',
	),
} satisfies RequiredPluginEndpointSchemas<typeof egnyteEndpointsNested>;

export const egnyteEndpointMeta = {
	'ai.agentsAsk.create': {
		riskLevel: 'destructive',
		description: 'Ask a question to an agent.',
	},
	'ai.agentsAsk.getStatus': {
		riskLevel: 'read',
		description: 'Get agent execution status.',
	},
	'ai.agentsList.list': {
		riskLevel: 'read',
		description: 'List agents (GET /pubapi/v1/ai/agents/list).',
	},
	'ai.assistant.getStatus': {
		riskLevel: 'read',
		description: 'Get AI Assistant execution status.',
	},
	'ai.assistantAsk.create': {
		riskLevel: 'destructive',
		description: 'Ask AI Assistant a question (async).',
	},
	'ai.documentAsk.create': {
		riskLevel: 'destructive',
		description: 'Ask a question about a document.',
	},
	'ai.documentSummary.create': {
		riskLevel: 'destructive',
		description: 'Summarize a document.',
	},
	'audit.etmf.create': {
		riskLevel: 'write',
		description: 'Create eTMF Audit Report.',
	},
	'audit.files.create': {
		riskLevel: 'write',
		description: 'Create File Audit Report.',
	},
	'audit.get': {
		riskLevel: 'read',
		description: 'Retrieve Audit Report.',
	},
	'audit.groups.create': {
		riskLevel: 'destructive',
		description: 'Create Group Provisioning Audit Report.',
	},
	'audit.jobs.get': {
		riskLevel: 'read',
		description: 'Check Audit Report Generation Status.',
	},
	'audit.logins.create': {
		riskLevel: 'write',
		description: 'Create Login Audit Report.',
	},
	'audit.permissions.create': {
		riskLevel: 'write',
		description: 'Create Permissions Audit Report.',
	},
	'audit.qualityDocs.create': {
		riskLevel: 'write',
		description: 'Create Quality Docs Audit Report.',
	},
	'audit.qualityDocsCategories.create': {
		riskLevel: 'write',
		description: 'Create Quality Docs Categories Audit Report.',
	},
	'audit.qualityDocsCourses.create': {
		riskLevel: 'write',
		description: 'Create Quality Docs Courses Audit Report.',
	},
	'audit.snapshotRestore.create': {
		riskLevel: 'write',
		description: 'Create Snapshot Restore Audit Report.',
	},
	'audit.stream': {
		riskLevel: 'read',
		description: 'Retrieve Audit Events (stream via GET).',
	},
	'audit.streamFiltered': {
		riskLevel: 'read',
		description: 'Retrieve Audit Events (stream via POST).',
	},
	'audit.uploadRequests.create': {
		riskLevel: 'destructive',
		description: 'Create Upload Requests Audit Report.',
	},
	'audit.users.create': {
		riskLevel: 'destructive',
		description: 'Create User Provisioning Audit Report.',
	},
	'audit.workflowTemplates.create': {
		riskLevel: 'write',
		description: 'Create Workflow Templates Audit Report.',
	},
	'audit.workflows.create': {
		riskLevel: 'destructive',
		description: 'Create Workflow Audit Report.',
	},
	'audit.workgroupSettings.create': {
		riskLevel: 'write',
		description: 'Create Configuration Settings Audit Report.',
	},
	'bookmarks.create': {
		riskLevel: 'write',
		description: 'Create Bookmark (POST /pubapi/v1/bookmarks).',
	},
	'bookmarks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Bookmark (DELETE /pubapi/v1/bookmarks/{id}).',
	},
	'bookmarks.get': {
		riskLevel: 'read',
		description: 'Get Bookmark by ID (GET /pubapi/v1/bookmarks/{id}).',
	},
	'bookmarks.list': {
		riskLevel: 'read',
		description: 'List Bookmarks (GET /pubapi/v1/bookmarks).',
	},
	'controlledDocs.assignments.import': {
		riskLevel: 'write',
		description: 'Import Training Assignments.',
	},
	'controlledDocs.documents.import': {
		riskLevel: 'write',
		description:
			'Import a Document (POST /pubapi/v1/controlled-docs/documents/import).',
	},
	'documentPortal.settings.get': {
		riskLevel: 'read',
		description: 'Get Document Portal Settings.',
	},
	'documentPortal.workspaces.create': {
		riskLevel: 'write',
		description:
			'Create Workspace (POST /pubapi/v1/document-portal/workspaces).',
	},
	'documentPortal.workspaces.list': {
		riskLevel: 'read',
		description: 'List Workspaces (GET /pubapi/v1/document-portal/workspaces).',
	},
	'egnyteSign.signatureRequests.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel Signature Request.',
	},
	'egnyteSign.signatureRequests.create': {
		riskLevel: 'destructive',
		description: 'Create Signature Request.',
	},
	'egnyteSign.signatureRequestsMyRequests.list': {
		riskLevel: 'read',
		description: 'List Assigned Signature Requests.',
	},
	'egnyteSign.signatureRequestsSentRequests.list': {
		riskLevel: 'read',
		description: 'List Sent Signature Requests.',
	},
	'egnyteSign.templates.get': {
		riskLevel: 'read',
		description: 'Get Template Details.',
	},
	'egnyteSign.templates.list': {
		riskLevel: 'read',
		description: 'List Templates (GET /pubapi/v1/egnyte-sign/templates).',
	},
	'etmf.studies.list': {
		riskLevel: 'read',
		description: 'List Studies (GET /pubapi/v1/etmf/studies).',
	},
	'etmf.studiesArtifacts.list': {
		riskLevel: 'read',
		description: 'List Artifacts and Milestones.',
	},
	'etmf.studiesDocuments.create': {
		riskLevel: 'write',
		description:
			'Add Documents (POST /pubapi/v1/etmf/studies/{studyId}/documents).',
	},
	'etmf.studiesDocumentsListing.create': {
		riskLevel: 'read',
		description:
			'List Documents (POST /pubapi/v1/etmf/studies/{studyId}/documents/listing).',
	},
	'etmf.studiesFilingLevels.list': {
		riskLevel: 'read',
		description:
			'List Filing Levels (GET /pubapi/v1/etmf/studies/{studyId}/filing-levels).',
	},
	'events.cursor.get': {
		riskLevel: 'read',
		description: 'Get a cursor for the events stream.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List events (version 1).',
	},
	'events.listWithDetails': {
		riskLevel: 'read',
		description: 'List events (version 2).',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file or folder.',
	},
	'files.deleteById': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file or folder by ID.',
	},
	'files.download': {
		riskLevel: 'read',
		description: 'Download file content by path.',
	},
	'files.downloadById': {
		riskLevel: 'read',
		description: 'Download file content by file ID.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Retrieve file or folder metadata.',
	},
	'files.getById': {
		riskLevel: 'read',
		description: 'Retrieve file or folder metadata by ID.',
	},
	'files.getFolderStats': {
		riskLevel: 'read',
		description: 'Get folder statistics by ID.',
	},
	'files.perform': {
		riskLevel: 'write',
		description: 'Perform a file or folder operation.',
	},
	'files.performById': {
		riskLevel: 'write',
		description: 'Perform a file or folder operation by ID.',
	},
	'files.updateOptions': {
		riskLevel: 'write',
		description: 'Modify folder options.',
	},
	'files.upload': {
		riskLevel: 'write',
		description: 'Upload file content by path.',
	},
	'files.uploadChunk': {
		riskLevel: 'write',
		description: 'Chunked upload by path.',
	},
	'files.uploadChunkById': {
		riskLevel: 'write',
		description: 'Chunked upload by file ID.',
	},
	'fs.create': {
		riskLevel: 'write',
		description: 'Perform a file or folder operation (v2).',
	},
	'fs.get': {
		riskLevel: 'read',
		description: 'Retrieve file or folder metadata (v2).',
	},
	'fs.idsFileProperties.get': {
		riskLevel: 'read',
		description: 'Get metadata values for a file or file version.',
	},
	'fs.idsFileProperties.replace': {
		riskLevel: 'write',
		description: 'Set metadata values on a file or file version.',
	},
	'fs.idsFolderProperties.get': {
		riskLevel: 'read',
		description: 'Get metadata values for a folder.',
	},
	'fs.idsFolderProperties.replace': {
		riskLevel: 'write',
		description: 'Set metadata values on a folder.',
	},
	'fs.trash.create': {
		riskLevel: 'destructive',
		description: 'Restore or Permanently Delete Items from Trash.',
	},
	'fs.trash.list': {
		riskLevel: 'read',
		description: 'List Trash Contents (v2).',
	},
	'fs.trashTotalcount.get': {
		riskLevel: 'read',
		description: 'Get Trash Total Count.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Create a group (POST /pubapi/v2/groups).',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group (DELETE /pubapi/v2/groups/{groupId}).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get group details (GET /pubapi/v2/groups/{groupId}).',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List groups (GET /pubapi/v2/groups).',
	},
	'groups.replace': {
		riskLevel: 'destructive',
		description: 'Update a group (PUT /pubapi/v2/groups/{groupId}).',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description: 'Partially update a group.',
	},
	'hybridSearch.create': {
		riskLevel: 'read',
		description: 'Hybrid semantic and keyword search.',
	},
	'insights.files.list': {
		riskLevel: 'read',
		description: 'List recently accessed files.',
	},
	'links.create': {
		riskLevel: 'destructive',
		description: 'Create a link (POST /pubapi/v1/links).',
	},
	'links.createWithDetails': {
		riskLevel: 'destructive',
		description: 'Create a link (v2) (POST /pubapi/v2/links).',
	},
	'links.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a link (DELETE /pubapi/v1/links/{linkId}).',
	},
	'links.get': {
		riskLevel: 'read',
		description: 'Get link details (GET /pubapi/v1/links/{linkId}).',
	},
	'links.getDetails': {
		riskLevel: 'read',
		description: 'Get link details (v2).',
	},
	'links.list': {
		riskLevel: 'read',
		description: 'List links (v2) (GET /pubapi/v2/links).',
	},
	'links.listIds': {
		riskLevel: 'read',
		description: 'List links (GET /pubapi/v1/links).',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Add Comment (POST /pubapi/v1/notes).',
	},
	'notes.deleteByNoteId': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment (DELETE /pubapi/v1/notes/{noteId}).',
	},
	'notes.deleteByUUID': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Comment (DELETE /pubapi/v1/notes/{UUID}).',
	},
	'notes.getByNoteId': {
		riskLevel: 'read',
		description: 'Get comment details.',
	},
	'notes.getByUUID': {
		riskLevel: 'read',
		description: 'Show Comment (GET /pubapi/v1/notes/{UUID}).',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'List Comments (GET /pubapi/v1/notes).',
	},
	'perms.create': {
		riskLevel: 'write',
		description: 'Set Folder Permissions (v2).',
	},
	'perms.get': {
		riskLevel: 'read',
		description: 'Get Folder Permissions (v2).',
	},
	'perms.user.get': {
		riskLevel: 'read',
		description: 'Get Effective Permissions for a User.',
	},
	'procore.companyProjects.list': {
		riskLevel: 'read',
		description: 'List Procore projects.',
	},
	'procore.sync.create': {
		riskLevel: 'write',
		description: 'Create sync project.',
	},
	'procore.sync.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove sync project.',
	},
	'procore.sync.get': {
		riskLevel: 'read',
		description: 'Synced project details.',
	},
	'procore.sync.list': {
		riskLevel: 'read',
		description: 'List synced projects.',
	},
	'procore.sync.update': {
		riskLevel: 'write',
		description: 'Update sync option (PATCH /pubapi/v1/procore/sync/{syncId}).',
	},
	'projectFolders.create': {
		riskLevel: 'write',
		description: 'Mark folder as project.',
	},
	'projectFolders.get': {
		riskLevel: 'read',
		description: 'Get project details.',
	},
	'projectFolders.list': {
		riskLevel: 'read',
		description: 'List all projects (GET /pubapi/v2/project-folders).',
	},
	'properties.namespace.create': {
		riskLevel: 'write',
		description: 'Create a namespace (POST /pubapi/v1/properties/namespace).',
	},
	'properties.namespace.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a namespace (DELETE /pubapi/v1/properties/namespace/{namespaceName}).',
	},
	'properties.namespace.get': {
		riskLevel: 'read',
		description:
			'Get namespace keys (GET /pubapi/v1/properties/namespace/{namespaceName}).',
	},
	'properties.namespace.list': {
		riskLevel: 'read',
		description: 'List namespaces (GET /pubapi/v1/properties/namespace).',
	},
	'properties.namespace.update': {
		riskLevel: 'write',
		description: 'Update namespace attributes.',
	},
	'properties.namespaceKeys.create': {
		riskLevel: 'write',
		description: 'Create a metadata key.',
	},
	'properties.namespaceKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a metadata key.',
	},
	'properties.namespaceKeys.update': {
		riskLevel: 'write',
		description: 'Update a metadata key.',
	},
	'properties.namespaceKeysData.update': {
		riskLevel: 'write',
		description: 'Delete data for a single key.',
	},
	'properties.namespaceKeysData.updateMany': {
		riskLevel: 'write',
		description: 'Delete data for multiple keys.',
	},
	'properties.projectTagCustomFields.create': {
		riskLevel: 'write',
		description: 'Create a custom field definition.',
	},
	'properties.projectTagCustomFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom field definition.',
	},
	'properties.projectTagCustomFields.list': {
		riskLevel: 'read',
		description: 'List all custom field definitions.',
	},
	'properties.projectTagCustomFields.update': {
		riskLevel: 'write',
		description: 'Update a custom field definition.',
	},
	'properties.projectTagCustomFieldsData.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom field definition data.',
	},
	'scim.groups.create': {
		riskLevel: 'write',
		description: 'Create group (POST /pubapi/scim/v2/Groups).',
	},
	'scim.groups.get': {
		riskLevel: 'read',
		description: 'Get group (GET /pubapi/scim/v2/Groups/{groupId}).',
	},
	'scim.groups.replace': {
		riskLevel: 'write',
		description: 'Replace group (PUT /pubapi/scim/v2/Groups/{groupId}).',
	},
	'scim.groups.update': {
		riskLevel: 'write',
		description: 'Update group (PATCH /pubapi/scim/v2/Groups/{groupId}).',
	},
	'scim.users.create': {
		riskLevel: 'write',
		description: 'Create user (POST /pubapi/scim/v2/Users).',
	},
	'scim.users.get': {
		riskLevel: 'read',
		description: 'Get user (GET /pubapi/scim/v2/Users/{userId}).',
	},
	'scim.users.replace': {
		riskLevel: 'write',
		description: 'Replace user (PUT /pubapi/scim/v2/Users/{userId}).',
	},
	'scim.users.update': {
		riskLevel: 'write',
		description: 'Update user (PATCH /pubapi/scim/v2/Users/{userId}).',
	},
	'search.list': {
		riskLevel: 'read',
		description: 'Search files and folders (v1).',
	},
	'search.query': {
		riskLevel: 'read',
		description: 'Search with custom metadata (v2).',
	},
	'search.queryBasic': {
		riskLevel: 'read',
		description: 'Search metadata (POST /pubapi/v1/search).',
	},
	'sfdc.foldermap.get': {
		riskLevel: 'read',
		description: 'Get folder mapping for a Salesforce record.',
	},
	'uploadRequests.create': {
		riskLevel: 'destructive',
		description: 'Create Upload Request.',
	},
	'uploadRequests.templates.list': {
		riskLevel: 'read',
		description: 'List Templates (GET /pubapi/v1/upload-requests/templates).',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a user (POST /pubapi/v2/users).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a user (DELETE /pubapi/v2/users/{id}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a single user (GET /pubapi/v2/users/{id}).',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Get user information for a token.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users (GET /pubapi/v2/users).',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update a user (PATCH /pubapi/v2/users/{id}).',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Register a webhook (POST /pubapi/v1/webhooks).',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unregister a webhook.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get webhook details.',
	},
	'webhooks.getStatus': {
		riskLevel: 'read',
		description:
			'Get webhook status (GET /pubapi/v1/webhooks/{webhookId}/status).',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List registered webhooks.',
	},
	'webhooks.replace': {
		riskLevel: 'write',
		description: 'Update a webhook (PUT /pubapi/v1/webhooks/{webhookId}).',
	},
	'webhooks.setStatus': {
		riskLevel: 'write',
		description:
			'Set webhook status (POST /pubapi/v1/webhooks/{webhookId}/status).',
	},
	'workflows.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a workflow (POST /pubapi/v1/workflows/{workflowId}/cancel).',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description: 'Create a workflow (POST /pubapi/v1/workflows).',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Get workflow details.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'List workflows (GET /pubapi/v1/workflows).',
	},
	'workflows.tasks.list': {
		riskLevel: 'read',
		description: 'List tasks assigned to the current user.',
	},
	'workflows.tasksCompletionSignal.create': {
		riskLevel: 'destructive',
		description: 'Send completion signal for a webhook task.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof egnyteEndpointsNested>;
