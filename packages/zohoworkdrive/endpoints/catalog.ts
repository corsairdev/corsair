// Generated with endpoints/operation-types.ts from the ZohoWorkDrive API reference:
// one entry per operation in zohoworkdrive-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohoworkdriveSchemaEntry } from './openapi-schema';
import { createZohoWorkDriveOperation as op } from './operations';

export const zohoworkdriveEndpointsNested = {
	actions: {
		emptyMyFolderTrash: op('actions.emptyMyFolderTrash'),
	},
	category: {
		createTemplate: op('category.createTemplate'),
		files: {
			deleteMany: op('category.files.deleteMany'),
			list: op('category.files.list'),
		},
		get: op('category.get'),
		update: op('category.update'),
		updateTemplate: op('category.updateTemplate'),
	},
	changes: {
		get: op('changes.get'),
		getListRecent: op('changes.getListRecent'),
	},
	collections: {
		create: op('collections.create'),
		delete: op('collections.delete'),
		get: op('collections.get'),
		submissions: {
			list: op('collections.submissions.list'),
		},
		update: op('collections.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		update: op('comments.update'),
	},
	createzip: {
		createZipFile: op('createzip.createZipFile'),
	},
	customFields: {
		delete: op('customFields.delete'),
		update: op('customFields.update'),
	},
	customMetadata: {
		createMultiple: op('customMetadata.createMultiple'),
		delete: op('customMetadata.delete'),
		update: op('customMetadata.update'),
	},
	dataTemplates: {
		createCustomField: op('dataTemplates.createCustomField'),
		customFields: {
			list: op('dataTemplates.customFields.list'),
		},
		delete: op('dataTemplates.delete'),
		update: op('dataTemplates.update'),
	},
	download: {
		get: op('download.get'),
	},
	downloadprogress: {
		downloadProgress: op('downloadprogress.downloadProgress'),
	},
	fileSummaries: {
		generateFileSummary: op('fileSummaries.generateFileSummary'),
		get: op('fileSummaries.get'),
	},
	files: {
		breadcrumbs: {
			list: op('files.breadcrumbs.list'),
		},
		comments: {
			list: op('files.comments.list'),
		},
		copyMultipleFolders: op('files.copyMultipleFolders'),
		createLink: op('files.createLink'),
		createNative: op('files.createNative'),
		customMetadata: {
			list: op('files.customMetadata.list'),
		},
		filequery: {
			list: op('files.filequery.list'),
		},
		get: op('files.get'),
		getList: op('files.getList'),
		importToNative: op('files.importToNative'),
		links: {
			list: op('files.links.list'),
		},
		listChildren: op('files.listChildren'),
		permissions: {
			list: op('files.permissions.list'),
		},
		previewinfo: {
			list: op('files.previewinfo.list'),
		},
		saveResourceAsTemplate: op('files.saveResourceAsTemplate'),
		startWorkflowForFolder: op('files.startWorkflowForFolder'),
		statistics: {
			list: op('files.statistics.list'),
		},
		unZip: op('files.unZip'),
		update: op('files.update'),
		updateMany: op('files.updateMany'),
		versions: {
			list: op('files.versions.list'),
		},
		workflowInstances: {
			list: op('files.workflowInstances.list'),
		},
	},
	folders: {
		create: op('folders.create'),
	},
	groupmembers: {
		addMemberInGroup: op('groupmembers.addMemberInGroup'),
		delete: op('groupmembers.delete'),
		get: op('groupmembers.get'),
		update: op('groupmembers.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		groupmembers: {
			list: op('groups.groupmembers.list'),
		},
		update: op('groups.update'),
	},
	labels: {
		addResource: op('labels.addResource'),
		create: op('labels.create'),
		delete: op('labels.delete'),
		files: {
			deleteMany: op('labels.files.deleteMany'),
		},
		get: op('labels.get'),
		update: op('labels.update'),
	},
	libraries: {
		categories: {
			list: op('libraries.categories.list'),
		},
		fetchPublic: op('libraries.fetchPublic'),
		files: {
			list: op('libraries.files.list'),
		},
		get: op('libraries.get'),
		permissions: {
			list: op('libraries.permissions.list'),
		},
		update: op('libraries.update'),
	},
	links: {
		createExternalShare: op('links.createExternalShare'),
		delete: op('links.delete'),
		get: op('links.get'),
		update: op('links.update'),
	},
	members: {
		createTeamFolder: op('members.createTeamFolder'),
		delete: op('members.delete'),
		update: op('members.update'),
	},
	multizip: {
		multiDownload: op('multizip.multiDownload'),
	},
	myFolders: {
		files: {
			list: op('myFolders.files.list'),
		},
		folders: {
			list: op('myFolders.folders.list'),
		},
		links: {
			list: op('myFolders.links.list'),
		},
		trashedfiles: {
			list: op('myFolders.trashedfiles.list'),
		},
	},
	permissions: {
		createFilesFoldersShare: op('permissions.createFilesFoldersShare'),
		delete: op('permissions.delete'),
		get: op('permissions.get'),
		update: op('permissions.update'),
	},
	resourceProperties: {
		get: op('resourceProperties.get'),
	},
	settings: {
		update: op('settings.update'),
		updateSettings: op('settings.updateSettings'),
	},
	stream: {
		chunkFileUpload: op('stream.chunkFileUpload'),
	},
	submissions: {
		files: {
			list: op('submissions.files.list'),
		},
	},
	teamFolders: {
		createTeamFolder: op('teamFolders.createTeamFolder'),
		delete: op('teamFolders.delete'),
		files: {
			list: op('teamFolders.files.list'),
		},
		folders: {
			list: op('teamFolders.folders.list'),
		},
		get: op('teamFolders.get'),
		links: {
			list: op('teamFolders.links.list'),
		},
		members: {
			list: op('teamFolders.members.list'),
		},
		mydrafts: {
			list: op('teamFolders.mydrafts.list'),
		},
		settings: {
			list: op('teamFolders.settings.list'),
		},
		trashedfiles: {
			list: op('teamFolders.trashedfiles.list'),
		},
		unreadfiles: {
			list: op('teamFolders.unreadfiles.list'),
		},
		update: op('teamFolders.update'),
	},
	teams: {
		collections: {
			list: op('teams.collections.list'),
		},
		createDataTemplate: op('teams.createDataTemplate'),
		currentuser: {
			list: op('teams.currentuser.list'),
		},
		dataTemplates: {
			list: op('teams.dataTemplates.list'),
		},
		get: op('teams.get'),
		groups: {
			list: op('teams.groups.list'),
		},
		libraries: {
			list: op('teams.libraries.list'),
		},
		list: op('teams.list'),
		records: {
			list: op('teams.records.list'),
		},
		settings: {
			list: op('teams.settings.list'),
		},
		teamFolders: {
			list: op('teams.teamFolders.list'),
		},
		update: op('teams.update'),
		users: {
			list: op('teams.users.list'),
		},
		workflows: {
			list: op('teams.workflows.list'),
		},
	},
	transitions: {
		workflowactions: {
			list: op('transitions.workflowactions.list'),
		},
	},
	upload: {
		newVersion: op('upload.newVersion'),
	},
	uploadSessions: {
		chunkRevisionUploadCommitSession: op(
			'uploadSessions.chunkRevisionUploadCommitSession',
		),
		chunkRevisionUploadCreateSession: op(
			'uploadSessions.chunkRevisionUploadCreateSession',
		),
		chunkUploadCommitSession: op('uploadSessions.chunkUploadCommitSession'),
		chunkUploadCreateSession: op('uploadSessions.chunkUploadCreateSession'),
		chunkUploadStatus: op('uploadSessions.chunkUploadStatus'),
	},
	uploadprogress: {
		uploadStatus: op('uploadprogress.uploadStatus'),
	},
	users: {
		collaborators: {
			list: op('users.collaborators.list'),
		},
		favoritedfiles: {
			list: op('users.favoritedfiles.list'),
		},
		get: op('users.get'),
		groups: {
			list: op('users.groups.list'),
		},
		incomingfiles: {
			list: op('users.incomingfiles.list'),
		},
		incomingfolders: {
			list: op('users.incomingfolders.list'),
		},
		inviteNew: op('users.inviteNew'),
		labeledfiles: {
			list: op('users.labeledfiles.list'),
		},
		labels: {
			list: op('users.labels.list'),
		},
		libraries: {
			list: op('users.libraries.list'),
		},
		me: {
			list: op('users.me.list'),
		},
		myFolders: {
			list: op('users.myFolders.list'),
		},
		recentfiles: {
			list: op('users.recentfiles.list'),
		},
		suggestedfiles: {
			list: op('users.suggestedfiles.list'),
		},
		update: op('users.update'),
		workflowInstances: {
			list: op('users.workflowInstances.list'),
		},
	},
	versions: {
		delete: op('versions.delete'),
		restoreTo: op('versions.restoreTo'),
	},
	workflowInstances: {
		delete: op('workflowInstances.delete'),
		get: op('workflowInstances.get'),
		performTransitionForWorkflowInstance: op(
			'workflowInstances.performTransitionForWorkflowInstance',
		),
		transitionusers: {
			list: op('workflowInstances.transitionusers.list'),
		},
		workflowactions: {
			list: op('workflowInstances.workflowactions.list'),
		},
	},
	workflows: {
		workflowInstances: {
			list: op('workflows.workflowInstances.list'),
		},
	},
	zipprogress: {
		zipProgressFile: op('zipprogress.zipProgressFile'),
	},
} as const;

export const zohoworkdriveEndpointSchemas = {
	'actions.emptyMyFolderTrash': zohoworkdriveSchemaEntry(
		'actions.emptyMyFolderTrash',
	),
	'category.createTemplate': zohoworkdriveSchemaEntry(
		'category.createTemplate',
	),
	'category.files.deleteMany': zohoworkdriveSchemaEntry(
		'category.files.deleteMany',
	),
	'category.files.list': zohoworkdriveSchemaEntry('category.files.list'),
	'category.get': zohoworkdriveSchemaEntry('category.get'),
	'category.update': zohoworkdriveSchemaEntry('category.update'),
	'category.updateTemplate': zohoworkdriveSchemaEntry(
		'category.updateTemplate',
	),
	'changes.get': zohoworkdriveSchemaEntry('changes.get'),
	'changes.getListRecent': zohoworkdriveSchemaEntry('changes.getListRecent'),
	'collections.create': zohoworkdriveSchemaEntry('collections.create'),
	'collections.delete': zohoworkdriveSchemaEntry('collections.delete'),
	'collections.get': zohoworkdriveSchemaEntry('collections.get'),
	'collections.submissions.list': zohoworkdriveSchemaEntry(
		'collections.submissions.list',
	),
	'collections.update': zohoworkdriveSchemaEntry('collections.update'),
	'comments.create': zohoworkdriveSchemaEntry('comments.create'),
	'comments.delete': zohoworkdriveSchemaEntry('comments.delete'),
	'comments.get': zohoworkdriveSchemaEntry('comments.get'),
	'comments.update': zohoworkdriveSchemaEntry('comments.update'),
	'createzip.createZipFile': zohoworkdriveSchemaEntry(
		'createzip.createZipFile',
	),
	'customFields.delete': zohoworkdriveSchemaEntry('customFields.delete'),
	'customFields.update': zohoworkdriveSchemaEntry('customFields.update'),
	'customMetadata.createMultiple': zohoworkdriveSchemaEntry(
		'customMetadata.createMultiple',
	),
	'customMetadata.delete': zohoworkdriveSchemaEntry('customMetadata.delete'),
	'customMetadata.update': zohoworkdriveSchemaEntry('customMetadata.update'),
	'dataTemplates.createCustomField': zohoworkdriveSchemaEntry(
		'dataTemplates.createCustomField',
	),
	'dataTemplates.customFields.list': zohoworkdriveSchemaEntry(
		'dataTemplates.customFields.list',
	),
	'dataTemplates.delete': zohoworkdriveSchemaEntry('dataTemplates.delete'),
	'dataTemplates.update': zohoworkdriveSchemaEntry('dataTemplates.update'),
	'download.get': zohoworkdriveSchemaEntry('download.get'),
	'downloadprogress.downloadProgress': zohoworkdriveSchemaEntry(
		'downloadprogress.downloadProgress',
	),
	'fileSummaries.generateFileSummary': zohoworkdriveSchemaEntry(
		'fileSummaries.generateFileSummary',
	),
	'fileSummaries.get': zohoworkdriveSchemaEntry('fileSummaries.get'),
	'files.breadcrumbs.list': zohoworkdriveSchemaEntry('files.breadcrumbs.list'),
	'files.comments.list': zohoworkdriveSchemaEntry('files.comments.list'),
	'files.copyMultipleFolders': zohoworkdriveSchemaEntry(
		'files.copyMultipleFolders',
	),
	'files.createLink': zohoworkdriveSchemaEntry('files.createLink'),
	'files.createNative': zohoworkdriveSchemaEntry('files.createNative'),
	'files.customMetadata.list': zohoworkdriveSchemaEntry(
		'files.customMetadata.list',
	),
	'files.filequery.list': zohoworkdriveSchemaEntry('files.filequery.list'),
	'files.get': zohoworkdriveSchemaEntry('files.get'),
	'files.getList': zohoworkdriveSchemaEntry('files.getList'),
	'files.importToNative': zohoworkdriveSchemaEntry('files.importToNative'),
	'files.links.list': zohoworkdriveSchemaEntry('files.links.list'),
	'files.listChildren': zohoworkdriveSchemaEntry('files.listChildren'),
	'files.permissions.list': zohoworkdriveSchemaEntry('files.permissions.list'),
	'files.previewinfo.list': zohoworkdriveSchemaEntry('files.previewinfo.list'),
	'files.saveResourceAsTemplate': zohoworkdriveSchemaEntry(
		'files.saveResourceAsTemplate',
	),
	'files.startWorkflowForFolder': zohoworkdriveSchemaEntry(
		'files.startWorkflowForFolder',
	),
	'files.statistics.list': zohoworkdriveSchemaEntry('files.statistics.list'),
	'files.unZip': zohoworkdriveSchemaEntry('files.unZip'),
	'files.update': zohoworkdriveSchemaEntry('files.update'),
	'files.updateMany': zohoworkdriveSchemaEntry('files.updateMany'),
	'files.versions.list': zohoworkdriveSchemaEntry('files.versions.list'),
	'files.workflowInstances.list': zohoworkdriveSchemaEntry(
		'files.workflowInstances.list',
	),
	'folders.create': zohoworkdriveSchemaEntry('folders.create'),
	'groupmembers.addMemberInGroup': zohoworkdriveSchemaEntry(
		'groupmembers.addMemberInGroup',
	),
	'groupmembers.delete': zohoworkdriveSchemaEntry('groupmembers.delete'),
	'groupmembers.get': zohoworkdriveSchemaEntry('groupmembers.get'),
	'groupmembers.update': zohoworkdriveSchemaEntry('groupmembers.update'),
	'groups.create': zohoworkdriveSchemaEntry('groups.create'),
	'groups.delete': zohoworkdriveSchemaEntry('groups.delete'),
	'groups.get': zohoworkdriveSchemaEntry('groups.get'),
	'groups.groupmembers.list': zohoworkdriveSchemaEntry(
		'groups.groupmembers.list',
	),
	'groups.update': zohoworkdriveSchemaEntry('groups.update'),
	'labels.addResource': zohoworkdriveSchemaEntry('labels.addResource'),
	'labels.create': zohoworkdriveSchemaEntry('labels.create'),
	'labels.delete': zohoworkdriveSchemaEntry('labels.delete'),
	'labels.files.deleteMany': zohoworkdriveSchemaEntry(
		'labels.files.deleteMany',
	),
	'labels.get': zohoworkdriveSchemaEntry('labels.get'),
	'labels.update': zohoworkdriveSchemaEntry('labels.update'),
	'libraries.categories.list': zohoworkdriveSchemaEntry(
		'libraries.categories.list',
	),
	'libraries.fetchPublic': zohoworkdriveSchemaEntry('libraries.fetchPublic'),
	'libraries.files.list': zohoworkdriveSchemaEntry('libraries.files.list'),
	'libraries.get': zohoworkdriveSchemaEntry('libraries.get'),
	'libraries.permissions.list': zohoworkdriveSchemaEntry(
		'libraries.permissions.list',
	),
	'libraries.update': zohoworkdriveSchemaEntry('libraries.update'),
	'links.createExternalShare': zohoworkdriveSchemaEntry(
		'links.createExternalShare',
	),
	'links.delete': zohoworkdriveSchemaEntry('links.delete'),
	'links.get': zohoworkdriveSchemaEntry('links.get'),
	'links.update': zohoworkdriveSchemaEntry('links.update'),
	'members.createTeamFolder': zohoworkdriveSchemaEntry(
		'members.createTeamFolder',
	),
	'members.delete': zohoworkdriveSchemaEntry('members.delete'),
	'members.update': zohoworkdriveSchemaEntry('members.update'),
	'multizip.multiDownload': zohoworkdriveSchemaEntry('multizip.multiDownload'),
	'myFolders.files.list': zohoworkdriveSchemaEntry('myFolders.files.list'),
	'myFolders.folders.list': zohoworkdriveSchemaEntry('myFolders.folders.list'),
	'myFolders.links.list': zohoworkdriveSchemaEntry('myFolders.links.list'),
	'myFolders.trashedfiles.list': zohoworkdriveSchemaEntry(
		'myFolders.trashedfiles.list',
	),
	'permissions.createFilesFoldersShare': zohoworkdriveSchemaEntry(
		'permissions.createFilesFoldersShare',
	),
	'permissions.delete': zohoworkdriveSchemaEntry('permissions.delete'),
	'permissions.get': zohoworkdriveSchemaEntry('permissions.get'),
	'permissions.update': zohoworkdriveSchemaEntry('permissions.update'),
	'resourceProperties.get': zohoworkdriveSchemaEntry('resourceProperties.get'),
	'settings.update': zohoworkdriveSchemaEntry('settings.update'),
	'settings.updateSettings': zohoworkdriveSchemaEntry(
		'settings.updateSettings',
	),
	'stream.chunkFileUpload': zohoworkdriveSchemaEntry('stream.chunkFileUpload'),
	'submissions.files.list': zohoworkdriveSchemaEntry('submissions.files.list'),
	'teamFolders.createTeamFolder': zohoworkdriveSchemaEntry(
		'teamFolders.createTeamFolder',
	),
	'teamFolders.delete': zohoworkdriveSchemaEntry('teamFolders.delete'),
	'teamFolders.files.list': zohoworkdriveSchemaEntry('teamFolders.files.list'),
	'teamFolders.folders.list': zohoworkdriveSchemaEntry(
		'teamFolders.folders.list',
	),
	'teamFolders.get': zohoworkdriveSchemaEntry('teamFolders.get'),
	'teamFolders.links.list': zohoworkdriveSchemaEntry('teamFolders.links.list'),
	'teamFolders.members.list': zohoworkdriveSchemaEntry(
		'teamFolders.members.list',
	),
	'teamFolders.mydrafts.list': zohoworkdriveSchemaEntry(
		'teamFolders.mydrafts.list',
	),
	'teamFolders.settings.list': zohoworkdriveSchemaEntry(
		'teamFolders.settings.list',
	),
	'teamFolders.trashedfiles.list': zohoworkdriveSchemaEntry(
		'teamFolders.trashedfiles.list',
	),
	'teamFolders.unreadfiles.list': zohoworkdriveSchemaEntry(
		'teamFolders.unreadfiles.list',
	),
	'teamFolders.update': zohoworkdriveSchemaEntry('teamFolders.update'),
	'teams.collections.list': zohoworkdriveSchemaEntry('teams.collections.list'),
	'teams.createDataTemplate': zohoworkdriveSchemaEntry(
		'teams.createDataTemplate',
	),
	'teams.currentuser.list': zohoworkdriveSchemaEntry('teams.currentuser.list'),
	'teams.dataTemplates.list': zohoworkdriveSchemaEntry(
		'teams.dataTemplates.list',
	),
	'teams.get': zohoworkdriveSchemaEntry('teams.get'),
	'teams.groups.list': zohoworkdriveSchemaEntry('teams.groups.list'),
	'teams.libraries.list': zohoworkdriveSchemaEntry('teams.libraries.list'),
	'teams.list': zohoworkdriveSchemaEntry('teams.list'),
	'teams.records.list': zohoworkdriveSchemaEntry('teams.records.list'),
	'teams.settings.list': zohoworkdriveSchemaEntry('teams.settings.list'),
	'teams.teamFolders.list': zohoworkdriveSchemaEntry('teams.teamFolders.list'),
	'teams.update': zohoworkdriveSchemaEntry('teams.update'),
	'teams.users.list': zohoworkdriveSchemaEntry('teams.users.list'),
	'teams.workflows.list': zohoworkdriveSchemaEntry('teams.workflows.list'),
	'transitions.workflowactions.list': zohoworkdriveSchemaEntry(
		'transitions.workflowactions.list',
	),
	'upload.newVersion': zohoworkdriveSchemaEntry('upload.newVersion'),
	'uploadSessions.chunkRevisionUploadCommitSession': zohoworkdriveSchemaEntry(
		'uploadSessions.chunkRevisionUploadCommitSession',
	),
	'uploadSessions.chunkRevisionUploadCreateSession': zohoworkdriveSchemaEntry(
		'uploadSessions.chunkRevisionUploadCreateSession',
	),
	'uploadSessions.chunkUploadCommitSession': zohoworkdriveSchemaEntry(
		'uploadSessions.chunkUploadCommitSession',
	),
	'uploadSessions.chunkUploadCreateSession': zohoworkdriveSchemaEntry(
		'uploadSessions.chunkUploadCreateSession',
	),
	'uploadSessions.chunkUploadStatus': zohoworkdriveSchemaEntry(
		'uploadSessions.chunkUploadStatus',
	),
	'uploadprogress.uploadStatus': zohoworkdriveSchemaEntry(
		'uploadprogress.uploadStatus',
	),
	'users.collaborators.list': zohoworkdriveSchemaEntry(
		'users.collaborators.list',
	),
	'users.favoritedfiles.list': zohoworkdriveSchemaEntry(
		'users.favoritedfiles.list',
	),
	'users.get': zohoworkdriveSchemaEntry('users.get'),
	'users.groups.list': zohoworkdriveSchemaEntry('users.groups.list'),
	'users.incomingfiles.list': zohoworkdriveSchemaEntry(
		'users.incomingfiles.list',
	),
	'users.incomingfolders.list': zohoworkdriveSchemaEntry(
		'users.incomingfolders.list',
	),
	'users.inviteNew': zohoworkdriveSchemaEntry('users.inviteNew'),
	'users.labeledfiles.list': zohoworkdriveSchemaEntry(
		'users.labeledfiles.list',
	),
	'users.labels.list': zohoworkdriveSchemaEntry('users.labels.list'),
	'users.libraries.list': zohoworkdriveSchemaEntry('users.libraries.list'),
	'users.me.list': zohoworkdriveSchemaEntry('users.me.list'),
	'users.myFolders.list': zohoworkdriveSchemaEntry('users.myFolders.list'),
	'users.recentfiles.list': zohoworkdriveSchemaEntry('users.recentfiles.list'),
	'users.suggestedfiles.list': zohoworkdriveSchemaEntry(
		'users.suggestedfiles.list',
	),
	'users.update': zohoworkdriveSchemaEntry('users.update'),
	'users.workflowInstances.list': zohoworkdriveSchemaEntry(
		'users.workflowInstances.list',
	),
	'versions.delete': zohoworkdriveSchemaEntry('versions.delete'),
	'versions.restoreTo': zohoworkdriveSchemaEntry('versions.restoreTo'),
	'workflowInstances.delete': zohoworkdriveSchemaEntry(
		'workflowInstances.delete',
	),
	'workflowInstances.get': zohoworkdriveSchemaEntry('workflowInstances.get'),
	'workflowInstances.performTransitionForWorkflowInstance':
		zohoworkdriveSchemaEntry(
			'workflowInstances.performTransitionForWorkflowInstance',
		),
	'workflowInstances.transitionusers.list': zohoworkdriveSchemaEntry(
		'workflowInstances.transitionusers.list',
	),
	'workflowInstances.workflowactions.list': zohoworkdriveSchemaEntry(
		'workflowInstances.workflowactions.list',
	),
	'workflows.workflowInstances.list': zohoworkdriveSchemaEntry(
		'workflows.workflowInstances.list',
	),
	'zipprogress.zipProgressFile': zohoworkdriveSchemaEntry(
		'zipprogress.zipProgressFile',
	),
} satisfies RequiredPluginEndpointSchemas<typeof zohoworkdriveEndpointsNested>;

export const zohoworkdriveEndpointMeta = {
	'actions.emptyMyFolderTrash': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Empty My Folders Trash.',
	},
	'category.createTemplate': {
		riskLevel: 'write',
		description: 'Create Category.',
	},
	'category.files.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Template Category.',
	},
	'category.files.list': {
		riskLevel: 'read',
		description: 'Get all Templates in a Template Category.',
	},
	'category.get': {
		riskLevel: 'read',
		description: 'Get Category Info.',
	},
	'category.update': {
		riskLevel: 'write',
		description: 'Update category.',
	},
	'category.updateTemplate': {
		riskLevel: 'write',
		description: 'Update Template Category.',
	},
	'changes.get': {
		riskLevel: 'read',
		description: 'Get Start Token.',
	},
	'changes.getListRecent': {
		riskLevel: 'read',
		description: 'Get list of Recent Changes.',
	},
	'collections.create': {
		riskLevel: 'write',
		description: 'Create collections.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Collection.',
	},
	'collections.get': {
		riskLevel: 'read',
		description: 'Get Collection Info.',
	},
	'collections.submissions.list': {
		riskLevel: 'read',
		description: 'Get list of all Submissions.',
	},
	'collections.update': {
		riskLevel: 'write',
		description: 'Update collections.',
	},
	'comments.create': {
		riskLevel: 'write',
		description: 'Create Comments.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Comment.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Get Comment Info.',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Update Comments.',
	},
	'createzip.createZipFile': {
		riskLevel: 'write',
		description: 'Create Multiple Files/Folders as ZIP.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Field.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description: 'Update Custom Field.',
	},
	'customMetadata.createMultiple': {
		riskLevel: 'write',
		description: 'Create custommetadata.',
	},
	'customMetadata.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disassociate Files/Folders from Data Template.',
	},
	'customMetadata.update': {
		riskLevel: 'write',
		description: 'Update Values of Associated Files/Folders.',
	},
	'dataTemplates.createCustomField': {
		riskLevel: 'write',
		description: 'Create Custom Field.',
	},
	'dataTemplates.customFields.list': {
		riskLevel: 'read',
		description: 'Get List of Custom Fields.',
	},
	'dataTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Data Template.',
	},
	'dataTemplates.update': {
		riskLevel: 'write',
		description: 'Update datatemplates.',
	},
	'download.get': {
		riskLevel: 'read',
		description: 'Download File Version.',
	},
	'downloadprogress.downloadProgress': {
		riskLevel: 'read',
		description: 'Multi Download Progress.',
	},
	'fileSummaries.generateFileSummary': {
		riskLevel: 'write',
		description: 'Generate File Summary.',
	},
	'fileSummaries.get': {
		riskLevel: 'read',
		description: 'Get File Summary.',
	},
	'files.breadcrumbs.list': {
		riskLevel: 'read',
		description: 'Get File/Folder Breadcrumbs.',
	},
	'files.comments.list': {
		riskLevel: 'read',
		description: 'Get File Comments.',
	},
	'files.copyMultipleFolders': {
		riskLevel: 'write',
		description: 'Copy Files Folders.',
	},
	'files.createLink': {
		riskLevel: 'write',
		description: 'Create Link file.',
	},
	'files.createNative': {
		riskLevel: 'write',
		description: 'Create Zoho format files.',
	},
	'files.customMetadata.list': {
		riskLevel: 'read',
		description: 'Get list of associated Data Templates.',
	},
	'files.filequery.list': {
		riskLevel: 'read',
		description: 'Get File Query.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Fetch Files Folders.',
	},
	'files.getList': {
		riskLevel: 'read',
		description: 'List Files/Folders inside a Folder.',
	},
	'files.importToNative': {
		riskLevel: 'write',
		description: 'Convert File to Zoho Format.',
	},
	'files.links.list': {
		riskLevel: 'read',
		description: 'Get File/Folder External Share Links.',
	},
	'files.listChildren': {
		riskLevel: 'read',
		description: 'List files and folders in a folder.',
	},
	'files.permissions.list': {
		riskLevel: 'read',
		description: 'Get Shared Users of File.',
	},
	'files.previewinfo.list': {
		riskLevel: 'read',
		description: 'Get Preview Meta Data.',
	},
	'files.saveResourceAsTemplate': {
		riskLevel: 'write',
		description: 'Save File as Template.',
	},
	'files.startWorkflowForFolder': {
		riskLevel: 'destructive',
		description: 'Start workflow for a file/folder.',
	},
	'files.statistics.list': {
		riskLevel: 'read',
		description: 'Get File/Folder statistics.',
	},
	'files.unZip': {
		riskLevel: 'write',
		description: 'Unzip File.',
	},
	'files.update': {
		riskLevel: 'write',
		description: 'Update Files Folders.',
	},
	'files.updateMany': {
		riskLevel: 'write',
		description: 'Update Files Folders.',
	},
	'files.versions.list': {
		riskLevel: 'read',
		description: 'Get File Versions.',
	},
	'files.workflowInstances.list': {
		riskLevel: 'read',
		description: 'Get Workflow Instances for a file/folder.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a folder.',
	},
	'groupmembers.addMemberInGroup': {
		riskLevel: 'write',
		description: 'Add Multiple Members to Group.',
	},
	'groupmembers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Group Member.',
	},
	'groupmembers.get': {
		riskLevel: 'read',
		description: 'Get Group Member Info.',
	},
	'groupmembers.update': {
		riskLevel: 'write',
		description: 'Update Group Member Role.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create Group.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Group.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get Group Info.',
	},
	'groups.groupmembers.list': {
		riskLevel: 'read',
		description: 'Get List of Group Members.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update Groups.',
	},
	'labels.addResource': {
		riskLevel: 'write',
		description: 'Add Label to File/Folder.',
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'Create Label.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Label.',
	},
	'labels.files.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Label from File/Folder.',
	},
	'labels.get': {
		riskLevel: 'read',
		description: 'Get Label.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: 'Update Labels.',
	},
	'libraries.categories.list': {
		riskLevel: 'read',
		description: 'Get list of Categories.',
	},
	'libraries.fetchPublic': {
		riskLevel: 'read',
		description: 'Get Public Templates Library ID.',
	},
	'libraries.files.list': {
		riskLevel: 'read',
		description: 'Get all Templates from a Template Library.',
	},
	'libraries.get': {
		riskLevel: 'read',
		description: 'Get Template Library Info.',
	},
	'libraries.permissions.list': {
		riskLevel: 'read',
		description: 'Get Template Library Permissions.',
	},
	'libraries.update': {
		riskLevel: 'write',
		description: 'Change Sort Type and Order.',
	},
	'links.createExternalShare': {
		riskLevel: 'destructive',
		description: 'Create External Share.',
	},
	'links.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke External Share Link.',
	},
	'links.get': {
		riskLevel: 'read',
		description: 'Get External Share Link Info.',
	},
	'links.update': {
		riskLevel: 'destructive',
		description: 'Update External Share.',
	},
	'members.createTeamFolder': {
		riskLevel: 'write',
		description: 'Create Team Folder Members.',
	},
	'members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Member from Team Folder.',
	},
	'members.update': {
		riskLevel: 'write',
		description: 'Update Member Role in Team Folder.',
	},
	'multizip.multiDownload': {
		riskLevel: 'write',
		description: 'Download Multiple Files/Folders as ZIP.',
	},
	'myFolders.files.list': {
		riskLevel: 'read',
		description: 'Get Files in My Folders.',
	},
	'myFolders.folders.list': {
		riskLevel: 'read',
		description: 'Get Folders in My Folders.',
	},
	'myFolders.links.list': {
		riskLevel: 'read',
		description: 'Get My Folders Links.',
	},
	'myFolders.trashedfiles.list': {
		riskLevel: 'read',
		description: 'Get Trashed Files in My Folders.',
	},
	'permissions.createFilesFoldersShare': {
		riskLevel: 'destructive',
		description: 'Create Files Folders Share.',
	},
	'permissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete File/Folder Share Access.',
	},
	'permissions.get': {
		riskLevel: 'read',
		description: 'Get File/Folder Collaboration Info.',
	},
	'permissions.update': {
		riskLevel: 'destructive',
		description: 'Update Files Folders Share.',
	},
	'resourceProperties.get': {
		riskLevel: 'read',
		description: 'Get File/Folder ResourceProperty.',
	},
	'settings.update': {
		riskLevel: 'write',
		description: 'Enable File Conversion.',
	},
	'settings.updateSettings': {
		riskLevel: 'write',
		description: 'Update settings.',
	},
	'stream.chunkFileUpload': {
		riskLevel: 'write',
		description: 'Large File Upload as Chunks.',
	},
	'submissions.files.list': {
		riskLevel: 'read',
		description: 'Get list of all user submissions.',
	},
	'teamFolders.createTeamFolder': {
		riskLevel: 'write',
		description: 'Create Team Folder.',
	},
	'teamFolders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Team Folder.',
	},
	'teamFolders.files.list': {
		riskLevel: 'read',
		description: 'Get Team Folder Files and Folders.',
	},
	'teamFolders.folders.list': {
		riskLevel: 'read',
		description: 'Get list of Sub Folders.',
	},
	'teamFolders.get': {
		riskLevel: 'read',
		description: 'Get Team Folder Info.',
	},
	'teamFolders.links.list': {
		riskLevel: 'read',
		description: 'Get Team Folder Links.',
	},
	'teamFolders.members.list': {
		riskLevel: 'read',
		description: 'Get Team Folder Members.',
	},
	'teamFolders.mydrafts.list': {
		riskLevel: 'read',
		description: 'Get Team Folder MyDraft Files.',
	},
	'teamFolders.settings.list': {
		riskLevel: 'read',
		description: 'Get Team Folder Settings.',
	},
	'teamFolders.trashedfiles.list': {
		riskLevel: 'read',
		description: 'Get Team Folder Trashed Files.',
	},
	'teamFolders.unreadfiles.list': {
		riskLevel: 'read',
		description: 'Get Team Folder Unread Files.',
	},
	'teamFolders.update': {
		riskLevel: 'write',
		description: 'Update Team Folder.',
	},
	'teams.collections.list': {
		riskLevel: 'read',
		description: 'Get list of all Collection links.',
	},
	'teams.createDataTemplate': {
		riskLevel: 'write',
		description: 'Create Data Template.',
	},
	'teams.currentuser.list': {
		riskLevel: 'read',
		description: 'Get Current Team Member.',
	},
	'teams.dataTemplates.list': {
		riskLevel: 'read',
		description: 'Get List of Data Templates in a Team.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get Team Info.',
	},
	'teams.groups.list': {
		riskLevel: 'read',
		description: 'Get Groups in a Team.',
	},
	'teams.libraries.list': {
		riskLevel: 'read',
		description: 'Get Org Templates Library ID.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Get All Teams of User.',
	},
	'teams.records.list': {
		riskLevel: 'read',
		description: 'Search Records.',
	},
	'teams.settings.list': {
		riskLevel: 'read',
		description: 'Get Team Settings.',
	},
	'teams.teamFolders.list': {
		riskLevel: 'read',
		description: 'Get Team Folders in a Team.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update Teams.',
	},
	'teams.users.list': {
		riskLevel: 'read',
		description: 'Get Team Members.',
	},
	'teams.workflows.list': {
		riskLevel: 'read',
		description: 'Get All Workflows for a Team.',
	},
	'transitions.workflowactions.list': {
		riskLevel: 'read',
		description: 'Get Actions for a Transition.',
	},
	'upload.newVersion': {
		riskLevel: 'write',
		description: 'Upload New Version.',
	},
	'uploadSessions.chunkRevisionUploadCommitSession': {
		riskLevel: 'write',
		description: 'Commit Session for Revision Upload.',
	},
	'uploadSessions.chunkRevisionUploadCreateSession': {
		riskLevel: 'write',
		description: 'Create Session for Revision Upload.',
	},
	'uploadSessions.chunkUploadCommitSession': {
		riskLevel: 'write',
		description: 'Commit Session (Normal Upload).',
	},
	'uploadSessions.chunkUploadCreateSession': {
		riskLevel: 'write',
		description: 'Create Session (Normal Upload).',
	},
	'uploadSessions.chunkUploadStatus': {
		riskLevel: 'read',
		description: 'Upload Session Progress.',
	},
	'uploadprogress.uploadStatus': {
		riskLevel: 'read',
		description: 'Upload Progress.',
	},
	'users.collaborators.list': {
		riskLevel: 'read',
		description: 'Get Team Member Collaborators.',
	},
	'users.favoritedfiles.list': {
		riskLevel: 'read',
		description: 'Get Favorited Files.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get Team Member Info.',
	},
	'users.groups.list': {
		riskLevel: 'read',
		description: "Get Team Member's Groups.",
	},
	'users.incomingfiles.list': {
		riskLevel: 'read',
		description: 'Get Files in Shared with Me.',
	},
	'users.incomingfolders.list': {
		riskLevel: 'read',
		description: 'Get Folders in Shared with Me.',
	},
	'users.inviteNew': {
		riskLevel: 'destructive',
		description: 'Invite New Member to Team.',
	},
	'users.labeledfiles.list': {
		riskLevel: 'read',
		description: 'Get Labeled Files.',
	},
	'users.labels.list': {
		riskLevel: 'read',
		description: 'Get All Labels of the User.',
	},
	'users.libraries.list': {
		riskLevel: 'read',
		description: 'Get My Templates Library ID.',
	},
	'users.me.list': {
		riskLevel: 'read',
		description: 'Get User Info.',
	},
	'users.myFolders.list': {
		riskLevel: 'read',
		description: 'Get My Folders Id.',
	},
	'users.recentfiles.list': {
		riskLevel: 'read',
		description: 'Get Recent Files.',
	},
	'users.suggestedfiles.list': {
		riskLevel: 'read',
		description: 'Get Suggested Files.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Update users.',
	},
	'users.workflowInstances.list': {
		riskLevel: 'read',
		description: 'Get Workflow Instances for a User.',
	},
	'versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Version.',
	},
	'versions.restoreTo': {
		riskLevel: 'write',
		description: 'Restore as Top Version.',
	},
	'workflowInstances.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Abort Workflow for a file/folder.',
	},
	'workflowInstances.get': {
		riskLevel: 'read',
		description: 'Get Workflow Instance.',
	},
	'workflowInstances.performTransitionForWorkflowInstance': {
		riskLevel: 'write',
		description: 'Perform Transition for a Workflow Instance.',
	},
	'workflowInstances.transitionusers.list': {
		riskLevel: 'read',
		description: 'Get Users for an Instance Transition.',
	},
	'workflowInstances.workflowactions.list': {
		riskLevel: 'read',
		description: 'Get During Actions for an Instance Transition.',
	},
	'workflows.workflowInstances.list': {
		riskLevel: 'read',
		description: 'Get Workflow Instances for a Workflow.',
	},
	'zipprogress.zipProgressFile': {
		riskLevel: 'read',
		description: 'Create ZIP Progress.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohoworkdriveEndpointsNested
>;
