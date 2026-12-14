// Generated with endpoints/operation-types.ts from VeevaVault's OpenAPI spec:
// one entry per operation in veevavault-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { veevavaultSchemaEntry } from './openapi-schema';
import { createVeevaVaultOperation as op } from './operations';

export const veevavaultEndpointsNested = {
	account: {
		getDomain: op('account.getDomain'),
		getVault: op('account.getVault'),
		listDomains: op('account.listDomains'),
		listVersions: op('account.listVersions'),
	},
	attachments: {
		create: op('attachments.create'),
		delete: op('attachments.delete'),
		download: op('attachments.download'),
		get: op('attachments.get'),
		list: op('attachments.list'),
		listForVersion: op('attachments.listForVersion'),
		update: op('attachments.update'),
	},
	binders: {
		create: op('binders.create'),
		delete: op('binders.delete'),
		get: op('binders.get'),
		getVersion: op('binders.getVersion'),
		listVersions: op('binders.listVersions'),
		update: op('binders.update'),
	},
	documentTypes: {
		get: op('documentTypes.get'),
		getClassification: op('documentTypes.getClassification'),
		getCommonFields: op('documentTypes.getCommonFields'),
		getSubtype: op('documentTypes.getSubtype'),
		list: op('documentTypes.list'),
		listFields: op('documentTypes.listFields'),
	},
	documents: {
		create: op('documents.create'),
		createVersion: op('documents.createVersion'),
		delete: op('documents.delete'),
		deleteVersion: op('documents.deleteVersion'),
		download: op('documents.download'),
		downloadThumbnail: op('documents.downloadThumbnail'),
		downloadVersion: op('documents.downloadVersion'),
		get: op('documents.get'),
		getLock: op('documents.getLock'),
		getVersion: op('documents.getVersion'),
		getVersionText: op('documents.getVersionText'),
		listDeleted: op('documents.listDeleted'),
		listVersions: op('documents.listVersions'),
		lock: op('documents.lock'),
		unlock: op('documents.unlock'),
		update: op('documents.update'),
		updateVersion: op('documents.updateVersion'),
	},
	jobs: {
		cancel: op('jobs.cancel'),
		get: op('jobs.get'),
		listHistories: op('jobs.listHistories'),
		listMonitors: op('jobs.listMonitors'),
		listTasks: op('jobs.listTasks'),
		start: op('jobs.start'),
	},
	objects: {
		get: op('objects.get'),
		getField: op('objects.getField'),
		list: op('objects.list'),
	},
	picklists: {
		get: op('picklists.get'),
		list: op('picklists.list'),
	},
	query: {
		getPage: op('query.getPage'),
		run: op('query.run'),
	},
	recordAttachments: {
		create: op('recordAttachments.create'),
		delete: op('recordAttachments.delete'),
		download: op('recordAttachments.download'),
		get: op('recordAttachments.get'),
		list: op('recordAttachments.list'),
		update: op('recordAttachments.update'),
	},
	records: {
		delete: op('records.delete'),
		get: op('records.get'),
		listDeleted: op('records.listDeleted'),
		update: op('records.update'),
		upsert: op('records.upsert'),
	},
	renditions: {
		download: op('renditions.download'),
		downloadVersion: op('renditions.downloadVersion'),
		list: op('renditions.list'),
		listForVersion: op('renditions.listForVersion'),
	},
	users: {
		get: op('users.get'),
		getMetadata: op('users.getMetadata'),
		getMyPermissions: op('users.getMyPermissions'),
		list: op('users.list'),
		validate: op('users.validate'),
	},
	workflows: {
		get: op('workflows.get'),
		getDocumentWorkflow: op('workflows.getDocumentWorkflow'),
		getTask: op('workflows.getTask'),
		list: op('workflows.list'),
		listDocumentWorkflows: op('workflows.listDocumentWorkflows'),
		listTasks: op('workflows.listTasks'),
		startDocument: op('workflows.startDocument'),
	},
} as const;

export const veevavaultEndpointSchemas = {
	'account.getDomain': veevavaultSchemaEntry('account.getDomain'),
	'account.getVault': veevavaultSchemaEntry('account.getVault'),
	'account.listDomains': veevavaultSchemaEntry('account.listDomains'),
	'account.listVersions': veevavaultSchemaEntry('account.listVersions'),
	'attachments.create': veevavaultSchemaEntry('attachments.create'),
	'attachments.delete': veevavaultSchemaEntry('attachments.delete'),
	'attachments.download': veevavaultSchemaEntry('attachments.download'),
	'attachments.get': veevavaultSchemaEntry('attachments.get'),
	'attachments.list': veevavaultSchemaEntry('attachments.list'),
	'attachments.listForVersion': veevavaultSchemaEntry(
		'attachments.listForVersion',
	),
	'attachments.update': veevavaultSchemaEntry('attachments.update'),
	'binders.create': veevavaultSchemaEntry('binders.create'),
	'binders.delete': veevavaultSchemaEntry('binders.delete'),
	'binders.get': veevavaultSchemaEntry('binders.get'),
	'binders.getVersion': veevavaultSchemaEntry('binders.getVersion'),
	'binders.listVersions': veevavaultSchemaEntry('binders.listVersions'),
	'binders.update': veevavaultSchemaEntry('binders.update'),
	'documentTypes.get': veevavaultSchemaEntry('documentTypes.get'),
	'documentTypes.getClassification': veevavaultSchemaEntry(
		'documentTypes.getClassification',
	),
	'documentTypes.getCommonFields': veevavaultSchemaEntry(
		'documentTypes.getCommonFields',
	),
	'documentTypes.getSubtype': veevavaultSchemaEntry('documentTypes.getSubtype'),
	'documentTypes.list': veevavaultSchemaEntry('documentTypes.list'),
	'documentTypes.listFields': veevavaultSchemaEntry('documentTypes.listFields'),
	'documents.create': veevavaultSchemaEntry('documents.create'),
	'documents.createVersion': veevavaultSchemaEntry('documents.createVersion'),
	'documents.delete': veevavaultSchemaEntry('documents.delete'),
	'documents.deleteVersion': veevavaultSchemaEntry('documents.deleteVersion'),
	'documents.download': veevavaultSchemaEntry('documents.download'),
	'documents.downloadThumbnail': veevavaultSchemaEntry(
		'documents.downloadThumbnail',
	),
	'documents.downloadVersion': veevavaultSchemaEntry(
		'documents.downloadVersion',
	),
	'documents.get': veevavaultSchemaEntry('documents.get'),
	'documents.getLock': veevavaultSchemaEntry('documents.getLock'),
	'documents.getVersion': veevavaultSchemaEntry('documents.getVersion'),
	'documents.getVersionText': veevavaultSchemaEntry('documents.getVersionText'),
	'documents.listDeleted': veevavaultSchemaEntry('documents.listDeleted'),
	'documents.listVersions': veevavaultSchemaEntry('documents.listVersions'),
	'documents.lock': veevavaultSchemaEntry('documents.lock'),
	'documents.unlock': veevavaultSchemaEntry('documents.unlock'),
	'documents.update': veevavaultSchemaEntry('documents.update'),
	'documents.updateVersion': veevavaultSchemaEntry('documents.updateVersion'),
	'jobs.cancel': veevavaultSchemaEntry('jobs.cancel'),
	'jobs.get': veevavaultSchemaEntry('jobs.get'),
	'jobs.listHistories': veevavaultSchemaEntry('jobs.listHistories'),
	'jobs.listMonitors': veevavaultSchemaEntry('jobs.listMonitors'),
	'jobs.listTasks': veevavaultSchemaEntry('jobs.listTasks'),
	'jobs.start': veevavaultSchemaEntry('jobs.start'),
	'objects.get': veevavaultSchemaEntry('objects.get'),
	'objects.getField': veevavaultSchemaEntry('objects.getField'),
	'objects.list': veevavaultSchemaEntry('objects.list'),
	'picklists.get': veevavaultSchemaEntry('picklists.get'),
	'picklists.list': veevavaultSchemaEntry('picklists.list'),
	'query.getPage': veevavaultSchemaEntry('query.getPage'),
	'query.run': veevavaultSchemaEntry('query.run'),
	'recordAttachments.create': veevavaultSchemaEntry('recordAttachments.create'),
	'recordAttachments.delete': veevavaultSchemaEntry('recordAttachments.delete'),
	'recordAttachments.download': veevavaultSchemaEntry(
		'recordAttachments.download',
	),
	'recordAttachments.get': veevavaultSchemaEntry('recordAttachments.get'),
	'recordAttachments.list': veevavaultSchemaEntry('recordAttachments.list'),
	'recordAttachments.update': veevavaultSchemaEntry('recordAttachments.update'),
	'records.delete': veevavaultSchemaEntry('records.delete'),
	'records.get': veevavaultSchemaEntry('records.get'),
	'records.listDeleted': veevavaultSchemaEntry('records.listDeleted'),
	'records.update': veevavaultSchemaEntry('records.update'),
	'records.upsert': veevavaultSchemaEntry('records.upsert'),
	'renditions.download': veevavaultSchemaEntry('renditions.download'),
	'renditions.downloadVersion': veevavaultSchemaEntry(
		'renditions.downloadVersion',
	),
	'renditions.list': veevavaultSchemaEntry('renditions.list'),
	'renditions.listForVersion': veevavaultSchemaEntry(
		'renditions.listForVersion',
	),
	'users.get': veevavaultSchemaEntry('users.get'),
	'users.getMetadata': veevavaultSchemaEntry('users.getMetadata'),
	'users.getMyPermissions': veevavaultSchemaEntry('users.getMyPermissions'),
	'users.list': veevavaultSchemaEntry('users.list'),
	'users.validate': veevavaultSchemaEntry('users.validate'),
	'workflows.get': veevavaultSchemaEntry('workflows.get'),
	'workflows.getDocumentWorkflow': veevavaultSchemaEntry(
		'workflows.getDocumentWorkflow',
	),
	'workflows.getTask': veevavaultSchemaEntry('workflows.getTask'),
	'workflows.list': veevavaultSchemaEntry('workflows.list'),
	'workflows.listDocumentWorkflows': veevavaultSchemaEntry(
		'workflows.listDocumentWorkflows',
	),
	'workflows.listTasks': veevavaultSchemaEntry('workflows.listTasks'),
	'workflows.startDocument': veevavaultSchemaEntry('workflows.startDocument'),
} satisfies RequiredPluginEndpointSchemas<typeof veevavaultEndpointsNested>;

export const veevavaultEndpointMeta = {
	'account.getDomain': {
		riskLevel: 'read',
		description: 'Retrieve Domain Information.',
	},
	'account.getVault': {
		riskLevel: 'read',
		description: 'Retrieve Vault Information.',
	},
	'account.listDomains': {
		riskLevel: 'read',
		description: 'List the domains available to the authenticated Vault user.',
	},
	'account.listVersions': {
		riskLevel: 'read',
		description: 'Retrieve API Versions.',
	},
	'attachments.create': {
		riskLevel: 'write',
		description: 'Create Document Attachment.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		description: 'Delete Single Document Attachment.',
	},
	'attachments.download': {
		riskLevel: 'read',
		description:
			'Download Document Attachment. Returns up to 25 MiB of file content.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description: 'Retrieve Document Attachment Metadata.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'Retrieve Document Attachments.',
	},
	'attachments.listForVersion': {
		riskLevel: 'read',
		description: 'Retrieve Document Version Attachments.',
	},
	'attachments.update': {
		riskLevel: 'write',
		description: 'Update Document Attachment Description.',
	},
	'binders.create': {
		riskLevel: 'write',
		description:
			'Create a Vault binder with the selected document type and lifecycle.',
	},
	'binders.delete': {
		riskLevel: 'destructive',
		description: 'Delete the binder identified by its Vault ID.',
	},
	'binders.get': {
		riskLevel: 'read',
		description: 'Read the binder metadata for the requested Vault ID.',
	},
	'binders.getVersion': {
		riskLevel: 'read',
		description: 'Retrieve Binder Version.',
	},
	'binders.listVersions': {
		riskLevel: 'read',
		description: 'Retrieve All Binder Versions.',
	},
	'binders.update': {
		riskLevel: 'write',
		description: 'Update fields on the latest version of a Vault binder.',
	},
	'documentTypes.get': {
		riskLevel: 'read',
		description: 'Retrieve Document Type.',
	},
	'documentTypes.getClassification': {
		riskLevel: 'read',
		description: 'Retrieve Document Classification.',
	},
	'documentTypes.getCommonFields': {
		riskLevel: 'read',
		description: 'Retrieve Common Document Fields.',
	},
	'documentTypes.getSubtype': {
		riskLevel: 'read',
		description: 'Retrieve Document Subtype.',
	},
	'documentTypes.list': {
		riskLevel: 'read',
		description: 'Retrieve All Document Types.',
	},
	'documentTypes.listFields': {
		riskLevel: 'read',
		description: 'Retrieve All Document Fields.',
	},
	'documents.create': {
		riskLevel: 'write',
		description: 'Create Single Document.',
	},
	'documents.createVersion': {
		riskLevel: 'write',
		description: 'Create Single Document Version.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description: 'Delete Single Document.',
	},
	'documents.deleteVersion': {
		riskLevel: 'destructive',
		description: 'Delete Single Document Version.',
	},
	'documents.download': {
		riskLevel: 'read',
		description:
			'Download Document File. Returns up to 25 MiB of file content.',
	},
	'documents.downloadThumbnail': {
		riskLevel: 'read',
		description:
			'Download Document Version Thumbnail File. Returns up to 25 MiB of file content.',
	},
	'documents.downloadVersion': {
		riskLevel: 'read',
		description:
			'Download Document Version File. Returns up to 25 MiB of file content.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Read the latest metadata for a Vault document.',
	},
	'documents.getLock': {
		riskLevel: 'read',
		description: 'Retrieve Document Lock.',
	},
	'documents.getVersion': {
		riskLevel: 'read',
		description: 'Retrieve Document Version.',
	},
	'documents.getVersionText': {
		riskLevel: 'read',
		description:
			'Retrieve Document Version Text. Returns up to 25 MiB of file content.',
	},
	'documents.listDeleted': {
		riskLevel: 'read',
		description: 'Retrieve Deleted Document IDs.',
	},
	'documents.listVersions': {
		riskLevel: 'read',
		description: 'Retrieve Document Versions.',
	},
	'documents.lock': {
		riskLevel: 'destructive',
		description: 'Create Document Lock.',
	},
	'documents.unlock': {
		riskLevel: 'destructive',
		description: 'Delete Document Lock.',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Update Single Document.',
	},
	'documents.updateVersion': {
		riskLevel: 'write',
		description: 'Update Document Version.',
	},
	'jobs.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel the listed active Vault jobs.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Retrieve Job Status.',
	},
	'jobs.listHistories': {
		riskLevel: 'read',
		description: 'Retrieve Job Histories.',
	},
	'jobs.listMonitors': {
		riskLevel: 'read',
		description: 'Retrieve Job Monitors.',
	},
	'jobs.listTasks': {
		riskLevel: 'read',
		description: 'Retrieve SDK Job Tasks.',
	},
	'jobs.start': {
		riskLevel: 'destructive',
		description: 'Start the requested Vault job definition now.',
	},
	'objects.get': {
		riskLevel: 'read',
		description: 'Retrieve Object Metadata.',
	},
	'objects.getField': {
		riskLevel: 'read',
		description: 'Retrieve Object Field Metadata.',
	},
	'objects.list': {
		riskLevel: 'read',
		description: 'Retrieve Object Collection.',
	},
	'picklists.get': {
		riskLevel: 'read',
		description: 'Retrieve Picklist Values.',
	},
	'picklists.list': {
		riskLevel: 'read',
		description: 'Retrieve All Picklists.',
	},
	'query.getPage': {
		riskLevel: 'read',
		description:
			'Retrieve another page using the next_page or previous_page link returned by Vault.',
	},
	'query.run': {
		riskLevel: 'read',
		description: 'Submit a VQL query using a form-encoded request.',
	},
	'recordAttachments.create': {
		riskLevel: 'write',
		description: 'Create Object Record Attachment.',
	},
	'recordAttachments.delete': {
		riskLevel: 'destructive',
		description: 'Delete Object Record Attachment.',
	},
	'recordAttachments.download': {
		riskLevel: 'read',
		description:
			'Download Object Record Attachment File. Returns up to 25 MiB of file content.',
	},
	'recordAttachments.get': {
		riskLevel: 'read',
		description: 'Retrieve Object Record Attachment Metadata.',
	},
	'recordAttachments.list': {
		riskLevel: 'read',
		description: 'Retrieve Object Record Attachments.',
	},
	'recordAttachments.update': {
		riskLevel: 'write',
		description: 'Update Object Record Attachment Description.',
	},
	'records.delete': {
		riskLevel: 'destructive',
		description: 'Delete Object Records.',
	},
	'records.get': {
		riskLevel: 'read',
		description: 'Retrieve Object Record.',
	},
	'records.listDeleted': {
		riskLevel: 'read',
		description: 'Retrieve Deleted Object Record ID.',
	},
	'records.update': {
		riskLevel: 'write',
		description: 'Update Object Records.',
	},
	'records.upsert': {
		riskLevel: 'write',
		description: 'Create & Upsert Object Records.',
	},
	'renditions.download': {
		riskLevel: 'read',
		description:
			'Download Document Rendition File. Returns up to 25 MiB of file content.',
	},
	'renditions.downloadVersion': {
		riskLevel: 'read',
		description:
			'Download Document Version Rendition File. Returns up to 25 MiB of file content.',
	},
	'renditions.list': {
		riskLevel: 'read',
		description: 'Retrieve Document Renditions.',
	},
	'renditions.listForVersion': {
		riskLevel: 'read',
		description: 'Retrieve Document Version Renditions.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a Vault user by the user ID.',
	},
	'users.getMetadata': {
		riskLevel: 'read',
		description: 'Retrieve User Metadata.',
	},
	'users.getMyPermissions': {
		riskLevel: 'read',
		description: 'Retrieve My User Permissions.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Vault users, optionally filtered by membership.',
	},
	'users.validate': {
		riskLevel: 'read',
		description: 'Validate Session User.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Retrieve Workflow Details.',
	},
	'workflows.getDocumentWorkflow': {
		riskLevel: 'read',
		description: 'Retrieve Document Workflow Details.',
	},
	'workflows.getTask': {
		riskLevel: 'read',
		description: 'Retrieve Workflow Task Details.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'List workflows visible to the authenticated Vault user.',
	},
	'workflows.listDocumentWorkflows': {
		riskLevel: 'read',
		description: 'Retrieve All Document Workflows.',
	},
	'workflows.listTasks': {
		riskLevel: 'read',
		description: 'Retrieve Workflow Tasks.',
	},
	'workflows.startDocument': {
		riskLevel: 'destructive',
		description: 'Initiate Document Workflow.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof veevavaultEndpointsNested
>;
