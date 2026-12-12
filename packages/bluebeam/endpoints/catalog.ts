// Generated with endpoints/operation-types.ts from Bluebeam's OpenAPI spec:
// one entry per operation in bluebeam-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bluebeamSchemaEntry } from './openapi-schema';
import { createBluebeamOperation as op } from './operations';

export const bluebeamEndpointsNested = {
	folderPermissions: {
		get: op('folderPermissions.get'),
		update: op('folderPermissions.update'),
	},
	jobs: {
		cancel: op('jobs.cancel'),
		checkin: op('jobs.checkin'),
		countPages: op('jobs.countPages'),
		deletePages: op('jobs.deletePages'),
		documentReport: op('jobs.documentReport'),
		exportSessionMarkups: op('jobs.exportSessionMarkups'),
		exportStatusStateModels: op('jobs.exportStatusStateModels'),
		extractPages: op('jobs.extractPages'),
		fileProperties: op('jobs.fileProperties'),
		fileProperty: op('jobs.fileProperty'),
		filePropertyValue: op('jobs.filePropertyValue'),
		flatten: op('jobs.flatten'),
		get: op('jobs.get'),
		getStatus: op('jobs.getStatus'),
		importStatusStateModels: op('jobs.importStatusStateModels'),
		insertPages: op('jobs.insertPages'),
		markupList: op('jobs.markupList'),
		reduceFileSize: op('jobs.reduceFileSize'),
		snapshot: op('jobs.snapshot'),
		unflatten: op('jobs.unflatten'),
	},
	markups: {
		list: op('markups.list'),
		listDetails: op('markups.listDetails'),
		listStatuses: op('markups.listStatuses'),
		updateStatus: op('markups.updateStatus'),
	},
	meta: {
		getHealth: op('meta.getHealth'),
		getVersion: op('meta.getVersion'),
	},
	projectFiles: {
		checkout: op('projectFiles.checkout'),
		checkoutToSession: op('projectFiles.checkoutToSession'),
		copy: op('projectFiles.copy'),
		delete: op('projectFiles.delete'),
		get: op('projectFiles.get'),
		getByPath: op('projectFiles.getByPath'),
		list: op('projectFiles.list'),
		undoCheckout: op('projectFiles.undoCheckout'),
		update: op('projectFiles.update'),
	},
	projectFolders: {
		create: op('projectFolders.create'),
		delete: op('projectFolders.delete'),
		get: op('projectFolders.get'),
		getItems: op('projectFolders.getItems'),
		list: op('projectFolders.list'),
		update: op('projectFolders.update'),
	},
	projectMemberPermissions: {
		get: op('projectMemberPermissions.get'),
		update: op('projectMemberPermissions.update'),
	},
	projectMembers: {
		create: op('projectMembers.create'),
		delete: op('projectMembers.delete'),
		get: op('projectMembers.get'),
		invite: op('projectMembers.invite'),
		list: op('projectMembers.list'),
		update: op('projectMembers.update'),
	},
	projectPermissions: {
		get: op('projectPermissions.get'),
		update: op('projectPermissions.update'),
	},
	projectRevisions: {
		get: op('projectRevisions.get'),
		list: op('projectRevisions.list'),
		restore: op('projectRevisions.restore'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	sessionActivities: {
		create: op('sessionActivities.create'),
		get: op('sessionActivities.get'),
		list: op('sessionActivities.list'),
	},
	sessionFiles: {
		checkin: op('sessionFiles.checkin'),
		delete: op('sessionFiles.delete'),
		get: op('sessionFiles.get'),
		getSnapshot: op('sessionFiles.getSnapshot'),
		list: op('sessionFiles.list'),
		startSnapshot: op('sessionFiles.startSnapshot'),
	},
	sessionMemberPermissions: {
		get: op('sessionMemberPermissions.get'),
		update: op('sessionMemberPermissions.update'),
	},
	sessionMembers: {
		add: op('sessionMembers.add'),
		get: op('sessionMembers.get'),
		invite: op('sessionMembers.invite'),
		list: op('sessionMembers.list'),
		update: op('sessionMembers.update'),
	},
	sessionPermissions: {
		get: op('sessionPermissions.get'),
		update: op('sessionPermissions.update'),
	},
	sessions: {
		create: op('sessions.create'),
		delete: op('sessions.delete'),
		get: op('sessions.get'),
		list: op('sessions.list'),
		update: op('sessions.update'),
	},
	sharedLinks: {
		delete: op('sharedLinks.delete'),
		get: op('sharedLinks.get'),
		list: op('sharedLinks.list'),
		update: op('sharedLinks.update'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		update: op('subscriptions.update'),
	},
	users: {
		getCurrent: op('users.getCurrent'),
		updateDisplayName: op('users.updateDisplayName'),
	},
} as const;

export const bluebeamEndpointSchemas = {
	'folderPermissions.get': bluebeamSchemaEntry('folderPermissions.get'),
	'folderPermissions.update': bluebeamSchemaEntry('folderPermissions.update'),
	'jobs.cancel': bluebeamSchemaEntry('jobs.cancel'),
	'jobs.checkin': bluebeamSchemaEntry('jobs.checkin'),
	'jobs.countPages': bluebeamSchemaEntry('jobs.countPages'),
	'jobs.deletePages': bluebeamSchemaEntry('jobs.deletePages'),
	'jobs.documentReport': bluebeamSchemaEntry('jobs.documentReport'),
	'jobs.exportSessionMarkups': bluebeamSchemaEntry('jobs.exportSessionMarkups'),
	'jobs.exportStatusStateModels': bluebeamSchemaEntry(
		'jobs.exportStatusStateModels',
	),
	'jobs.extractPages': bluebeamSchemaEntry('jobs.extractPages'),
	'jobs.fileProperties': bluebeamSchemaEntry('jobs.fileProperties'),
	'jobs.fileProperty': bluebeamSchemaEntry('jobs.fileProperty'),
	'jobs.filePropertyValue': bluebeamSchemaEntry('jobs.filePropertyValue'),
	'jobs.flatten': bluebeamSchemaEntry('jobs.flatten'),
	'jobs.get': bluebeamSchemaEntry('jobs.get'),
	'jobs.getStatus': bluebeamSchemaEntry('jobs.getStatus'),
	'jobs.importStatusStateModels': bluebeamSchemaEntry(
		'jobs.importStatusStateModels',
	),
	'jobs.insertPages': bluebeamSchemaEntry('jobs.insertPages'),
	'jobs.markupList': bluebeamSchemaEntry('jobs.markupList'),
	'jobs.reduceFileSize': bluebeamSchemaEntry('jobs.reduceFileSize'),
	'jobs.snapshot': bluebeamSchemaEntry('jobs.snapshot'),
	'jobs.unflatten': bluebeamSchemaEntry('jobs.unflatten'),
	'markups.list': bluebeamSchemaEntry('markups.list'),
	'markups.listDetails': bluebeamSchemaEntry('markups.listDetails'),
	'markups.listStatuses': bluebeamSchemaEntry('markups.listStatuses'),
	'markups.updateStatus': bluebeamSchemaEntry('markups.updateStatus'),
	'meta.getHealth': bluebeamSchemaEntry('meta.getHealth'),
	'meta.getVersion': bluebeamSchemaEntry('meta.getVersion'),
	'projectFiles.checkout': bluebeamSchemaEntry('projectFiles.checkout'),
	'projectFiles.checkoutToSession': bluebeamSchemaEntry(
		'projectFiles.checkoutToSession',
	),
	'projectFiles.copy': bluebeamSchemaEntry('projectFiles.copy'),
	'projectFiles.delete': bluebeamSchemaEntry('projectFiles.delete'),
	'projectFiles.get': bluebeamSchemaEntry('projectFiles.get'),
	'projectFiles.getByPath': bluebeamSchemaEntry('projectFiles.getByPath'),
	'projectFiles.list': bluebeamSchemaEntry('projectFiles.list'),
	'projectFiles.undoCheckout': bluebeamSchemaEntry('projectFiles.undoCheckout'),
	'projectFiles.update': bluebeamSchemaEntry('projectFiles.update'),
	'projectFolders.create': bluebeamSchemaEntry('projectFolders.create'),
	'projectFolders.delete': bluebeamSchemaEntry('projectFolders.delete'),
	'projectFolders.get': bluebeamSchemaEntry('projectFolders.get'),
	'projectFolders.getItems': bluebeamSchemaEntry('projectFolders.getItems'),
	'projectFolders.list': bluebeamSchemaEntry('projectFolders.list'),
	'projectFolders.update': bluebeamSchemaEntry('projectFolders.update'),
	'projectMemberPermissions.get': bluebeamSchemaEntry(
		'projectMemberPermissions.get',
	),
	'projectMemberPermissions.update': bluebeamSchemaEntry(
		'projectMemberPermissions.update',
	),
	'projectMembers.create': bluebeamSchemaEntry('projectMembers.create'),
	'projectMembers.delete': bluebeamSchemaEntry('projectMembers.delete'),
	'projectMembers.get': bluebeamSchemaEntry('projectMembers.get'),
	'projectMembers.invite': bluebeamSchemaEntry('projectMembers.invite'),
	'projectMembers.list': bluebeamSchemaEntry('projectMembers.list'),
	'projectMembers.update': bluebeamSchemaEntry('projectMembers.update'),
	'projectPermissions.get': bluebeamSchemaEntry('projectPermissions.get'),
	'projectPermissions.update': bluebeamSchemaEntry('projectPermissions.update'),
	'projectRevisions.get': bluebeamSchemaEntry('projectRevisions.get'),
	'projectRevisions.list': bluebeamSchemaEntry('projectRevisions.list'),
	'projectRevisions.restore': bluebeamSchemaEntry('projectRevisions.restore'),
	'projects.create': bluebeamSchemaEntry('projects.create'),
	'projects.delete': bluebeamSchemaEntry('projects.delete'),
	'projects.get': bluebeamSchemaEntry('projects.get'),
	'projects.list': bluebeamSchemaEntry('projects.list'),
	'projects.update': bluebeamSchemaEntry('projects.update'),
	'sessionActivities.create': bluebeamSchemaEntry('sessionActivities.create'),
	'sessionActivities.get': bluebeamSchemaEntry('sessionActivities.get'),
	'sessionActivities.list': bluebeamSchemaEntry('sessionActivities.list'),
	'sessionFiles.checkin': bluebeamSchemaEntry('sessionFiles.checkin'),
	'sessionFiles.delete': bluebeamSchemaEntry('sessionFiles.delete'),
	'sessionFiles.get': bluebeamSchemaEntry('sessionFiles.get'),
	'sessionFiles.getSnapshot': bluebeamSchemaEntry('sessionFiles.getSnapshot'),
	'sessionFiles.list': bluebeamSchemaEntry('sessionFiles.list'),
	'sessionFiles.startSnapshot': bluebeamSchemaEntry(
		'sessionFiles.startSnapshot',
	),
	'sessionMemberPermissions.get': bluebeamSchemaEntry(
		'sessionMemberPermissions.get',
	),
	'sessionMemberPermissions.update': bluebeamSchemaEntry(
		'sessionMemberPermissions.update',
	),
	'sessionMembers.add': bluebeamSchemaEntry('sessionMembers.add'),
	'sessionMembers.get': bluebeamSchemaEntry('sessionMembers.get'),
	'sessionMembers.invite': bluebeamSchemaEntry('sessionMembers.invite'),
	'sessionMembers.list': bluebeamSchemaEntry('sessionMembers.list'),
	'sessionMembers.update': bluebeamSchemaEntry('sessionMembers.update'),
	'sessionPermissions.get': bluebeamSchemaEntry('sessionPermissions.get'),
	'sessionPermissions.update': bluebeamSchemaEntry('sessionPermissions.update'),
	'sessions.create': bluebeamSchemaEntry('sessions.create'),
	'sessions.delete': bluebeamSchemaEntry('sessions.delete'),
	'sessions.get': bluebeamSchemaEntry('sessions.get'),
	'sessions.list': bluebeamSchemaEntry('sessions.list'),
	'sessions.update': bluebeamSchemaEntry('sessions.update'),
	'sharedLinks.delete': bluebeamSchemaEntry('sharedLinks.delete'),
	'sharedLinks.get': bluebeamSchemaEntry('sharedLinks.get'),
	'sharedLinks.list': bluebeamSchemaEntry('sharedLinks.list'),
	'sharedLinks.update': bluebeamSchemaEntry('sharedLinks.update'),
	'subscriptions.create': bluebeamSchemaEntry('subscriptions.create'),
	'subscriptions.delete': bluebeamSchemaEntry('subscriptions.delete'),
	'subscriptions.get': bluebeamSchemaEntry('subscriptions.get'),
	'subscriptions.list': bluebeamSchemaEntry('subscriptions.list'),
	'subscriptions.update': bluebeamSchemaEntry('subscriptions.update'),
	'users.getCurrent': bluebeamSchemaEntry('users.getCurrent'),
	'users.updateDisplayName': bluebeamSchemaEntry('users.updateDisplayName'),
} satisfies RequiredPluginEndpointSchemas<typeof bluebeamEndpointsNested>;

export const bluebeamEndpointMeta = {
	'folderPermissions.get': {
		riskLevel: 'read',
		description: 'Read permissions for the specified Studio project folder.',
	},
	'folderPermissions.update': {
		riskLevel: 'destructive',
		description:
			'Update project folder permissions. Permission types: Hidden, Read, ReadWrite, ReadWriteDelete. Set Permission to null to inherit permission from parent folder.. Select the relevant Studio region on the connection before sending this request.',
	},
	'jobs.cancel': {
		riskLevel: 'destructive',
		description:
			'Requests cancellation of a job. Cancellation is cooperative and asynchronous: a 202 records the request, it does not stop the job. Poll GET /publicapi/v2/jobs/{jobId}/status to observe the terminal state. The call is idempotent, and a job that has already finished cannot be cancelled.',
	},
	'jobs.checkin': {
		riskLevel: 'destructive',
		description:
			'Starts a job that checks the session file in to the project file projectItemId as a new revision. The job has no result file; poll GET /publicapi/v2/jobs/{jobId} for completion. Field names are case-sensitive; fields other than those documented, including jobType, sessionId, fileId, callback and parameters, are rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.countPages': {
		riskLevel: 'destructive',
		description:
			"Starts a job that counts the file's pages. Poll GET /publicapi/v2/jobs/{jobId} and download the count, as JSON, from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback, parameters.pageRange and parameters.options, are rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.deletePages': {
		riskLevel: 'destructive',
		description:
			'Starts a job that deletes pages from the file. Poll GET /publicapi/v2/jobs/{jobId} and download the PDF from GET /publicapi/v2/jobs/{jobId}/results. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.options, are rejected. parameters.pageRange is required and must not be -1. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.documentReport': {
		riskLevel: 'destructive',
		description:
			"Starts a job that builds a report of the session document. Poll GET /publicapi/v2/jobs/{jobId} and download the report from GET /publicapi/v2/jobs/{jobId}/results. result.data.summaryPageCount is the number of summary pages before the document, so the document's page N is page N + summaryPageCount of the report. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, sessionId, fileId, callback, parameters.currentPassword and parameters.pageRange, are rejected. parameters.options.title is required. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.exportSessionMarkups': {
		riskLevel: 'destructive',
		description:
			"Starts a job that exports the session file's markups. Poll GET /publicapi/v2/jobs/{jobId} and download the export from GET /publicapi/v2/jobs/{jobId}/results. The job takes no fields: send {} or an empty parameters object. Any other field, including jobType, sessionId, fileId, callback and anything inside parameters, is rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.exportStatusStateModels': {
		riskLevel: 'destructive',
		description:
			"Starts a job that exports the file's status state models as JSON. Poll GET /publicapi/v2/jobs/{jobId} and download the JSON from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback, parameters.pageRange and parameters.options, are rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.extractPages': {
		riskLevel: 'destructive',
		description:
			'Starts a job that copies pages of the file into a new PDF. Poll GET /publicapi/v2/jobs/{jobId} and download the PDF from GET /publicapi/v2/jobs/{jobId}/results. Top-level, parameters and parameters.options field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId and callback, are rejected. parameters.pageRange is required. Option values are checked when the job runs; an invalid value fails the job. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.fileProperties': {
		riskLevel: 'destructive',
		description:
			"Starts a job that exports the file's document properties. Poll GET /publicapi/v2/jobs/{jobId} and download them from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback, parameters.pageRange and parameters.options, are rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.fileProperty': {
		riskLevel: 'destructive',
		description:
			'Starts a job that sets a custom document property on a copy of the file. Poll GET /publicapi/v2/jobs/{jobId} and download the updated PDF from GET /publicapi/v2/jobs/{jobId}/results. The project file itself is not changed. If the property already has that value, no file is written and GET /publicapi/v2/jobs/{jobId}/results returns 404. Top-level, parameters and parameters.options field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.pageRange, are rejected. parameters.options.name and parameters.options.value are required. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.filePropertyValue': {
		riskLevel: 'destructive',
		description:
			'Starts a job that reads one custom document property of the file. Poll GET /publicapi/v2/jobs/{jobId} and download the value, as JSON, from GET /publicapi/v2/jobs/{jobId}/results. Top-level, parameters and parameters.options field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.pageRange, are rejected. parameters.options.name is required. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.flatten': {
		riskLevel: 'destructive',
		description:
			"Starts a job that flattens the file's markups into its pages. Poll GET /publicapi/v2/jobs/{jobId} and download the flattened PDF from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Top-level, parameters and parameters.options field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId and callback, are rejected. Option values are checked when the job runs; an invalid value fails the job. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Returns the full state of a job, including its result once it has completed or a client-safe failure reason once it has failed. A job belonging to another integration or user is reported as not found.',
	},
	'jobs.getStatus': {
		riskLevel: 'read',
		description:
			"Returns only the job's current status. Use it for polling. It always agrees with GET /publicapi/v2/jobs/{jobId} about whether a job failed.",
	},
	'jobs.importStatusStateModels': {
		riskLevel: 'destructive',
		description:
			'Starts a job that imports status state models into a copy of the file. The import summary is returned in result.data of GET /publicapi/v2/jobs/{jobId}, and the updated PDF can be downloaded from GET /publicapi/v2/jobs/{jobId}/results. The project file itself is not changed. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.pageRange, are rejected. Inside parameters.options only stateModels is accepted. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.insertPages': {
		riskLevel: 'destructive',
		description:
			'Starts a job that inserts the pages of another file in the project (parameters.options.sourceFileId) into the file. Poll GET /publicapi/v2/jobs/{jobId} and download the PDF from GET /publicapi/v2/jobs/{jobId}/results. Top-level, parameters and parameters.options field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.pageRange, are rejected. parameters.options.sourceFileId is required: a positive integer other than fileId. Other option values are checked when the job runs; an invalid value fails the job. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.markupList': {
		riskLevel: 'destructive',
		description:
			"Starts a job that lists the file's markups. Poll GET /publicapi/v2/jobs/{jobId} and download the list from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.options, are rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.reduceFileSize': {
		riskLevel: 'destructive',
		description:
			"Starts a job that reduces the file's size. Poll GET /publicapi/v2/jobs/{jobId} and download the PDF from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Top-level, parameters and parameters.options field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.pageRange, are rejected. parameters.options.imageDPI, when sent, must be from 1 to 2400. Other option values are checked when the job runs; an invalid value fails the job. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.",
	},
	'jobs.snapshot': {
		riskLevel: 'destructive',
		description:
			'Starts a job that produces a snapshot of the session file with its session markups. Poll GET /publicapi/v2/jobs/{jobId} and download the PDF from GET /publicapi/v2/jobs/{jobId}/results. The job takes no fields: send {} or an empty parameters object. Any other field, including jobType, sessionId, fileId, callback and anything inside parameters, is rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'jobs.unflatten': {
		riskLevel: 'destructive',
		description:
			'Starts a job that restores markups a recoverable flatten turned into page content. Poll GET /publicapi/v2/jobs/{jobId} and download the PDF from GET /publicapi/v2/jobs/{jobId}/results. When there are no parameters, send {}. Top-level and parameters field names are case-sensitive; fields other than those documented, including jobType, projectId, fileId, callback and parameters.options, are rejected. This starts an asynchronous job. Call jobs.getStatus with the returned job ID to check progress.',
	},
	'markups.list': {
		riskLevel: 'read',
		description:
			'Returns a list of markups on the Session document.. Select the relevant Studio region on the connection before sending this request.',
	},
	'markups.listDetails': {
		riskLevel: 'read',
		description:
			'Returns a detailed list of markups on the Session document.. Select the relevant Studio region on the connection before sending this request.',
	},
	'markups.listStatuses': {
		riskLevel: 'read',
		description:
			'Returns a list of valid statuses for markups on a document.. Select the relevant Studio region on the connection before sending this request.',
	},
	'markups.updateStatus': {
		riskLevel: 'destructive',
		description:
			'For valid statuses, call GET /sessions/{sessionId}/files/{fileId}/statuses.',
	},
	'meta.getHealth': {
		riskLevel: 'read',
		description:
			'Healthcheck. Select the relevant Studio region on the connection before sending this request.',
	},
	'meta.getVersion': {
		riskLevel: 'read',
		description:
			'Get Current Version. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFiles.checkout': {
		riskLevel: 'destructive',
		description:
			'Checkout file for modification. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFiles.checkoutToSession': {
		riskLevel: 'destructive',
		description: 'Session must exist and not be linked to any other Project.',
	},
	'projectFiles.copy': {
		riskLevel: 'destructive',
		description:
			'Copy a file. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a project file. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFiles.get': {
		riskLevel: 'read',
		description:
			'The "LockOwner" is the user who has the file checked out. DownloadUrl is valid for 10 minutes to begin download.',
	},
	'projectFiles.getByPath': {
		riskLevel: 'read',
		description:
			'The "LockOwner" is the user who has the file checked out. DownloadUrl is valid for 10 minutes to begin download.',
	},
	'projectFiles.list': {
		riskLevel: 'read',
		description:
			'This method is recursive. The "LockOwner" is the user who has the file checked out.',
	},
	'projectFiles.undoCheckout': {
		riskLevel: 'destructive',
		description:
			'Revoke file checkout. This will put the file in a conflicted state in Revu if there are local changes.. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFiles.update': {
		riskLevel: 'destructive',
		description:
			'Update project file. To move the file, change its parent folder id.. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFolders.create': {
		riskLevel: 'destructive',
		description:
			'Create a new empty project folder. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectFolders.delete': {
		riskLevel: 'destructive',
		description: 'Deletes specified folder and all its contents.',
	},
	'projectFolders.get': {
		riskLevel: 'read',
		description:
			"Get project folder metadata. Use 0 to get the project's root folder. Select the relevant Studio region on the connection before sending this request.",
	},
	'projectFolders.getItems': {
		riskLevel: 'read',
		description: 'This method is not recursive.',
	},
	'projectFolders.list': {
		riskLevel: 'read',
		description: 'This method is recursive.',
	},
	'projectFolders.update': {
		riskLevel: 'destructive',
		description:
			'Update project folder. To move the folder, change its parent folder id.. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMemberPermissions.get': {
		riskLevel: 'read',
		description:
			'Get project user permissions. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMemberPermissions.update': {
		riskLevel: 'destructive',
		description:
			'Update project user permissions. Permission types: CreateSessions, UndoCheckouts, Invite, ManageParticipants, ManagePermissions, FullControl, ShareItems. Set value to allow, deny, or default. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMembers.create': {
		riskLevel: 'destructive',
		description:
			'Add user to a project. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMembers.delete': {
		riskLevel: 'destructive',
		description:
			'Removing user from project will not prevent them from re-joining again if project has open access.',
	},
	'projectMembers.get': {
		riskLevel: 'read',
		description:
			'Get a single user in a project. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMembers.invite': {
		riskLevel: 'destructive',
		description:
			'Invite user to project by email. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMembers.list': {
		riskLevel: 'read',
		description:
			'Get all users in a project. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectMembers.update': {
		riskLevel: 'destructive',
		description:
			'Pending status will ask the project owner to decide on their next login.',
	},
	'projectPermissions.get': {
		riskLevel: 'read',
		description:
			'Get project permissions. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectPermissions.update': {
		riskLevel: 'destructive',
		description:
			'Update project permissions. Set value to allow, deny, or default. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectRevisions.get': {
		riskLevel: 'read',
		description: 'DownloadUrl is valid for 10 minutes to begin download.',
	},
	'projectRevisions.list': {
		riskLevel: 'read',
		description:
			'Get all file revisions. Select the relevant Studio region on the connection before sending this request.',
	},
	'projectRevisions.restore': {
		riskLevel: 'destructive',
		description:
			'Restore file revision. Select the relevant Studio region on the connection before sending this request.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description:
			"Current user will be automatically added to projects's users. <br />Notification boolean is used to subscribe to email notifications about changes to this project.",
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a project. Select the relevant Studio region on the connection before sending this request.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Get a single project. Select the relevant Studio region on the connection before sending this request.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Get all projects. Select the relevant Studio region on the connection before sending this request.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Update project ownership by setting OwnerEmailOrId. <br />Notification boolean is used to subscribe to email notifications about changes to this project.',
	},
	'sessionActivities.create': {
		riskLevel: 'destructive',
		description: "Currently only 'chat' operation is supported.",
	},
	'sessionActivities.get': {
		riskLevel: 'read',
		description:
			'Get a Studio Session activity. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionActivities.list': {
		riskLevel: 'read',
		description:
			'You cannot specify both an offset and an afterId at the same time.',
	},
	'sessionFiles.checkin': {
		riskLevel: 'destructive',
		description:
			'If you checked a file out from a Studio Project and added that file into a Studio Session, you can use this endpoint to update the Studio Project copy with any changes made in the Studio Session. This call will only work on a file that has been checked out from the Studio Project.',
	},
	'sessionFiles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Studio Session file. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionFiles.get': {
		riskLevel: 'read',
		description:
			'Includes DownloadUrl which can be used to download file content. DownloadUrl is valid for 10 minutes to begin download.',
	},
	'sessionFiles.getSnapshot': {
		riskLevel: 'read',
		description:
			'Returns Status and possible extended message on snapshot jobs as they are processed. <br />Statuses begin with "NoSnapshot", "Requested", "InProgress", "Complete", and "Error", and may be followed by additional information. For Example: <br /> Complete <br /> Error - An unknown error occurred; please try again or contact Bluebeam Support if this continues <br /> Returns a download link to the last completed snapshot, and the time the snapshot was completed.',
	},
	'sessionFiles.list': {
		riskLevel: 'read',
		description:
			'Get all files in a Studio Session. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionFiles.startSnapshot': {
		riskLevel: 'destructive',
		description:
			'sessionFiles.getSnapshot will contain info of the last successful snapshot. Password protected documents, documents with complex javascript, or documents with errors in them may not work.',
	},
	'sessionMemberPermissions.get': {
		riskLevel: 'read',
		description:
			'Get Studio Session user permissions. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionMemberPermissions.update': {
		riskLevel: 'destructive',
		description:
			'Update Studio Session user permissions.. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionMembers.add': {
		riskLevel: 'destructive',
		description:
			'Add user to a Studio Session. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionMembers.get': {
		riskLevel: 'read',
		description:
			'Get a single user in a Studio Session. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionMembers.invite': {
		riskLevel: 'destructive',
		description:
			'Invite user to Studio Session by email. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionMembers.list': {
		riskLevel: 'read',
		description:
			'Get all users in a Studio Session. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionMembers.update': {
		riskLevel: 'destructive',
		description:
			'Pending status will ask the Session owner to decide on their next login.',
	},
	'sessionPermissions.get': {
		riskLevel: 'read',
		description:
			'Get Studio Session permissions. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessionPermissions.update': {
		riskLevel: 'destructive',
		description:
			'Update Studio Session permissions.. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessions.create': {
		riskLevel: 'destructive',
		description:
			"Current user will be automatically added to Session's users. <br />Notification boolean is used to subscribe to email notifications about changes to this Session. <br />If permissions are not specified, they will be set to Deny.",
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Studio Session. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description:
			'Get a single Studio Session metadata. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessions.list': {
		riskLevel: 'read',
		description:
			'Get all Studio Sessions. Select the relevant Studio region on the connection before sending this request.',
	},
	'sessions.update': {
		riskLevel: 'destructive',
		description:
			'Status options: Active, Archived, Finalizing . <br />Archived Sessions may be deleted after a period of inactivity, and only the Session Owner or a user with FullControl can restore the Session to Active. <br />Finalizing status will kick out users who are currently in the Session, and prevent changes from being made to Session Files or Markups. Read-only operations can still be used (such as downloading files or creating a Session File Snapshot). <br />Notification boolean is used to subscribe to email notifications about changes to this Session. <response code="204">Success</response><param name="value">Status possible values: Active, Archived, Finalizing</param>.',
	},
	'sharedLinks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete shared link. Select the relevant Studio region on the connection before sending this request.',
	},
	'sharedLinks.get': {
		riskLevel: 'read',
		description:
			'Get shared link metadata. Select the relevant Studio region on the connection before sending this request.',
	},
	'sharedLinks.list': {
		riskLevel: 'read',
		description:
			'Get all shared links in a project. Select the relevant Studio region on the connection before sending this request.',
	},
	'sharedLinks.update': {
		riskLevel: 'destructive',
		description:
			'Update shared link. Can be used to disable or hide shared link. Select the relevant Studio region on the connection before sending this request.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a webhook that sends callbacks to callbackURI. Set sourceType to session or project. The client_id header comes from the integration credentials. Store client_id on the integration for named tenants. The default tenant can also use the clientId plugin option.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a subscription. Select the relevant Studio region on the connection before sending this request. The client_id header comes from the integration credentials. Store client_id on the integration for named tenants. The default tenant can also use the clientId plugin option.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Returns a single subscription. Select the relevant Studio region on the connection before sending this request. The client_id header comes from the integration credentials. Store client_id on the integration for named tenants. The default tenant can also use the clientId plugin option.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Returns a list of subscriptions the user has access to. Select the relevant Studio region on the connection before sending this request. The client_id header comes from the integration credentials. Store client_id on the integration for named tenants. The default tenant can also use the clientId plugin option.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Updates a subscription. Select the relevant Studio region on the connection before sending this request. The client_id header comes from the integration credentials. Store client_id on the integration for named tenants. The default tenant can also use the clientId plugin option.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Get info about currently authenticated user. Select the relevant Studio region on the connection before sending this request.',
	},
	'users.updateDisplayName': {
		riskLevel: 'destructive',
		description:
			'Updates the authenticated user’s display name. Select the relevant Studio region on the connection before sending this request.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof bluebeamEndpointsNested>;
