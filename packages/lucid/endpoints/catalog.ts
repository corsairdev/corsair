// Generated with endpoints/operation-types.ts from Lucid's official REST reference OpenAPI fragments:
// one entry per operation in lucid-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { lucidSchemaEntry } from './openapi-schema';
import { createLucidOperation as op } from './operations';

export const lucidEndpointsNested = {
	accounts: {
		me: {
			get: op('accounts.me.get'),
		},
		meClassifications: {
			list: op('accounts.meClassifications.list'),
		},
		meDocuments: {
			get: op('accounts.meDocuments.get'),
			search: op('accounts.meDocuments.search'),
			update: op('accounts.meDocuments.update'),
		},
		meLegalHoldDocuments: {
			list: op('accounts.meLegalHoldDocuments.list'),
		},
		meLegalHolds: {
			create: op('accounts.meLegalHolds.create'),
			list: op('accounts.meLegalHolds.list'),
			update: op('accounts.meLegalHolds.update'),
		},
		meLegalHoldsRelease: {
			create: op('accounts.meLegalHoldsRelease.create'),
		},
		meLegalHoldsUsers: {
			add: op('accounts.meLegalHoldsUsers.add'),
			list: op('accounts.meLegalHoldsUsers.list'),
			remove: op('accounts.meLegalHoldsUsers.remove'),
		},
		meStatuses: {
			list: op('accounts.meStatuses.list'),
		},
	},
	auditLogs: {
		get: op('auditLogs.get'),
		query: {
			create: op('auditLogs.query.create'),
		},
	},
	credentials: {
		aws: {
			create: op('credentials.aws.create'),
			update: op('credentials.aws.update'),
		},
		awsExternalId: {
			get: op('credentials.awsExternalId.get'),
		},
		azure: {
			create: op('credentials.azure.create'),
			update: op('credentials.azure.update'),
		},
		delete: op('credentials.delete'),
		get: op('credentials.get'),
		googleCloud: {
			create: op('credentials.googleCloud.create'),
			update: op('credentials.googleCloud.update'),
		},
		list: op('credentials.list'),
	},
	dataSources: {
		aws: {
			createByAwsDataSourceId: op('dataSources.aws.createByAwsDataSourceId'),
			createResource: op('dataSources.aws.createResource'),
			update: op('dataSources.aws.update'),
		},
		awsRegions: {
			list: op('dataSources.awsRegions.list'),
		},
		awsResources: {
			list: op('dataSources.awsResources.list'),
		},
		awsStatus: {
			getByJobReferenceId: op('dataSources.awsStatus.getByJobReferenceId'),
			getForSource: op('dataSources.awsStatus.getForSource'),
		},
		awsUpload: {
			create: op('dataSources.awsUpload.create'),
		},
		azure: {
			createByAzureDataSourceId: op(
				'dataSources.azure.createByAzureDataSourceId',
			),
			createResource: op('dataSources.azure.createResource'),
			update: op('dataSources.azure.update'),
		},
		azureResources: {
			list: op('dataSources.azureResources.list'),
		},
		azureStatus: {
			getByJobReferenceId: op('dataSources.azureStatus.getByJobReferenceId'),
			getForSource: op('dataSources.azureStatus.getForSource'),
		},
		azureUpload: {
			create: op('dataSources.azureUpload.create'),
		},
		delete: op('dataSources.delete'),
		get: op('dataSources.get'),
		googleCloud: {
			createByGoogleCloudDataSourceId: op(
				'dataSources.googleCloud.createByGoogleCloudDataSourceId',
			),
			createResource: op('dataSources.googleCloud.createResource'),
			update: op('dataSources.googleCloud.update'),
		},
		googleCloudResources: {
			list: op('dataSources.googleCloudResources.list'),
		},
		googleCloudStatus: {
			getByJobReferenceId: op(
				'dataSources.googleCloudStatus.getByJobReferenceId',
			),
			getForSource: op('dataSources.googleCloudStatus.getForSource'),
		},
		googleCloudUpload: {
			create: op('dataSources.googleCloudUpload.create'),
		},
		list: op('dataSources.list'),
	},
	describeLink: {
		create: op('describeLink.create'),
	},
	documents: {
		cloudAws: {
			create: op('documents.cloudAws.create'),
		},
		cloudAwsStatus: {
			get: op('documents.cloudAwsStatus.get'),
		},
		cloudAwsSync: {
			create: op('documents.cloudAwsSync.create'),
		},
		cloudAwsSyncStatus: {
			get: op('documents.cloudAwsSyncStatus.get'),
		},
		cloudAwsViewTemplates: {
			list: op('documents.cloudAwsViewTemplates.list'),
		},
		cloudAzure: {
			create: op('documents.cloudAzure.create'),
		},
		cloudAzureStatus: {
			get: op('documents.cloudAzureStatus.get'),
		},
		cloudAzureSync: {
			create: op('documents.cloudAzureSync.create'),
		},
		cloudAzureSyncStatus: {
			get: op('documents.cloudAzureSyncStatus.get'),
		},
		cloudAzureViewTemplates: {
			list: op('documents.cloudAzureViewTemplates.list'),
		},
		cloudGoogleCloud: {
			create: op('documents.cloudGoogleCloud.create'),
		},
		cloudGoogleCloudStatus: {
			get: op('documents.cloudGoogleCloudStatus.get'),
		},
		cloudGoogleCloudSync: {
			create: op('documents.cloudGoogleCloudSync.create'),
		},
		cloudGoogleCloudSyncStatus: {
			get: op('documents.cloudGoogleCloudSyncStatus.get'),
		},
		cloudGoogleCloudViewTemplates: {
			list: op('documents.cloudGoogleCloudViewTemplates.list'),
		},
		copy: {
			create: op('documents.copy.create'),
		},
		create: {
			create: op('documents.create.create'),
		},
		createResource: op('documents.createResource'),
		exportJobs: {
			create: op('documents.exportJobs.create'),
			get: op('documents.exportJobs.get'),
		},
		get: op('documents.get'),
		images: {
			get: op('documents.images.get'),
		},
		import: op('documents.import'),
		importJobs: {
			create: op('documents.importJobs.create'),
			get: op('documents.importJobs.get'),
		},
		mermaidDiagrams: {
			createByDocumentId: op('documents.mermaidDiagrams.createByDocumentId'),
			createResource: op('documents.mermaidDiagrams.createResource'),
			get: op('documents.mermaidDiagrams.get'),
			list: op('documents.mermaidDiagrams.list'),
			update: op('documents.mermaidDiagrams.update'),
		},
		replaceContent: {
			create: op('documents.replaceContent.create'),
		},
		requestAccess: {
			create: op('documents.requestAccess.create'),
		},
		search: op('documents.search'),
		sharesTeams: {
			delete: op('documents.sharesTeams.delete'),
			get: op('documents.sharesTeams.get'),
			replace: op('documents.sharesTeams.replace'),
		},
		sharesUsers: {
			delete: op('documents.sharesUsers.delete'),
			get: op('documents.sharesUsers.get'),
			list: op('documents.sharesUsers.list'),
			replace: op('documents.sharesUsers.replace'),
		},
		threads: {
			create: op('documents.threads.create'),
			list: op('documents.threads.list'),
		},
		threadsComments: {
			create: op('documents.threadsComments.create'),
			list: op('documents.threadsComments.list'),
		},
		trash: op('documents.trash'),
		update: op('documents.update'),
	},
	feedback: {
		create: op('feedback.create'),
	},
	folders: {
		contents: {
			list: op('folders.contents.list'),
		},
		create: op('folders.create'),
		get: op('folders.get'),
		restore: op('folders.restore'),
		rootContents: {
			list: op('folders.rootContents.list'),
		},
		search: op('folders.search'),
		sharesGroups: {
			delete: op('folders.sharesGroups.delete'),
			get: op('folders.sharesGroups.get'),
			list: op('folders.sharesGroups.list'),
			replace: op('folders.sharesGroups.replace'),
		},
		sharesTeams: {
			delete: op('folders.sharesTeams.delete'),
			get: op('folders.sharesTeams.get'),
			replace: op('folders.sharesTeams.replace'),
		},
		sharesUsers: {
			delete: op('folders.sharesUsers.delete'),
			get: op('folders.sharesUsers.get'),
			list: op('folders.sharesUsers.list'),
			replace: op('folders.sharesUsers.replace'),
		},
		trash: op('folders.trash'),
		update: op('folders.update'),
	},
	repositories: {
		create: op('repositories.create'),
		get: op('repositories.get'),
		groups: {
			add: op('repositories.groups.add'),
			list: op('repositories.groups.list'),
			remove: op('repositories.groups.remove'),
		},
		list: op('repositories.list'),
		users: {
			add: op('repositories.users.add'),
			list: op('repositories.users.list'),
			remove: op('repositories.users.remove'),
		},
	},
	shapeLibraries: {
		custom: {
			list: op('shapeLibraries.custom.list'),
		},
		customShapes: {
			get: op('shapeLibraries.customShapes.get'),
			list: op('shapeLibraries.customShapes.list'),
		},
		installed: {
			list: op('shapeLibraries.installed.list'),
		},
		installedShapes: {
			get: op('shapeLibraries.installedShapes.get'),
			list: op('shapeLibraries.installedShapes.list'),
		},
		standard: {
			list: op('shapeLibraries.standard.list'),
		},
		standardShapes: {
			get: op('shapeLibraries.standardShapes.get'),
			list: op('shapeLibraries.standardShapes.list'),
		},
	},
	shareLink: {
		accept: {
			create: op('shareLink.accept.create'),
		},
	},
	subscriptions: {
		get: op('subscriptions.get'),
		licenses: {
			list: op('subscriptions.licenses.list'),
		},
		list: op('subscriptions.list'),
	},
	teams: {
		archive: op('teams.archive'),
		create: op('teams.create'),
		get: op('teams.get'),
		list: op('teams.list'),
		restore: op('teams.restore'),
		update: op('teams.update'),
		users: {
			add: op('teams.users.add'),
			list: op('teams.users.list'),
			remove: op('teams.users.remove'),
		},
	},
	transferUserContent: {
		create: op('transferUserContent.create'),
	},
	users: {
		get: op('users.get'),
		getProfile: op('users.getProfile'),
		licenses: {
			create: op('users.licenses.create'),
			list: op('users.licenses.list'),
		},
		list: op('users.list'),
		searchByEmail: op('users.searchByEmail'),
	},
} as const;

export const lucidEndpointSchemas = {
	'accounts.me.get': lucidSchemaEntry('accounts.me.get'),
	'accounts.meClassifications.list': lucidSchemaEntry(
		'accounts.meClassifications.list',
	),
	'accounts.meDocuments.get': lucidSchemaEntry('accounts.meDocuments.get'),
	'accounts.meDocuments.search': lucidSchemaEntry(
		'accounts.meDocuments.search',
	),
	'accounts.meDocuments.update': lucidSchemaEntry(
		'accounts.meDocuments.update',
	),
	'accounts.meLegalHoldDocuments.list': lucidSchemaEntry(
		'accounts.meLegalHoldDocuments.list',
	),
	'accounts.meLegalHolds.create': lucidSchemaEntry(
		'accounts.meLegalHolds.create',
	),
	'accounts.meLegalHolds.list': lucidSchemaEntry('accounts.meLegalHolds.list'),
	'accounts.meLegalHolds.update': lucidSchemaEntry(
		'accounts.meLegalHolds.update',
	),
	'accounts.meLegalHoldsRelease.create': lucidSchemaEntry(
		'accounts.meLegalHoldsRelease.create',
	),
	'accounts.meLegalHoldsUsers.add': lucidSchemaEntry(
		'accounts.meLegalHoldsUsers.add',
	),
	'accounts.meLegalHoldsUsers.list': lucidSchemaEntry(
		'accounts.meLegalHoldsUsers.list',
	),
	'accounts.meLegalHoldsUsers.remove': lucidSchemaEntry(
		'accounts.meLegalHoldsUsers.remove',
	),
	'accounts.meStatuses.list': lucidSchemaEntry('accounts.meStatuses.list'),
	'auditLogs.get': lucidSchemaEntry('auditLogs.get'),
	'auditLogs.query.create': lucidSchemaEntry('auditLogs.query.create'),
	'credentials.aws.create': lucidSchemaEntry('credentials.aws.create'),
	'credentials.aws.update': lucidSchemaEntry('credentials.aws.update'),
	'credentials.awsExternalId.get': lucidSchemaEntry(
		'credentials.awsExternalId.get',
	),
	'credentials.azure.create': lucidSchemaEntry('credentials.azure.create'),
	'credentials.azure.update': lucidSchemaEntry('credentials.azure.update'),
	'credentials.delete': lucidSchemaEntry('credentials.delete'),
	'credentials.get': lucidSchemaEntry('credentials.get'),
	'credentials.googleCloud.create': lucidSchemaEntry(
		'credentials.googleCloud.create',
	),
	'credentials.googleCloud.update': lucidSchemaEntry(
		'credentials.googleCloud.update',
	),
	'credentials.list': lucidSchemaEntry('credentials.list'),
	'dataSources.aws.createByAwsDataSourceId': lucidSchemaEntry(
		'dataSources.aws.createByAwsDataSourceId',
	),
	'dataSources.aws.createResource': lucidSchemaEntry(
		'dataSources.aws.createResource',
	),
	'dataSources.aws.update': lucidSchemaEntry('dataSources.aws.update'),
	'dataSources.awsRegions.list': lucidSchemaEntry(
		'dataSources.awsRegions.list',
	),
	'dataSources.awsResources.list': lucidSchemaEntry(
		'dataSources.awsResources.list',
	),
	'dataSources.awsStatus.getByJobReferenceId': lucidSchemaEntry(
		'dataSources.awsStatus.getByJobReferenceId',
	),
	'dataSources.awsStatus.getForSource': lucidSchemaEntry(
		'dataSources.awsStatus.getForSource',
	),
	'dataSources.awsUpload.create': lucidSchemaEntry(
		'dataSources.awsUpload.create',
	),
	'dataSources.azure.createByAzureDataSourceId': lucidSchemaEntry(
		'dataSources.azure.createByAzureDataSourceId',
	),
	'dataSources.azure.createResource': lucidSchemaEntry(
		'dataSources.azure.createResource',
	),
	'dataSources.azure.update': lucidSchemaEntry('dataSources.azure.update'),
	'dataSources.azureResources.list': lucidSchemaEntry(
		'dataSources.azureResources.list',
	),
	'dataSources.azureStatus.getByJobReferenceId': lucidSchemaEntry(
		'dataSources.azureStatus.getByJobReferenceId',
	),
	'dataSources.azureStatus.getForSource': lucidSchemaEntry(
		'dataSources.azureStatus.getForSource',
	),
	'dataSources.azureUpload.create': lucidSchemaEntry(
		'dataSources.azureUpload.create',
	),
	'dataSources.delete': lucidSchemaEntry('dataSources.delete'),
	'dataSources.get': lucidSchemaEntry('dataSources.get'),
	'dataSources.googleCloud.createByGoogleCloudDataSourceId': lucidSchemaEntry(
		'dataSources.googleCloud.createByGoogleCloudDataSourceId',
	),
	'dataSources.googleCloud.createResource': lucidSchemaEntry(
		'dataSources.googleCloud.createResource',
	),
	'dataSources.googleCloud.update': lucidSchemaEntry(
		'dataSources.googleCloud.update',
	),
	'dataSources.googleCloudResources.list': lucidSchemaEntry(
		'dataSources.googleCloudResources.list',
	),
	'dataSources.googleCloudStatus.getByJobReferenceId': lucidSchemaEntry(
		'dataSources.googleCloudStatus.getByJobReferenceId',
	),
	'dataSources.googleCloudStatus.getForSource': lucidSchemaEntry(
		'dataSources.googleCloudStatus.getForSource',
	),
	'dataSources.googleCloudUpload.create': lucidSchemaEntry(
		'dataSources.googleCloudUpload.create',
	),
	'dataSources.list': lucidSchemaEntry('dataSources.list'),
	'describeLink.create': lucidSchemaEntry('describeLink.create'),
	'documents.cloudAws.create': lucidSchemaEntry('documents.cloudAws.create'),
	'documents.cloudAwsStatus.get': lucidSchemaEntry(
		'documents.cloudAwsStatus.get',
	),
	'documents.cloudAwsSync.create': lucidSchemaEntry(
		'documents.cloudAwsSync.create',
	),
	'documents.cloudAwsSyncStatus.get': lucidSchemaEntry(
		'documents.cloudAwsSyncStatus.get',
	),
	'documents.cloudAwsViewTemplates.list': lucidSchemaEntry(
		'documents.cloudAwsViewTemplates.list',
	),
	'documents.cloudAzure.create': lucidSchemaEntry(
		'documents.cloudAzure.create',
	),
	'documents.cloudAzureStatus.get': lucidSchemaEntry(
		'documents.cloudAzureStatus.get',
	),
	'documents.cloudAzureSync.create': lucidSchemaEntry(
		'documents.cloudAzureSync.create',
	),
	'documents.cloudAzureSyncStatus.get': lucidSchemaEntry(
		'documents.cloudAzureSyncStatus.get',
	),
	'documents.cloudAzureViewTemplates.list': lucidSchemaEntry(
		'documents.cloudAzureViewTemplates.list',
	),
	'documents.cloudGoogleCloud.create': lucidSchemaEntry(
		'documents.cloudGoogleCloud.create',
	),
	'documents.cloudGoogleCloudStatus.get': lucidSchemaEntry(
		'documents.cloudGoogleCloudStatus.get',
	),
	'documents.cloudGoogleCloudSync.create': lucidSchemaEntry(
		'documents.cloudGoogleCloudSync.create',
	),
	'documents.cloudGoogleCloudSyncStatus.get': lucidSchemaEntry(
		'documents.cloudGoogleCloudSyncStatus.get',
	),
	'documents.cloudGoogleCloudViewTemplates.list': lucidSchemaEntry(
		'documents.cloudGoogleCloudViewTemplates.list',
	),
	'documents.copy.create': lucidSchemaEntry('documents.copy.create'),
	'documents.create.create': lucidSchemaEntry('documents.create.create'),
	'documents.createResource': lucidSchemaEntry('documents.createResource'),
	'documents.exportJobs.create': lucidSchemaEntry(
		'documents.exportJobs.create',
	),
	'documents.exportJobs.get': lucidSchemaEntry('documents.exportJobs.get'),
	'documents.get': lucidSchemaEntry('documents.get'),
	'documents.images.get': lucidSchemaEntry('documents.images.get'),
	'documents.import': lucidSchemaEntry('documents.import'),
	'documents.importJobs.create': lucidSchemaEntry(
		'documents.importJobs.create',
	),
	'documents.importJobs.get': lucidSchemaEntry('documents.importJobs.get'),
	'documents.mermaidDiagrams.createByDocumentId': lucidSchemaEntry(
		'documents.mermaidDiagrams.createByDocumentId',
	),
	'documents.mermaidDiagrams.createResource': lucidSchemaEntry(
		'documents.mermaidDiagrams.createResource',
	),
	'documents.mermaidDiagrams.get': lucidSchemaEntry(
		'documents.mermaidDiagrams.get',
	),
	'documents.mermaidDiagrams.list': lucidSchemaEntry(
		'documents.mermaidDiagrams.list',
	),
	'documents.mermaidDiagrams.update': lucidSchemaEntry(
		'documents.mermaidDiagrams.update',
	),
	'documents.replaceContent.create': lucidSchemaEntry(
		'documents.replaceContent.create',
	),
	'documents.requestAccess.create': lucidSchemaEntry(
		'documents.requestAccess.create',
	),
	'documents.search': lucidSchemaEntry('documents.search'),
	'documents.sharesTeams.delete': lucidSchemaEntry(
		'documents.sharesTeams.delete',
	),
	'documents.sharesTeams.get': lucidSchemaEntry('documents.sharesTeams.get'),
	'documents.sharesTeams.replace': lucidSchemaEntry(
		'documents.sharesTeams.replace',
	),
	'documents.sharesUsers.delete': lucidSchemaEntry(
		'documents.sharesUsers.delete',
	),
	'documents.sharesUsers.get': lucidSchemaEntry('documents.sharesUsers.get'),
	'documents.sharesUsers.list': lucidSchemaEntry('documents.sharesUsers.list'),
	'documents.sharesUsers.replace': lucidSchemaEntry(
		'documents.sharesUsers.replace',
	),
	'documents.threads.create': lucidSchemaEntry('documents.threads.create'),
	'documents.threads.list': lucidSchemaEntry('documents.threads.list'),
	'documents.threadsComments.create': lucidSchemaEntry(
		'documents.threadsComments.create',
	),
	'documents.threadsComments.list': lucidSchemaEntry(
		'documents.threadsComments.list',
	),
	'documents.trash': lucidSchemaEntry('documents.trash'),
	'documents.update': lucidSchemaEntry('documents.update'),
	'feedback.create': lucidSchemaEntry('feedback.create'),
	'folders.contents.list': lucidSchemaEntry('folders.contents.list'),
	'folders.create': lucidSchemaEntry('folders.create'),
	'folders.get': lucidSchemaEntry('folders.get'),
	'folders.restore': lucidSchemaEntry('folders.restore'),
	'folders.rootContents.list': lucidSchemaEntry('folders.rootContents.list'),
	'folders.search': lucidSchemaEntry('folders.search'),
	'folders.sharesGroups.delete': lucidSchemaEntry(
		'folders.sharesGroups.delete',
	),
	'folders.sharesGroups.get': lucidSchemaEntry('folders.sharesGroups.get'),
	'folders.sharesGroups.list': lucidSchemaEntry('folders.sharesGroups.list'),
	'folders.sharesGroups.replace': lucidSchemaEntry(
		'folders.sharesGroups.replace',
	),
	'folders.sharesTeams.delete': lucidSchemaEntry('folders.sharesTeams.delete'),
	'folders.sharesTeams.get': lucidSchemaEntry('folders.sharesTeams.get'),
	'folders.sharesTeams.replace': lucidSchemaEntry(
		'folders.sharesTeams.replace',
	),
	'folders.sharesUsers.delete': lucidSchemaEntry('folders.sharesUsers.delete'),
	'folders.sharesUsers.get': lucidSchemaEntry('folders.sharesUsers.get'),
	'folders.sharesUsers.list': lucidSchemaEntry('folders.sharesUsers.list'),
	'folders.sharesUsers.replace': lucidSchemaEntry(
		'folders.sharesUsers.replace',
	),
	'folders.trash': lucidSchemaEntry('folders.trash'),
	'folders.update': lucidSchemaEntry('folders.update'),
	'repositories.create': lucidSchemaEntry('repositories.create'),
	'repositories.get': lucidSchemaEntry('repositories.get'),
	'repositories.groups.add': lucidSchemaEntry('repositories.groups.add'),
	'repositories.groups.list': lucidSchemaEntry('repositories.groups.list'),
	'repositories.groups.remove': lucidSchemaEntry('repositories.groups.remove'),
	'repositories.list': lucidSchemaEntry('repositories.list'),
	'repositories.users.add': lucidSchemaEntry('repositories.users.add'),
	'repositories.users.list': lucidSchemaEntry('repositories.users.list'),
	'repositories.users.remove': lucidSchemaEntry('repositories.users.remove'),
	'shapeLibraries.custom.list': lucidSchemaEntry('shapeLibraries.custom.list'),
	'shapeLibraries.customShapes.get': lucidSchemaEntry(
		'shapeLibraries.customShapes.get',
	),
	'shapeLibraries.customShapes.list': lucidSchemaEntry(
		'shapeLibraries.customShapes.list',
	),
	'shapeLibraries.installed.list': lucidSchemaEntry(
		'shapeLibraries.installed.list',
	),
	'shapeLibraries.installedShapes.get': lucidSchemaEntry(
		'shapeLibraries.installedShapes.get',
	),
	'shapeLibraries.installedShapes.list': lucidSchemaEntry(
		'shapeLibraries.installedShapes.list',
	),
	'shapeLibraries.standard.list': lucidSchemaEntry(
		'shapeLibraries.standard.list',
	),
	'shapeLibraries.standardShapes.get': lucidSchemaEntry(
		'shapeLibraries.standardShapes.get',
	),
	'shapeLibraries.standardShapes.list': lucidSchemaEntry(
		'shapeLibraries.standardShapes.list',
	),
	'shareLink.accept.create': lucidSchemaEntry('shareLink.accept.create'),
	'subscriptions.get': lucidSchemaEntry('subscriptions.get'),
	'subscriptions.licenses.list': lucidSchemaEntry(
		'subscriptions.licenses.list',
	),
	'subscriptions.list': lucidSchemaEntry('subscriptions.list'),
	'teams.archive': lucidSchemaEntry('teams.archive'),
	'teams.create': lucidSchemaEntry('teams.create'),
	'teams.get': lucidSchemaEntry('teams.get'),
	'teams.list': lucidSchemaEntry('teams.list'),
	'teams.restore': lucidSchemaEntry('teams.restore'),
	'teams.update': lucidSchemaEntry('teams.update'),
	'teams.users.add': lucidSchemaEntry('teams.users.add'),
	'teams.users.list': lucidSchemaEntry('teams.users.list'),
	'teams.users.remove': lucidSchemaEntry('teams.users.remove'),
	'transferUserContent.create': lucidSchemaEntry('transferUserContent.create'),
	'users.get': lucidSchemaEntry('users.get'),
	'users.getProfile': lucidSchemaEntry('users.getProfile'),
	'users.licenses.create': lucidSchemaEntry('users.licenses.create'),
	'users.licenses.list': lucidSchemaEntry('users.licenses.list'),
	'users.list': lucidSchemaEntry('users.list'),
	'users.searchByEmail': lucidSchemaEntry('users.searchByEmail'),
} satisfies RequiredPluginEndpointSchemas<typeof lucidEndpointsNested>;

export const lucidEndpointMeta = {
	'accounts.me.get': {
		riskLevel: 'read',
		description: 'Get Account Information.',
	},
	'accounts.meClassifications.list': {
		riskLevel: 'read',
		description: 'Get Classifications.',
	},
	'accounts.meDocuments.get': {
		riskLevel: 'read',
		description: 'Get/Export Document.',
	},
	'accounts.meDocuments.search': {
		riskLevel: 'read',
		description: 'Search Account Documents.',
	},
	'accounts.meDocuments.update': {
		riskLevel: 'write',
		description: 'Admin Update Document.',
	},
	'accounts.meLegalHoldDocuments.list': {
		riskLevel: 'read',
		description: 'Get Legal Hold Documents.',
	},
	'accounts.meLegalHolds.create': {
		riskLevel: 'destructive',
		description: 'Create Legal Hold (POST /accounts/me/legalHolds).',
	},
	'accounts.meLegalHolds.list': {
		riskLevel: 'read',
		description: 'Get Legal Holds (GET /accounts/me/legalHolds).',
	},
	'accounts.meLegalHolds.update': {
		riskLevel: 'destructive',
		description:
			'Edit Legal Hold (PATCH /accounts/me/legalHolds/{legalHoldId}).',
	},
	'accounts.meLegalHoldsRelease.create': {
		riskLevel: 'destructive',
		description:
			'Release Legal Hold (POST /accounts/me/legalHolds/{legalHoldId}/release).',
	},
	'accounts.meLegalHoldsUsers.add': {
		riskLevel: 'destructive',
		description: 'Add Legal Hold Users.',
	},
	'accounts.meLegalHoldsUsers.list': {
		riskLevel: 'read',
		description: 'Get Legal Hold Users.',
	},
	'accounts.meLegalHoldsUsers.remove': {
		riskLevel: 'destructive',
		description: 'Remove Legal Hold Users.',
	},
	'accounts.meStatuses.list': {
		riskLevel: 'read',
		description: 'Get Statuses (GET /accounts/me/statuses).',
	},
	'auditLogs.get': {
		riskLevel: 'read',
		description: 'Get Audit Logs (GET /auditLogs).',
	},
	'auditLogs.query.create': {
		riskLevel: 'read',
		description: 'Query Audit Logs (POST /auditLogs/query).',
	},
	'credentials.aws.create': {
		riskLevel: 'write',
		description: 'Create AWS Credential.',
	},
	'credentials.aws.update': {
		riskLevel: 'write',
		description: 'Update AWS Credential.',
	},
	'credentials.awsExternalId.get': {
		riskLevel: 'read',
		description: 'Get AWS External ID.',
	},
	'credentials.azure.create': {
		riskLevel: 'write',
		description: 'Create Azure Credential.',
	},
	'credentials.azure.update': {
		riskLevel: 'write',
		description: 'Update Azure Credential.',
	},
	'credentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Credential (DELETE /credentials/{credentialId}).',
	},
	'credentials.get': {
		riskLevel: 'read',
		description: 'Get Credential (GET /credentials/{credentialId}).',
	},
	'credentials.googleCloud.create': {
		riskLevel: 'write',
		description: 'Create Google Cloud Credential.',
	},
	'credentials.googleCloud.update': {
		riskLevel: 'write',
		description: 'Update Google Cloud Credential.',
	},
	'credentials.list': {
		riskLevel: 'read',
		description: 'List Credentials (GET /credentials).',
	},
	'dataSources.aws.createByAwsDataSourceId': {
		riskLevel: 'write',
		description: 'Update AWS Data Source.',
	},
	'dataSources.aws.createResource': {
		riskLevel: 'write',
		description: 'Create AWS Data Source.',
	},
	'dataSources.aws.update': {
		riskLevel: 'write',
		description: 'Edit AWS Data Source.',
	},
	'dataSources.awsRegions.list': {
		riskLevel: 'read',
		description: 'Get Supported AWS Regions.',
	},
	'dataSources.awsResources.list': {
		riskLevel: 'read',
		description: 'Get Fully Supported AWS Resources.',
	},
	'dataSources.awsStatus.getByJobReferenceId': {
		riskLevel: 'read',
		description: 'Get "Create AWS Data Source" Job Status.',
	},
	'dataSources.awsStatus.getForSource': {
		riskLevel: 'read',
		description: 'Get "Update AWS Data Source" Job Status.',
	},
	'dataSources.awsUpload.create': {
		riskLevel: 'write',
		description: 'Update AWS Data Source from File.',
	},
	'dataSources.azure.createByAzureDataSourceId': {
		riskLevel: 'write',
		description: 'Update Azure Data Source.',
	},
	'dataSources.azure.createResource': {
		riskLevel: 'write',
		description: 'Create Azure Data Source.',
	},
	'dataSources.azure.update': {
		riskLevel: 'write',
		description: 'Edit Azure Data Source.',
	},
	'dataSources.azureResources.list': {
		riskLevel: 'read',
		description: 'Get Fully Supported Azure Resources.',
	},
	'dataSources.azureStatus.getByJobReferenceId': {
		riskLevel: 'read',
		description: 'Get "Create Azure Data Source" Job Status.',
	},
	'dataSources.azureStatus.getForSource': {
		riskLevel: 'read',
		description: 'Get "Update Azure Data Source" Job Status.',
	},
	'dataSources.azureUpload.create': {
		riskLevel: 'write',
		description: 'Update Azure Data Source from File.',
	},
	'dataSources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Data Source (DELETE /dataSources/{dataSourceId}).',
	},
	'dataSources.get': {
		riskLevel: 'read',
		description: 'Get Data Source (GET /dataSources/{dataSourceId}).',
	},
	'dataSources.googleCloud.createByGoogleCloudDataSourceId': {
		riskLevel: 'write',
		description: 'Update Google Cloud Data Source.',
	},
	'dataSources.googleCloud.createResource': {
		riskLevel: 'write',
		description: 'Create Google Cloud Data Source.',
	},
	'dataSources.googleCloud.update': {
		riskLevel: 'write',
		description: 'Edit Google Cloud Data Source.',
	},
	'dataSources.googleCloudResources.list': {
		riskLevel: 'read',
		description: 'Get Fully Supported Google Cloud Resources.',
	},
	'dataSources.googleCloudStatus.getByJobReferenceId': {
		riskLevel: 'read',
		description: 'Get "Create Google Cloud Data Source" Job Status.',
	},
	'dataSources.googleCloudStatus.getForSource': {
		riskLevel: 'read',
		description: 'Get "Update Google Cloud Data Source" Job Status.',
	},
	'dataSources.googleCloudUpload.create': {
		riskLevel: 'write',
		description: 'Update Google Cloud Data Source from File.',
	},
	'dataSources.list': {
		riskLevel: 'read',
		description: 'List Data Sources (GET /dataSources).',
	},
	'describeLink.create': {
		riskLevel: 'write',
		description: 'Describe Link (POST /describeLink).',
	},
	'documents.cloudAws.create': {
		riskLevel: 'write',
		description: 'Create Model from AWS Data Source.',
	},
	'documents.cloudAwsStatus.get': {
		riskLevel: 'read',
		description: 'Get "Create Model from AWS Data Source" Job Status.',
	},
	'documents.cloudAwsSync.create': {
		riskLevel: 'write',
		description: 'Sync Model with AWS Data Source.',
	},
	'documents.cloudAwsSyncStatus.get': {
		riskLevel: 'read',
		description: 'Get "Sync Model with AWS Data Source" Job Status.',
	},
	'documents.cloudAwsViewTemplates.list': {
		riskLevel: 'read',
		description: 'Get Supported AWS View Templates.',
	},
	'documents.cloudAzure.create': {
		riskLevel: 'write',
		description: 'Create Model from Azure Data Source.',
	},
	'documents.cloudAzureStatus.get': {
		riskLevel: 'read',
		description: 'Get "Create Model from Azure Data Source" Job Status.',
	},
	'documents.cloudAzureSync.create': {
		riskLevel: 'write',
		description: 'Sync Model with Azure Data Source.',
	},
	'documents.cloudAzureSyncStatus.get': {
		riskLevel: 'read',
		description: 'Get "Sync Model with Azure Data Source" Job Status.',
	},
	'documents.cloudAzureViewTemplates.list': {
		riskLevel: 'read',
		description: 'Get Supported Azure View Templates.',
	},
	'documents.cloudGoogleCloud.create': {
		riskLevel: 'write',
		description: 'Create Model from Google Cloud Data Source.',
	},
	'documents.cloudGoogleCloudStatus.get': {
		riskLevel: 'read',
		description: 'Get "Create Model from Google Cloud Data Source" Job Status.',
	},
	'documents.cloudGoogleCloudSync.create': {
		riskLevel: 'write',
		description: 'Sync Model with Google Cloud Data Source.',
	},
	'documents.cloudGoogleCloudSyncStatus.get': {
		riskLevel: 'read',
		description: 'Get "Sync Model with Google Cloud Data Source" Job Status.',
	},
	'documents.cloudGoogleCloudViewTemplates.list': {
		riskLevel: 'read',
		description: 'Get Supported Google Cloud View Templates.',
	},
	'documents.copy.create': {
		riskLevel: 'write',
		description: 'Copy Document (POST /documents/copy).',
	},
	'documents.create.create': {
		riskLevel: 'write',
		description: 'Create from Standard Import File.',
	},
	'documents.createResource': {
		riskLevel: 'write',
		description: 'Create from JSON (POST /documents).',
	},
	'documents.exportJobs.create': {
		riskLevel: 'write',
		description: 'Export Document Asynchronously.',
	},
	'documents.exportJobs.get': {
		riskLevel: 'read',
		description: 'Get Document Export Job Status.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Get/Export Document.',
	},
	'documents.images.get': {
		riskLevel: 'read',
		description:
			'Get Document Image (GET /documents/{documentId}/images/{imageId}).',
	},
	'documents.import': {
		riskLevel: 'write',
		description: 'Create from External File.',
	},
	'documents.importJobs.create': {
		riskLevel: 'write',
		description: 'Create Asynchronously.',
	},
	'documents.importJobs.get': {
		riskLevel: 'read',
		description: 'Get Document Creation Job Status.',
	},
	'documents.mermaidDiagrams.createByDocumentId': {
		riskLevel: 'write',
		description: 'Create Mermaid Diagram.',
	},
	'documents.mermaidDiagrams.createResource': {
		riskLevel: 'write',
		description: 'Create Mermaid Diagram in New Document.',
	},
	'documents.mermaidDiagrams.get': {
		riskLevel: 'read',
		description: 'Get Mermaid Diagram.',
	},
	'documents.mermaidDiagrams.list': {
		riskLevel: 'read',
		description: 'List Mermaid Diagrams.',
	},
	'documents.mermaidDiagrams.update': {
		riskLevel: 'write',
		description: 'Update Mermaid Diagram.',
	},
	'documents.replaceContent.create': {
		riskLevel: 'write',
		description: 'Replace Document Content.',
	},
	'documents.requestAccess.create': {
		riskLevel: 'write',
		description: 'Request Document Access.',
	},
	'documents.search': {
		riskLevel: 'read',
		description: 'Search Documents (POST /documents/search).',
	},
	'documents.sharesTeams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Document Team Collaborator.',
	},
	'documents.sharesTeams.get': {
		riskLevel: 'read',
		description: 'Get Document Team Collaborator.',
	},
	'documents.sharesTeams.replace': {
		riskLevel: 'destructive',
		description: 'Create/Update Document Team Collaborator.',
	},
	'documents.sharesUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Document User Collaborator.',
	},
	'documents.sharesUsers.get': {
		riskLevel: 'read',
		description: 'Get Document User Collaborator.',
	},
	'documents.sharesUsers.list': {
		riskLevel: 'read',
		description: 'List Document User Collaborators.',
	},
	'documents.sharesUsers.replace': {
		riskLevel: 'destructive',
		description: 'Create/Update Document User Collaborator.',
	},
	'documents.threads.create': {
		riskLevel: 'write',
		description: 'Post Document Thread.',
	},
	'documents.threads.list': {
		riskLevel: 'read',
		description: 'List Document Threads.',
	},
	'documents.threadsComments.create': {
		riskLevel: 'write',
		description: 'Post Thread Comment.',
	},
	'documents.threadsComments.list': {
		riskLevel: 'read',
		description: 'List Thread Comments.',
	},
	'documents.trash': {
		riskLevel: 'destructive',
		description: 'Trash Document (POST /documents/{id}/trash).',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Update Document (PATCH /documents/{id}).',
	},
	'feedback.create': {
		riskLevel: 'destructive',
		description: 'Submit Feedback (POST /feedback).',
	},
	'folders.contents.list': {
		riskLevel: 'read',
		description: 'List Folder Contents.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create Folder (POST /folders).',
	},
	'folders.get': {
		riskLevel: 'read',
		description: 'Get Folder (GET /folders/{id}).',
	},
	'folders.restore': {
		riskLevel: 'destructive',
		description: 'Restore Folder (POST /folders/{id}/restore).',
	},
	'folders.rootContents.list': {
		riskLevel: 'read',
		description: 'List Root Folder Contents.',
	},
	'folders.search': {
		riskLevel: 'read',
		description: 'Search Folders (POST /folders/search).',
	},
	'folders.sharesGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Folder Group Collaborator.',
	},
	'folders.sharesGroups.get': {
		riskLevel: 'read',
		description: 'Get Folder Group Collaborator.',
	},
	'folders.sharesGroups.list': {
		riskLevel: 'read',
		description: 'List Folder Group Collaborators.',
	},
	'folders.sharesGroups.replace': {
		riskLevel: 'destructive',
		description: 'Create/Update Folder Group Collaborator.',
	},
	'folders.sharesTeams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Folder Team Collaborator.',
	},
	'folders.sharesTeams.get': {
		riskLevel: 'read',
		description: 'Get Folder Team Collaborator.',
	},
	'folders.sharesTeams.replace': {
		riskLevel: 'destructive',
		description: 'Create/Update Folder Team Collaborator.',
	},
	'folders.sharesUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Folder User Collaborator.',
	},
	'folders.sharesUsers.get': {
		riskLevel: 'read',
		description: 'Get Folder User Collaborator.',
	},
	'folders.sharesUsers.list': {
		riskLevel: 'read',
		description: 'List Folder User Collaborators.',
	},
	'folders.sharesUsers.replace': {
		riskLevel: 'destructive',
		description: 'Create/Update Folder User Collaborator.',
	},
	'folders.trash': {
		riskLevel: 'destructive',
		description: 'Trash Folder (POST /folders/{id}/trash).',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Update Folder (PATCH /folders/{id}).',
	},
	'repositories.create': {
		riskLevel: 'write',
		description: 'Create Repository (POST /repositories).',
	},
	'repositories.get': {
		riskLevel: 'read',
		description: 'Get Repository (GET /repositories/{repositoryId}).',
	},
	'repositories.groups.add': {
		riskLevel: 'write',
		description: 'Add Groups as Members on Repository.',
	},
	'repositories.groups.list': {
		riskLevel: 'read',
		description: 'List Repository Groups.',
	},
	'repositories.groups.remove': {
		riskLevel: 'destructive',
		description: 'Remove Groups from Repository.',
	},
	'repositories.list': {
		riskLevel: 'read',
		description: 'List Repositories (GET /repositories).',
	},
	'repositories.users.add': {
		riskLevel: 'write',
		description: 'Create or Update Repository User Roles.',
	},
	'repositories.users.list': {
		riskLevel: 'read',
		description: 'List Repository User Collaborators.',
	},
	'repositories.users.remove': {
		riskLevel: 'destructive',
		description: 'Remove Users from Repository.',
	},
	'shapeLibraries.custom.list': {
		riskLevel: 'read',
		description: 'List Custom Shape Libraries.',
	},
	'shapeLibraries.customShapes.get': {
		riskLevel: 'read',
		description:
			'Get Custom Shape (GET /shapeLibraries/custom/{libraryId}/shapes/{shapeId}).',
	},
	'shapeLibraries.customShapes.list': {
		riskLevel: 'read',
		description: 'List Shapes in a Custom Shape Library.',
	},
	'shapeLibraries.installed.list': {
		riskLevel: 'read',
		description: 'List Installed Shape Libraries.',
	},
	'shapeLibraries.installedShapes.get': {
		riskLevel: 'read',
		description: 'Get Installed Shape.',
	},
	'shapeLibraries.installedShapes.list': {
		riskLevel: 'read',
		description: 'List Shapes in an Installed Shape Library.',
	},
	'shapeLibraries.standard.list': {
		riskLevel: 'read',
		description: 'List Standard Shape Libraries.',
	},
	'shapeLibraries.standardShapes.get': {
		riskLevel: 'read',
		description:
			'Get Standard Shape (GET /shapeLibraries/standard/{libraryId}/shapes/{shapeClassId}).',
	},
	'shapeLibraries.standardShapes.list': {
		riskLevel: 'read',
		description: 'List Shapes in a Standard Shape Library.',
	},
	'shareLink.accept.create': {
		riskLevel: 'destructive',
		description: 'Accept Share Links (POST /shareLink/{shareLinkId}/accept).',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description: 'Get Subscription (GET /subscriptions/{id}).',
	},
	'subscriptions.licenses.list': {
		riskLevel: 'read',
		description: 'List Licenses for Subscription.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List Subscriptions (GET /subscriptions).',
	},
	'teams.archive': {
		riskLevel: 'destructive',
		description: 'Archive Team (POST /teams/{teamId}/archive).',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create Team (POST /teams).',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get Team (GET /teams/{teamId}).',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List Teams (GET /teams).',
	},
	'teams.restore': {
		riskLevel: 'destructive',
		description: 'Restore Team (POST /teams/{teamId}/restore).',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update Team (PATCH /teams/{teamId}).',
	},
	'teams.users.add': {
		riskLevel: 'write',
		description: 'Add Users to Team (POST /teams/{teamId}/users/add).',
	},
	'teams.users.list': {
		riskLevel: 'read',
		description: 'List Users on Team (GET /teams/{teamId}/users).',
	},
	'teams.users.remove': {
		riskLevel: 'destructive',
		description: 'Remove Users from Team.',
	},
	'transferUserContent.create': {
		riskLevel: 'destructive',
		description: 'Transfer User Content.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get User (GET /users/{id}).',
	},
	'users.getProfile': {
		riskLevel: 'read',
		description: 'Get Profile (GET /users/me/profile).',
	},
	'users.licenses.create': {
		riskLevel: 'destructive',
		description: 'Grant User License (POST /users/{id}/licenses).',
	},
	'users.licenses.list': {
		riskLevel: 'read',
		description: 'List User Licenses (GET /users/{id}/licenses).',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List Users (GET /users).',
	},
	'users.searchByEmail': {
		riskLevel: 'read',
		description: 'Search Users By Email.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof lucidEndpointsNested>;
