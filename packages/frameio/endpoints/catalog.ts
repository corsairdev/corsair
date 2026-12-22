// Generated with endpoints/operation-types.ts from Frameio's OpenAPI spec:
// one entry per operation in frameio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { frameioSchemaEntry } from './openapi-schema';
import { createFrameioOperation as op } from './operations';

export const frameioEndpointsNested = {
	accountProjects: {
		list: op('accountProjects.list'),
	},
	accountUserRoles: {
		list: op('accountUserRoles.list'),
		update: op('accountUserRoles.update'),
	},
	accounts: {
		list: op('accounts.list'),
	},
	actions: {
		delete: op('actions.delete'),
		get: op('actions.get'),
		list: op('actions.list'),
		update: op('actions.update'),
	},
	assets: {
		search: op('assets.search'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	collections: {
		get: op('collections.get'),
		list: op('collections.list'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		deleteAttachment: op('comments.deleteAttachment'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
	},
	files: {
		bulkCopy: op('files.bulkCopy'),
		bulkMove: op('files.bulkMove'),
		copy: op('files.copy'),
		createRemoteUpload: op('files.createRemoteUpload'),
		delete: op('files.delete'),
		get: op('files.get'),
		getUploadStatus: op('files.getUploadStatus'),
		importFromCloud: op('files.importFromCloud'),
		list: op('files.list'),
		move: op('files.move'),
		update: op('files.update'),
	},
	folderUserRoles: {
		delete: op('folderUserRoles.delete'),
		list: op('folderUserRoles.list'),
		update: op('folderUserRoles.update'),
	},
	folders: {
		bulkCopy: op('folders.bulkCopy'),
		bulkMove: op('folders.bulkMove'),
		copy: op('folders.copy'),
		create: op('folders.create'),
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		listChildren: op('folders.listChildren'),
		move: op('folders.move'),
		update: op('folders.update'),
	},
	groups: {
		addAdobeGroupToAccount: op('groups.addAdobeGroupToAccount'),
		addUsers: op('groups.addUsers'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		removeMember: op('groups.removeMember'),
		update: op('groups.update'),
	},
	invitedProjects: {
		list: op('invitedProjects.list'),
	},
	metadata: {
		bulkUpdate: op('metadata.bulkUpdate'),
		fieldDefinitions: {
			create: op('metadata.fieldDefinitions.create'),
			delete: op('metadata.fieldDefinitions.delete'),
			list: op('metadata.fieldDefinitions.list'),
			update: op('metadata.fieldDefinitions.update'),
		},
		get: op('metadata.get'),
	},
	projectGroupRoles: {
		delete: op('projectGroupRoles.delete'),
		list: op('projectGroupRoles.list'),
		update: op('projectGroupRoles.update'),
	},
	projectUserRoles: {
		delete: op('projectUserRoles.delete'),
		list: op('projectUserRoles.list'),
		update: op('projectUserRoles.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		recentlyDeleted: op('projects.recentlyDeleted'),
		update: op('projects.update'),
	},
	shares: {
		addAsset: op('shares.addAsset'),
		addReviewers: op('shares.addReviewers'),
		create: op('shares.create'),
		delete: op('shares.delete'),
		get: op('shares.get'),
		list: op('shares.list'),
		listActivities: op('shares.listActivities'),
		listAssets: op('shares.listAssets'),
		listReviewers: op('shares.listReviewers'),
		removeAsset: op('shares.removeAsset'),
		removeReviewers: op('shares.removeReviewers'),
		update: op('shares.update'),
	},
	users: {
		me: op('users.me'),
	},
	versionStacks: {
		copy: op('versionStacks.copy'),
		create: op('versionStacks.create'),
		get: op('versionStacks.get'),
		list: op('versionStacks.list'),
		listChildren: op('versionStacks.listChildren'),
		move: op('versionStacks.move'),
		reorder: op('versionStacks.reorder'),
	},
	webhookSubscriptions: {
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
	workspaceGroupRoles: {
		delete: op('workspaceGroupRoles.delete'),
		update: op('workspaceGroupRoles.update'),
	},
	workspaceUserRoles: {
		delete: op('workspaceUserRoles.delete'),
		list: op('workspaceUserRoles.list'),
		update: op('workspaceUserRoles.update'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const frameioEndpointSchemas = {
	'accountProjects.list': frameioSchemaEntry('accountProjects.list'),
	'accountUserRoles.list': frameioSchemaEntry('accountUserRoles.list'),
	'accountUserRoles.update': frameioSchemaEntry('accountUserRoles.update'),
	'accounts.list': frameioSchemaEntry('accounts.list'),
	'actions.delete': frameioSchemaEntry('actions.delete'),
	'actions.get': frameioSchemaEntry('actions.get'),
	'actions.list': frameioSchemaEntry('actions.list'),
	'actions.update': frameioSchemaEntry('actions.update'),
	'assets.search': frameioSchemaEntry('assets.search'),
	'auditLogs.list': frameioSchemaEntry('auditLogs.list'),
	'collections.get': frameioSchemaEntry('collections.get'),
	'collections.list': frameioSchemaEntry('collections.list'),
	'comments.create': frameioSchemaEntry('comments.create'),
	'comments.delete': frameioSchemaEntry('comments.delete'),
	'comments.deleteAttachment': frameioSchemaEntry('comments.deleteAttachment'),
	'comments.get': frameioSchemaEntry('comments.get'),
	'comments.list': frameioSchemaEntry('comments.list'),
	'comments.update': frameioSchemaEntry('comments.update'),
	'files.bulkCopy': frameioSchemaEntry('files.bulkCopy'),
	'files.bulkMove': frameioSchemaEntry('files.bulkMove'),
	'files.copy': frameioSchemaEntry('files.copy'),
	'files.createRemoteUpload': frameioSchemaEntry('files.createRemoteUpload'),
	'files.delete': frameioSchemaEntry('files.delete'),
	'files.get': frameioSchemaEntry('files.get'),
	'files.getUploadStatus': frameioSchemaEntry('files.getUploadStatus'),
	'files.importFromCloud': frameioSchemaEntry('files.importFromCloud'),
	'files.list': frameioSchemaEntry('files.list'),
	'files.move': frameioSchemaEntry('files.move'),
	'files.update': frameioSchemaEntry('files.update'),
	'folderUserRoles.delete': frameioSchemaEntry('folderUserRoles.delete'),
	'folderUserRoles.list': frameioSchemaEntry('folderUserRoles.list'),
	'folderUserRoles.update': frameioSchemaEntry('folderUserRoles.update'),
	'folders.bulkCopy': frameioSchemaEntry('folders.bulkCopy'),
	'folders.bulkMove': frameioSchemaEntry('folders.bulkMove'),
	'folders.copy': frameioSchemaEntry('folders.copy'),
	'folders.create': frameioSchemaEntry('folders.create'),
	'folders.delete': frameioSchemaEntry('folders.delete'),
	'folders.get': frameioSchemaEntry('folders.get'),
	'folders.list': frameioSchemaEntry('folders.list'),
	'folders.listChildren': frameioSchemaEntry('folders.listChildren'),
	'folders.move': frameioSchemaEntry('folders.move'),
	'folders.update': frameioSchemaEntry('folders.update'),
	'groups.addAdobeGroupToAccount': frameioSchemaEntry(
		'groups.addAdobeGroupToAccount',
	),
	'groups.addUsers': frameioSchemaEntry('groups.addUsers'),
	'groups.create': frameioSchemaEntry('groups.create'),
	'groups.delete': frameioSchemaEntry('groups.delete'),
	'groups.get': frameioSchemaEntry('groups.get'),
	'groups.list': frameioSchemaEntry('groups.list'),
	'groups.removeMember': frameioSchemaEntry('groups.removeMember'),
	'groups.update': frameioSchemaEntry('groups.update'),
	'invitedProjects.list': frameioSchemaEntry('invitedProjects.list'),
	'metadata.bulkUpdate': frameioSchemaEntry('metadata.bulkUpdate'),
	'metadata.fieldDefinitions.create': frameioSchemaEntry(
		'metadata.fieldDefinitions.create',
	),
	'metadata.fieldDefinitions.delete': frameioSchemaEntry(
		'metadata.fieldDefinitions.delete',
	),
	'metadata.fieldDefinitions.list': frameioSchemaEntry(
		'metadata.fieldDefinitions.list',
	),
	'metadata.fieldDefinitions.update': frameioSchemaEntry(
		'metadata.fieldDefinitions.update',
	),
	'metadata.get': frameioSchemaEntry('metadata.get'),
	'projectGroupRoles.delete': frameioSchemaEntry('projectGroupRoles.delete'),
	'projectGroupRoles.list': frameioSchemaEntry('projectGroupRoles.list'),
	'projectGroupRoles.update': frameioSchemaEntry('projectGroupRoles.update'),
	'projectUserRoles.delete': frameioSchemaEntry('projectUserRoles.delete'),
	'projectUserRoles.list': frameioSchemaEntry('projectUserRoles.list'),
	'projectUserRoles.update': frameioSchemaEntry('projectUserRoles.update'),
	'projects.create': frameioSchemaEntry('projects.create'),
	'projects.delete': frameioSchemaEntry('projects.delete'),
	'projects.get': frameioSchemaEntry('projects.get'),
	'projects.list': frameioSchemaEntry('projects.list'),
	'projects.recentlyDeleted': frameioSchemaEntry('projects.recentlyDeleted'),
	'projects.update': frameioSchemaEntry('projects.update'),
	'shares.addAsset': frameioSchemaEntry('shares.addAsset'),
	'shares.addReviewers': frameioSchemaEntry('shares.addReviewers'),
	'shares.create': frameioSchemaEntry('shares.create'),
	'shares.delete': frameioSchemaEntry('shares.delete'),
	'shares.get': frameioSchemaEntry('shares.get'),
	'shares.list': frameioSchemaEntry('shares.list'),
	'shares.listActivities': frameioSchemaEntry('shares.listActivities'),
	'shares.listAssets': frameioSchemaEntry('shares.listAssets'),
	'shares.listReviewers': frameioSchemaEntry('shares.listReviewers'),
	'shares.removeAsset': frameioSchemaEntry('shares.removeAsset'),
	'shares.removeReviewers': frameioSchemaEntry('shares.removeReviewers'),
	'shares.update': frameioSchemaEntry('shares.update'),
	'users.me': frameioSchemaEntry('users.me'),
	'versionStacks.copy': frameioSchemaEntry('versionStacks.copy'),
	'versionStacks.create': frameioSchemaEntry('versionStacks.create'),
	'versionStacks.get': frameioSchemaEntry('versionStacks.get'),
	'versionStacks.list': frameioSchemaEntry('versionStacks.list'),
	'versionStacks.listChildren': frameioSchemaEntry(
		'versionStacks.listChildren',
	),
	'versionStacks.move': frameioSchemaEntry('versionStacks.move'),
	'versionStacks.reorder': frameioSchemaEntry('versionStacks.reorder'),
	'webhookSubscriptions.delete': frameioSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': frameioSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': frameioSchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': frameioSchemaEntry(
		'webhookSubscriptions.update',
	),
	'workspaceGroupRoles.delete': frameioSchemaEntry(
		'workspaceGroupRoles.delete',
	),
	'workspaceGroupRoles.update': frameioSchemaEntry(
		'workspaceGroupRoles.update',
	),
	'workspaceUserRoles.delete': frameioSchemaEntry('workspaceUserRoles.delete'),
	'workspaceUserRoles.list': frameioSchemaEntry('workspaceUserRoles.list'),
	'workspaceUserRoles.update': frameioSchemaEntry('workspaceUserRoles.update'),
	'workspaces.create': frameioSchemaEntry('workspaces.create'),
	'workspaces.delete': frameioSchemaEntry('workspaces.delete'),
	'workspaces.get': frameioSchemaEntry('workspaces.get'),
	'workspaces.list': frameioSchemaEntry('workspaces.list'),
	'workspaces.update': frameioSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof frameioEndpointsNested>;

export const frameioEndpointMeta = {
	'accountProjects.list': {
		riskLevel: 'read',
		description:
			'List all projects the authenticated user has access to within the specified account. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'accountUserRoles.list': {
		riskLevel: 'read',
		description:
			'List user roles for a given account. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'accountUserRoles.update': {
		riskLevel: 'destructive',
		description:
			'Update user role for the account. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts for the current user. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'actions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a custom action. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'actions.get': {
		riskLevel: 'read',
		description:
			'Show custom action details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'actions.list': {
		riskLevel: 'read',
		description:
			'List actions in a given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'actions.update': {
		riskLevel: 'destructive',
		description:
			'Update custom action details. Rate Limits: 10 calls per 1.00 minute(s) per account_user Changes the registered action and its delivery destination.',
	},
	'assets.search': {
		riskLevel: 'read',
		description:
			'Search across assets, folders, and projects within an account. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'List audit logs with filtering capabilities via query params. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'collections.get': {
		riskLevel: 'read',
		description:
			'Show collection details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			'List collections for a project. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Create a comment on a file. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete comment from an asset. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'comments.deleteAttachment': {
		riskLevel: 'destructive',
		description:
			'Delete an attachment from a comment. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Show a single comment on a file. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List comments on a given asset. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'comments.update': {
		riskLevel: 'write',
		description:
			'Update comment on given asset. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'files.bulkCopy': {
		riskLevel: 'write',
		description:
			'Copy a set of files to a single destination folder. Between 1 and 100 file IDs may be provided. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'files.bulkMove': {
		riskLevel: 'write',
		description:
			'Move a set of files to a single destination folder. Between 1 and 100 file IDs may be provided. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'files.copy': {
		riskLevel: 'write',
		description:
			'Copy file. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'files.createRemoteUpload': {
		riskLevel: 'write',
		description:
			'Create new file under parent folder through remote upload. Rate Limits: 5 calls per 1 second(s) per account_user This asynchronously imports media into the workspace and uses the account’s storage allowance.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'Delete file by ID. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Show file details. Use the `include` query parameter to selectively include additional properties in the response. Note: if you include `media_links.original` and the user does not have permission to download the file then this endpoint will respond with a `403 Forbidden` error. If the content is inaccessible because watermarking is required for this user and isn\'t supported by the requested media_links, then the request will succeed but the unsupported media links will be set to null. Similarly, if a requested transcode link does not exist for a particular file (e.g. including `media_links.video_h264_180` on a static image file) or transoding process hasn\'t completed (i.e. the file\'s `status` is "uploaded" rather than "transcoded"), then the link will also be set to null in the response payload. In short, the client must handle null media links gracefully. Rate Limits: 10 calls per 1 second(s) per account_user.',
	},
	'files.getUploadStatus': {
		riskLevel: 'read',
		description:
			'Show file upload status details. Rate Limits: 5 calls per 1 second(s) per account_user.',
	},
	'files.importFromCloud': {
		riskLevel: 'write',
		description:
			'Import a file from a storage location configured on the account. Rate Limits: 5 calls per 1 second(s) per account_user This asynchronously imports media into the workspace and uses the account’s storage allowance.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'List files in a given folder. Rate Limits: 5 calls per 1 second(s) per account_user.',
	},
	'files.move': {
		riskLevel: 'write',
		description:
			'Move file to a folder or version_stack. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'files.update': {
		riskLevel: 'write',
		description:
			'Update file details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'folderUserRoles.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a user from a given folder. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'folderUserRoles.list': {
		riskLevel: 'read',
		description:
			'List user roles for a given folder. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'folderUserRoles.update': {
		riskLevel: 'destructive',
		description:
			'Update user roles for the given folder if the user is already added to the folder. If the user is not added to the folder, the user will be added with the given role. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'folders.bulkCopy': {
		riskLevel: 'write',
		description:
			'Copy a set of folders to a single destination folder. Between 1 and 100 folder IDs may be provided. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'folders.bulkMove': {
		riskLevel: 'write',
		description:
			'Move a set of folders to a single destination folder. Between 1 and 100 folder IDs may be provided. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'folders.copy': {
		riskLevel: 'write',
		description:
			'Copy folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create a new folder inside the given <i>folder_id</i> path param. Rate Limits: 3 calls per 1 second(s) per account_user.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete folder by id. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'folders.get': {
		riskLevel: 'read',
		description:
			'Show folder details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'List folders in a given folder. Rate Limits: 5 calls per 1 second(s) per account_user.',
	},
	'folders.listChildren': {
		riskLevel: 'read',
		description:
			'List the children in the given folder. Use the `include` query parameter to selectively include additional properties in the response. Note: if you include `media_links.original` and the user does not have permission to download files in the corresponding project, then this endpoint will respond with a `403 Forbidden` error. If the content is inaccessible because watermarking is required for this user and isn\'t supported by the requested media_links, then the request will succeed but the unsupported media links will be set to null. Similarly, if a requested transcode link does not exist for a particular file (e.g. including `media_links.video_h264_180` on a static image file) or transoding process hasn\'t finished (i.e. the file\'s `status` is "uploaded" rather than "transcoded"), then the a media link will also be set to null in the response payload. In short, the client must handle null media links gracefully. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'folders.move': {
		riskLevel: 'write',
		description:
			'Move folder to a folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'folders.update': {
		riskLevel: 'write',
		description:
			'Update folder details. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'groups.addAdobeGroupToAccount': {
		riskLevel: 'destructive',
		description:
			'Add an Adobe User Group to the account as an account user group. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'groups.addUsers': {
		riskLevel: 'destructive',
		description:
			'Add one or more account users to a Frame-managed access group. Adding a user who is already a member is idempotent. If any user is invalid, the request is rejected. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			'Create group for the current account. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a group. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Show group details. <br>Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'List groups in account. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'groups.removeMember': {
		riskLevel: 'destructive',
		description:
			'Remove a user from a group. Rate Limits: 200 calls per 1.00 minute(s) per account_user.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Update group details. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'invitedProjects.list': {
		riskLevel: 'read',
		description:
			'List projects that the current user has been invited to within the specified account, but does not have workspace-level access to. These are projects where the user has project-specific collaborator access without broader team/workspace permissions. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'metadata.bulkUpdate': {
		riskLevel: 'write',
		description:
			'Update metadata values across multiple files. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'metadata.fieldDefinitions.create': {
		riskLevel: 'write',
		description:
			'Create account level field definitions. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'metadata.fieldDefinitions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete account level custom field definitions. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'metadata.fieldDefinitions.list': {
		riskLevel: 'read',
		description:
			'List account level field definitions. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'metadata.fieldDefinitions.update': {
		riskLevel: 'write',
		description:
			'Update account level custom field definitions. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'metadata.get': {
		riskLevel: 'read',
		description:
			'Show the metadata of a file. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'projectGroupRoles.delete': {
		riskLevel: 'destructive',
		description:
			"Removes an access group's role from a project, revoking access for all members of the group. Individual users who also have direct project roles will retain those roles. Rate Limits: 60 calls per 1.00 minute(s) per account_user.",
	},
	'projectGroupRoles.list': {
		riskLevel: 'read',
		description:
			"List the access groups assigned to a project, along with each group's role on the project. Rate Limits: 100 calls per 1.00 minute(s) per account_user.",
	},
	'projectGroupRoles.update': {
		riskLevel: 'destructive',
		description:
			"Assigns an access group to a project with a specified role, granting all members of the group that role on the project. If the group is already assigned, this updates the group's role. Rate Limits: 10 calls per 1.00 minute(s) per account_user.",
	},
	'projectUserRoles.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a user from a given project. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'projectUserRoles.list': {
		riskLevel: 'read',
		description:
			'List user roles for a given project. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'projectUserRoles.update': {
		riskLevel: 'destructive',
		description:
			'Update user roles for the given project if the user is already added to the project. If the user is not added to the project, the user will be added with the given role. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Create project in a given workspace. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a project. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Show project details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List projects in a given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'projects.recentlyDeleted': {
		riskLevel: 'read',
		description:
			'List all recently deleted assets (files, folders, and version stacks) in a project. Returns a flat list ordered by deletion time (most recent first). Rate Limits: 5 calls per 1 second(s) per account_user.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Update project details. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'shares.addAsset': {
		riskLevel: 'destructive',
		description:
			'Add new asset share. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'shares.addReviewers': {
		riskLevel: 'destructive',
		description:
			"For secure shares, adds the specified users as reviewers. For public shares, sends email notifications to the specified recipients. Supports four identifier types: `adobe_user_id`, `email`, `user_id`, and `share_list_id`. A request can only include one identifier type parameter. `email` is the only identifier able to add reviewers to a Share who don't have a Frame account member on the account where the Share belongs. Rate Limits: 10 calls per 1.00 minute(s) per account_user.",
	},
	'shares.create': {
		riskLevel: 'destructive',
		description:
			'Create share. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'shares.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a share. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'shares.get': {
		riskLevel: 'read',
		description:
			'Show a single Share. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'shares.list': {
		riskLevel: 'read',
		description:
			'List shares on a project. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'shares.listActivities': {
		riskLevel: 'read',
		description:
			'List all activity events for a share. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'shares.listAssets': {
		riskLevel: 'read',
		description:
			"List the assets included in a share as a recursively flat list. The response includes every direct member of the share's collection (files, folders, and version stacks), plus every descendant of any shared folder or version stack — expanded into its own row in the flat list. Rate Limits: 100 calls per 1.00 minute(s) per account_user.",
	},
	'shares.listReviewers': {
		riskLevel: 'read',
		description:
			'List share reviewers. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'shares.removeAsset': {
		riskLevel: 'destructive',
		description:
			'Remove an asset currently in the share from that share. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'shares.removeReviewers': {
		riskLevel: 'destructive',
		description:
			'Removes reviewers from secure Share by three identifier types: `adobe_user_id`, `email`, and `user_id`. A request can only include one identifier type parameter. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'shares.update': {
		riskLevel: 'destructive',
		description:
			'Update share. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'users.me': {
		riskLevel: 'read',
		description:
			'Inspect details of the user associated with the bearer token. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'versionStacks.copy': {
		riskLevel: 'write',
		description:
			'Copy version stack. Rate Limits: 10 calls per 1.00 minute(s) per account_user<br><br> Currently, copying version stacks between Adobe storage backed projects is not supported. Copying individual files within a version stack and then restacking them is currently the supported method for copying version stacks for these projects.',
	},
	'versionStacks.create': {
		riskLevel: 'write',
		description:
			'Create a new Version Stack under the parent folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'versionStacks.get': {
		riskLevel: 'read',
		description:
			'Show version stack details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'versionStacks.list': {
		riskLevel: 'read',
		description:
			'List version stacks in a given folder. Rate Limits: 5 calls per 1 second(s) per account_user.',
	},
	'versionStacks.listChildren': {
		riskLevel: 'read',
		description:
			'List the children (files) in a given version stack. Use the `include` query parameter to selectively include additional properties in the response. Note: if you include `media_links.original` and the user does not have permission to download files in the corresponding project, then this endpoint will respond with a `403 Forbidden` error. If the content is inaccessible because watermarking is required for this user and isn\'t supported by the requested media_links, then the request will succeed but the unsupported media links will be set to null. Similarly, if a requested transcode link does not exist for a particular file (e.g. including `media_links.video_h264_180` on a static image file) or transoding process hasn\'t finished (i.e. the file\'s `status` is "uploaded" rather than "transcoded"), then the a media link will also be set to null in the response payload. In short, the client must handle null media links gracefully. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'versionStacks.move': {
		riskLevel: 'write',
		description:
			'Move version stack to a folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'versionStacks.reorder': {
		riskLevel: 'write',
		description:
			'Reorder version stack children. Returns HTTP 422 if the reorder cannot be applied. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a webhook. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Show webhook details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List webhooks for the given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update webhook details. Rate Limits: 10 calls per 1.00 minute(s) per account_user Changes the URL or delivery settings for future workspace events.',
	},
	'workspaceGroupRoles.delete': {
		riskLevel: 'destructive',
		description:
			"Removes an access group's role from a workspace, revoking access for all members of the group. Individual users who also have direct workspace roles will retain those roles. Rate Limits: 60 calls per 1.00 minute(s) per account_user.",
	},
	'workspaceGroupRoles.update': {
		riskLevel: 'destructive',
		description:
			"Assigns an access group to a workspace with a specified role, granting all members of the group that role on the workspace. If the group is already assigned, this updates the group's role. Rate Limits: 10 calls per 1.00 minute(s) per account_user.",
	},
	'workspaceUserRoles.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a user from a given workspace. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'workspaceUserRoles.list': {
		riskLevel: 'read',
		description:
			'List user roles for a given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'workspaceUserRoles.update': {
		riskLevel: 'destructive',
		description:
			'Update user roles for the given workspace if the user is already added to the workspace. If the user is not added to the workspace, the user will be added with the given role. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'Create workspace from an account. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		description:
			'Delete workspace from account. Rate Limits: 60 calls per 1.00 minute(s) per account_user.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			'Show workspace details. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			'List workspaces for a given account. Rate Limits: 100 calls per 1.00 minute(s) per account_user.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description:
			'Update a workspace. Rate Limits: 10 calls per 1.00 minute(s) per account_user.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof frameioEndpointsNested>;
