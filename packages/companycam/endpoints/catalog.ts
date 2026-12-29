// Generated with endpoints/operation-types.ts from CompanyCam's OpenAPI spec:
// one entry per operation in companycam-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { companycamSchemaEntry } from './openapi-schema';
import { createCompanyCamOperation as op } from './operations';

export const companycamEndpointsNested = {
	accessTokens: {
		verify: op('accessTokens.verify'),
	},
	boardProjects: {
		move: op('boardProjects.move'),
	},
	boards: {
		create: op('boards.create'),
		get: op('boards.get'),
		list: op('boards.list'),
	},
	checklistTemplates: {
		create: op('checklistTemplates.create'),
		delete: op('checklistTemplates.delete'),
		get: op('checklistTemplates.get'),
		list: op('checklistTemplates.list'),
		update: op('checklistTemplates.update'),
	},
	companies: {
		get: op('companies.get'),
		getCurrent: op('companies.getCurrent'),
	},
	conditionalChecklists: {
		list: op('conditionalChecklists.list'),
	},
	customFieldDefinitions: {
		create: op('customFieldDefinitions.create'),
		delete: op('customFieldDefinitions.delete'),
		list: op('customFieldDefinitions.list'),
		update: op('customFieldDefinitions.update'),
	},
	customerContacts: {
		create: op('customerContacts.create'),
		delete: op('customerContacts.delete'),
		list: op('customerContacts.list'),
		update: op('customerContacts.update'),
	},
	customers: {
		create: op('customers.create'),
		delete: op('customers.delete'),
		get: op('customers.get'),
		list: op('customers.list'),
		update: op('customers.update'),
	},
	documentFolders: {
		delete: op('documentFolders.delete'),
		get: op('documentFolders.get'),
		list: op('documentFolders.list'),
		update: op('documentFolders.update'),
	},
	documents: {
		get: op('documents.get'),
		getContent: op('documents.getContent'),
		list: op('documents.list'),
		restore: op('documents.restore'),
		update: op('documents.update'),
	},
	groupProjects: {
		create: op('groupProjects.create'),
		delete: op('groupProjects.delete'),
		list: op('groupProjects.list'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	integrations: {
		list: op('integrations.list'),
	},
	invoiceLineItems: {
		create: op('invoiceLineItems.create'),
		delete: op('invoiceLineItems.delete'),
		get: op('invoiceLineItems.get'),
		list: op('invoiceLineItems.list'),
		update: op('invoiceLineItems.update'),
	},
	invoices: {
		create: op('invoices.create'),
		delete: op('invoices.delete'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		markPaid: op('invoices.markPaid'),
		open: op('invoices.open'),
		send: op('invoices.send'),
		update: op('invoices.update'),
		void: op('invoices.void'),
	},
	labels: {
		list: op('labels.list'),
	},
	legacyChecklistTemplates: {
		get: op('legacyChecklistTemplates.get'),
		list: op('legacyChecklistTemplates.list'),
	},
	legacyChecklists: {
		list: op('legacyChecklists.list'),
	},
	pages: {
		delete: op('pages.delete'),
		get: op('pages.get'),
		list: op('pages.list'),
		update: op('pages.update'),
	},
	phaseProjects: {
		list: op('phaseProjects.list'),
	},
	photoComments: {
		create: op('photoComments.create'),
		list: op('photoComments.list'),
	},
	photoDescriptions: {
		create: op('photoDescriptions.create'),
	},
	photoTags: {
		create: op('photoTags.create'),
		list: op('photoTags.list'),
	},
	photos: {
		delete: op('photos.delete'),
		get: op('photos.get'),
		list: op('photos.list'),
		restore: op('photos.restore'),
		update: op('photos.update'),
	},
	priceBookItems: {
		create: op('priceBookItems.create'),
		delete: op('priceBookItems.delete'),
		get: op('priceBookItems.get'),
		list: op('priceBookItems.list'),
		update: op('priceBookItems.update'),
	},
	projectAssignedUsers: {
		delete: op('projectAssignedUsers.delete'),
		list: op('projectAssignedUsers.list'),
		update: op('projectAssignedUsers.update'),
	},
	projectChecklists: {
		attachMedia: op('projectChecklists.attachMedia'),
		create: op('projectChecklists.create'),
		createFromTemplate: op('projectChecklists.createFromTemplate'),
		delete: op('projectChecklists.delete'),
		detachMedia: op('projectChecklists.detachMedia'),
		get: op('projectChecklists.get'),
		list: op('projectChecklists.list'),
		reorderMedia: op('projectChecklists.reorderMedia'),
		update: op('projectChecklists.update'),
		updateAssignees: op('projectChecklists.updateAssignees'),
		updateDetails: op('projectChecklists.updateDetails'),
		updateFieldAssignees: op('projectChecklists.updateFieldAssignees'),
		updateStructure: op('projectChecklists.updateStructure'),
	},
	projectCollaborators: {
		list: op('projectCollaborators.list'),
	},
	projectComments: {
		create: op('projectComments.create'),
		list: op('projectComments.list'),
	},
	projectCustomFields: {
		delete: op('projectCustomFields.delete'),
		list: op('projectCustomFields.list'),
		update: op('projectCustomFields.update'),
	},
	projectCustomer: {
		delete: op('projectCustomer.delete'),
		get: op('projectCustomer.get'),
		update: op('projectCustomer.update'),
	},
	projectDocumentFolders: {
		create: op('projectDocumentFolders.create'),
	},
	projectDocuments: {
		create: op('projectDocuments.create'),
		list: op('projectDocuments.list'),
	},
	projectGroups: {
		create: op('projectGroups.create'),
		delete: op('projectGroups.delete'),
		get: op('projectGroups.get'),
		list: op('projectGroups.list'),
		update: op('projectGroups.update'),
	},
	projectInvitations: {
		create: op('projectInvitations.create'),
		list: op('projectInvitations.list'),
	},
	projectLabels: {
		create: op('projectLabels.create'),
		delete: op('projectLabels.delete'),
		list: op('projectLabels.list'),
	},
	projectLegacyChecklists: {
		get: op('projectLegacyChecklists.get'),
		list: op('projectLegacyChecklists.list'),
	},
	projectPages: {
		create: op('projectPages.create'),
		list: op('projectPages.list'),
	},
	projectPhotoTags: {
		list: op('projectPhotoTags.list'),
	},
	projectPhotos: {
		create: op('projectPhotos.create'),
		list: op('projectPhotos.list'),
		upload: op('projectPhotos.upload'),
	},
	projectProjectTasks: {
		create: op('projectProjectTasks.create'),
		delete: op('projectProjectTasks.delete'),
		get: op('projectProjectTasks.get'),
		list: op('projectProjectTasks.list'),
		update: op('projectProjectTasks.update'),
	},
	projectProjectTemplate: {
		get: op('projectProjectTemplate.get'),
		update: op('projectProjectTemplate.update'),
	},
	projectTemplates: {
		create: op('projectTemplates.create'),
		get: op('projectTemplates.get'),
		list: op('projectTemplates.list'),
		update: op('projectTemplates.update'),
	},
	projectVideos: {
		list: op('projectVideos.list'),
	},
	projects: {
		archive: op('projects.archive'),
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		restore: op('projects.restore'),
		search: op('projects.search'),
		unarchive: op('projects.unarchive'),
		update: op('projects.update'),
		updateDescription: op('projects.updateDescription'),
	},
	proposalLineItems: {
		create: op('proposalLineItems.create'),
		delete: op('proposalLineItems.delete'),
		get: op('proposalLineItems.get'),
		list: op('proposalLineItems.list'),
		saveToPriceBook: op('proposalLineItems.saveToPriceBook'),
		update: op('proposalLineItems.update'),
	},
	proposalPhotos: {
		create: op('proposalPhotos.create'),
		delete: op('proposalPhotos.delete'),
		list: op('proposalPhotos.list'),
	},
	proposals: {
		create: op('proposals.create'),
		delete: op('proposals.delete'),
		duplicate: op('proposals.duplicate'),
		get: op('proposals.get'),
		list: op('proposals.list'),
		send: op('proposals.send'),
		update: op('proposals.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	timeEntries: {
		get: op('timeEntries.get'),
		list: op('timeEntries.list'),
		summarize: op('timeEntries.summarize'),
	},
	uploads: {
		send: op('uploads.send'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
		reactivate: op('users.reactivate'),
		update: op('users.update'),
	},
	videos: {
		get: op('videos.get'),
		list: op('videos.list'),
	},
	webhookDeliveries: {
		get: op('webhookDeliveries.get'),
		list: op('webhookDeliveries.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workTypes: {
		list: op('workTypes.list'),
	},
} as const;

export const companycamEndpointSchemas = {
	'accessTokens.verify': companycamSchemaEntry('accessTokens.verify'),
	'boardProjects.move': companycamSchemaEntry('boardProjects.move'),
	'boards.create': companycamSchemaEntry('boards.create'),
	'boards.get': companycamSchemaEntry('boards.get'),
	'boards.list': companycamSchemaEntry('boards.list'),
	'checklistTemplates.create': companycamSchemaEntry(
		'checklistTemplates.create',
	),
	'checklistTemplates.delete': companycamSchemaEntry(
		'checklistTemplates.delete',
	),
	'checklistTemplates.get': companycamSchemaEntry('checklistTemplates.get'),
	'checklistTemplates.list': companycamSchemaEntry('checklistTemplates.list'),
	'checklistTemplates.update': companycamSchemaEntry(
		'checklistTemplates.update',
	),
	'companies.get': companycamSchemaEntry('companies.get'),
	'companies.getCurrent': companycamSchemaEntry('companies.getCurrent'),
	'conditionalChecklists.list': companycamSchemaEntry(
		'conditionalChecklists.list',
	),
	'customFieldDefinitions.create': companycamSchemaEntry(
		'customFieldDefinitions.create',
	),
	'customFieldDefinitions.delete': companycamSchemaEntry(
		'customFieldDefinitions.delete',
	),
	'customFieldDefinitions.list': companycamSchemaEntry(
		'customFieldDefinitions.list',
	),
	'customFieldDefinitions.update': companycamSchemaEntry(
		'customFieldDefinitions.update',
	),
	'customerContacts.create': companycamSchemaEntry('customerContacts.create'),
	'customerContacts.delete': companycamSchemaEntry('customerContacts.delete'),
	'customerContacts.list': companycamSchemaEntry('customerContacts.list'),
	'customerContacts.update': companycamSchemaEntry('customerContacts.update'),
	'customers.create': companycamSchemaEntry('customers.create'),
	'customers.delete': companycamSchemaEntry('customers.delete'),
	'customers.get': companycamSchemaEntry('customers.get'),
	'customers.list': companycamSchemaEntry('customers.list'),
	'customers.update': companycamSchemaEntry('customers.update'),
	'documentFolders.delete': companycamSchemaEntry('documentFolders.delete'),
	'documentFolders.get': companycamSchemaEntry('documentFolders.get'),
	'documentFolders.list': companycamSchemaEntry('documentFolders.list'),
	'documentFolders.update': companycamSchemaEntry('documentFolders.update'),
	'documents.get': companycamSchemaEntry('documents.get'),
	'documents.getContent': companycamSchemaEntry('documents.getContent'),
	'documents.list': companycamSchemaEntry('documents.list'),
	'documents.restore': companycamSchemaEntry('documents.restore'),
	'documents.update': companycamSchemaEntry('documents.update'),
	'groupProjects.create': companycamSchemaEntry('groupProjects.create'),
	'groupProjects.delete': companycamSchemaEntry('groupProjects.delete'),
	'groupProjects.list': companycamSchemaEntry('groupProjects.list'),
	'groups.create': companycamSchemaEntry('groups.create'),
	'groups.delete': companycamSchemaEntry('groups.delete'),
	'groups.get': companycamSchemaEntry('groups.get'),
	'groups.list': companycamSchemaEntry('groups.list'),
	'groups.update': companycamSchemaEntry('groups.update'),
	'integrations.list': companycamSchemaEntry('integrations.list'),
	'invoiceLineItems.create': companycamSchemaEntry('invoiceLineItems.create'),
	'invoiceLineItems.delete': companycamSchemaEntry('invoiceLineItems.delete'),
	'invoiceLineItems.get': companycamSchemaEntry('invoiceLineItems.get'),
	'invoiceLineItems.list': companycamSchemaEntry('invoiceLineItems.list'),
	'invoiceLineItems.update': companycamSchemaEntry('invoiceLineItems.update'),
	'invoices.create': companycamSchemaEntry('invoices.create'),
	'invoices.delete': companycamSchemaEntry('invoices.delete'),
	'invoices.get': companycamSchemaEntry('invoices.get'),
	'invoices.list': companycamSchemaEntry('invoices.list'),
	'invoices.markPaid': companycamSchemaEntry('invoices.markPaid'),
	'invoices.open': companycamSchemaEntry('invoices.open'),
	'invoices.send': companycamSchemaEntry('invoices.send'),
	'invoices.update': companycamSchemaEntry('invoices.update'),
	'invoices.void': companycamSchemaEntry('invoices.void'),
	'labels.list': companycamSchemaEntry('labels.list'),
	'legacyChecklistTemplates.get': companycamSchemaEntry(
		'legacyChecklistTemplates.get',
	),
	'legacyChecklistTemplates.list': companycamSchemaEntry(
		'legacyChecklistTemplates.list',
	),
	'legacyChecklists.list': companycamSchemaEntry('legacyChecklists.list'),
	'pages.delete': companycamSchemaEntry('pages.delete'),
	'pages.get': companycamSchemaEntry('pages.get'),
	'pages.list': companycamSchemaEntry('pages.list'),
	'pages.update': companycamSchemaEntry('pages.update'),
	'phaseProjects.list': companycamSchemaEntry('phaseProjects.list'),
	'photoComments.create': companycamSchemaEntry('photoComments.create'),
	'photoComments.list': companycamSchemaEntry('photoComments.list'),
	'photoDescriptions.create': companycamSchemaEntry('photoDescriptions.create'),
	'photoTags.create': companycamSchemaEntry('photoTags.create'),
	'photoTags.list': companycamSchemaEntry('photoTags.list'),
	'photos.delete': companycamSchemaEntry('photos.delete'),
	'photos.get': companycamSchemaEntry('photos.get'),
	'photos.list': companycamSchemaEntry('photos.list'),
	'photos.restore': companycamSchemaEntry('photos.restore'),
	'photos.update': companycamSchemaEntry('photos.update'),
	'priceBookItems.create': companycamSchemaEntry('priceBookItems.create'),
	'priceBookItems.delete': companycamSchemaEntry('priceBookItems.delete'),
	'priceBookItems.get': companycamSchemaEntry('priceBookItems.get'),
	'priceBookItems.list': companycamSchemaEntry('priceBookItems.list'),
	'priceBookItems.update': companycamSchemaEntry('priceBookItems.update'),
	'projectAssignedUsers.delete': companycamSchemaEntry(
		'projectAssignedUsers.delete',
	),
	'projectAssignedUsers.list': companycamSchemaEntry(
		'projectAssignedUsers.list',
	),
	'projectAssignedUsers.update': companycamSchemaEntry(
		'projectAssignedUsers.update',
	),
	'projectChecklists.attachMedia': companycamSchemaEntry(
		'projectChecklists.attachMedia',
	),
	'projectChecklists.create': companycamSchemaEntry('projectChecklists.create'),
	'projectChecklists.createFromTemplate': companycamSchemaEntry(
		'projectChecklists.createFromTemplate',
	),
	'projectChecklists.delete': companycamSchemaEntry('projectChecklists.delete'),
	'projectChecklists.detachMedia': companycamSchemaEntry(
		'projectChecklists.detachMedia',
	),
	'projectChecklists.get': companycamSchemaEntry('projectChecklists.get'),
	'projectChecklists.list': companycamSchemaEntry('projectChecklists.list'),
	'projectChecklists.reorderMedia': companycamSchemaEntry(
		'projectChecklists.reorderMedia',
	),
	'projectChecklists.update': companycamSchemaEntry('projectChecklists.update'),
	'projectChecklists.updateAssignees': companycamSchemaEntry(
		'projectChecklists.updateAssignees',
	),
	'projectChecklists.updateDetails': companycamSchemaEntry(
		'projectChecklists.updateDetails',
	),
	'projectChecklists.updateFieldAssignees': companycamSchemaEntry(
		'projectChecklists.updateFieldAssignees',
	),
	'projectChecklists.updateStructure': companycamSchemaEntry(
		'projectChecklists.updateStructure',
	),
	'projectCollaborators.list': companycamSchemaEntry(
		'projectCollaborators.list',
	),
	'projectComments.create': companycamSchemaEntry('projectComments.create'),
	'projectComments.list': companycamSchemaEntry('projectComments.list'),
	'projectCustomFields.delete': companycamSchemaEntry(
		'projectCustomFields.delete',
	),
	'projectCustomFields.list': companycamSchemaEntry('projectCustomFields.list'),
	'projectCustomFields.update': companycamSchemaEntry(
		'projectCustomFields.update',
	),
	'projectCustomer.delete': companycamSchemaEntry('projectCustomer.delete'),
	'projectCustomer.get': companycamSchemaEntry('projectCustomer.get'),
	'projectCustomer.update': companycamSchemaEntry('projectCustomer.update'),
	'projectDocumentFolders.create': companycamSchemaEntry(
		'projectDocumentFolders.create',
	),
	'projectDocuments.create': companycamSchemaEntry('projectDocuments.create'),
	'projectDocuments.list': companycamSchemaEntry('projectDocuments.list'),
	'projectGroups.create': companycamSchemaEntry('projectGroups.create'),
	'projectGroups.delete': companycamSchemaEntry('projectGroups.delete'),
	'projectGroups.get': companycamSchemaEntry('projectGroups.get'),
	'projectGroups.list': companycamSchemaEntry('projectGroups.list'),
	'projectGroups.update': companycamSchemaEntry('projectGroups.update'),
	'projectInvitations.create': companycamSchemaEntry(
		'projectInvitations.create',
	),
	'projectInvitations.list': companycamSchemaEntry('projectInvitations.list'),
	'projectLabels.create': companycamSchemaEntry('projectLabels.create'),
	'projectLabels.delete': companycamSchemaEntry('projectLabels.delete'),
	'projectLabels.list': companycamSchemaEntry('projectLabels.list'),
	'projectLegacyChecklists.get': companycamSchemaEntry(
		'projectLegacyChecklists.get',
	),
	'projectLegacyChecklists.list': companycamSchemaEntry(
		'projectLegacyChecklists.list',
	),
	'projectPages.create': companycamSchemaEntry('projectPages.create'),
	'projectPages.list': companycamSchemaEntry('projectPages.list'),
	'projectPhotoTags.list': companycamSchemaEntry('projectPhotoTags.list'),
	'projectPhotos.create': companycamSchemaEntry('projectPhotos.create'),
	'projectPhotos.list': companycamSchemaEntry('projectPhotos.list'),
	'projectPhotos.upload': companycamSchemaEntry('projectPhotos.upload'),
	'projectProjectTasks.create': companycamSchemaEntry(
		'projectProjectTasks.create',
	),
	'projectProjectTasks.delete': companycamSchemaEntry(
		'projectProjectTasks.delete',
	),
	'projectProjectTasks.get': companycamSchemaEntry('projectProjectTasks.get'),
	'projectProjectTasks.list': companycamSchemaEntry('projectProjectTasks.list'),
	'projectProjectTasks.update': companycamSchemaEntry(
		'projectProjectTasks.update',
	),
	'projectProjectTemplate.get': companycamSchemaEntry(
		'projectProjectTemplate.get',
	),
	'projectProjectTemplate.update': companycamSchemaEntry(
		'projectProjectTemplate.update',
	),
	'projectTemplates.create': companycamSchemaEntry('projectTemplates.create'),
	'projectTemplates.get': companycamSchemaEntry('projectTemplates.get'),
	'projectTemplates.list': companycamSchemaEntry('projectTemplates.list'),
	'projectTemplates.update': companycamSchemaEntry('projectTemplates.update'),
	'projectVideos.list': companycamSchemaEntry('projectVideos.list'),
	'projects.archive': companycamSchemaEntry('projects.archive'),
	'projects.create': companycamSchemaEntry('projects.create'),
	'projects.delete': companycamSchemaEntry('projects.delete'),
	'projects.get': companycamSchemaEntry('projects.get'),
	'projects.list': companycamSchemaEntry('projects.list'),
	'projects.restore': companycamSchemaEntry('projects.restore'),
	'projects.search': companycamSchemaEntry('projects.search'),
	'projects.unarchive': companycamSchemaEntry('projects.unarchive'),
	'projects.update': companycamSchemaEntry('projects.update'),
	'projects.updateDescription': companycamSchemaEntry(
		'projects.updateDescription',
	),
	'proposalLineItems.create': companycamSchemaEntry('proposalLineItems.create'),
	'proposalLineItems.delete': companycamSchemaEntry('proposalLineItems.delete'),
	'proposalLineItems.get': companycamSchemaEntry('proposalLineItems.get'),
	'proposalLineItems.list': companycamSchemaEntry('proposalLineItems.list'),
	'proposalLineItems.saveToPriceBook': companycamSchemaEntry(
		'proposalLineItems.saveToPriceBook',
	),
	'proposalLineItems.update': companycamSchemaEntry('proposalLineItems.update'),
	'proposalPhotos.create': companycamSchemaEntry('proposalPhotos.create'),
	'proposalPhotos.delete': companycamSchemaEntry('proposalPhotos.delete'),
	'proposalPhotos.list': companycamSchemaEntry('proposalPhotos.list'),
	'proposals.create': companycamSchemaEntry('proposals.create'),
	'proposals.delete': companycamSchemaEntry('proposals.delete'),
	'proposals.duplicate': companycamSchemaEntry('proposals.duplicate'),
	'proposals.get': companycamSchemaEntry('proposals.get'),
	'proposals.list': companycamSchemaEntry('proposals.list'),
	'proposals.send': companycamSchemaEntry('proposals.send'),
	'proposals.update': companycamSchemaEntry('proposals.update'),
	'tags.create': companycamSchemaEntry('tags.create'),
	'tags.delete': companycamSchemaEntry('tags.delete'),
	'tags.get': companycamSchemaEntry('tags.get'),
	'tags.list': companycamSchemaEntry('tags.list'),
	'tags.update': companycamSchemaEntry('tags.update'),
	'timeEntries.get': companycamSchemaEntry('timeEntries.get'),
	'timeEntries.list': companycamSchemaEntry('timeEntries.list'),
	'timeEntries.summarize': companycamSchemaEntry('timeEntries.summarize'),
	'uploads.send': companycamSchemaEntry('uploads.send'),
	'users.create': companycamSchemaEntry('users.create'),
	'users.delete': companycamSchemaEntry('users.delete'),
	'users.get': companycamSchemaEntry('users.get'),
	'users.getCurrent': companycamSchemaEntry('users.getCurrent'),
	'users.list': companycamSchemaEntry('users.list'),
	'users.reactivate': companycamSchemaEntry('users.reactivate'),
	'users.update': companycamSchemaEntry('users.update'),
	'videos.get': companycamSchemaEntry('videos.get'),
	'videos.list': companycamSchemaEntry('videos.list'),
	'webhookDeliveries.get': companycamSchemaEntry('webhookDeliveries.get'),
	'webhookDeliveries.list': companycamSchemaEntry('webhookDeliveries.list'),
	'webhooks.create': companycamSchemaEntry('webhooks.create'),
	'webhooks.delete': companycamSchemaEntry('webhooks.delete'),
	'webhooks.get': companycamSchemaEntry('webhooks.get'),
	'webhooks.list': companycamSchemaEntry('webhooks.list'),
	'webhooks.update': companycamSchemaEntry('webhooks.update'),
	'workTypes.list': companycamSchemaEntry('workTypes.list'),
} satisfies RequiredPluginEndpointSchemas<typeof companycamEndpointsNested>;

export const companycamEndpointMeta = {
	'accessTokens.verify': {
		riskLevel: 'write',
		description: 'Verify access tokens in the connected CompanyCam account.',
	},
	'boardProjects.move': {
		riskLevel: 'destructive',
		description: 'Move board projects in the connected CompanyCam account.',
	},
	'boards.create': {
		riskLevel: 'write',
		description: 'Create boards in the connected CompanyCam account.',
	},
	'boards.get': {
		riskLevel: 'read',
		description: 'Retrieve boards by the documented scope or identifier.',
	},
	'boards.list': {
		riskLevel: 'read',
		description: 'List boards available to the connected CompanyCam account.',
	},
	'checklistTemplates.create': {
		riskLevel: 'write',
		description:
			'Create checklist templates in the connected CompanyCam account.',
	},
	'checklistTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Remove checklist templates selected by the supplied identifiers.',
	},
	'checklistTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve checklist templates by the documented scope or identifier.',
	},
	'checklistTemplates.list': {
		riskLevel: 'read',
		description:
			'List checklist templates available to the connected CompanyCam account.',
	},
	'checklistTemplates.update': {
		riskLevel: 'write',
		description:
			'Update checklist templates in the connected CompanyCam account.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Retrieve companies by the documented scope or identifier.',
	},
	'companies.getCurrent': {
		riskLevel: 'read',
		description: 'Retrieve companies by the documented scope or identifier.',
	},
	'conditionalChecklists.list': {
		riskLevel: 'read',
		description:
			'List conditional checklists available to the connected CompanyCam account.',
	},
	'customFieldDefinitions.create': {
		riskLevel: 'destructive',
		description:
			'Create custom field definitions in the connected CompanyCam account.',
	},
	'customFieldDefinitions.delete': {
		riskLevel: 'destructive',
		description:
			'Remove custom field definitions selected by the supplied identifiers.',
	},
	'customFieldDefinitions.list': {
		riskLevel: 'read',
		description:
			'List custom field definitions available to the connected CompanyCam account.',
	},
	'customFieldDefinitions.update': {
		riskLevel: 'destructive',
		description:
			'Update custom field definitions in the connected CompanyCam account.',
	},
	'customerContacts.create': {
		riskLevel: 'write',
		description:
			'Create customer contacts in the connected CompanyCam account.',
	},
	'customerContacts.delete': {
		riskLevel: 'destructive',
		description:
			'Remove customer contacts selected by the supplied identifiers.',
	},
	'customerContacts.list': {
		riskLevel: 'read',
		description:
			'List customer contacts available to the connected CompanyCam account.',
	},
	'customerContacts.update': {
		riskLevel: 'write',
		description:
			'Update customer contacts in the connected CompanyCam account.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create customers in the connected CompanyCam account.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description: 'Remove customers selected by the supplied identifiers.',
	},
	'customers.get': {
		riskLevel: 'read',
		description: 'Retrieve customers by the documented scope or identifier.',
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'List customers available to the connected CompanyCam account.',
	},
	'customers.update': {
		riskLevel: 'write',
		description: 'Update customers in the connected CompanyCam account.',
	},
	'documentFolders.delete': {
		riskLevel: 'destructive',
		description:
			'Remove document folders selected by the supplied identifiers.',
	},
	'documentFolders.get': {
		riskLevel: 'read',
		description:
			'Retrieve document folders by the documented scope or identifier.',
	},
	'documentFolders.list': {
		riskLevel: 'read',
		description:
			'List document folders available to the connected CompanyCam account.',
	},
	'documentFolders.update': {
		riskLevel: 'write',
		description: 'Update document folders in the connected CompanyCam account.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Retrieve documents by the documented scope or identifier.',
	},
	'documents.getContent': {
		riskLevel: 'read',
		description: 'Retrieve documents by the documented scope or identifier.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'List documents available to the connected CompanyCam account.',
	},
	'documents.restore': {
		riskLevel: 'write',
		description: 'Restore documents in the connected CompanyCam account.',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Update documents in the connected CompanyCam account.',
	},
	'groupProjects.create': {
		riskLevel: 'write',
		description: 'Create group projects in the connected CompanyCam account.',
	},
	'groupProjects.delete': {
		riskLevel: 'destructive',
		description: 'Remove group projects selected by the supplied identifiers.',
	},
	'groupProjects.list': {
		riskLevel: 'read',
		description:
			'List group projects available to the connected CompanyCam account.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Create groups in the connected CompanyCam account.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Remove groups selected by the supplied identifiers.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieve groups by the documented scope or identifier.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List groups available to the connected CompanyCam account.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description: 'Update groups in the connected CompanyCam account.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'List integrations available to the connected CompanyCam account.',
	},
	'invoiceLineItems.create': {
		riskLevel: 'destructive',
		description:
			'Create invoice line items in the connected CompanyCam account.',
	},
	'invoiceLineItems.delete': {
		riskLevel: 'destructive',
		description:
			'Remove invoice line items selected by the supplied identifiers.',
	},
	'invoiceLineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve invoice line items by the documented scope or identifier.',
	},
	'invoiceLineItems.list': {
		riskLevel: 'read',
		description:
			'List invoice line items available to the connected CompanyCam account.',
	},
	'invoiceLineItems.update': {
		riskLevel: 'destructive',
		description:
			'Update invoice line items in the connected CompanyCam account.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description: 'Create invoices in the connected CompanyCam account.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		description: 'Remove invoices selected by the supplied identifiers.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Retrieve invoices by the documented scope or identifier.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List invoices available to the connected CompanyCam account.',
	},
	'invoices.markPaid': {
		riskLevel: 'destructive',
		description: 'MarkPaid invoices in the connected CompanyCam account.',
	},
	'invoices.open': {
		riskLevel: 'destructive',
		description: 'Open invoices in the connected CompanyCam account.',
	},
	'invoices.send': {
		riskLevel: 'destructive',
		description: 'Send invoices in the connected CompanyCam account.',
	},
	'invoices.update': {
		riskLevel: 'destructive',
		description: 'Update invoices in the connected CompanyCam account.',
	},
	'invoices.void': {
		riskLevel: 'destructive',
		description: 'Void invoices in the connected CompanyCam account.',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'List labels available to the connected CompanyCam account.',
	},
	'legacyChecklistTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve legacy checklist templates by the documented scope or identifier.',
	},
	'legacyChecklistTemplates.list': {
		riskLevel: 'read',
		description:
			'List legacy checklist templates available to the connected CompanyCam account.',
	},
	'legacyChecklists.list': {
		riskLevel: 'read',
		description:
			'List legacy checklists available to the connected CompanyCam account.',
	},
	'pages.delete': {
		riskLevel: 'destructive',
		description: 'Remove pages selected by the supplied identifiers.',
	},
	'pages.get': {
		riskLevel: 'read',
		description: 'Retrieve pages by the documented scope or identifier.',
	},
	'pages.list': {
		riskLevel: 'read',
		description: 'List pages available to the connected CompanyCam account.',
	},
	'pages.update': {
		riskLevel: 'write',
		description: 'Update pages in the connected CompanyCam account.',
	},
	'phaseProjects.list': {
		riskLevel: 'read',
		description:
			'List phase projects available to the connected CompanyCam account.',
	},
	'photoComments.create': {
		riskLevel: 'destructive',
		description: 'Create photo comments in the connected CompanyCam account.',
	},
	'photoComments.list': {
		riskLevel: 'read',
		description:
			'List photo comments available to the connected CompanyCam account.',
	},
	'photoDescriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create photo descriptions in the connected CompanyCam account.',
	},
	'photoTags.create': {
		riskLevel: 'destructive',
		description: 'Create photo tags in the connected CompanyCam account.',
	},
	'photoTags.list': {
		riskLevel: 'read',
		description:
			'List photo tags available to the connected CompanyCam account.',
	},
	'photos.delete': {
		riskLevel: 'destructive',
		description: 'Remove photos selected by the supplied identifiers.',
	},
	'photos.get': {
		riskLevel: 'read',
		description: 'Retrieve photos by the documented scope or identifier.',
	},
	'photos.list': {
		riskLevel: 'read',
		description: 'List photos available to the connected CompanyCam account.',
	},
	'photos.restore': {
		riskLevel: 'destructive',
		description: 'Restore photos in the connected CompanyCam account.',
	},
	'photos.update': {
		riskLevel: 'destructive',
		description: 'Update photos in the connected CompanyCam account.',
	},
	'priceBookItems.create': {
		riskLevel: 'write',
		description: 'Create price book items in the connected CompanyCam account.',
	},
	'priceBookItems.delete': {
		riskLevel: 'destructive',
		description:
			'Remove price book items selected by the supplied identifiers.',
	},
	'priceBookItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve price book items by the documented scope or identifier.',
	},
	'priceBookItems.list': {
		riskLevel: 'read',
		description:
			'List price book items available to the connected CompanyCam account.',
	},
	'priceBookItems.update': {
		riskLevel: 'write',
		description: 'Update price book items in the connected CompanyCam account.',
	},
	'projectAssignedUsers.delete': {
		riskLevel: 'destructive',
		description:
			'Remove project assigned users selected by the supplied identifiers.',
	},
	'projectAssignedUsers.list': {
		riskLevel: 'read',
		description:
			'List project assigned users available to the connected CompanyCam account.',
	},
	'projectAssignedUsers.update': {
		riskLevel: 'destructive',
		description:
			'Update project assigned users in the connected CompanyCam account.',
	},
	'projectChecklists.attachMedia': {
		riskLevel: 'write',
		description:
			'AttachMedia project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.create': {
		riskLevel: 'write',
		description:
			'Create project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.createFromTemplate': {
		riskLevel: 'write',
		description:
			'CreateFromTemplate project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.delete': {
		riskLevel: 'destructive',
		description:
			'Remove project checklists selected by the supplied identifiers.',
	},
	'projectChecklists.detachMedia': {
		riskLevel: 'destructive',
		description:
			'Remove project checklists selected by the supplied identifiers.',
	},
	'projectChecklists.get': {
		riskLevel: 'read',
		description:
			'Retrieve project checklists by the documented scope or identifier.',
	},
	'projectChecklists.list': {
		riskLevel: 'read',
		description:
			'List project checklists available to the connected CompanyCam account.',
	},
	'projectChecklists.reorderMedia': {
		riskLevel: 'write',
		description:
			'ReorderMedia project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.update': {
		riskLevel: 'write',
		description:
			'Update project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.updateAssignees': {
		riskLevel: 'destructive',
		description:
			'UpdateAssignees project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.updateDetails': {
		riskLevel: 'write',
		description:
			'UpdateDetails project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.updateFieldAssignees': {
		riskLevel: 'destructive',
		description:
			'UpdateFieldAssignees project checklists in the connected CompanyCam account.',
	},
	'projectChecklists.updateStructure': {
		riskLevel: 'destructive',
		description:
			'UpdateStructure project checklists in the connected CompanyCam account.',
	},
	'projectCollaborators.list': {
		riskLevel: 'read',
		description:
			'List project collaborators available to the connected CompanyCam account.',
	},
	'projectComments.create': {
		riskLevel: 'destructive',
		description: 'Create project comments in the connected CompanyCam account.',
	},
	'projectComments.list': {
		riskLevel: 'read',
		description:
			'List project comments available to the connected CompanyCam account.',
	},
	'projectCustomFields.delete': {
		riskLevel: 'destructive',
		description:
			'Remove project custom fields selected by the supplied identifiers.',
	},
	'projectCustomFields.list': {
		riskLevel: 'read',
		description:
			'List project custom fields available to the connected CompanyCam account.',
	},
	'projectCustomFields.update': {
		riskLevel: 'destructive',
		description:
			'Update project custom fields in the connected CompanyCam account.',
	},
	'projectCustomer.delete': {
		riskLevel: 'destructive',
		description:
			'Remove project customer selected by the supplied identifiers.',
	},
	'projectCustomer.get': {
		riskLevel: 'read',
		description:
			'Retrieve project customer by the documented scope or identifier.',
	},
	'projectCustomer.update': {
		riskLevel: 'write',
		description: 'Update project customer in the connected CompanyCam account.',
	},
	'projectDocumentFolders.create': {
		riskLevel: 'write',
		description:
			'Create project document folders in the connected CompanyCam account.',
	},
	'projectDocuments.create': {
		riskLevel: 'write',
		description:
			'Create project documents in the connected CompanyCam account.',
	},
	'projectDocuments.list': {
		riskLevel: 'read',
		description:
			'List project documents available to the connected CompanyCam account.',
	},
	'projectGroups.create': {
		riskLevel: 'write',
		description: 'Create project groups in the connected CompanyCam account.',
	},
	'projectGroups.delete': {
		riskLevel: 'destructive',
		description: 'Remove project groups selected by the supplied identifiers.',
	},
	'projectGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieve project groups by the documented scope or identifier.',
	},
	'projectGroups.list': {
		riskLevel: 'read',
		description:
			'List project groups available to the connected CompanyCam account.',
	},
	'projectGroups.update': {
		riskLevel: 'write',
		description: 'Update project groups in the connected CompanyCam account.',
	},
	'projectInvitations.create': {
		riskLevel: 'destructive',
		description:
			'Create project invitations in the connected CompanyCam account.',
	},
	'projectInvitations.list': {
		riskLevel: 'read',
		description:
			'List project invitations available to the connected CompanyCam account.',
	},
	'projectLabels.create': {
		riskLevel: 'write',
		description: 'Create project labels in the connected CompanyCam account.',
	},
	'projectLabels.delete': {
		riskLevel: 'destructive',
		description: 'Remove project labels selected by the supplied identifiers.',
	},
	'projectLabels.list': {
		riskLevel: 'read',
		description:
			'List project labels available to the connected CompanyCam account.',
	},
	'projectLegacyChecklists.get': {
		riskLevel: 'read',
		description:
			'Retrieve project legacy checklists by the documented scope or identifier.',
	},
	'projectLegacyChecklists.list': {
		riskLevel: 'read',
		description:
			'List project legacy checklists available to the connected CompanyCam account.',
	},
	'projectPages.create': {
		riskLevel: 'write',
		description: 'Create project pages in the connected CompanyCam account.',
	},
	'projectPages.list': {
		riskLevel: 'read',
		description:
			'List project pages available to the connected CompanyCam account.',
	},
	'projectPhotoTags.list': {
		riskLevel: 'read',
		description:
			'List project photo tags available to the connected CompanyCam account.',
	},
	'projectPhotos.create': {
		riskLevel: 'destructive',
		description: 'Create project photos in the connected CompanyCam account.',
	},
	'projectPhotos.list': {
		riskLevel: 'read',
		description:
			'List project photos available to the connected CompanyCam account.',
	},
	'projectPhotos.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a photo file directly to a project. Pass the capture timestamp when it differs from upload time.',
	},
	'projectProjectTasks.create': {
		riskLevel: 'write',
		description:
			'Create project project tasks in the connected CompanyCam account.',
	},
	'projectProjectTasks.delete': {
		riskLevel: 'destructive',
		description:
			'Remove project project tasks selected by the supplied identifiers.',
	},
	'projectProjectTasks.get': {
		riskLevel: 'read',
		description:
			'Retrieve project project tasks by the documented scope or identifier.',
	},
	'projectProjectTasks.list': {
		riskLevel: 'read',
		description:
			'List project project tasks available to the connected CompanyCam account.',
	},
	'projectProjectTasks.update': {
		riskLevel: 'write',
		description:
			'Update project project tasks in the connected CompanyCam account.',
	},
	'projectProjectTemplate.get': {
		riskLevel: 'read',
		description:
			'Retrieve project project template by the documented scope or identifier.',
	},
	'projectProjectTemplate.update': {
		riskLevel: 'write',
		description:
			'Update project project template in the connected CompanyCam account.',
	},
	'projectTemplates.create': {
		riskLevel: 'write',
		description:
			'Create project templates in the connected CompanyCam account.',
	},
	'projectTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve project templates by the documented scope or identifier.',
	},
	'projectTemplates.list': {
		riskLevel: 'read',
		description:
			'List project templates available to the connected CompanyCam account.',
	},
	'projectTemplates.update': {
		riskLevel: 'write',
		description:
			'Update project templates in the connected CompanyCam account.',
	},
	'projectVideos.list': {
		riskLevel: 'read',
		description:
			'List project videos available to the connected CompanyCam account.',
	},
	'projects.archive': {
		riskLevel: 'destructive',
		description: 'Archive projects in the connected CompanyCam account.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create projects in the connected CompanyCam account.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description: 'Remove projects selected by the supplied identifiers.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieve projects by the documented scope or identifier.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List projects available to the connected CompanyCam account.',
	},
	'projects.restore': {
		riskLevel: 'write',
		description: 'Restore projects in the connected CompanyCam account.',
	},
	'projects.search': {
		riskLevel: 'read',
		description: 'Retrieve projects by the documented scope or identifier.',
	},
	'projects.unarchive': {
		riskLevel: 'write',
		description: 'Unarchive projects in the connected CompanyCam account.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			"Updates a project's name, address, coordinates, geofence or primary contact. `primary_contact` on a project linked to a customer updates that customer's primary contact, and the customer email when the contact's email changes, instead of a project-only contact, so every project linked to that customer returns the change. That requires the `customers:write` scope and permission to manage the customer (the Manage CRM permission, or being the user who created the customer); otherwise the call returns 403 and nothing is changed. Projects without a customer keep their own contact and need no extra scope. A blank `primary_contact` is ignored.",
	},
	'projects.updateDescription': {
		riskLevel: 'write',
		description:
			'UpdateDescription projects in the connected CompanyCam account.',
	},
	'proposalLineItems.create': {
		riskLevel: 'destructive',
		description:
			'Create proposal line items in the connected CompanyCam account.',
	},
	'proposalLineItems.delete': {
		riskLevel: 'destructive',
		description:
			'Remove proposal line items selected by the supplied identifiers.',
	},
	'proposalLineItems.get': {
		riskLevel: 'read',
		description:
			'Retrieve proposal line items by the documented scope or identifier.',
	},
	'proposalLineItems.list': {
		riskLevel: 'read',
		description:
			'List proposal line items available to the connected CompanyCam account.',
	},
	'proposalLineItems.saveToPriceBook': {
		riskLevel: 'destructive',
		description:
			'SaveToPriceBook proposal line items in the connected CompanyCam account.',
	},
	'proposalLineItems.update': {
		riskLevel: 'destructive',
		description:
			'Update proposal line items in the connected CompanyCam account.',
	},
	'proposalPhotos.create': {
		riskLevel: 'destructive',
		description: 'Create proposal photos in the connected CompanyCam account.',
	},
	'proposalPhotos.delete': {
		riskLevel: 'destructive',
		description: 'Remove proposal photos selected by the supplied identifiers.',
	},
	'proposalPhotos.list': {
		riskLevel: 'read',
		description:
			'List proposal photos available to the connected CompanyCam account.',
	},
	'proposals.create': {
		riskLevel: 'destructive',
		description: 'Create proposals in the connected CompanyCam account.',
	},
	'proposals.delete': {
		riskLevel: 'destructive',
		description: 'Remove proposals selected by the supplied identifiers.',
	},
	'proposals.duplicate': {
		riskLevel: 'destructive',
		description: 'Duplicate proposals in the connected CompanyCam account.',
	},
	'proposals.get': {
		riskLevel: 'read',
		description: 'Retrieve proposals by the documented scope or identifier.',
	},
	'proposals.list': {
		riskLevel: 'read',
		description:
			'List proposals available to the connected CompanyCam account.',
	},
	'proposals.send': {
		riskLevel: 'destructive',
		description: 'Send proposals in the connected CompanyCam account.',
	},
	'proposals.update': {
		riskLevel: 'destructive',
		description: 'Update proposals in the connected CompanyCam account.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create tags in the connected CompanyCam account.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Remove tags selected by the supplied identifiers.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Retrieve tags by the documented scope or identifier.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List tags available to the connected CompanyCam account.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update tags in the connected CompanyCam account.',
	},
	'timeEntries.get': {
		riskLevel: 'read',
		description: 'Retrieve time entries by the documented scope or identifier.',
	},
	'timeEntries.list': {
		riskLevel: 'read',
		description:
			'List time entries available to the connected CompanyCam account.',
	},
	'timeEntries.summarize': {
		riskLevel: 'read',
		description: 'Retrieve time entries by the documented scope or identifier.',
	},
	'uploads.send': {
		riskLevel: 'destructive',
		description:
			'Uploads a file using a signed upload destination and returns its upload ID. Supply that ID to a document or photo creation operation.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create users in the connected CompanyCam account.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Remove users selected by the supplied identifiers.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve users by the documented scope or identifier.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Retrieve users by the documented scope or identifier.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users available to the connected CompanyCam account.',
	},
	'users.reactivate': {
		riskLevel: 'destructive',
		description: 'Reactivate users in the connected CompanyCam account.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update users in the connected CompanyCam account.',
	},
	'videos.get': {
		riskLevel: 'read',
		description: 'Retrieve videos by the documented scope or identifier.',
	},
	'videos.list': {
		riskLevel: 'read',
		description: 'List videos available to the connected CompanyCam account.',
	},
	'webhookDeliveries.get': {
		riskLevel: 'read',
		description:
			'Retrieve webhook deliveries by the documented scope or identifier.',
	},
	'webhookDeliveries.list': {
		riskLevel: 'read',
		description:
			'List webhook deliveries available to the connected CompanyCam account.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Create webhooks in the connected CompanyCam account.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Remove webhooks selected by the supplied identifiers.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieve webhooks by the documented scope or identifier.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List webhooks available to the connected CompanyCam account.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update webhooks in the connected CompanyCam account.',
	},
	'workTypes.list': {
		riskLevel: 'read',
		description:
			'List work types available to the connected CompanyCam account.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof companycamEndpointsNested
>;
