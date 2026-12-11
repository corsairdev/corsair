// Generated with endpoints/operation-types.ts from Quire's OpenAPI spec:
// one entry per operation in quire-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { quireSchemaEntry } from './openapi-schema';
import { createQuireOperation as op } from './operations';

export const quireEndpointsNested = {
	attachments: {
		download: op('attachments.download'),
	},
	chats: {
		create: op('chats.create'),
		createById: op('chats.createById'),
		delete: op('chats.delete'),
		deleteById: op('chats.deleteById'),
		get: op('chats.get'),
		getById: op('chats.getById'),
		list: op('chats.list'),
		listById: op('chats.listById'),
		restore: op('chats.restore'),
		restoreById: op('chats.restoreById'),
		update: op('chats.update'),
		updateById: op('chats.updateById'),
	},
	comments: {
		addEmoji: op('comments.addEmoji'),
		create: op('comments.create'),
		createById: op('comments.createById'),
		createForChat: op('comments.createForChat'),
		createForChatById: op('comments.createForChatById'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		listByChat: op('comments.listByChat'),
		listByChatById: op('comments.listByChatById'),
		listByTask: op('comments.listByTask'),
		listByTaskById: op('comments.listByTaskById'),
		removeEmoji: op('comments.removeEmoji'),
		restore: op('comments.restore'),
		update: op('comments.update'),
		uploadAttachment: op('comments.uploadAttachment'),
	},
	dashboards: {
		create: op('dashboards.create'),
		createById: op('dashboards.createById'),
		delete: op('dashboards.delete'),
		deleteById: op('dashboards.deleteById'),
		get: op('dashboards.get'),
		getById: op('dashboards.getById'),
		list: op('dashboards.list'),
		listById: op('dashboards.listById'),
		restore: op('dashboards.restore'),
		restoreById: op('dashboards.restoreById'),
		update: op('dashboards.update'),
		updateById: op('dashboards.updateById'),
	},
	documents: {
		create: op('documents.create'),
		createById: op('documents.createById'),
		delete: op('documents.delete'),
		deleteById: op('documents.deleteById'),
		get: op('documents.get'),
		getById: op('documents.getById'),
		list: op('documents.list'),
		listById: op('documents.listById'),
		restore: op('documents.restore'),
		restoreById: op('documents.restoreById'),
		update: op('documents.update'),
		updateById: op('documents.updateById'),
	},
	insights: {
		addField: op('insights.addField'),
		addFieldById: op('insights.addFieldById'),
		create: op('insights.create'),
		createById: op('insights.createById'),
		delete: op('insights.delete'),
		deleteById: op('insights.deleteById'),
		get: op('insights.get'),
		getById: op('insights.getById'),
		list: op('insights.list'),
		listById: op('insights.listById'),
		moveField: op('insights.moveField'),
		moveFieldById: op('insights.moveFieldById'),
		removeField: op('insights.removeField'),
		removeFieldById: op('insights.removeFieldById'),
		renameField: op('insights.renameField'),
		renameFieldById: op('insights.renameFieldById'),
		restore: op('insights.restore'),
		restoreById: op('insights.restoreById'),
		run: op('insights.run'),
		runById: op('insights.runById'),
		update: op('insights.update'),
		updateById: op('insights.updateById'),
		updateField: op('insights.updateField'),
		updateFieldById: op('insights.updateFieldById'),
	},
	notifications: {
		send: op('notifications.send'),
	},
	organizations: {
		get: op('organizations.get'),
		getById: op('organizations.getById'),
		list: op('organizations.list'),
		update: op('organizations.update'),
		updateById: op('organizations.updateById'),
	},
	partners: {
		get: op('partners.get'),
		list: op('partners.list'),
		listById: op('partners.listById'),
	},
	projects: {
		addApprovalCategory: op('projects.addApprovalCategory'),
		addApprovalCategoryById: op('projects.addApprovalCategoryById'),
		addField: op('projects.addField'),
		addFieldById: op('projects.addFieldById'),
		exportCsv: op('projects.exportCsv'),
		exportCsvById: op('projects.exportCsvById'),
		exportJson: op('projects.exportJson'),
		exportJsonById: op('projects.exportJsonById'),
		get: op('projects.get'),
		getById: op('projects.getById'),
		list: op('projects.list'),
		listByOrganization: op('projects.listByOrganization'),
		listByOrganizationById: op('projects.listByOrganizationById'),
		moveField: op('projects.moveField'),
		moveFieldById: op('projects.moveFieldById'),
		removeApprovalCategory: op('projects.removeApprovalCategory'),
		removeApprovalCategoryById: op('projects.removeApprovalCategoryById'),
		removeField: op('projects.removeField'),
		removeFieldById: op('projects.removeFieldById'),
		renameField: op('projects.renameField'),
		renameFieldById: op('projects.renameFieldById'),
		update: op('projects.update'),
		updateApprovalCategory: op('projects.updateApprovalCategory'),
		updateApprovalCategoryById: op('projects.updateApprovalCategoryById'),
		updateById: op('projects.updateById'),
		updateField: op('projects.updateField'),
		updateFieldById: op('projects.updateFieldById'),
	},
	rateLimits: {
		get: op('rateLimits.get'),
		getById: op('rateLimits.getById'),
	},
	reminders: {
		create: op('reminders.create'),
		createById: op('reminders.createById'),
		createForTaskById: op('reminders.createForTaskById'),
		delete: op('reminders.delete'),
		get: op('reminders.get'),
		listByOwner: op('reminders.listByOwner'),
		listByOwnerById: op('reminders.listByOwnerById'),
		listByTaskById: op('reminders.listByTaskById'),
		update: op('reminders.update'),
	},
	statuses: {
		create: op('statuses.create'),
		createById: op('statuses.createById'),
		delete: op('statuses.delete'),
		deleteById: op('statuses.deleteById'),
		get: op('statuses.get'),
		getById: op('statuses.getById'),
		list: op('statuses.list'),
		listById: op('statuses.listById'),
		update: op('statuses.update'),
		updateById: op('statuses.updateById'),
	},
	storage: {
		delete: op('storage.delete'),
		get: op('storage.get'),
		list: op('storage.list'),
		listByPrefix: op('storage.listByPrefix'),
		update: op('storage.update'),
	},
	sublists: {
		create: op('sublists.create'),
		createById: op('sublists.createById'),
		delete: op('sublists.delete'),
		deleteById: op('sublists.deleteById'),
		get: op('sublists.get'),
		getById: op('sublists.getById'),
		list: op('sublists.list'),
		listById: op('sublists.listById'),
		restore: op('sublists.restore'),
		restoreById: op('sublists.restoreById'),
		update: op('sublists.update'),
		updateById: op('sublists.updateById'),
	},
	tags: {
		create: op('tags.create'),
		createById: op('tags.createById'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		listById: op('tags.listById'),
		update: op('tags.update'),
	},
	tasks: {
		addTimelog: op('tasks.addTimelog'),
		addTimelogById: op('tasks.addTimelogById'),
		approve: op('tasks.approve'),
		approveById: op('tasks.approveById'),
		approveMany: op('tasks.approveMany'),
		approveManyById: op('tasks.approveManyById'),
		create: op('tasks.create'),
		createById: op('tasks.createById'),
		createMany: op('tasks.createMany'),
		createManyById: op('tasks.createManyById'),
		createManySubtasksById: op('tasks.createManySubtasksById'),
		createSubtaskById: op('tasks.createSubtaskById'),
		delete: op('tasks.delete'),
		deleteById: op('tasks.deleteById'),
		deleteMany: op('tasks.deleteMany'),
		deleteManyById: op('tasks.deleteManyById'),
		get: op('tasks.get'),
		getById: op('tasks.getById'),
		listByParent: op('tasks.listByParent'),
		listByProjectById: op('tasks.listByProjectById'),
		listByTaskById: op('tasks.listByTaskById'),
		move: op('tasks.move'),
		moveById: op('tasks.moveById'),
		moveMany: op('tasks.moveMany'),
		moveManyById: op('tasks.moveManyById'),
		removeTimelog: op('tasks.removeTimelog'),
		removeTimelogById: op('tasks.removeTimelogById'),
		restore: op('tasks.restore'),
		restoreById: op('tasks.restoreById'),
		revokeApproval: op('tasks.revokeApproval'),
		revokeApprovalById: op('tasks.revokeApprovalById'),
		search: op('tasks.search'),
		searchByFolder: op('tasks.searchByFolder'),
		searchByFolderById: op('tasks.searchByFolderById'),
		searchById: op('tasks.searchById'),
		searchByOrganization: op('tasks.searchByOrganization'),
		searchByOrganizationById: op('tasks.searchByOrganizationById'),
		transfer: op('tasks.transfer'),
		transferById: op('tasks.transferById'),
		transferMany: op('tasks.transferMany'),
		transferManyById: op('tasks.transferManyById'),
		update: op('tasks.update'),
		updateById: op('tasks.updateById'),
		updateMany: op('tasks.updateMany'),
		updateManyById: op('tasks.updateManyById'),
		updateTimelog: op('tasks.updateTimelog'),
		updateTimelogById: op('tasks.updateTimelogById'),
		uploadAttachment: op('tasks.uploadAttachment'),
		uploadAttachmentById: op('tasks.uploadAttachmentById'),
	},
	users: {
		get: op('users.get'),
		getById: op('users.getById'),
		list: op('users.list'),
		listByProject: op('users.listByProject'),
		listByProjectById: op('users.listByProjectById'),
	},
} as const;

export const quireEndpointSchemas = {
	'attachments.download': quireSchemaEntry('attachments.download'),
	'chats.create': quireSchemaEntry('chats.create'),
	'chats.createById': quireSchemaEntry('chats.createById'),
	'chats.delete': quireSchemaEntry('chats.delete'),
	'chats.deleteById': quireSchemaEntry('chats.deleteById'),
	'chats.get': quireSchemaEntry('chats.get'),
	'chats.getById': quireSchemaEntry('chats.getById'),
	'chats.list': quireSchemaEntry('chats.list'),
	'chats.listById': quireSchemaEntry('chats.listById'),
	'chats.restore': quireSchemaEntry('chats.restore'),
	'chats.restoreById': quireSchemaEntry('chats.restoreById'),
	'chats.update': quireSchemaEntry('chats.update'),
	'chats.updateById': quireSchemaEntry('chats.updateById'),
	'comments.addEmoji': quireSchemaEntry('comments.addEmoji'),
	'comments.create': quireSchemaEntry('comments.create'),
	'comments.createById': quireSchemaEntry('comments.createById'),
	'comments.createForChat': quireSchemaEntry('comments.createForChat'),
	'comments.createForChatById': quireSchemaEntry('comments.createForChatById'),
	'comments.delete': quireSchemaEntry('comments.delete'),
	'comments.get': quireSchemaEntry('comments.get'),
	'comments.listByChat': quireSchemaEntry('comments.listByChat'),
	'comments.listByChatById': quireSchemaEntry('comments.listByChatById'),
	'comments.listByTask': quireSchemaEntry('comments.listByTask'),
	'comments.listByTaskById': quireSchemaEntry('comments.listByTaskById'),
	'comments.removeEmoji': quireSchemaEntry('comments.removeEmoji'),
	'comments.restore': quireSchemaEntry('comments.restore'),
	'comments.update': quireSchemaEntry('comments.update'),
	'comments.uploadAttachment': quireSchemaEntry('comments.uploadAttachment'),
	'dashboards.create': quireSchemaEntry('dashboards.create'),
	'dashboards.createById': quireSchemaEntry('dashboards.createById'),
	'dashboards.delete': quireSchemaEntry('dashboards.delete'),
	'dashboards.deleteById': quireSchemaEntry('dashboards.deleteById'),
	'dashboards.get': quireSchemaEntry('dashboards.get'),
	'dashboards.getById': quireSchemaEntry('dashboards.getById'),
	'dashboards.list': quireSchemaEntry('dashboards.list'),
	'dashboards.listById': quireSchemaEntry('dashboards.listById'),
	'dashboards.restore': quireSchemaEntry('dashboards.restore'),
	'dashboards.restoreById': quireSchemaEntry('dashboards.restoreById'),
	'dashboards.update': quireSchemaEntry('dashboards.update'),
	'dashboards.updateById': quireSchemaEntry('dashboards.updateById'),
	'documents.create': quireSchemaEntry('documents.create'),
	'documents.createById': quireSchemaEntry('documents.createById'),
	'documents.delete': quireSchemaEntry('documents.delete'),
	'documents.deleteById': quireSchemaEntry('documents.deleteById'),
	'documents.get': quireSchemaEntry('documents.get'),
	'documents.getById': quireSchemaEntry('documents.getById'),
	'documents.list': quireSchemaEntry('documents.list'),
	'documents.listById': quireSchemaEntry('documents.listById'),
	'documents.restore': quireSchemaEntry('documents.restore'),
	'documents.restoreById': quireSchemaEntry('documents.restoreById'),
	'documents.update': quireSchemaEntry('documents.update'),
	'documents.updateById': quireSchemaEntry('documents.updateById'),
	'insights.addField': quireSchemaEntry('insights.addField'),
	'insights.addFieldById': quireSchemaEntry('insights.addFieldById'),
	'insights.create': quireSchemaEntry('insights.create'),
	'insights.createById': quireSchemaEntry('insights.createById'),
	'insights.delete': quireSchemaEntry('insights.delete'),
	'insights.deleteById': quireSchemaEntry('insights.deleteById'),
	'insights.get': quireSchemaEntry('insights.get'),
	'insights.getById': quireSchemaEntry('insights.getById'),
	'insights.list': quireSchemaEntry('insights.list'),
	'insights.listById': quireSchemaEntry('insights.listById'),
	'insights.moveField': quireSchemaEntry('insights.moveField'),
	'insights.moveFieldById': quireSchemaEntry('insights.moveFieldById'),
	'insights.removeField': quireSchemaEntry('insights.removeField'),
	'insights.removeFieldById': quireSchemaEntry('insights.removeFieldById'),
	'insights.renameField': quireSchemaEntry('insights.renameField'),
	'insights.renameFieldById': quireSchemaEntry('insights.renameFieldById'),
	'insights.restore': quireSchemaEntry('insights.restore'),
	'insights.restoreById': quireSchemaEntry('insights.restoreById'),
	'insights.run': quireSchemaEntry('insights.run'),
	'insights.runById': quireSchemaEntry('insights.runById'),
	'insights.update': quireSchemaEntry('insights.update'),
	'insights.updateById': quireSchemaEntry('insights.updateById'),
	'insights.updateField': quireSchemaEntry('insights.updateField'),
	'insights.updateFieldById': quireSchemaEntry('insights.updateFieldById'),
	'notifications.send': quireSchemaEntry('notifications.send'),
	'organizations.get': quireSchemaEntry('organizations.get'),
	'organizations.getById': quireSchemaEntry('organizations.getById'),
	'organizations.list': quireSchemaEntry('organizations.list'),
	'organizations.update': quireSchemaEntry('organizations.update'),
	'organizations.updateById': quireSchemaEntry('organizations.updateById'),
	'partners.get': quireSchemaEntry('partners.get'),
	'partners.list': quireSchemaEntry('partners.list'),
	'partners.listById': quireSchemaEntry('partners.listById'),
	'projects.addApprovalCategory': quireSchemaEntry(
		'projects.addApprovalCategory',
	),
	'projects.addApprovalCategoryById': quireSchemaEntry(
		'projects.addApprovalCategoryById',
	),
	'projects.addField': quireSchemaEntry('projects.addField'),
	'projects.addFieldById': quireSchemaEntry('projects.addFieldById'),
	'projects.exportCsv': quireSchemaEntry('projects.exportCsv'),
	'projects.exportCsvById': quireSchemaEntry('projects.exportCsvById'),
	'projects.exportJson': quireSchemaEntry('projects.exportJson'),
	'projects.exportJsonById': quireSchemaEntry('projects.exportJsonById'),
	'projects.get': quireSchemaEntry('projects.get'),
	'projects.getById': quireSchemaEntry('projects.getById'),
	'projects.list': quireSchemaEntry('projects.list'),
	'projects.listByOrganization': quireSchemaEntry(
		'projects.listByOrganization',
	),
	'projects.listByOrganizationById': quireSchemaEntry(
		'projects.listByOrganizationById',
	),
	'projects.moveField': quireSchemaEntry('projects.moveField'),
	'projects.moveFieldById': quireSchemaEntry('projects.moveFieldById'),
	'projects.removeApprovalCategory': quireSchemaEntry(
		'projects.removeApprovalCategory',
	),
	'projects.removeApprovalCategoryById': quireSchemaEntry(
		'projects.removeApprovalCategoryById',
	),
	'projects.removeField': quireSchemaEntry('projects.removeField'),
	'projects.removeFieldById': quireSchemaEntry('projects.removeFieldById'),
	'projects.renameField': quireSchemaEntry('projects.renameField'),
	'projects.renameFieldById': quireSchemaEntry('projects.renameFieldById'),
	'projects.update': quireSchemaEntry('projects.update'),
	'projects.updateApprovalCategory': quireSchemaEntry(
		'projects.updateApprovalCategory',
	),
	'projects.updateApprovalCategoryById': quireSchemaEntry(
		'projects.updateApprovalCategoryById',
	),
	'projects.updateById': quireSchemaEntry('projects.updateById'),
	'projects.updateField': quireSchemaEntry('projects.updateField'),
	'projects.updateFieldById': quireSchemaEntry('projects.updateFieldById'),
	'rateLimits.get': quireSchemaEntry('rateLimits.get'),
	'rateLimits.getById': quireSchemaEntry('rateLimits.getById'),
	'reminders.create': quireSchemaEntry('reminders.create'),
	'reminders.createById': quireSchemaEntry('reminders.createById'),
	'reminders.createForTaskById': quireSchemaEntry(
		'reminders.createForTaskById',
	),
	'reminders.delete': quireSchemaEntry('reminders.delete'),
	'reminders.get': quireSchemaEntry('reminders.get'),
	'reminders.listByOwner': quireSchemaEntry('reminders.listByOwner'),
	'reminders.listByOwnerById': quireSchemaEntry('reminders.listByOwnerById'),
	'reminders.listByTaskById': quireSchemaEntry('reminders.listByTaskById'),
	'reminders.update': quireSchemaEntry('reminders.update'),
	'statuses.create': quireSchemaEntry('statuses.create'),
	'statuses.createById': quireSchemaEntry('statuses.createById'),
	'statuses.delete': quireSchemaEntry('statuses.delete'),
	'statuses.deleteById': quireSchemaEntry('statuses.deleteById'),
	'statuses.get': quireSchemaEntry('statuses.get'),
	'statuses.getById': quireSchemaEntry('statuses.getById'),
	'statuses.list': quireSchemaEntry('statuses.list'),
	'statuses.listById': quireSchemaEntry('statuses.listById'),
	'statuses.update': quireSchemaEntry('statuses.update'),
	'statuses.updateById': quireSchemaEntry('statuses.updateById'),
	'storage.delete': quireSchemaEntry('storage.delete'),
	'storage.get': quireSchemaEntry('storage.get'),
	'storage.list': quireSchemaEntry('storage.list'),
	'storage.listByPrefix': quireSchemaEntry('storage.listByPrefix'),
	'storage.update': quireSchemaEntry('storage.update'),
	'sublists.create': quireSchemaEntry('sublists.create'),
	'sublists.createById': quireSchemaEntry('sublists.createById'),
	'sublists.delete': quireSchemaEntry('sublists.delete'),
	'sublists.deleteById': quireSchemaEntry('sublists.deleteById'),
	'sublists.get': quireSchemaEntry('sublists.get'),
	'sublists.getById': quireSchemaEntry('sublists.getById'),
	'sublists.list': quireSchemaEntry('sublists.list'),
	'sublists.listById': quireSchemaEntry('sublists.listById'),
	'sublists.restore': quireSchemaEntry('sublists.restore'),
	'sublists.restoreById': quireSchemaEntry('sublists.restoreById'),
	'sublists.update': quireSchemaEntry('sublists.update'),
	'sublists.updateById': quireSchemaEntry('sublists.updateById'),
	'tags.create': quireSchemaEntry('tags.create'),
	'tags.createById': quireSchemaEntry('tags.createById'),
	'tags.delete': quireSchemaEntry('tags.delete'),
	'tags.get': quireSchemaEntry('tags.get'),
	'tags.list': quireSchemaEntry('tags.list'),
	'tags.listById': quireSchemaEntry('tags.listById'),
	'tags.update': quireSchemaEntry('tags.update'),
	'tasks.addTimelog': quireSchemaEntry('tasks.addTimelog'),
	'tasks.addTimelogById': quireSchemaEntry('tasks.addTimelogById'),
	'tasks.approve': quireSchemaEntry('tasks.approve'),
	'tasks.approveById': quireSchemaEntry('tasks.approveById'),
	'tasks.approveMany': quireSchemaEntry('tasks.approveMany'),
	'tasks.approveManyById': quireSchemaEntry('tasks.approveManyById'),
	'tasks.create': quireSchemaEntry('tasks.create'),
	'tasks.createById': quireSchemaEntry('tasks.createById'),
	'tasks.createMany': quireSchemaEntry('tasks.createMany'),
	'tasks.createManyById': quireSchemaEntry('tasks.createManyById'),
	'tasks.createManySubtasksById': quireSchemaEntry(
		'tasks.createManySubtasksById',
	),
	'tasks.createSubtaskById': quireSchemaEntry('tasks.createSubtaskById'),
	'tasks.delete': quireSchemaEntry('tasks.delete'),
	'tasks.deleteById': quireSchemaEntry('tasks.deleteById'),
	'tasks.deleteMany': quireSchemaEntry('tasks.deleteMany'),
	'tasks.deleteManyById': quireSchemaEntry('tasks.deleteManyById'),
	'tasks.get': quireSchemaEntry('tasks.get'),
	'tasks.getById': quireSchemaEntry('tasks.getById'),
	'tasks.listByParent': quireSchemaEntry('tasks.listByParent'),
	'tasks.listByProjectById': quireSchemaEntry('tasks.listByProjectById'),
	'tasks.listByTaskById': quireSchemaEntry('tasks.listByTaskById'),
	'tasks.move': quireSchemaEntry('tasks.move'),
	'tasks.moveById': quireSchemaEntry('tasks.moveById'),
	'tasks.moveMany': quireSchemaEntry('tasks.moveMany'),
	'tasks.moveManyById': quireSchemaEntry('tasks.moveManyById'),
	'tasks.removeTimelog': quireSchemaEntry('tasks.removeTimelog'),
	'tasks.removeTimelogById': quireSchemaEntry('tasks.removeTimelogById'),
	'tasks.restore': quireSchemaEntry('tasks.restore'),
	'tasks.restoreById': quireSchemaEntry('tasks.restoreById'),
	'tasks.revokeApproval': quireSchemaEntry('tasks.revokeApproval'),
	'tasks.revokeApprovalById': quireSchemaEntry('tasks.revokeApprovalById'),
	'tasks.search': quireSchemaEntry('tasks.search'),
	'tasks.searchByFolder': quireSchemaEntry('tasks.searchByFolder'),
	'tasks.searchByFolderById': quireSchemaEntry('tasks.searchByFolderById'),
	'tasks.searchById': quireSchemaEntry('tasks.searchById'),
	'tasks.searchByOrganization': quireSchemaEntry('tasks.searchByOrganization'),
	'tasks.searchByOrganizationById': quireSchemaEntry(
		'tasks.searchByOrganizationById',
	),
	'tasks.transfer': quireSchemaEntry('tasks.transfer'),
	'tasks.transferById': quireSchemaEntry('tasks.transferById'),
	'tasks.transferMany': quireSchemaEntry('tasks.transferMany'),
	'tasks.transferManyById': quireSchemaEntry('tasks.transferManyById'),
	'tasks.update': quireSchemaEntry('tasks.update'),
	'tasks.updateById': quireSchemaEntry('tasks.updateById'),
	'tasks.updateMany': quireSchemaEntry('tasks.updateMany'),
	'tasks.updateManyById': quireSchemaEntry('tasks.updateManyById'),
	'tasks.updateTimelog': quireSchemaEntry('tasks.updateTimelog'),
	'tasks.updateTimelogById': quireSchemaEntry('tasks.updateTimelogById'),
	'tasks.uploadAttachment': quireSchemaEntry('tasks.uploadAttachment'),
	'tasks.uploadAttachmentById': quireSchemaEntry('tasks.uploadAttachmentById'),
	'users.get': quireSchemaEntry('users.get'),
	'users.getById': quireSchemaEntry('users.getById'),
	'users.list': quireSchemaEntry('users.list'),
	'users.listByProject': quireSchemaEntry('users.listByProject'),
	'users.listByProjectById': quireSchemaEntry('users.listByProjectById'),
} satisfies RequiredPluginEndpointSchemas<typeof quireEndpointsNested>;

export const quireEndpointMeta = {
	'attachments.download': {
		riskLevel: 'read',
		description:
			"Downloads the content of a file stored in Quire: an attachment of a task, a comment or a project, or a file in a task's File custom field. Where the URL comes from: each entry of `attachments` (of a task, a comment or a project), and each file in a task's File custom field, has `name`, `length` (its size in bytes), `type` (`2` = stored in Quire) and `url`, e.g. `https://quire.io/att/Ta/sdcQOGgeUtyaFFzb9p0IwAgi/qfqVmUtC/report.pdf` Request: insert `/api` after the host of that `url`, and send a `GET` with your access token, as in any other call: The four path values (`type`, `ownerOid`, `key`, `name`) are the four parts of the `url` after `/att/`. Copy them as they are, still percent-encoded: they can't be built from a task's OID or ID. There is no request body and no query parameter. The call changes nothing, so it is safe to repeat. Only a `url` starting with `https://quire.io/att/` can be downloaded this way. A file from an external storage (`type` `1` Google Drive, `3` OneDrive, `4` Dropbox, `5` Box) links to that service: download it there. An image embedded in a description or a comment is not an attachment, and can't be downloaded this way. Response: the file's bytes, not JSON. `Content-Type` is the file's type (e.g. `application/pdf`), `Content-Length` its size, and `Content-Disposition` its name. Don't read the body as text unless `Content-Type` says it is text. - A part of the file: send `Range`, e.g. `Range: bytes=0-1048575` for the first 1 MiB. The response is `206` with `Content-Range`; a range past the end of the file is `416`. - A file you already have: send `If-None-Match` with the `ETag` of an earlier response, or `If-Modified-Since`. The response is `304` with no body. Errors are JSON, as in any other call, e.g. `{\"code\": 404, \"message\": \"Not found.\"}`: - `403`: you can't read what the file belongs to (the task, the comment or the project). - `404`: no such file, or the path isn't an attachment's. - `429`: over the rate limit, or 4 downloads with the same access token are already running. Wait the seconds `Retry-After` gives. - `502`: the file couldn't be read. Retry later. A download counts as one call against the rate limit, whatever the file's size.",
	},
	'chats.create': {
		riskLevel: 'write',
		description:
			"Adds a new chat channel to the specified owner (currently only `project`) and returns it. Example — `POST /chat/id/project/my_project`: Returns `402` if the plan's chat-channel limit is reached.",
	},
	'chats.createById': {
		riskLevel: 'write',
		description:
			"Adds a new chat channel to the specified owner (currently only `project`) and returns it. Example — `POST /chat/id/project/my_project`: Returns `402` if the plan's chat-channel limit is reached.",
	},
	'chats.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the chat channel. Restore it with `PUT /chat/undo-remove/id/{ownerType}/{ownerId}/{chatId}` (or `/chat/undo-remove/{oid}`). Returns `204 No Content`, also when the channel does not exist.',
	},
	'chats.deleteById': {
		riskLevel: 'destructive',
		description:
			'Removes the chat channel. Restore it with `PUT /chat/undo-remove/id/{ownerType}/{ownerId}/{chatId}` (or `/chat/undo-remove/{oid}`). Returns `204 No Content`, also when the channel does not exist.',
	},
	'chats.get': {
		riskLevel: 'read',
		description: 'Returns the full chat channel record.',
	},
	'chats.getById': {
		riskLevel: 'read',
		description:
			'Returns the full chat channel record for the given owner and channel ID.',
	},
	'chats.list': {
		riskLevel: 'read',
		description:
			"Returns the project's chat channels that the caller can see; one shown to selected members only is left out for the others. Archived channels are included (they carry `archivedAt`); removed ones are not.",
	},
	'chats.listById': {
		riskLevel: 'read',
		description:
			"Returns the project's chat channels that the caller can see; one shown to selected members only is left out for the others. Archived channels are included (they carry `archivedAt`); removed ones are not.",
	},
	'chats.restore': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed chat channel. Idempotent: if the channel is not currently removed, this is a no-op and returns the current channel record. Subject to the chat-channel-per-project quota: may return `402 Payment Required` if the plan's chat-channel limit is already reached.",
	},
	'chats.restoreById': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed chat channel. Idempotent: if the channel is not currently removed, this is a no-op and returns the current channel record. Subject to the chat-channel-per-project quota: may return `402 Payment Required` if the plan's chat-channel limit is already reached.",
	},
	'chats.update': {
		riskLevel: 'write',
		description:
			'Updates an existing chat channel and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'chats.updateById': {
		riskLevel: 'write',
		description:
			'Updates an existing chat channel and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'comments.addEmoji': {
		riskLevel: 'destructive',
		description:
			"Adds the caller's reactions with the given emojis. The request has no body; the emojis are in the URL path. Only the emojis that Quire's reaction picker offers are accepted. Each can be given as the emoji itself or, more simply, by its name — the shortcode GitHub and Slack use — with or without colons and in any case: 😃 `smiley`, 😞 `disappointed`, 😐 `neutral_face`, 😂 `joy`, 😍 `heart_eyes`, 😜 `stuck_out_tongue_winking_eye`, 😏 `smirk`, 😱 `scream`, 😭 `sob`, 😡 `rage` (or `pout`), 👍 `+1` (or `thumbsup`), 👎 `-1` (or `thumbsdown`), 🙌 `raised_hands`, 👊 `punch` (or `facepunch`, `fist_oncoming`), 💪 `muscle`, ❤️ `heart`, 🎉 `tada`, 🚀 `rocket`, 💯 `100`, ⚠️ `warning`. ❤ and ⚠ without the variation selector (U+FE0F) are accepted as ❤️ and ⚠️. See also Emojis. All or nothing: if any emoji is invalid, none is added and `400` is returned. Adding a reaction the caller already has is a no-op. Anyone who can view the comment can react. A reaction always belongs to the authorizing user, never to the app. The comment's author is notified of each reaction added, except one the caller already had and one on the caller's own comment. Returns `204 No Content`. To see the reactions, read the comment with `GET /comment/{commentOid}`: its `emojis` lists each emoji with the users who reacted. Example: `POST /comment/add-emoji/iDsPd.QP_qM.hN.Trymukn8b/+1,tada` adds 👍 and 🎉, and so does `POST /comment/add-emoji/iDsPd.QP_qM.hN.Trymukn8b/%F0%9F%91%8D,%F0%9F%8E%89`.",
	},
	'comments.create': {
		riskLevel: 'destructive',
		description: 'Adds a new comment to the specified task.',
	},
	'comments.createById': {
		riskLevel: 'destructive',
		description: 'Adds a new comment to the specified task.',
	},
	'comments.createForChat': {
		riskLevel: 'destructive',
		description: 'Adds a new comment to the specified chat channel.',
	},
	'comments.createForChatById': {
		riskLevel: 'destructive',
		description: 'Adds a new comment to the specified chat channel.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes an existing comment. Restore it with `PUT /comment/undo-remove/{commentOid}`. Anyone can edit, delete or restore their own comment. Doing so to someone else's needs edit access to the project (with *Edit with limitations*, or as a guest, you can do so only to your own) and, if the author is a project member, the project (or chat channel) must allow editing comments posted by other members, which is the default. External team members can never do so to a project member's comment. Otherwise `403`. > Note: Returns `204 No Content` regardless of whether the comment exists.",
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Returns the full comment record.',
	},
	'comments.listByChat': {
		riskLevel: 'read',
		description:
			'Returns the comments of the specified chat channel. All of them come in one response, with no paging: pinned comments first, most recently pinned first, then the rest, newest first. Deleted comments are left out.',
	},
	'comments.listByChatById': {
		riskLevel: 'read',
		description:
			'Returns the comments of the specified chat channel. All of them come in one response, with no paging: pinned comments first, most recently pinned first, then the rest, newest first. Deleted comments are left out.',
	},
	'comments.listByTask': {
		riskLevel: 'read',
		description:
			'Returns the comments of the specified task. All of them come in one response, with no paging: pinned comments first, most recently pinned first, then the rest, newest first. Deleted comments are left out.',
	},
	'comments.listByTaskById': {
		riskLevel: 'read',
		description:
			'Returns the comments of the specified task. All of them come in one response, with no paging: pinned comments first, most recently pinned first, then the rest, newest first. Deleted comments are left out.',
	},
	'comments.removeEmoji': {
		riskLevel: 'destructive',
		description:
			"Removes the caller's reactions with the given emojis. The request has no body; the emojis are in the URL path. Each can be given as the emoji itself or by its name, with or without colons and in any case: 😃 `smiley`, 😞 `disappointed`, 😐 `neutral_face`, 😂 `joy`, 😍 `heart_eyes`, 😜 `stuck_out_tongue_winking_eye`, 😏 `smirk`, 😱 `scream`, 😭 `sob`, 😡 `rage` (or `pout`), 👍 `+1` (or `thumbsup`), 👎 `-1` (or `thumbsdown`), 🙌 `raised_hands`, 👊 `punch` (or `facepunch`, `fist_oncoming`), 💪 `muscle`, ❤️ `heart`, 🎉 `tada`, 🚀 `rocket`, 💯 `100`, ⚠️ `warning`. ❤ and ⚠ without the variation selector (U+FE0F) are taken as ❤️ and ⚠️. Any other non-empty value is accepted too, so a reaction with an emoji the picker no longer offers can still be removed. See also Emojis. Removing a reaction the caller doesn't have is a no-op. Returns `204 No Content`. To see the remaining reactions, read the comment with `GET /comment/{commentOid}`. > Note: Like deleting a comment, returns `204 No Content` regardless of whether the comment exists. If it doesn't, or it has been deleted, nothing is changed. Example: `DELETE /comment/remove-emoji/iDsPd.QP_qM.hN.Trymukn8b/+1` removes the caller's 👍.",
	},
	'comments.restore': {
		riskLevel: 'destructive',
		description:
			"Restores a previously-removed comment. Idempotent: if the comment is not currently removed, this is a no-op and returns the current comment record. Anyone can edit, delete or restore their own comment. Doing so to someone else's needs edit access to the project (with *Edit with limitations*, or as a guest, you can do so only to your own) and, if the author is a project member, the project (or chat channel) must allow editing comments posted by other members, which is the default. External team members can never do so to a project member's comment. Otherwise `403`.",
	},
	'comments.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing comment and returns the updated record. Anyone can edit, delete or restore their own comment. Doing so to someone else's needs edit access to the project (with *Edit with limitations*, or as a guest, you can do so only to your own) and, if the author is a project member, the project (or chat channel) must allow editing comments posted by other members, which is the default. External team members can never do so to a project member's comment. Otherwise `403`. Pinning or unpinning someone else's comment (sending `pinned` alone) needs only edit access to the project, whatever the setting.",
	},
	'comments.uploadAttachment': {
		riskLevel: 'destructive',
		description:
			"Uploads an attachment to an existing comment. Executable files (`.exe`, `.com`, `.bat`) are rejected unless the project has enabled uploading executable files. A file larger than the plan allows, or one that would exceed the organization's storage quota, is rejected with `402` (`code` `469`).",
	},
	'dashboards.create': {
		riskLevel: 'write',
		description:
			"Adds a new dashboard to the specified owner (`project`, `organization`, `folder`, or `smart-folder`) and returns it. Creates the dashboard container only (name, description, icon, etc.); the widgets shown on the dashboard cannot be set through the API yet. Example — `POST /dashboard/id/project/my_project`: Returns `402` if the plan's dashboard limit is reached.",
	},
	'dashboards.createById': {
		riskLevel: 'write',
		description:
			"Adds a new dashboard to the specified owner (`project`, `organization`, `folder`, or `smart-folder`) and returns it. Creates the dashboard container only (name, description, icon, etc.); the widgets shown on the dashboard cannot be set through the API yet. Example — `POST /dashboard/id/project/my_project`: Returns `402` if the plan's dashboard limit is reached.",
	},
	'dashboards.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the dashboard. Restore it with `PUT /dashboard/undo-remove/id/{ownerType}/{ownerId}/{dashboardId}` (or `/dashboard/undo-remove/{oid}`). Returns `204 No Content`, also when the dashboard does not exist.',
	},
	'dashboards.deleteById': {
		riskLevel: 'destructive',
		description:
			'Removes the dashboard. Restore it with `PUT /dashboard/undo-remove/id/{ownerType}/{ownerId}/{dashboardId}` (or `/dashboard/undo-remove/{oid}`). Returns `204 No Content`, also when the dashboard does not exist.',
	},
	'dashboards.get': {
		riskLevel: 'read',
		description: 'Returns the full dashboard record.',
	},
	'dashboards.getById': {
		riskLevel: 'read',
		description:
			'Returns the full dashboard record for the given owner and dashboard ID.',
	},
	'dashboards.list': {
		riskLevel: 'read',
		description:
			"Returns the owner's dashboards that the caller can see; one shown to selected members only is left out for the others. Archived dashboards are included (they carry `archivedAt`); removed ones are not.",
	},
	'dashboards.listById': {
		riskLevel: 'read',
		description:
			"Returns the owner's dashboards that the caller can see; one shown to selected members only is left out for the others. Archived dashboards are included (they carry `archivedAt`); removed ones are not.",
	},
	'dashboards.restore': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed dashboard. Idempotent: if the dashboard is not currently removed, this is a no-op and returns the current dashboard record. Subject to the dashboard-per-owner quota: may return `402 Payment Required` if the plan's dashboard limit is already reached.",
	},
	'dashboards.restoreById': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed dashboard. Idempotent: if the dashboard is not currently removed, this is a no-op and returns the current dashboard record. Subject to the dashboard-per-owner quota: may return `402 Payment Required` if the plan's dashboard limit is already reached.",
	},
	'dashboards.update': {
		riskLevel: 'write',
		description:
			'Updates an existing dashboard and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body. Updates the dashboard container only; the widgets shown on the dashboard cannot be changed through the API yet.',
	},
	'dashboards.updateById': {
		riskLevel: 'write',
		description:
			'Updates an existing dashboard and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body. Updates the dashboard container only; the widgets shown on the dashboard cannot be changed through the API yet.',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			"Adds a new document to the specified owner (`project`, `organization`, `folder`, or `smart-folder`) and returns it. Example — `POST /doc/id/project/my_project`: `followers` is allowed only when the owner is a project. Returns `402` if the plan's document limit is reached.",
	},
	'documents.createById': {
		riskLevel: 'write',
		description:
			"Adds a new document to the specified owner (`project`, `organization`, `folder`, or `smart-folder`) and returns it. Example — `POST /doc/id/project/my_project`: `followers` is allowed only when the owner is a project. Returns `402` if the plan's document limit is reached.",
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the document. Restore it with `PUT /doc/undo-remove/id/{ownerType}/{ownerId}/{docId}` (or `/doc/undo-remove/{oid}`). Returns `204 No Content`, also when the document does not exist.',
	},
	'documents.deleteById': {
		riskLevel: 'destructive',
		description:
			'Removes the document. Restore it with `PUT /doc/undo-remove/id/{ownerType}/{ownerId}/{docId}` (or `/doc/undo-remove/{oid}`). Returns `204 No Content`, also when the document does not exist.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Returns the full document record.',
	},
	'documents.getById': {
		riskLevel: 'read',
		description:
			'Returns the full document record for the given owner and document ID.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			"Returns the owner's documents that the caller can see; one shown to selected members only is left out for the others. Archived documents are included (they carry `archivedAt`); removed ones are not.",
	},
	'documents.listById': {
		riskLevel: 'read',
		description:
			"Returns the owner's documents that the caller can see; one shown to selected members only is left out for the others. Archived documents are included (they carry `archivedAt`); removed ones are not.",
	},
	'documents.restore': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed document. Idempotent: if the document is not currently removed, this is a no-op and returns the current document record. Subject to the document-per-owner quota: may return `402 Payment Required` if the plan's document limit is already reached.",
	},
	'documents.restoreById': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed document. Idempotent: if the document is not currently removed, this is a no-op and returns the current document record. Subject to the document-per-owner quota: may return `402 Payment Required` if the plan's document limit is already reached.",
	},
	'documents.update': {
		riskLevel: 'write',
		description:
			'Updates an existing document and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'documents.updateById': {
		riskLevel: 'write',
		description:
			'Updates an existing document and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'insights.addField': {
		riskLevel: 'write',
		description:
			'Adds a custom-field definition to the insight view. Only `formula` and `lookup` types are allowed on insight views; any other `type` returns `400`, as do an invalid body and a missing `name`. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition (the shape of an entry in the insight\'s `fields`) plus its `name`; with `?return=compact`, only `{"name": "…"}`. A name already in use returns `409`; reaching the plan\'s custom-field limit returns `402`.',
	},
	'insights.addFieldById': {
		riskLevel: 'write',
		description:
			'Adds a custom-field definition to the insight view. Only `formula` and `lookup` types are allowed on insight views; any other `type` returns `400`, as do an invalid body and a missing `name`. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition (the shape of an entry in the insight\'s `fields`) plus its `name`; with `?return=compact`, only `{"name": "…"}`. A name already in use returns `409`; reaching the plan\'s custom-field limit returns `402`.',
	},
	'insights.create': {
		riskLevel: 'write',
		description:
			"Adds a new insight view to the specified owner (`project`, `organization`, `folder`, or `smart-folder`) and returns it. Example — `POST /insight/id/project/my_project`: To add formula or lookup columns, call `POST /insight/add-field/id/{ownerType}/{ownerId}/{insightId}` afterwards. Returns `402` if the plan's insight limit is reached.",
	},
	'insights.createById': {
		riskLevel: 'write',
		description:
			"Adds a new insight view to the specified owner (`project`, `organization`, `folder`, or `smart-folder`) and returns it. Example — `POST /insight/id/project/my_project`: To add formula or lookup columns, call `POST /insight/add-field/id/{ownerType}/{ownerId}/{insightId}` afterwards. Returns `402` if the plan's insight limit is reached.",
	},
	'insights.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the insight view. Restore it with `PUT /insight/undo-remove/id/{ownerType}/{ownerId}/{insightId}` (or `/insight/undo-remove/{oid}`). Returns `204 No Content`, also when the insight does not exist.',
	},
	'insights.deleteById': {
		riskLevel: 'destructive',
		description:
			'Removes the insight view. Restore it with `PUT /insight/undo-remove/id/{ownerType}/{ownerId}/{insightId}` (or `/insight/undo-remove/{oid}`). Returns `204 No Content`, also when the insight does not exist.',
	},
	'insights.get': {
		riskLevel: 'read',
		description: 'Returns the full insight record.',
	},
	'insights.getById': {
		riskLevel: 'read',
		description:
			'Returns the full insight record for the given owner and insight ID.',
	},
	'insights.list': {
		riskLevel: 'read',
		description:
			"Returns the owner's insight views that the caller can see; one shown to selected members only is left out for the others. Archived ones are included (they carry `archivedAt`); removed ones are not.",
	},
	'insights.listById': {
		riskLevel: 'read',
		description:
			"Returns the owner's insight views that the caller can see; one shown to selected members only is left out for the others. Archived ones are included (they carry `archivedAt`); removed ones are not.",
	},
	'insights.moveField': {
		riskLevel: 'destructive',
		description:
			'Moves the named field to a new position. By default the field is moved to the end; pass `&before={otherName}` to place it immediately before another field. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition (the shape of an entry in the insight\'s `fields`) plus its `name`; with `?return=compact`, only `{"name": "…"}`. A missing field, or a missing `&before={otherName}` field, returns `404`; a missing `name` query parameter, `400`.',
	},
	'insights.moveFieldById': {
		riskLevel: 'destructive',
		description:
			'Moves the named field to a new position. By default the field is moved to the end; pass `&before={otherName}` to place it immediately before another field. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition (the shape of an entry in the insight\'s `fields`) plus its `name`; with `?return=compact`, only `{"name": "…"}`. A missing field, or a missing `&before={otherName}` field, returns `404`; a missing `name` query parameter, `400`.',
	},
	'insights.removeField': {
		riskLevel: 'destructive',
		description:
			"Removes the named custom field from the insight view. Requires admin rights on the insight's owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns `204 No Content`, also when the field does not exist. A missing `name` query parameter returns `400`.",
	},
	'insights.removeFieldById': {
		riskLevel: 'destructive',
		description:
			"Removes the named custom field from the insight view. Requires admin rights on the insight's owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns `204 No Content`, also when the field does not exist. A missing `name` query parameter returns `400`.",
	},
	'insights.renameField': {
		riskLevel: 'write',
		description:
			'Renames the field in place and returns the renamed field. The field\'s content is preserved. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition plus its new `name`; with `?return=compact`, only `{"name": ""}`. A missing field returns `404`; a `new-name` already in use, `409`; a missing `name` or `new-name`, or an invalid `new-name`, `400` — `new-name` must be non-empty, without `}`, `"` or `\\`, and at most 1,280 characters.',
	},
	'insights.renameFieldById': {
		riskLevel: 'write',
		description:
			'Renames the field in place and returns the renamed field. The field\'s content is preserved. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition plus its new `name`; with `?return=compact`, only `{"name": ""}`. A missing field returns `404`; a `new-name` already in use, `409`; a missing `name` or `new-name`, or an invalid `new-name`, `400` — `new-name` must be non-empty, without `}`, `"` or `\\`, and at most 1,280 characters.',
	},
	'insights.restore': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed insight view. Idempotent: if the insight is not currently removed, this is a no-op and returns the current insight record. Subject to the insight-per-owner quota: may return `402 Payment Required` if the plan's insight limit is already reached.",
	},
	'insights.restoreById': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed insight view. Idempotent: if the insight is not currently removed, this is a no-op and returns the current insight record. Subject to the insight-per-owner quota: may return `402 Payment Required` if the plan's insight limit is already reached.",
	},
	'insights.run': {
		riskLevel: 'read',
		description:
			"Runs the Insight and returns its computed result — one aggregated row per group, as a JSON 2D array. The Insight's formulas and its column layout (set in Quire; the layout is not exposed through the API) drive what's evaluated. Response shape: `[[], [], ...]`. Row 0 is the column-label header row; the first column is the synthesized group-by column (`assignee` for `?group-by=member`, `section` for `?group-by=section`); remaining columns are the Insight's columns as laid out in Quire, without the custom fields the caller can't view. Header labels are raw field-name strings (locale-independent), matching `/task/list`, `/search/*`, and `export-json`. Example (group-by=section, two sections plus one sectionless task; `score` is a project `number` field, `f1` an Insight `formula` field): Row order: alphabetical by the group entity's name (case-insensitive, simple-markdown stripped); `null` group (unassigned / sectionless tasks) sorts last. Aggregation per column is driven by the field's calc type (the field's default, or the calculation chosen for the column in Quire): - `name` → `null` (no aggregation; not applicable) - `status` → avg, `priority` → max - `start` → min, `due` / `completedAt` → max - a `number`, `money`, `duration` or `lookup` field → sum - a `date` field → max - a `formula` field → sum (default) Cell value types (how to parse each cell): - text / number / boolean → as-is JSON. - date (`start`, `due` or a `date` field) → `yyyy-MM-dd` when it has no time, otherwise an ISO-8601 UTC datetime (`2026-06-20T09:00:00Z`). - money (a `money` field) → the numeric amount only (currency symbol and decimal count are dropped). - duration (a `duration` field) and time-log totals → an integer number of seconds. - entity (member / section / task ref) → `{oid, id, name}`; a user's `id` is a string, a task's / section's `id` is an integer; `name` is plain text (markdown stripped). Deleted-user assignees become a censored placeholder so their group stays distinct from the unassigned (`null`) group. - `null` → empty / not applicable (e.g. the `name` column on an aggregated row, or a column with no value for the group). Project-scoped Insights only. Other owner types return `400`. Formula-token limitation: the project's task collections — `project.tasks`, `project.activetasks`, `project.completedtasks` (and `project.subtasks`, which means `project.tasks`) — are not supported through this endpoint, in an Insight's `formula` field and in a project's `formula` field alike. Evaluating any of them would scan every task in the project, which is deliberately not exposed on the public API. Cells that reference them render as JSON `null`; the rest of the row is unaffected. Workarounds: - Reference the row's own task fields (e.g. `priority`, `due`, or a project's `number` field). - Use the row task's `subtasks` (or `activesubtasks` / `completedsubtasks`) to walk its children; these are supported. Rate-limit cost: `max(1, ceil(tasks / 250))` units, where `tasks` is the number of tasks loaded after the `?status=` filter — 1 for up to 250 tasks, 4 for 1,000. A narrower `?status=` costs less. See also Rate Limits.",
	},
	'insights.runById': {
		riskLevel: 'read',
		description:
			"Runs the Insight and returns its computed result — one aggregated row per group, as a JSON 2D array. The Insight's formulas and its column layout (set in Quire; the layout is not exposed through the API) drive what's evaluated. Response shape: `[[], [], ...]`. Row 0 is the column-label header row; the first column is the synthesized group-by column (`assignee` for `?group-by=member`, `section` for `?group-by=section`); remaining columns are the Insight's columns as laid out in Quire, without the custom fields the caller can't view. Header labels are raw field-name strings (locale-independent), matching `/task/list`, `/search/*`, and `export-json`. Example (group-by=section, two sections plus one sectionless task; `score` is a project `number` field, `f1` an Insight `formula` field): Row order: alphabetical by the group entity's name (case-insensitive, simple-markdown stripped); `null` group (unassigned / sectionless tasks) sorts last. Aggregation per column is driven by the field's calc type (the field's default, or the calculation chosen for the column in Quire): - `name` → `null` (no aggregation; not applicable) - `status` → avg, `priority` → max - `start` → min, `due` / `completedAt` → max - a `number`, `money`, `duration` or `lookup` field → sum - a `date` field → max - a `formula` field → sum (default) Cell value types (how to parse each cell): - text / number / boolean → as-is JSON. - date (`start`, `due` or a `date` field) → `yyyy-MM-dd` when it has no time, otherwise an ISO-8601 UTC datetime (`2026-06-20T09:00:00Z`). - money (a `money` field) → the numeric amount only (currency symbol and decimal count are dropped). - duration (a `duration` field) and time-log totals → an integer number of seconds. - entity (member / section / task ref) → `{oid, id, name}`; a user's `id` is a string, a task's / section's `id` is an integer; `name` is plain text (markdown stripped). Deleted-user assignees become a censored placeholder so their group stays distinct from the unassigned (`null`) group. - `null` → empty / not applicable (e.g. the `name` column on an aggregated row, or a column with no value for the group). Project-scoped Insights only. Other owner types return `400`. Formula-token limitation: the project's task collections — `project.tasks`, `project.activetasks`, `project.completedtasks` (and `project.subtasks`, which means `project.tasks`) — are not supported through this endpoint, in an Insight's `formula` field and in a project's `formula` field alike. Evaluating any of them would scan every task in the project, which is deliberately not exposed on the public API. Cells that reference them render as JSON `null`; the rest of the row is unaffected. Workarounds: - Reference the row's own task fields (e.g. `priority`, `due`, or a project's `number` field). - Use the row task's `subtasks` (or `activesubtasks` / `completedsubtasks`) to walk its children; these are supported. Rate-limit cost: `max(1, ceil(tasks / 250))` units, where `tasks` is the number of tasks loaded after the `?status=` filter — 1 for up to 250 tasks, 4 for 1,000. A narrower `?status=` costs less. See also Rate Limits.",
	},
	'insights.update': {
		riskLevel: 'write',
		description:
			'Updates an existing insight view and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'insights.updateById': {
		riskLevel: 'write',
		description:
			'Updates an existing insight view and returns the updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'insights.updateField': {
		riskLevel: 'write',
		description:
			'Updates the content of an existing custom field of the insight view. `type` is immutable — if supplied, it must match the existing type, or `400`. Keys that are omitted leave their current values intact, and so does each boolean option you omit or send as `null` (`hidden`, `locked`, `private`, …): they are merged one by one, not replaced as a set. An invalid body or a missing `name` query parameter returns `400`; a missing field, `404`. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition (the shape of an entry in the insight\'s `fields`) plus its `name`; with `?return=compact`, only `{"name": "…"}`. To rename a field, use `/insight/rename-field/id/{ownerType}/{ownerId}/{insightId}?name={fieldName}&new-name={newName}`; to reorder, use `/insight/move-field/id/{ownerType}/{ownerId}/{insightId}?name={fieldName}`. (The `/{oid}` URL form, e.g. `/insight/rename-field/{oid}?…`, is also accepted.).',
	},
	'insights.updateFieldById': {
		riskLevel: 'write',
		description:
			'Updates the content of an existing custom field of the insight view. `type` is immutable — if supplied, it must match the existing type, or `400`. Keys that are omitted leave their current values intact, and so does each boolean option you omit or send as `null` (`hidden`, `locked`, `private`, …): they are merged one by one, not replaced as a set. An invalid body or a missing `name` query parameter returns `400`; a missing field, `404`. Requires admin rights on the insight\'s owner (its project, organization, folder or smart folder) and an app with the *Manage profiles* permission; otherwise `403`. External-team members always get `403`. Returns the field\'s definition (the shape of an entry in the insight\'s `fields`) plus its `name`; with `?return=compact`, only `{"name": "…"}`. To rename a field, use `/insight/rename-field/id/{ownerType}/{ownerId}/{insightId}?name={fieldName}&new-name={newName}`; to reorder, use `/insight/move-field/id/{ownerType}/{ownerId}/{insightId}?name={fieldName}`. (The `/{oid}` URL form, e.g. `/insight/rename-field/{oid}?…`, is also accepted.).',
	},
	'notifications.send': {
		riskLevel: 'destructive',
		description:
			"Sends a notification to the authorizing user (default) or to a list of recipients — the authorizing user and/or their colleagues — specified via `recipients`. Eligible recipients are the authorizing user plus the colleagues this app can see — the same set returned by `GET /user/list`: when the user granted the app access to contacts, all colleagues are visible; otherwise only colleagues who also authorized this app. An entry that does not exist or is not visible is rejected with `404 Not Found`. The response is identical for every such case so the endpoint cannot be used to probe user existence or colleague relationships. The app needs the *Manage notifications* permission, granted when the user authorized it; otherwise `403`. Rate-limit cost: one unit per 10 recipients, rounded up (at least 1), counted from the resolved list — so `[\"*\"]` costs one unit per 10 users visible to the app. It is charged only once the recipients resolve, so a call rejected with `404` costs nothing. It is counted against the organization of the user's best plan (a trial doesn't count); a user in no organization has a bucket of their own, at the Free plan's limits. Returns `204 No Content`.",
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Returns the complete organization record for the given OID.',
	},
	'organizations.getById': {
		riskLevel: 'read',
		description: 'Returns the complete organization record for the given ID.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			'Returns organization records that the current user can authorize for this application, or already has authorized.',
	},
	'organizations.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing organization and returns the complete updated record. Omitted body fields are left unchanged. Who may change what: `name` and `description` need an admin of the organization, and an app with the *Manage profiles* permission. `followers`, `addFollowers` and `removeFollowers` need edit access to the organization itself (being a member of one of its projects isn\'t enough), and an app with the *Manage tasks* permission — even for only `"me"`: unlike a project, an organization can\'t be followed with read access. A body mixing them needs the rights of each; otherwise `403`.',
	},
	'organizations.updateById': {
		riskLevel: 'destructive',
		description:
			'Updates an existing organization and returns the complete updated record. Omitted body fields are left unchanged. Who may change what: `name` and `description` need an admin of the organization, and an app with the *Manage profiles* permission. `followers`, `addFollowers` and `removeFollowers` need edit access to the organization itself (being a member of one of its projects isn\'t enough), and an app with the *Manage tasks* permission — even for only `"me"`: unlike a project, an organization can\'t be followed with read access. A body mixing them needs the rights of each; otherwise `403`.',
	},
	'partners.get': {
		riskLevel: 'read',
		description: 'Returns the full external team record for the given OID.',
	},
	'partners.list': {
		riskLevel: 'read',
		description:
			'Returns all external teams in the specified project (by project OID).',
	},
	'partners.listById': {
		riskLevel: 'read',
		description:
			'Returns all external teams in the specified project (by project ID).',
	},
	'projects.addApprovalCategory': {
		riskLevel: 'write',
		description:
			'Adds an approval category to the project and returns it. A project always has the default category (`id` `""`); add more to give each its own claimers and approvers. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Example: `claimers` and `approvers` are lists of user OIDs; omit them or pass `null` for anyone, `[]` for the project\'s admins only. An `id` already in use in the project returns `409`; a plan without multiple approval categories, `402`.',
	},
	'projects.addApprovalCategoryById': {
		riskLevel: 'write',
		description:
			'Adds an approval category to the project and returns it. A project always has the default category (`id` `""`); add more to give each its own claimers and approvers. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Example: `claimers` and `approvers` are lists of user OIDs; omit them or pass `null` for anyone, `[]` for the project\'s admins only. An `id` already in use in the project returns `409`; a plan without multiple approval categories, `402`.',
	},
	'projects.addField': {
		riskLevel: 'write',
		description:
			"Adds a custom-field definition to the project and returns it as in `Project.fields`, plus its `name`. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. A project field's `type` is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file` (`lookup` is for insights only). A key that doesn't apply to the `type`, such as `options` on a `number` field, returns `400`. Example — a single-select field with three options; each option is an object, not a plain string: A name already in use returns `409`; a field over the plan's custom-field limit returns `402`.",
	},
	'projects.addFieldById': {
		riskLevel: 'write',
		description:
			"Adds a custom-field definition to the project and returns it as in `Project.fields`, plus its `name`. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. A project field's `type` is one of `text`, `number`, `money`, `date`, `duration`, `select`, `checkbox`, `user`, `task`, `hyperlink`, `email`, `formula` and `file` (`lookup` is for insights only). A key that doesn't apply to the `type`, such as `options` on a `number` field, returns `400`. Example — a single-select field with three options; each option is an object, not a plain string: A name already in use returns `409`; a field over the plan's custom-field limit returns `402`.",
	},
	'projects.exportCsv': {
		riskLevel: 'read',
		description:
			"Returns a CSV string containing the project, tasks, and related data. Columns are separated by `,`, or by `;` if the user's locale uses a decimal comma (e.g. `de`, `fr`). Available on the Professional plan and above; on a lower plan it returns `402` (`code` `469`). Guests, and the visitors of a public project, can't export it (`403`). Rate-limit cost: `5 + max(1, ceil(tasks / 100))` units, where `tasks` counts only the tasks matching `?status=`, not the project total — e.g. 6 for 100 tasks, 15 for 1,000. It applies only to an export that runs: one rejected with `402` for the plan costs 1 unit, like any call. See also Rate Limits.",
	},
	'projects.exportCsvById': {
		riskLevel: 'read',
		description:
			"Returns a CSV string containing the project, tasks, and related data. Columns are separated by `,`, or by `;` if the user's locale uses a decimal comma (e.g. `de`, `fr`). Available on the Professional plan and above; on a lower plan it returns `402` (`code` `469`). Guests, and the visitors of a public project, can't export it (`403`). Rate-limit cost: `5 + max(1, ceil(tasks / 100))` units, where `tasks` counts only the tasks matching `?status=`, not the project total — e.g. 6 for 100 tasks, 15 for 1,000. It applies only to an export that runs: one rejected with `402` for the plan costs 1 unit, like any call. See also Rate Limits.",
	},
	'projects.exportJson': {
		riskLevel: 'read',
		description:
			"Returns a JSON map containing the project, its tasks, and related data: users, tags, external teams, sublists, documents, chats, insights, dashboards and reminders. Available on the Professional plan and above; on a lower plan it returns `402` (`code` `469`). Guests, and the visitors of a public project, can't export it (`403`). Rate-limit cost: `5 + max(1, ceil(tasks / 100))` units, where `tasks` counts only the tasks matching `?status=`, not the project total — e.g. 6 for 100 tasks, 15 for 1,000. It applies only to an export that runs: one rejected with `402` for the plan costs 1 unit, like any call. See also Rate Limits.",
	},
	'projects.exportJsonById': {
		riskLevel: 'read',
		description:
			"Returns a JSON map containing the project, its tasks, and related data: users, tags, external teams, sublists, documents, chats, insights, dashboards and reminders. Available on the Professional plan and above; on a lower plan it returns `402` (`code` `469`). Guests, and the visitors of a public project, can't export it (`403`). Rate-limit cost: `5 + max(1, ceil(tasks / 100))` units, where `tasks` counts only the tasks matching `?status=`, not the project total — e.g. 6 for 100 tasks, 15 for 1,000. It applies only to an export that runs: one rejected with `402` for the plan costs 1 unit, like any call. See also Rate Limits.",
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			"Returns the complete project record for the given OID. Use `-` for the user's My Tasks (personal tasks, not in any project).",
	},
	'projects.getById': {
		riskLevel: 'read',
		description:
			"Returns the complete project record for the given ID. Use `-` for the user's My Tasks (personal tasks, not in any project).",
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Returns projects that the current user has authorized for this application. If the user authorized My Tasks (personal tasks, not in any project) too, it is in the list as well.',
	},
	'projects.listByOrganization': {
		riskLevel: 'read',
		description:
			'Returns projects in the specified organization (by OID) that the current user has authorized.',
	},
	'projects.listByOrganizationById': {
		riskLevel: 'read',
		description:
			'Returns projects in the specified organization (by ID) that the current user has authorized.',
	},
	'projects.moveField': {
		riskLevel: 'destructive',
		description:
			'Moves a custom field to just before the `before` field, or to the end if `before` is omitted, and returns it as in `Project.fields`, plus its `name`. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. A missing field, or a missing `before` field, returns `404`.',
	},
	'projects.moveFieldById': {
		riskLevel: 'destructive',
		description:
			'Moves a custom field to just before the `before` field, or to the end if `before` is omitted, and returns it as in `Project.fields`, plus its `name`. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. A missing field, or a missing `before` field, returns `404`.',
	},
	'projects.removeApprovalCategory': {
		riskLevel: 'destructive',
		description:
			"Removes the category. Any task whose approval references this category has its approval cleared. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Returns `204 No Content`, also when the category doesn't exist.",
	},
	'projects.removeApprovalCategoryById': {
		riskLevel: 'destructive',
		description:
			"Removes the category. Any task whose approval references this category has its approval cleared. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Returns `204 No Content`, also when the category doesn't exist.",
	},
	'projects.removeField': {
		riskLevel: 'destructive',
		description:
			"Removes the named custom field from the project, and its value from every task (for a `file` field, the files too). This can't be undone. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Returns `204 No Content`, also when the field doesn't exist.",
	},
	'projects.removeFieldById': {
		riskLevel: 'destructive',
		description:
			"Removes the named custom field from the project, and its value from every task (for a `file` field, the files too). This can't be undone. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Returns `204 No Content`, also when the field doesn't exist.",
	},
	'projects.renameField': {
		riskLevel: 'destructive',
		description:
			'Renames a custom field and returns it as in `Project.fields`, plus its `name` (the new name). The definition is kept, and task values move to the new name. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. A missing field returns `404`; a `new-name` already in use, `409`; an invalid `new-name`, `400` — it must be non-empty, without `}`, `"` or `\\`, and at most 1,280 characters.',
	},
	'projects.renameFieldById': {
		riskLevel: 'destructive',
		description:
			'Renames a custom field and returns it as in `Project.fields`, plus its `name` (the new name). The definition is kept, and task values move to the new name. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. A missing field returns `404`; a `new-name` already in use, `409`; an invalid `new-name`, `400` — it must be non-empty, without `}`, `"` or `\\`, and at most 1,280 characters.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing project and returns the complete updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body. Who may change what: `name`, `description`, `archived`, `public`, `start` and `due` need a project admin, and an app with the *Manage profiles* permission. Followers need edit access to the project (not as an external team member), and an app with the *Manage tasks* permission, except for following or unfollowing yourself. With read access only, `addFollowers` and `removeFollowers` may name only yourself: `"me"`, or `"app"` to add the app on your behalf. Adding or removing anyone else returns `403`, even along with yourself. `followers` replaces every follower, so it needs edit access even as `["me"]`. A body mixing them needs the rights of each; otherwise `403`.',
	},
	'projects.updateApprovalCategory': {
		riskLevel: 'destructive',
		description:
			"Partial update: any of `name`, `claimers`, or `approvers` may be supplied; omitted keys preserve their current values. At least one key must be present, or it returns `400`. `claimers` and `approvers` are lists of user OIDs; omit them or pass `null` for anyone, `[]` for the project's admins only. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Response body is the updated category, or an empty object if the category no longer exists (e.g. removed concurrently). A plan without approvals returns `402`.",
	},
	'projects.updateApprovalCategoryById': {
		riskLevel: 'destructive',
		description:
			"Partial update: any of `name`, `claimers`, or `approvers` may be supplied; omitted keys preserve their current values. At least one key must be present, or it returns `400`. `claimers` and `approvers` are lists of user OIDs; omit them or pass `null` for anyone, `[]` for the project's admins only. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Response body is the updated category, or an empty object if the category no longer exists (e.g. removed concurrently). A plan without approvals returns `402`.",
	},
	'projects.updateById': {
		riskLevel: 'destructive',
		description:
			'Updates an existing project and returns the complete updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body. Who may change what: `name`, `description`, `archived`, `public`, `start` and `due` need a project admin, and an app with the *Manage profiles* permission. Followers need edit access to the project (not as an external team member), and an app with the *Manage tasks* permission, except for following or unfollowing yourself. With read access only, `addFollowers` and `removeFollowers` may name only yourself: `"me"`, or `"app"` to add the app on your behalf. Adding or removing anyone else returns `403`, even along with yourself. `followers` replaces every follower, so it needs edit access even as `["me"]`. A body mixing them needs the rights of each; otherwise `403`.',
	},
	'projects.updateField': {
		riskLevel: 'destructive',
		description:
			'Updates the named custom field\'s definition and returns it as in `Project.fields`, plus its `name`. `type` is immutable: if supplied, it must match the current type. Omitted keys, flags such as `hidden` and `locked` included, keep their current values. A key that doesn\'t apply to the field\'s type returns `400`. `options` and `conditionFormat` replace the whole list, and `[]` removes every entry. To rename a `select` option, give its current name in `from`; tasks set to it get the new name. Example — rename `High` to `Critical` and keep `Low`: Without `from`, nothing is treated as a rename: a current option that no entry names, in `name` or `from`, is removed, and tasks set to it lose that value. An entry without `color` keeps the current color of the option it matches; a new option gets one assigned. A `from` that names no current option, two entries matching the same option (by `name` or `from`), a duplicate `name`, or a `name` over 1,280 characters returns `400`. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Example — hide the field and lock its values: `{"hidden": true, "locked": true}`. To rename a field, use `PUT /project/rename-field/id/{projectId}?name={fieldName}&new-name={newName}`; to reorder, `PUT /project/move-field/id/{projectId}?name={fieldName}`. A missing field returns `404`.',
	},
	'projects.updateFieldById': {
		riskLevel: 'destructive',
		description:
			'Updates the named custom field\'s definition and returns it as in `Project.fields`, plus its `name`. `type` is immutable: if supplied, it must match the current type. Omitted keys, flags such as `hidden` and `locked` included, keep their current values. A key that doesn\'t apply to the field\'s type returns `400`. `options` and `conditionFormat` replace the whole list, and `[]` removes every entry. To rename a `select` option, give its current name in `from`; tasks set to it get the new name. Example — rename `High` to `Critical` and keep `Low`: Without `from`, nothing is treated as a rename: a current option that no entry names, in `name` or `from`, is removed, and tasks set to it lose that value. An entry without `color` keeps the current color of the option it matches; a new option gets one assigned. A `from` that names no current option, two entries matching the same option (by `name` or `from`), a duplicate `name`, or a `name` over 1,280 characters returns `400`. Requires a user who is an admin of the project, and an app authorized with the *Manage profiles* permission; otherwise `403`. Example — hide the field and lock its values: `{"hidden": true, "locked": true}`. To rename a field, use `PUT /project/rename-field/id/{projectId}?name={fieldName}&new-name={newName}`; to reorder, `PUT /project/move-field/id/{projectId}?name={fieldName}`. A missing field returns `404`.',
	},
	'rateLimits.get': {
		riskLevel: 'read',
		description:
			"Returns the current per-hour and per-minute API usage for the organization with the given OID. `plan` and the limits are those enforced. A trial doesn't change them: during one, they stay those of the plan before the trial. For organizations in a paid master group, counters are shared across all organizations in the group. This call is free: it never counts against the rate limit, so you can make it even while throttled.",
	},
	'rateLimits.getById': {
		riskLevel: 'read',
		description:
			"Returns the current per-hour and per-minute API usage for the organization with the given ID. `plan` and the limits are those enforced. A trial doesn't change them: during one, they stay those of the plan before the trial. For organizations in a paid master group, counters are shared across all organizations in the group. This call is free: it never counts against the rate limit, so you can make it even while throttled.",
	},
	'reminders.create': {
		riskLevel: 'write',
		description:
			'Creates a reminder on the given task, or under the given project, organization, folder or smart folder. What a reminder on a task fires from depends on the task: one with a start or due date supplies the time — its due date, or its start date if it has no due date — so send `leads` alone. Sending `when` or `recurrence` then is rejected with `400`, since they would be ignored. On a task with neither date, `when` is required. Without a task, `when` is required: the reminder has no other time to fire from. A guest can\'t create one: a reminder takes write access, which a guest lacks, so `403`. Examples: - `POST /reminder/task/{taskOid}` with `{"leads": [{"days": 1, "at": "09:00"}]}` — on a task with a due date, notifies you at 9:00 the day before it is due. - `POST /reminder/project/-` with `{"when": "2027-01-15T09:00:00.000Z", "name": "Pay the bill"}` — notifies you at that time, as a personal reminder.',
	},
	'reminders.createById': {
		riskLevel: 'write',
		description:
			'Creates a reminder under the given project, organization, folder or smart folder (by ID). Without a task, `when` is required: the reminder has no other time to fire from. > For a reminder on a task, use `POST /reminder/id/task/{projectId}/{taskId}` — a task ID is unique only within its project, so it needs both. A guest can\'t create one: a reminder takes write access, which a guest lacks, so `403`. Example: `POST /reminder/id/project/my_project` with `{"when": "2027-01-15T09:00:00.000Z", "name": "Pay the bill"}` — notifies you at that time.',
	},
	'reminders.createForTaskById': {
		riskLevel: 'write',
		description:
			'Creates a reminder on the given task. The reminder belongs to that task\'s project. What a reminder on a task fires from depends on the task: one with a start or due date supplies the time — its due date, or its start date if it has no due date — so send `leads` alone. Sending `when` or `recurrence` then is rejected with `400`, since they would be ignored. On a task with neither date, `when` is required. A guest can\'t create one: a reminder takes write access, which a guest lacks, so `403`. Example: `POST /reminder/id/task/my_project/42` with `{"leads": [{"days": 1, "at": "09:00"}]}` — on a task with a due date, notifies you at 9:00 the day before it is due.',
	},
	'reminders.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the reminder with the given OID. Unlike a task or a sublist, a reminder is not moved to the trash and cannot be restored. > Note: Returns `204 No Content` regardless of whether the reminder exists.',
	},
	'reminders.get': {
		riskLevel: 'read',
		description:
			'Returns the reminder with the given OID. > A reminder has no ID of its own, so this is the only way to fetch one; the `/id/` forms address its owner, not the reminder.',
	},
	'reminders.listByOwner': {
		riskLevel: 'read',
		description:
			"Returns the reminders the caller can see under the given owner. A project's list includes the reminders on its tasks, not only the task-less ones; narrow it with `timing` and `status`. Reminders on a task that is in the trash are left out, since there is nothing to act on while it is there; they come back if the task is restored, and stay reachable by OID meanwhile. For a single task's, use `ownerType` `task`. A guest sees only the reminders naming them. A visitor of a public project who is not a member sees none, as in the project view.",
	},
	'reminders.listByOwnerById': {
		riskLevel: 'read',
		description:
			"Returns the reminders the caller can see under the given owner (by ID). A project's list includes the reminders on its tasks, not only the task-less ones; narrow it with `timing` and `status`. Reminders on a task that is in the trash are left out, since there is nothing to act on while it is there; they come back if the task is restored, and stay reachable by OID meanwhile. > For a single task's reminders, use `GET /reminder/list/id/task/{projectId}/{taskId}`. A guest sees only the reminders naming them. A visitor of a public project who is not a member sees none, as in the project view.",
	},
	'reminders.listByTaskById': {
		riskLevel: 'read',
		description:
			'Returns the reminders the caller can see on the given task. A guest sees only the reminders naming them. A visitor of a public project who is not a member sees none, as in the project view.',
	},
	'reminders.update': {
		riskLevel: 'write',
		description:
			'Updates the reminder with the given OID. Only `when`, `recurrence`, `leads` and `name` can be changed. What the reminder belongs to, the task it is attached to, its `members` and its `partner` are all fixed when it is created — recreate the reminder to change any of them.',
	},
	'statuses.create': {
		riskLevel: 'write',
		description:
			'Creates a new task status in the specified project and returns it. A `value` already in use in the project returns `409`. A `name` already in use, ignoring case, gets a numbered suffix, e.g. `Doing (1)`. Requires a user who can manage the project\'s statuses, and an app with the *Manage statuses* permission; otherwise `403`. An external team\'s members can\'t. Example: `{"name": "Review", "value": 70, "color": "35"}`. A status over the plan\'s status limit returns `402`.',
	},
	'statuses.createById': {
		riskLevel: 'write',
		description:
			'Creates a new task status in the specified project and returns it. A `value` already in use in the project returns `409`. A `name` already in use, ignoring case, gets a numbered suffix, e.g. `Doing (1)`. Requires a user who can manage the project\'s statuses, and an app with the *Manage statuses* permission; otherwise `403`. An external team\'s members can\'t. Example: `{"name": "Review", "value": 70, "color": "35"}`. A status over the plan\'s status limit returns `402`.',
	},
	'statuses.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes the specified status; its tasks move to the next lower status. `0` (the initial status) and `100` (completed) can't be deleted (`403`). Requires a user who can manage the project's statuses, and an app with the *Manage statuses* permission; otherwise `403`. An external team's members can't. Returns `204 No Content`, also when the status doesn't exist.",
	},
	'statuses.deleteById': {
		riskLevel: 'destructive',
		description:
			"Deletes the specified status; its tasks move to the next lower status. `0` (the initial status) and `100` (completed) can't be deleted (`403`). Requires a user who can manage the project's statuses, and an app with the *Manage statuses* permission; otherwise `403`. An external team's members can't. Returns `204 No Content`, also when the status doesn't exist.",
	},
	'statuses.get': {
		riskLevel: 'read',
		description:
			'Returns the status record matching the given value in the specified project.',
	},
	'statuses.getById': {
		riskLevel: 'read',
		description:
			'Returns the status record matching the given value in the specified project.',
	},
	'statuses.list': {
		riskLevel: 'read',
		description: 'Returns all status records in the specified project.',
	},
	'statuses.listById': {
		riskLevel: 'read',
		description: 'Returns all status records in the specified project.',
	},
	'statuses.update': {
		riskLevel: 'write',
		description:
			"Updates an existing status and returns the complete updated record. Omitted body fields are left unchanged. A `name` already in use, ignoring case, gets a numbered suffix, e.g. `Doing (1)`. The value of `0` (the initial status) and `100` (completed) can't change (`403`); changing `value` to one already in use returns `409`. With `?return=compact`, the response holds the value after the update. Requires a user who can manage the project's statuses, and an app with the *Manage statuses* permission; otherwise `403`. An external team's members can't.",
	},
	'statuses.updateById': {
		riskLevel: 'write',
		description:
			"Updates an existing status and returns the complete updated record. Omitted body fields are left unchanged. A `name` already in use, ignoring case, gets a numbered suffix, e.g. `Doing (1)`. The value of `0` (the initial status) and `100` (completed) can't change (`403`); changing `value` to one already in use returns `409`. With `?return=compact`, the response holds the value after the update. Requires a user who can manage the project's statuses, and an app with the *Manage statuses* permission; otherwise `403`. An external team's members can't.",
	},
	'storage.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes the value stored under `name`. > Note: Returns `204 No Content` regardless of whether the value exists. Stored data belongs to the authorization — the user's grant to the app, behind its refresh token — not to the access token: a refreshed or new access token of the same authorization sees the same data. It is deleted when the authorization is revoked or expires, or when the user is deleted. Limits: - Keys per authorization, by the user's best plan (a trial doesn't count): Free 15, Professional 100, Premium 250, Enterprise 1,000. A `PUT` adding a key beyond that returns `402` (`code` `469`); delete keys or upgrade. - A value is at most 4 KiB as JSON; a larger one returns `413`. - Each call costs 1 rate-limit unit, counted against the organization of that best plan; a user in no organization has a bucket of their own, at the Free plan's limits. Over the limit, `429` with `Retry-After`.",
	},
	'storage.get': {
		riskLevel: 'read',
		description:
			'Returns the value stored under `name`. Credentials and signed links are masked. The value can be any JSON value, such as an object, array, string or number. `404` if there is none. Example: after `PUT /storage/latest` with the body `{"project": "my_project"}`, `GET /storage/latest` returns `{"project": "my_project"}`. Stored data belongs to the authorization — the user\'s grant to the app, behind its refresh token — not to the access token: a refreshed or new access token of the same authorization sees the same data. It is deleted when the authorization is revoked or expires, or when the user is deleted. Limits: - Keys per authorization, by the user\'s best plan (a trial doesn\'t count): Free 15, Professional 100, Premium 250, Enterprise 1,000. A `PUT` adding a key beyond that returns `402` (`code` `469`); delete keys or upgrade. - A value is at most 4 KiB as JSON; a larger one returns `413`. - Each call costs 1 rate-limit unit, counted against the organization of that best plan; a user in no organization has a bucket of their own, at the Free plan\'s limits. Over the limit, `429` with `Retry-After`.',
	},
	'storage.list': {
		riskLevel: 'read',
		description:
			'Returns the stored entries of the current authorization. The response is one JSON object mapping each key to its value, as it was stored — at most 20 entries, by key ascending, and `{}` if none. There is no paging: with more than 20 keys, narrow the listing with `GET /storage/list/{prefix}`. Example: `{"latest": {"project": "my_project"}, "theme": "dark"}`. Stored data belongs to the authorization — the user\'s grant to the app, behind its refresh token — not to the access token: a refreshed or new access token of the same authorization sees the same data. It is deleted when the authorization is revoked or expires, or when the user is deleted. Limits: - Keys per authorization, by the user\'s best plan (a trial doesn\'t count): Free 15, Professional 100, Premium 250, Enterprise 1,000. A `PUT` adding a key beyond that returns `402` (`code` `469`); delete keys or upgrade. - A value is at most 4 KiB as JSON; a larger one returns `413`. - Each call costs 1 rate-limit unit, counted against the organization of that best plan; a user in no organization has a bucket of their own, at the Free plan\'s limits. Over the limit, `429` with `Retry-After`.',
	},
	'storage.listByPrefix': {
		riskLevel: 'read',
		description:
			'Returns the stored entries whose keys start with `prefix`. The prefix is matched literally: `%` and `_` are not wildcards. Use it to group values under a common key prefix. The response is one JSON object mapping each key to its value, as it was stored — at most 20 entries, by key ascending, and `{}` if none. There is no paging: with more than 20 keys, narrow the listing with `GET /storage/list/{prefix}`. Example: `{"latest": {"project": "my_project"}, "theme": "dark"}`. Stored data belongs to the authorization — the user\'s grant to the app, behind its refresh token — not to the access token: a refreshed or new access token of the same authorization sees the same data. It is deleted when the authorization is revoked or expires, or when the user is deleted. Limits: - Keys per authorization, by the user\'s best plan (a trial doesn\'t count): Free 15, Professional 100, Premium 250, Enterprise 1,000. A `PUT` adding a key beyond that returns `402` (`code` `469`); delete keys or upgrade. - A value is at most 4 KiB as JSON; a larger one returns `413`. - Each call costs 1 rate-limit unit, counted against the organization of that best plan; a user in no organization has a bucket of their own, at the Free plan\'s limits. Over the limit, `429` with `Retry-After`.',
	},
	'storage.update': {
		riskLevel: 'destructive',
		description:
			'Stores the request body under `name`, replacing any value already there. The body is the value itself: any JSON value, such as an object, array, string or number. A body of `null`, or an empty one, deletes the key instead. Returns `204 No Content`. Example: after `PUT /storage/latest` with the body `{"project": "my_project"}`, `GET /storage/latest` returns `{"project": "my_project"}`. Stored data belongs to the authorization — the user\'s grant to the app, behind its refresh token — not to the access token: a refreshed or new access token of the same authorization sees the same data. It is deleted when the authorization is revoked or expires, or when the user is deleted. Limits: - Keys per authorization, by the user\'s best plan (a trial doesn\'t count): Free 15, Professional 100, Premium 250, Enterprise 1,000. A `PUT` adding a key beyond that returns `402` (`code` `469`); delete keys or upgrade. - A value is at most 4 KiB as JSON; a larger one returns `413`. - Each call costs 1 rate-limit unit, counted against the organization of that best plan; a user in no organization has a bucket of their own, at the Free plan\'s limits. Over the limit, `429` with `Retry-After`.',
	},
	'sublists.create': {
		riskLevel: 'write',
		description:
			'Creates a sublist under the given owner — a `project`, `organization`, `folder`, or `smart-folder` — and returns it. Example — `POST /sublist/id/project/my_project`: `includes` adds those tasks with all their subtasks. To start with every task instead, pass `"all": true`, then leave tasks out by updating the sublist with `changes`. Returns `402` if the plan\'s sublist limit is reached.',
	},
	'sublists.createById': {
		riskLevel: 'write',
		description:
			'Creates a sublist under the given owner — a `project`, `organization`, `folder`, or `smart-folder` — and returns it. Example — `POST /sublist/id/project/my_project`: `includes` adds those tasks with all their subtasks. To start with every task instead, pass `"all": true`, then leave tasks out by updating the sublist with `changes`. Returns `402` if the plan\'s sublist limit is reached.',
	},
	'sublists.delete': {
		riskLevel: 'destructive',
		description:
			'Removes the sublist. Restore it with `PUT /sublist/undo-remove/id/{ownerType}/{ownerId}/{sublistId}` (or `/sublist/undo-remove/{oid}`). Returns `204 No Content`, also when the sublist does not exist.',
	},
	'sublists.deleteById': {
		riskLevel: 'destructive',
		description:
			'Removes the sublist. Restore it with `PUT /sublist/undo-remove/id/{ownerType}/{ownerId}/{sublistId}` (or `/sublist/undo-remove/{oid}`). Returns `204 No Content`, also when the sublist does not exist.',
	},
	'sublists.get': {
		riskLevel: 'read',
		description:
			"Returns the sublist record. To list its tasks, call `GET /task/search/id/{projectId}?sublist={sublistId}` (`sublist` also takes the OID). It works for a project's sublist only, returns 30 tasks unless you pass `limit`, and gives no `cursor`.",
	},
	'sublists.getById': {
		riskLevel: 'read',
		description:
			"Returns the sublist record. To list its tasks, call `GET /task/search/id/{projectId}?sublist={sublistId}` (`sublist` also takes the OID). It works for a project's sublist only, returns 30 tasks unless you pass `limit`, and gives no `cursor`.",
	},
	'sublists.list': {
		riskLevel: 'read',
		description:
			"Returns the owner's sublists that the caller can see; one shown to selected members only is left out for the others. Archived sublists are included (they carry `archivedAt`); removed ones are not.",
	},
	'sublists.listById': {
		riskLevel: 'read',
		description:
			"Returns the owner's sublists that the caller can see; one shown to selected members only is left out for the others. Archived sublists are included (they carry `archivedAt`); removed ones are not.",
	},
	'sublists.restore': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed sublist. Idempotent: if the sublist is not currently removed, this is a no-op and returns the current sublist record. Subject to the sublist-per-owner quota: may return `402 Payment Required` if the plan's sublist limit is already reached.",
	},
	'sublists.restoreById': {
		riskLevel: 'write',
		description:
			"Restores a previously-removed sublist. Idempotent: if the sublist is not currently removed, this is a no-op and returns the current sublist record. Subject to the sublist-per-owner quota: may return `402 Payment Required` if the plan's sublist limit is already reached.",
	},
	'sublists.update': {
		riskLevel: 'write',
		description:
			'Updates an existing sublist and returns the complete updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'sublists.updateById': {
		riskLevel: 'write',
		description:
			'Updates an existing sublist and returns the complete updated record. To archive or unarchive, set `archived: true` or `archived: false` in the body.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			"Creates a new tag in the specified project and returns it. With `global: true`, the tag belongs to the project's organization and is available in all its projects; My Tasks (`-`) can't have one (`403`). Requires a user who can manage the project's tags, and an app with the *Manage tags* permission; otherwise `403`. Creating a global tag, or making a tag global, also takes the right to manage the organization's tags; updating or deleting a global tag takes only that right.",
	},
	'tags.createById': {
		riskLevel: 'write',
		description:
			"Creates a new tag in the specified project and returns it. With `global: true`, the tag belongs to the project's organization and is available in all its projects; My Tasks (`-`) can't have one (`403`). Requires a user who can manage the project's tags, and an app with the *Manage tags* permission; otherwise `403`. Creating a global tag, or making a tag global, also takes the right to manage the organization's tags; updating or deleting a global tag takes only that right.",
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes the tag with the given OID. Requires a user who can manage the project's tags, and an app with the *Manage tags* permission; otherwise `403`. Creating a global tag, or making a tag global, also takes the right to manage the organization's tags; updating or deleting a global tag takes only that right. Returns `204 No Content`, also when the tag doesn't exist.",
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Returns the complete tag record for the given OID.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Returns the tags of the specified project, and the global tags of its organization.',
	},
	'tags.listById': {
		riskLevel: 'read',
		description:
			'Returns the tags of the specified project, and the global tags of its organization.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			"Updates an existing tag and returns the complete updated record. Omitted body fields are left unchanged. Requires a user who can manage the project's tags, and an app with the *Manage tags* permission; otherwise `403`. Creating a global tag, or making a tag global, also takes the right to manage the organization's tags; updating or deleting a global tag takes only that right.",
	},
	'tasks.addTimelog': {
		riskLevel: 'destructive',
		description:
			"Adds a time log to the task. The new log is credited to the authenticated caller unless `user` is supplied in the body. Identity of a log is the triple `(user, start, end)`. Sub-second precision in `start` / `end` is truncated to whole seconds. On success returns the task's full timelogs array. If the project hides time logs from guests (its default), a guest member or a non-member gets an empty array, as `timelogs` is omitted from the task records they get. Example: See also the by-ID form `POST /task/add-timelog/id/{projectId}/{taskId}`.",
	},
	'tasks.addTimelogById': {
		riskLevel: 'destructive',
		description:
			"Adds a time log to the task. The new log is credited to the authenticated caller unless `user` is supplied in the body. Identity of a log is the triple `(user, start, end)`. Sub-second precision in `start` / `end` is truncated to whole seconds. On success returns the task's full timelogs array. If the project hides time logs from guests (its default), a guest member or a non-member gets an empty array, as `timelogs` is omitted from the task records they get. Example:.",
	},
	'tasks.approve': {
		riskLevel: 'destructive',
		description:
			'Sets the task\'s approval, or transitions it from its current state. The `?state=` query parameter selects the transition: - `request` — request approval, or roll forward from `approved` / `rejected` / `changes` back to `awaiting`. - `approve` / `reject` / `change` — approver\'s decision. The caller must be a claimer (for `request`) or an approver (for `approve` / `reject` / `change`) of the category. The original requester is preserved across `approve` / `reject` / `change` transitions. Request body (optional). Supply a JSON object with a `description` field to post a companion comment on the task as a side effect of the approval call. Same shape as `POST /comment`: `{"description": "", "pinned": false, "asUser": false}`. `description` is required when the body is supplied; `pinned` and `asUser` are optional. The stored comment is a header, a blank line, then the supplied `description`. The header is a plain `: ` line: the category\'s name, left out for the default category, then the status in the authorizing user\'s language (`Awaiting approval`, `Approved`, `Rejected` or `Request changes` in English). Don\'t parse it: its wording depends on the language. For example, `{"description": "Please tweak the wording."}` on a `state=change` call for the category `legal`, named `Legal Review`, stores `Legal Review: Request changes\\n\\nPlease tweak the wording.` Don\'t include the header in `description` yourself. Without a body, `approve` / `reject` / `change` still log a comment holding only the header, as the apps do; `request` logs nothing. The created comment is not included in the response — call `GET /comment/list/{taskOid}` afterward to fetch it. To cancel an approval, use `DELETE /task/revoke-approval/id/{projectId}/{taskId}` (or `DELETE /task/revoke-approval/{oid}`) — not this endpoint. Returns `400 Bad Request` if `?state=` is missing or unknown, or the body has unknown fields, an empty `description`, or a non-object shape; `403 Forbidden` if the caller isn\'t a claimer / approver; `404 Not Found` if the task or `?category=` doesn\'t exist. Examples:.',
	},
	'tasks.approveById': {
		riskLevel: 'destructive',
		description:
			'Sets the task\'s approval, or transitions it from its current state. The `?state=` query parameter selects the transition: - `request` — request approval, or roll forward from `approved` / `rejected` / `changes` back to `awaiting`. - `approve` / `reject` / `change` — approver\'s decision. The caller must be a claimer (for `request`) or an approver (for `approve` / `reject` / `change`) of the category. The original requester is preserved across `approve` / `reject` / `change` transitions. Request body (optional). Supply a JSON object with a `description` field to post a companion comment on the task as a side effect of the approval call. Same shape as `POST /comment`: `{"description": "", "pinned": false, "asUser": false}`. `description` is required when the body is supplied; `pinned` and `asUser` are optional. The stored comment is a header, a blank line, then the supplied `description`. The header is a plain `: ` line: the category\'s name, left out for the default category, then the status in the authorizing user\'s language (`Awaiting approval`, `Approved`, `Rejected` or `Request changes` in English). Don\'t parse it: its wording depends on the language. For example, `{"description": "Please tweak the wording."}` on a `state=change` call for the category `legal`, named `Legal Review`, stores `Legal Review: Request changes\\n\\nPlease tweak the wording.` Don\'t include the header in `description` yourself. Without a body, `approve` / `reject` / `change` still log a comment holding only the header, as the apps do; `request` logs nothing. The created comment is not included in the response — call `GET /comment/list/{taskOid}` afterward to fetch it. To cancel an approval, use `DELETE /task/revoke-approval/id/{projectId}/{taskId}` (or `DELETE /task/revoke-approval/{oid}`) — not this endpoint. Returns `400 Bad Request` if `?state=` is missing or unknown, or the body has unknown fields, an empty `description`, or a non-object shape; `403 Forbidden` if the caller isn\'t a claimer / approver; `404 Not Found` if the task or `?category=` doesn\'t exist. Examples:.',
	},
	'tasks.approveMany': {
		riskLevel: 'destructive',
		description:
			"Applies a single approval transition (`request` / `approve` / `reject` / `change`) to all tasks in the batch. Body is a top-level JSON array of task references (OID string, integer ID, or `\"#\"` string; mixed forms allowed). Up to 300 items per call; see Batch size below. Response: one slot per item, in order — the task's full record (with its `approval`), or `{oid, id}` with `?return=compact`. Permissions — same per-task role checks as the single-task `POST /task/approve/...`: the caller must be a claimer (for `request`) or an approver (for the others) of the category. Comments — like the single-task endpoint, `approve` / `reject` / `change` log a comment on each task holding only a header; `request` logs nothing. There is no body field for comment text. The header is a plain `: ` line: the category's name, left out for the default category, then the status in the authorizing user's language (`Awaiting approval`, `Approved`, `Rejected` or `Request changes` in English). Don't parse it: its wording depends on the language. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. A per-item permission failure is such an error. Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. Example:.",
	},
	'tasks.approveManyById': {
		riskLevel: 'destructive',
		description:
			"Applies a single approval transition (`request` / `approve` / `reject` / `change`) to all tasks in the batch. Body is a top-level JSON array of task references (OID string, integer ID, or `\"#\"` string; mixed forms allowed). Up to 300 items per call; see Batch size below. Response: one slot per item, in order — the task's full record (with its `approval`), or `{oid, id}` with `?return=compact`. Permissions — same per-task role checks as the single-task `POST /task/approve/...`: the caller must be a claimer (for `request`) or an approver (for the others) of the category. Comments — like the single-task endpoint, `approve` / `reject` / `change` log a comment on each task holding only a header; `request` logs nothing. There is no body field for comment text. The header is a plain `: ` line: the category's name, left out for the default category, then the status in the authorizing user's language (`Awaiting approval`, `Approved`, `Rejected` or `Request changes` in English). Don't parse it: its wording depends on the language. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. A per-item permission failure is such an error. Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. Example:.",
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			"Adds a new task to a project, under another task, or before or after another task. Nested `tasks` create subtasks in the same call. Use `customFields` for named Quire custom fields. Each one costs 1 rate-limit unit, like a separate call, and a call creates at most 300 tasks, nested ones included, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). Over the plan's cap is rejected with `402` (`code` `469`), over 300 with `400`; split it.",
	},
	'tasks.createById': {
		riskLevel: 'destructive',
		description:
			"Adds a new root task to a project. Minimal request body only needs `name`. A fuller example: > Use `customFields` for custom-field values such as Priority and Owners. See `CreateTaskBody.yourField` for the rules on each custom-field type. Tags must exist already, as tags of the project or global tags of its organization; an unknown tag is rejected with `400`, not created. Nested `tasks` create subtasks in the same call. Use `customFields` for named Quire custom fields. Each one costs 1 rate-limit unit, like a separate call, and a call creates at most 300 tasks, nested ones included, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). Over the plan's cap is rejected with `402` (`code` `469`), over 300 with `400`; split it.",
	},
	'tasks.createMany': {
		riskLevel: 'destructive',
		description:
			"Creates up to 300 tasks anchored at the entity identified by `oid` — a project OID creates root tasks, a task OID creates subtasks (or siblings, depending on `?position=`). Examples: `POST /task/bulk-add/0Mg3VQ8kWeiVbLH1PrjzUc89?return=compact` adds root tasks to that project; `POST /task/bulk-add/iuRRiKoyrxdBFhFTTo?position=after&return=compact` adds them right after that task, in submitted order. Body is a top-level JSON array of `CreateTaskBody` items (no envelope) — same shape as single-task `POST /task/...`. Items can include nested `tasks` to create subtrees in the same call; only the root of each item is echoed in the response (use `GET /task/list/id/{projectId}/{rootId}` to enumerate the created subtree). Example request body: Example response (full mode, abbreviated): With `?return=compact`, each element is just `{oid, id}`. Submitted order is preserved, whatever `?position=`: given `[A, B, C]`, the tasks end up as `A, B, C` from top to bottom. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Example error: Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Caveat — returned identifiers are not stable: the `oid` and `id` values in a dry-run response are discarded along with everything else. A follow-up real call allocates fresh identifiers, so don't persist or reference dry-run OIDs / IDs across calls. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. Nested `tasks` count as items too, for both the cost and the batch size.",
	},
	'tasks.createManyById': {
		riskLevel: 'destructive',
		description:
			"Creates up to 300 root tasks in one transaction. Example: `POST /task/bulk-add/id/my_project?return=compact` Body is a top-level JSON array of `CreateTaskBody` items (no envelope) — same shape as single-task `POST /task/...`. Items can include nested `tasks` to create subtrees in the same call; only the root of each item is echoed in the response (use `GET /task/list/id/{projectId}/{rootId}` to enumerate the created subtree). Example request body: Example response (full mode, abbreviated): With `?return=compact`, each element is just `{oid, id}`. Submitted order is preserved, whatever `?position=`: given `[A, B, C]`, the tasks end up as `A, B, C` from top to bottom. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Example error: Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Caveat — returned identifiers are not stable: the `oid` and `id` values in a dry-run response are discarded along with everything else. A follow-up real call allocates fresh identifiers, so don't persist or reference dry-run OIDs / IDs across calls. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. Nested `tasks` count as items too, for both the cost and the batch size.",
	},
	'tasks.createManySubtasksById': {
		riskLevel: 'destructive',
		description:
			"Creates up to 300 tasks anchored at the task identified by `projectId` + `taskId`. The optional `?position=` query parameter mirrors single-task `POST /task/...` semantics: - `parent` (default): children of the anchor task. - `before`: siblings immediately before the anchor. - `after`: siblings immediately after the anchor. Example: `POST /task/bulk-add/id/my_project/42?position=after&return=compact` Request body: Response (compact mode): All three become siblings of task `42`, in submitted order, immediately after task `42`. Body is a top-level JSON array of `CreateTaskBody` items (no envelope) — same shape as single-task `POST /task/...`. Items can include nested `tasks` to create subtrees in the same call; only the root of each item is echoed in the response (use `GET /task/list/id/{projectId}/{rootId}` to enumerate the created subtree). Example request body: Example response (full mode, abbreviated): With `?return=compact`, each element is just `{oid, id}`. Submitted order is preserved, whatever `?position=`: given `[A, B, C]`, the tasks end up as `A, B, C` from top to bottom. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Example error: Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Caveat — returned identifiers are not stable: the `oid` and `id` values in a dry-run response are discarded along with everything else. A follow-up real call allocates fresh identifiers, so don't persist or reference dry-run OIDs / IDs across calls. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. Nested `tasks` count as items too, for both the cost and the batch size.",
	},
	'tasks.createSubtaskById': {
		riskLevel: 'destructive',
		description:
			"Adds a new task under another task, or before or after another task. See `POST /task/id/{projectId}` for a full request-body example — the body shape is identical. Nested `tasks` create subtasks in the same call. Use `customFields` for named Quire custom fields. Each one costs 1 rate-limit unit, like a separate call, and a call creates at most 300 tasks, nested ones included, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). Over the plan's cap is rejected with `402` (`code` `469`), over 300 with `400`; split it.",
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing task and all of its subtasks. Restore them with `PUT /task/undo-remove/id/{projectId}/{taskId}` (or `PUT /task/undo-remove/{oid}`). > Note: Returns `204 No Content` regardless of whether the task exists.',
	},
	'tasks.deleteById': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing task and all of its subtasks. Restore them with `PUT /task/undo-remove/id/{projectId}/{taskId}` (or `PUT /task/undo-remove/{oid}`). > Note: Returns `204 No Content` regardless of whether the task exists.',
	},
	'tasks.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Example: `DELETE /task/bulk-remove/0Mg3VQ8kWeiVbLH1PrjzUc89` Removes up to 300 tasks, with their subtasks, in one transaction. Restore any of them with `PUT /task/undo-remove/...`. Body is a top-level JSON array of task references — each element is one of: - a task OID (string), - an integer task ID, or - a `\"#\"` string (the ID-with-hash form). Mixed forms in the same batch are allowed. Request body (mixed forms — all three reference shapes in one batch): Response — always `{oid}` per item, whatever `?return=` (slot 1 didn't resolve — already removed — so it's `null`): Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. If the project itself doesn't exist, it returns `204 No Content` with no body, like deleting a task. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it.",
	},
	'tasks.deleteManyById': {
		riskLevel: 'destructive',
		description:
			"Example: `DELETE /task/bulk-remove/id/my_project` Removes up to 300 tasks, with their subtasks, in one transaction. Restore any of them with `PUT /task/undo-remove/...`. Body is a top-level JSON array of task references — each element is one of: - a task OID (string), - an integer task ID, or - a `\"#\"` string (the ID-with-hash form). Mixed forms in the same batch are allowed. Request body (mixed forms — all three reference shapes in one batch): Response — always `{oid}` per item, whatever `?return=` (slot 1 didn't resolve — already removed — so it's `null`): Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. If the project itself doesn't exist, it returns `204 No Content` with no body, like deleting a task. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it.",
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Returns the full task record.',
	},
	'tasks.getById': {
		riskLevel: 'read',
		description: 'Returns the full task record.',
	},
	'tasks.listByParent': {
		riskLevel: 'read',
		description:
			'Returns all root tasks of a project or all direct subtasks of a task by OID. If the OID is a project, root tasks are returned. If it is a task, its direct subtasks are returned. One level is returned by default. When the OID is a task, `?depth=N` / `?depth=full` walks the subtree in a single call — each task in the response then carries a nested `tasks` field with its walked children, recursively. `?depth>1` is not available when the OID is a project (there is no parent task to walk from); use the flat list per level instead. When to use which: - Default (no `?depth`): you only need the immediate children. - `?depth=2` or `3`: small subtree where you know the shape. - `?depth=full`: full subtree snapshot — pair with `?return=compact` for navigation/lookup workloads to keep the payload (and LLM-token cost) small. Per-tier total-nodes cap when `?depth>1`: Free → rejected (`402`), Pro → 500, Premium → 2,000, Enterprise → unlimited (bounded only by the global response-size ceiling). When the cap fires mid-walk, the partial subtree is returned and the last emitted sibling at the cropped level carries `"cropped": true`. Recovery: list that sibling\'s parent again without `?depth` to fetch the rest of that level — flat single-level lists have no cap. Tree shape signals for the agent: - Node has a `tasks` array → its children were walked. Empty array means a true leaf. - Node has no `tasks` field → its children were not walked (depth limit reached, or cap fired before reaching it). Drill in if you need them. - Node has `"cropped": true` → more siblings of this node exist at the same level. `?status=` with `?depth>1`: a task that doesn\'t match is left out with its whole subtree, so a matching subtask under a non-matching task is not returned. Use the search endpoints to find matches at any depth. Pagination (flat path only, cannot be combined with `?depth>1`): pass `?limit=N` (1..1000) to opt into paginated chunks. When more results exist, the LAST item carries `"cursor": ""` — pass it back as `?cursor=` (plus the same `?limit=` and `?status=`) for the next page. Without `?limit=` / `?cursor=`, the response is the full bare array. `?limit=no` is an explicit "return everything". Composes with `?return=compact`. Notes: Subtree responses (`?depth>1`) omit the per-task `childCount` field — the `tasks` array is the canonical signal. The flat default (`?depth=1`) and single-task `GET /task/{oid}` still include `childCount`. `?depth>1` cannot be combined with `?limit=` or `?cursor=` (returns `400`). Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned. See Rate Limits. With `?depth>1`, `N` counts every task in the returned subtree. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.',
	},
	'tasks.listByProjectById': {
		riskLevel: 'read',
		description:
			'Returns all root tasks of the project as a bare JSON array. Pagination is opt-in via `?limit=N` (1..1000). Without `?limit=` or `?cursor=`, the response is the full bare array. When `?limit=N` is set and more results exist, the LAST item carries `"cursor": ""` — pass it back as `?cursor=` (plus the same `?limit=` and any filter like `?status=`) to fetch the next page. End of stream is signalled by the absence of `cursor` on the last item. `?limit=no` is an explicit "return everything". Same pagination grammar applies to the subtasks endpoint `GET /task/list/id/{projectId}/{taskId}`. Pair with `?return=compact` to render each item as `{oid, id, cursor?}` for navigation/lookup workloads at minimal token cost. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned. See Rate Limits. `?depth=` isn\'t available here: only `1`, the default, is accepted. To walk a subtree, list a task\'s subtasks with `GET /task/list/id/{projectId}/{taskId}?depth=…`. To retrieve all tasks (including all subtasks), use the search API. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.',
	},
	'tasks.listByTaskById': {
		riskLevel: 'read',
		description:
			'By default returns only the direct subtasks of `{taskId}` (one level). To fetch a whole subtree in a single call, set `?depth=N` or `?depth=full` — each task in the response then carries a nested `tasks` field with its walked children, recursively. When to use which: - Default (no `?depth`): you only need the immediate children. - `?depth=2` or `3`: small subtree where you know the shape. - `?depth=full`: full subtree snapshot — pair with `?return=compact` for navigation/lookup workloads to keep the payload (and LLM-token cost) small. Per-tier total-nodes cap when `?depth>1`: Free → rejected (`402`), Pro → 500, Premium → 2,000, Enterprise → unlimited (bounded only by the global response-size ceiling). When the cap fires mid-walk, the partial subtree is returned and the last emitted sibling at the cropped level carries `"cropped": true`. Recovery: list that sibling\'s parent again without `?depth` to fetch the rest of that level — flat single-level lists have no cap. Tree shape signals for the agent: - Node has a `tasks` array → its children were walked. Empty array means a true leaf. - Node has no `tasks` field → its children were not walked (depth limit reached, or cap fired before reaching it). Drill in if you need them. - Node has `"cropped": true` → more siblings of this node exist at the same level. `?status=` with `?depth>1`: a task that doesn\'t match is left out with its whole subtree, so a matching subtask under a non-matching task is not returned. Use the search endpoints to find matches at any depth. Pagination (flat path only, cannot be combined with `?depth>1`): pass `?limit=N` (1..1000) to opt into paginated chunks. When more results exist, the LAST item carries `"cursor": ""` — pass it back as `?cursor=` (plus the same `?limit=` and `?status=`) for the next page. Without `?limit=` / `?cursor=`, the response is the full bare array. `?limit=no` is an explicit "return everything". Composes with `?return=compact`. Notes: Subtree responses (`?depth>1`) omit the per-task `childCount` field — the `tasks` array is the canonical signal. The flat default (`?depth=1`) and single-task `GET /task/{oid}` still include `childCount`. `?depth>1` cannot be combined with `?limit=` or `?cursor=` (returns `400`). Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned. See Rate Limits. With `?depth>1`, `N` counts every task in the returned subtree. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.',
	},
	'tasks.move': {
		riskLevel: 'destructive',
		description:
			"Moves an existing task, with its subtasks, under another task as a subtask, reorders it among siblings, or sends it to the root level, within its project. To move it to another project, use the transfer endpoints. Use `?task=` to name the reference task and `?position=` to choose placement (`parent` / `before` / `after`); `?task=root` moves it to the root level. Returns the updated task record. A `?task=` that isn't found, or is in another project, is rejected with `400`, as is moving a task under one of its own subtasks. Examples: - `PUT /task/move/id/my_project/42?task=99` — reparent (default: child of task 99). - `PUT /task/move/id/my_project/42?task=99&position=before` — place task 42 before task 99. - `PUT /task/move/id/my_project/42?task=99&position=after` — place task 42 after task 99. - `PUT /task/move/id/my_project/42?task=root` — move to root level. - `PUT /task/move/iuRRiKoyrxdBFhFTTo?task=0Mg3VQ8kWeiVbLH1JjvzUcP7&position=after` — the same by OID: in this form, `?task=` is a task OID.",
	},
	'tasks.moveById': {
		riskLevel: 'destructive',
		description:
			"Moves an existing task, with its subtasks, under another task as a subtask, reorders it among siblings, or sends it to the root level, within its project. To move it to another project, use the transfer endpoints. Use `?task=` to name the reference task and `?position=` to choose placement (`parent` / `before` / `after`); `?task=root` moves it to the root level. Returns the updated task record. A `?task=` that isn't found, or is in another project, is rejected with `400`, as is moving a task under one of its own subtasks. Examples: - `PUT /task/move/id/my_project/42?task=99` — reparent (default: child of task 99). - `PUT /task/move/id/my_project/42?task=99&position=before` — place task 42 before task 99. - `PUT /task/move/id/my_project/42?task=99&position=after` — place task 42 after task 99. - `PUT /task/move/id/my_project/42?task=root` — move to root level. - `PUT /task/move/iuRRiKoyrxdBFhFTTo?task=0Mg3VQ8kWeiVbLH1JjvzUcP7&position=after` — the same by OID: in this form, `?task=` is a task OID.",
	},
	'tasks.moveMany': {
		riskLevel: 'destructive',
		description:
			"Example: `PUT /task/bulk-move/0Mg3VQ8kWeiVbLH1PrjzUc89?task=iuRRiKoyrxdBFhFTTo&return=compact` Repositions up to 300 tasks (with their subtasks) within a project to the same destination anchor in one transaction. Same query-param grammar as single-task `PUT /task/move/...`: - `?task=root` — move items to project root (only valid with default `?position=parent`). - `?task={ref}&position=parent` (default) — items become children of the reference task. - `?task={ref}&position=before` — items become siblings immediately before the reference. - `?task={ref}&position=after` — items become siblings immediately after the reference. `{ref}` follows the URL grammar (same as single-task move): the by-ID URL form expects an integer task ID (or `root`); the by-OID form expects a task OID. A `{ref}` that isn't found, or is in another project, is rejected with `400`. Items in the body use the bulk mixed-form convention (OID / integer ID / `#` string) — same as bulk-remove. Request body (mixed-form refs): Response (compact mode; slot 1 was already removed by another caller, so it's `null`): Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Moving a task under one of its own subtasks is such an error (`400`). Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. An item in another project is skipped too. Order preservation (sliding chain): items are moved in submitted order. Items 1..N-1 are positioned *after the previous successful move*, regardless of the URL `?position=` — without this, `?position=after R` would reverse the batch. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. All items must belong to the project in the URL. Cross-project moves go through bulk-transfer.",
	},
	'tasks.moveManyById': {
		riskLevel: 'destructive',
		description:
			"Example: `PUT /task/bulk-move/id/my_project?task=99&return=compact` Repositions up to 300 tasks (with their subtasks) within a project to the same destination anchor in one transaction. Same query-param grammar as single-task `PUT /task/move/...`: - `?task=root` — move items to project root (only valid with default `?position=parent`). - `?task={ref}&position=parent` (default) — items become children of the reference task. - `?task={ref}&position=before` — items become siblings immediately before the reference. - `?task={ref}&position=after` — items become siblings immediately after the reference. `{ref}` follows the URL grammar (same as single-task move): the by-ID URL form expects an integer task ID (or `root`); the by-OID form expects a task OID. A `{ref}` that isn't found, or is in another project, is rejected with `400`. Items in the body use the bulk mixed-form convention (OID / integer ID / `#` string) — same as bulk-remove. Request body (mixed-form refs): Response (compact mode; slot 1 was already removed by another caller, so it's `null`): Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Moving a task under one of its own subtasks is such an error (`400`). Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. An item in another project is skipped too. Order preservation (sliding chain): items are moved in submitted order. Items 1..N-1 are positioned *after the previous successful move*, regardless of the URL `?position=` — without this, `?position=after R` would reverse the batch. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it. All items must belong to the project in the URL. Cross-project moves go through bulk-transfer.",
	},
	'tasks.removeTimelog': {
		riskLevel: 'destructive',
		description:
			"Removes the time log identified by the `(user, start, end)` triple from the task. Sub-second precision in the query params is truncated to whole seconds before matching. On success returns the task's remaining timelogs array (empty when no logs remain). If the project hides time logs from guests (its default), a guest member or a non-member gets an empty array, as `timelogs` is omitted from the task records they get. Example after removing the only log: > Note: Like deleting a task, returns `204 No Content` if the task or the project doesn't exist, or the task has been deleted. Nothing is changed. Unlike deleting a task, it returns `404` if the task exists but no log matches the triple. See also the by-ID form `DELETE /task/remove-timelog/id/{projectId}/{taskId}`.",
	},
	'tasks.removeTimelogById': {
		riskLevel: 'destructive',
		description:
			"Removes the time log identified by the `(user, start, end)` triple from the task. Sub-second precision in the query params is truncated to whole seconds before matching. On success returns the task's remaining timelogs array (empty when no logs remain). If the project hides time logs from guests (its default), a guest member or a non-member gets an empty array, as `timelogs` is omitted from the task records they get. Example after removing the only log: > Note: Like deleting a task, returns `204 No Content` if the task or the project doesn't exist, or the task has been deleted. Nothing is changed. Unlike deleting a task, it returns `404` if the task exists but no log matches the triple.",
	},
	'tasks.restore': {
		riskLevel: 'destructive',
		description:
			"Restores a previously-removed task, with the subtasks removed along with it, and its removed ancestors. Idempotent: if the task is not currently removed, this is a no-op and returns the current task record. Restored tasks count toward the plan's task limit, as created ones do: if restoring them (subtasks and ancestors included) would go past it, nothing is restored and the call returns `402` (`code` `469`).",
	},
	'tasks.restoreById': {
		riskLevel: 'destructive',
		description:
			"Restores a previously-removed task, with the subtasks removed along with it, and its removed ancestors. Idempotent: if the task is not currently removed, this is a no-op and returns the current task record. Restored tasks count toward the plan's task limit, as created ones do: if restoring them (subtasks and ancestors included) would go past it, nothing is restored and the call returns `402` (`code` `469`).",
	},
	'tasks.revokeApproval': {
		riskLevel: 'destructive',
		description:
			"Revokes the task's current approval. The effect depends on the current state: - `approved` / `rejected` → rolls the decision back to `awaiting`. Only an approver of the category can do it; the caller becomes the approval's `approver`, and the original requester is preserved. The approval can then be decided again via `POST /task/approve/...`. - `awaiting` / `changes` → clears the approval entirely. Only the requester can do it, and only while a claimer of the category; once the requester has left the project, any claimer can. A category's approvers and claimers are its `approvers` / `claimers`: anyone in the project if unset, admins only if `[]`, or the listed users. Anyone else gets `403`. Idempotent: returns `204 No Content` even when no approval is set, or the task doesn't exist. See also the by-ID form `DELETE /task/revoke-approval/id/{projectId}/{taskId}`.",
	},
	'tasks.revokeApprovalById': {
		riskLevel: 'destructive',
		description:
			"Revokes the task's current approval. The effect depends on the current state: - `approved` / `rejected` → rolls the decision back to `awaiting`. Only an approver of the category can do it; the caller becomes the approval's `approver`, and the original requester is preserved. The approval can then be decided again via `POST /task/approve/...`. - `awaiting` / `changes` → clears the approval entirely. Only the requester can do it, and only while a claimer of the category; once the requester has left the project, any claimer can. A category's approvers and claimers are its `approvers` / `claimers`: anyone in the project if unset, admins only if `[]`, or the listed users. Anyone else gets `403`. Idempotent: returns `204 No Content` even when no approval is set, or the task doesn't exist.",
	},
	'tasks.search': {
		riskLevel: 'read',
		description:
			"Returns tasks that match the specified criteria in the project, most recently edited first (best match first with `text`). Pass at least one query parameter; none is rejected with `400`. ### Custom Field Filtering You can filter by custom fields by passing the field name as a query parameter (case-insensitive). For example, `?cost=13` or `?approvedBy=john.doe`. A field you can't view is an unknown query parameter. Supported field types and value formats: Operator grammar — Number, Money, Duration, and Date fields share a common set of operators (case-insensitive): `ge:`, `gt:`, `le:`, `lt:`, `eq:`, `ne:`, `between:,` (inclusive on both ends), `notBetween:,`, and `isNull` / `isNotNull`. Number, Money, and Duration also accept a bare value as an exact match (same as `eq:`). Date instead accepts keyword ops (`today`, `past`, `last7d`, ...) and requires an operator or keyword — a bare date is not accepted. The `` operand format per type is below. | Type | Value format | Example | | --- | --- | --- | | Number, Money | `` is a number | `cost=13`, `cost=ge:100`, `cost=between:50,150`, `cost=isNull` | | Checkbox | `true` or `false` | `done=true` | | Select | Option name | `stage=Review` | | User | User ID, email, or OID | `approvedBy=john.doe` | | Task | Task ID (integer) or OID | `blockedBy=42` | | Email, Hyperlink | Exact value, or prefix with `~` for regex, `~*` for case-insensitive regex | `website=~example\\.com` | | Duration | `` is `` seconds, or `` with suffix `d` (days) / `h` (hours) / `m` (minutes) | `estimate=2h`, `estimate=ge:2h`, `estimate=between:8h,40h`, `estimate=isNull` | | Date | `` is `YYYY-MM-DD` or ISO 8601 `YYYY-MM-DDTHH:MM:SSZ` (a timestamp operand requires a `withTime: true` field). Same grammar as the `start` / `due` query params. | `approvedAt=today`, `approvedAt=ge:2026-04-01`, `approvedAt=between:2026-04-01,2026-04-30`, `approvedAt=isNull` | Not supported: Text (use `text` for full-text search instead), Formula, File, Lookup. A query parameter spelled exactly like a built-in one, e.g. `priority`, is the built-in filter, even if a custom field has that name. ### Pagination A page holds up to `?limit=N` tasks (30 by default). When more matches remain, the last item carries a `cursor` field; pass its value back as `?cursor=` (along with the same `?limit=` and any filter) to fetch the next page. End of stream is signalled by the absence of `cursor` on the last item. Example loop: With `?sublist=`, no item carries a `cursor`: pass a `limit` big enough (or `no`) to get every match. Passing `?cursor=` with it is rejected with 400. The cursor token is opaque — use it verbatim from the previous response. Paging reaches at most 1,000,000 rows deep; a deeper `cursor` is rejected with 400 — narrow the search with filters instead. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned — e.g. 1 for a page of 100 or fewer, 10 for 1,000. See Rate Limits. See also the by-ID form `GET /task/search/id/{projectId}`. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.",
	},
	'tasks.searchByFolder': {
		riskLevel: 'read',
		description:
			"Returns tasks that match the specified criteria in the given folder, most recently edited first (best match first with `text`). Tasks in archived projects are excluded. Pass at least one query parameter; none is rejected with `400`. Custom-field filters and `sublist` aren't supported here (`400`); search a project for those. > Available for Professional plans and above; on the Free plan it is rejected with `402` (`code` `469`). Pagination: a page holds up to `?limit=` tasks (30 by default). When more matches remain, the page's last item carries a `cursor`; pass it back as `?cursor=` with the same `?limit=` and filters for the next page, until a page's last item has none. The token is opaque — use it verbatim. Paging reaches at most 1,000,000 rows deep; a deeper `cursor` is rejected with 400 — narrow the search with filters instead. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned — e.g. 1 for a page of 100 or fewer, 10 for 1,000. See Rate Limits. See also the by-ID form `GET /task/search-folder/id/{folderId}`. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.",
	},
	'tasks.searchByFolderById': {
		riskLevel: 'read',
		description:
			"Returns tasks that match the specified criteria in the given folder, most recently edited first (best match first with `text`). Tasks in archived projects are excluded. Pass at least one query parameter; none is rejected with `400`. Custom-field filters and `sublist` aren't supported here (`400`); search a project for those. > Available for Professional plans and above; on the Free plan it is rejected with `402` (`code` `469`). Pagination: a page holds up to `?limit=` tasks (30 by default). When more matches remain, the page's last item carries a `cursor`; pass it back as `?cursor=` with the same `?limit=` and filters for the next page, until a page's last item has none. The token is opaque — use it verbatim. Paging reaches at most 1,000,000 rows deep; a deeper `cursor` is rejected with 400 — narrow the search with filters instead. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned — e.g. 1 for a page of 100 or fewer, 10 for 1,000. See Rate Limits. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.",
	},
	'tasks.searchById': {
		riskLevel: 'read',
		description:
			"Returns tasks that match the specified criteria in the project, most recently edited first (best match first with `text`). Pass at least one query parameter; none is rejected with `400`. ### Custom Field Filtering You can filter by custom fields by passing the field name as a query parameter (case-insensitive). For example, `?cost=13` or `?approvedBy=john.doe`. A field you can't view is an unknown query parameter. Supported field types and value formats: Operator grammar — Number, Money, Duration, and Date fields share a common set of operators (case-insensitive): `ge:`, `gt:`, `le:`, `lt:`, `eq:`, `ne:`, `between:,` (inclusive on both ends), `notBetween:,`, and `isNull` / `isNotNull`. Number, Money, and Duration also accept a bare value as an exact match (same as `eq:`). Date instead accepts keyword ops (`today`, `past`, `last7d`, ...) and requires an operator or keyword — a bare date is not accepted. The `` operand format per type is below. | Type | Value format | Example | | --- | --- | --- | | Number, Money | `` is a number | `cost=13`, `cost=ge:100`, `cost=between:50,150`, `cost=isNull` | | Checkbox | `true` or `false` | `done=true` | | Select | Option name | `stage=Review` | | User | User ID, email, or OID | `approvedBy=john.doe` | | Task | Task ID (integer) or OID | `blockedBy=42` | | Email, Hyperlink | Exact value, or prefix with `~` for regex, `~*` for case-insensitive regex | `website=~example\\.com` | | Duration | `` is `` seconds, or `` with suffix `d` (days) / `h` (hours) / `m` (minutes) | `estimate=2h`, `estimate=ge:2h`, `estimate=between:8h,40h`, `estimate=isNull` | | Date | `` is `YYYY-MM-DD` or ISO 8601 `YYYY-MM-DDTHH:MM:SSZ` (a timestamp operand requires a `withTime: true` field). Same grammar as the `start` / `due` query params. | `approvedAt=today`, `approvedAt=ge:2026-04-01`, `approvedAt=between:2026-04-01,2026-04-30`, `approvedAt=isNull` | Not supported: Text (use `text` for full-text search instead), Formula, File, Lookup. A query parameter spelled exactly like a built-in one, e.g. `priority`, is the built-in filter, even if a custom field has that name. ### Pagination A page holds up to `?limit=N` tasks (30 by default). When more matches remain, the last item carries a `cursor` field; pass its value back as `?cursor=` (along with the same `?limit=` and any filter) to fetch the next page. End of stream is signalled by the absence of `cursor` on the last item. Example loop: With `?sublist=`, no item carries a `cursor`: pass a `limit` big enough (or `no`) to get every match. Passing `?cursor=` with it is rejected with 400. The cursor token is opaque — use it verbatim from the previous response. Paging reaches at most 1,000,000 rows deep; a deeper `cursor` is rejected with 400 — narrow the search with filters instead. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned — e.g. 1 for a page of 100 or fewer, 10 for 1,000. See Rate Limits. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.",
	},
	'tasks.searchByOrganization': {
		riskLevel: 'read',
		description:
			"Returns tasks that match the specified criteria in the given organization, most recently edited first (best match first with `text`). Tasks in archived projects are excluded. Pass at least one query parameter; none is rejected with `400`. Custom-field filters and `sublist` aren't supported here (`400`); search a project for those. > Available for Professional plans and above; on the Free plan it is rejected with `402` (`code` `469`). Pagination: a page holds up to `?limit=` tasks (30 by default). When more matches remain, the page's last item carries a `cursor`; pass it back as `?cursor=` with the same `?limit=` and filters for the next page, until a page's last item has none. The token is opaque — use it verbatim. Paging reaches at most 1,000,000 rows deep; a deeper `cursor` is rejected with 400 — narrow the search with filters instead. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned — e.g. 1 for a page of 100 or fewer, 10 for 1,000. See Rate Limits. See also the by-ID form `GET /task/search-organization/id/{organizationId}`. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.",
	},
	'tasks.searchByOrganizationById': {
		riskLevel: 'read',
		description:
			"Returns tasks that match the specified criteria in the given organization, most recently edited first (best match first with `text`). Tasks in archived projects are excluded. Pass at least one query parameter; none is rejected with `400`. Custom-field filters and `sublist` aren't supported here (`400`); search a project for those. > Available for Professional plans and above; on the Free plan it is rejected with `402` (`code` `469`). Pagination: a page holds up to `?limit=` tasks (30 by default). When more matches remain, the page's last item carries a `cursor`; pass it back as `?cursor=` with the same `?limit=` and filters for the next page, until a page's last item has none. The token is opaque — use it verbatim. Paging reaches at most 1,000,000 rows deep; a deeper `cursor` is rejected with 400 — narrow the search with filters instead. Rate-limit cost: `max(1, ceil(N / 100))` units, where `N` is the number of tasks returned — e.g. 1 for a page of 100 or fewer, 10 for 1,000. See Rate Limits. Each 100 returned tasks, or part thereof, costs one rate-limit unit. The minimum is one unit.",
	},
	'tasks.transfer': {
		riskLevel: 'destructive',
		description:
			"Transfers an existing task, with its subtasks, to another project, optionally positioning it relative to an existing task in the target (`?task=` + `?position=`). The task keeps its OID but gets an ID in the target project, usually a new one — read it from the response. The target can't be the task's own project (`400`; use move instead). `?invite`, `?tag`, `?status`, and `?custom-field` (all on by default) bring the assignees, tags, statuses, and custom fields the task uses into the target project. Reminders on the task and its subtasks move with it. If the target's plan doesn't include reminders, or the transfer would take the target past its plan's task or storage quota, the call is rejected with `402` (`code` `469`) and nothing changes. Returns the updated task record. Examples: - `PUT /task/transfer/id/my_project/42?project=archive` — transfer to root of target project. - `PUT /task/transfer/id/my_project/42?project=archive&task=99` — transfer as a child of task 99 in target. - `PUT /task/transfer/id/my_project/42?project=archive&task=99&position=before` — transfer and place before task 99. - `PUT /task/transfer/id/my_project/42?project=-` — transfer to your personal tasks. - `PUT /task/transfer/iuRRiKoyrxdBFhFTTo?project=0Mg3VQ8kWeiVbLH1PrjzUc89` — the same by OID: in this form, `?project=` and `?task=` are OIDs.",
	},
	'tasks.transferById': {
		riskLevel: 'destructive',
		description:
			"Transfers an existing task, with its subtasks, to another project, optionally positioning it relative to an existing task in the target (`?task=` + `?position=`). The task keeps its OID but gets an ID in the target project, usually a new one — read it from the response. The target can't be the task's own project (`400`; use move instead). `?invite`, `?tag`, `?status`, and `?custom-field` (all on by default) bring the assignees, tags, statuses, and custom fields the task uses into the target project. Reminders on the task and its subtasks move with it. If the target's plan doesn't include reminders, or the transfer would take the target past its plan's task or storage quota, the call is rejected with `402` (`code` `469`) and nothing changes. Returns the updated task record. Examples: - `PUT /task/transfer/id/my_project/42?project=archive` — transfer to root of target project. - `PUT /task/transfer/id/my_project/42?project=archive&task=99` — transfer as a child of task 99 in target. - `PUT /task/transfer/id/my_project/42?project=archive&task=99&position=before` — transfer and place before task 99. - `PUT /task/transfer/id/my_project/42?project=-` — transfer to your personal tasks. - `PUT /task/transfer/iuRRiKoyrxdBFhFTTo?project=0Mg3VQ8kWeiVbLH1PrjzUc89` — the same by OID: in this form, `?project=` and `?task=` are OIDs.",
	},
	'tasks.transferMany': {
		riskLevel: 'destructive',
		description:
			"Example: `PUT /task/bulk-transfer/0Mg3VQ8kWeiVbLH1PrjzUc89?project=0Mg3VQ8kWeiVbLH1ArcvUc12&task=root&return=compact` Transfers up to 300 tasks, with their subtasks, from the source project (URL path) to a different target project (`?project=`) in one transaction. Same query-param grammar as single-task `PUT /task/transfer/...`: - `?project={target}` (required) — target project, or `-` for your personal tasks. - `?task={ref}` (optional) — destination anchor in the target project. Omitted, empty, or `root` → items become root tasks of the target. A `{ref}` that isn't found there is rejected with `400`. - `?position=` — `parent` (default), `before`, or `after`. - `?invite`, `?tag`, `?status`, `?custom-field` — auto-remap flags, all on by default; any value but `true`, `1`, or empty turns one off. In the by-ID URL form, `?project=` and `?task=` are IDs; in the by-OID form, OIDs. Items in the body use the bulk mixed-form convention (OID / integer ID / `#` string) — same as bulk-remove / bulk-move. Request body (mixed-form refs): Response (compact mode; OIDs are preserved across transfer, IDs are reassigned from the target's counter): Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Both projects are rolled back. Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. An item not in the source project (already in the target, or in another project) is skipped too. Source == target: if `?project=` resolves to the same project as the URL source, the whole batch is rejected with `400` (use `bulk-move` for within-project reorder). Order preservation (sliding chain): items are transferred in submitted order — items 1..N-1 land *after the previous successful transfer*, regardless of `?position=`. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Nothing is persisted in either project. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it.",
	},
	'tasks.transferManyById': {
		riskLevel: 'destructive',
		description:
			"Example: `PUT /task/bulk-transfer/id/my_project?project=archive_2026&task=root&return=compact` Transfers up to 300 tasks, with their subtasks, from the source project (URL path) to a different target project (`?project=`) in one transaction. Same query-param grammar as single-task `PUT /task/transfer/...`: - `?project={target}` (required) — target project, or `-` for your personal tasks. - `?task={ref}` (optional) — destination anchor in the target project. Omitted, empty, or `root` → items become root tasks of the target. A `{ref}` that isn't found there is rejected with `400`. - `?position=` — `parent` (default), `before`, or `after`. - `?invite`, `?tag`, `?status`, `?custom-field` — auto-remap flags, all on by default; any value but `true`, `1`, or empty turns one off. In the by-ID URL form, `?project=` and `?task=` are IDs; in the by-OID form, OIDs. Items in the body use the bulk mixed-form convention (OID / integer ID / `#` string) — same as bulk-remove / bulk-move. Request body (mixed-form refs): Response (compact mode; OIDs are preserved across transfer, IDs are reassigned from the target's counter): Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Both projects are rolled back. Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. An item not in the source project (already in the target, or in another project) is skipped too. Source == target: if `?project=` resolves to the same project as the URL source, the whole batch is rejected with `400` (use `bulk-move` for within-project reorder). Order preservation (sliding chain): items are transferred in submitted order — items 1..N-1 land *after the previous successful transfer*, regardless of `?position=`. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Nothing is persisted in either project. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it.",
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing task and returns the updated record. Only the fields you include are updated; omitted fields are left unchanged. Example — complete the task, add a tag, and remove an assignee: Tags must exist already, as tags of the project or global tags of its organization: an unknown tag, like `done` here if the project has none, is rejected with `400`, not created. > Note the replace-vs-incremental pattern: `tags` replaces the entire tag set; `addTags` / `removeTags` modify the set in place. Same for `assignees` / `addAssignees` / `removeAssignees`, and `followers` / `successors` / etc. Mix whichever suits the intent. To archive (hide indefinitely) or snooze a task, set the `peekaboo` field: `true` hides it indefinitely, a positive integer hides it for that many days (above 10000: until that time, in milliseconds since the epoch), a date/time string such as `2026-11-04T09:30Z` hides it until then (date only: 6 AM that day in the user's time zone), `false` unhides. A time must be in the future, otherwise `400`, and the task shows again within the hour after it.",
	},
	'tasks.updateById': {
		riskLevel: 'destructive',
		description:
			"Updates an existing task and returns the updated record. Only the fields you include are updated; omitted fields are left unchanged. Example — complete the task, add a tag, and remove an assignee: Tags must exist already, as tags of the project or global tags of its organization: an unknown tag, like `done` here if the project has none, is rejected with `400`, not created. > Note the replace-vs-incremental pattern: `tags` replaces the entire tag set; `addTags` / `removeTags` modify the set in place. Same for `assignees` / `addAssignees` / `removeAssignees`, and `followers` / `successors` / etc. Mix whichever suits the intent. To archive (hide indefinitely) or snooze a task, set the `peekaboo` field: `true` hides it indefinitely, a positive integer hides it for that many days (above 10000: until that time, in milliseconds since the epoch), a date/time string such as `2026-11-04T09:30Z` hides it until then (date only: 6 AM that day in the user's time zone), `false` unhides. A time must be in the future, otherwise `400`, and the task shows again within the hour after it.",
	},
	'tasks.updateMany': {
		riskLevel: 'destructive',
		description:
			"Example: `PUT /task/bulk-update/0Mg3VQ8kWeiVbLH1PrjzUc89?return=compact` Updates up to 300 tasks in one transaction. Body is a top-level JSON array of `BulkUpdateTaskItem` — each item carries exactly one of `oid` / `id` — `id` may be an integer or a `\"#42\"` string — plus the `UpdateTaskBody`-shape fields to apply. Both or neither is rejected with `400`. Request body: Tags must exist already in the project (or be global tags of its organization); an unknown tag is rejected with `400`. Response (compact mode; slot for a not-found item is `null`): In full mode, each slot is the full updated task record, `parent` included. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Example error: Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it.",
	},
	'tasks.updateManyById': {
		riskLevel: 'destructive',
		description:
			"Example: `PUT /task/bulk-update/id/my_project?return=compact` Updates up to 300 tasks in one transaction. Body is a top-level JSON array of `BulkUpdateTaskItem` — each item carries exactly one of `oid` / `id` — `id` may be an integer or a `\"#42\"` string — plus the `UpdateTaskBody`-shape fields to apply. Both or neither is rejected with `400`. Request body: Tags must exist already in the project (or be global tags of its organization); an unknown tag is rejected with `400`. Response (compact mode; slot for a not-found item is `null`): In full mode, each slot is the full updated task record, `parent` included. Atomic: a per-item validation, permission, or DB error rolls back the whole batch and returns `{code, message}` with an `items[i]: ` prefix naming the offending item. Fix the value and retry. Example error: Skip-not-found: a ref that doesn't resolve to a live task in the project (already removed, never existed, a mistyped OID, cascade-removed by an earlier item, etc.) is skipped — its response slot is `null` and the rest of the batch proceeds. This makes the endpoint idempotent for agents — safe to re-submit after a partial network failure without diffing state first. Only a ref that is neither a string nor an integer is rejected with `400`. Dry-run: pass `?dry-run=true` to preview the call without persisting any changes. Same per-item validation and permission checks as a real call; same response body shape on success and same `{code, message}` (with `items[i]:` prefix) on failure. A `200` from a dry-run is a strong signal that re-issuing the identical body without `?dry-run` will succeed (subject to concurrent edits between the two calls). Only `true`, `1`, or an empty value turns it on; any other value, even `yes`, makes a real write. Rate-limit cost: 1 unit per item, charged upfront — for `bulk-add`, per task created, nested `tasks` included. `?dry-run=true` costs `ceil(N / 2)` units (minimum 1). Skipped items are charged too. See Rate Limits. Batch size: at most 300 items per call, and no more than the plan's per-minute rate limit — e.g. 50 on the Free plan, or 25 in a personal project on the Free plan (see Rate Limits). A batch over the plan's cap is rejected with `402` (`code` `469`), one over 300 with `400`; split it.",
	},
	'tasks.updateTimelog': {
		riskLevel: 'destructive',
		description:
			"Updates an existing time log on the task. The log to update is located by the `start`, `end`, and (optional) `user` query parameters — that triple is the log's identity. The body carries new values; any field omitted or set to `null` preserves the existing value (so an agent that always includes every field with `null` for unchanged ones is safe). To clear `note`, send an empty string. Sub-second precision in time values is truncated to whole seconds (in both query params and body). On success returns the task's full timelogs array. If the project hides time logs from guests (its default), a guest member or a non-member gets an empty array, as `timelogs` is omitted from the task records they get. Example: See also the by-ID form `PUT /task/update-timelog/id/{projectId}/{taskId}`.",
	},
	'tasks.updateTimelogById': {
		riskLevel: 'destructive',
		description:
			"Updates an existing time log on the task. The log to update is located by the `start`, `end`, and (optional) `user` query parameters — that triple is the log's identity. The body carries new values; any field omitted or set to `null` preserves the existing value (so an agent that always includes every field with `null` for unchanged ones is safe). To clear `note`, send an empty string. Sub-second precision in time values is truncated to whole seconds (in both query params and body). On success returns the task's full timelogs array. If the project hides time logs from guests (its default), a guest member or a non-member gets an empty array, as `timelogs` is omitted from the task records they get. Example:.",
	},
	'tasks.uploadAttachment': {
		riskLevel: 'destructive',
		description:
			"Uploads an attachment to an existing task. The request body is the raw file content. To upload into one of the task's File custom fields instead, pass the field's name as `field`: the file is added to the files the field holds. Executable files (`.exe`, `.com`, `.bat`) are rejected unless the project has enabled uploading executable files. Corsair caps each upload at 25 MiB. A file over Quire's plan-specific per-file size limit, or one that would take the organization past its storage quota, is rejected with `402` (`code` `469`).",
	},
	'tasks.uploadAttachmentById': {
		riskLevel: 'destructive',
		description:
			"Uploads an attachment to an existing task. The request body is the raw file content. To upload into one of the task's File custom fields instead, pass the field's name as `field`: the file is added to the files the field holds. Executable files (`.exe`, `.com`, `.bat`) are rejected unless the project has enabled uploading executable files. Corsair caps each upload at 25 MiB. A file over Quire's plan-specific per-file size limit, or one that would take the organization past its storage quota, is rejected with `402` (`code` `469`).",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Returns the full user record for the given OID. A colleague (someone sharing an organization, project or external team with the user) who hasn't authorized this app is returned with only `oid`, `id` and the name fields, unless the user granted the app access to contacts. Anyone else returns `403`.",
	},
	'users.getById': {
		riskLevel: 'read',
		description:
			'Returns the full user record for the given user ID, email address, or "me" (the current user). A colleague (someone sharing an organization, project or external team with the user) who hasn\'t authorized this app is returned with only `oid`, `id` and the name fields, unless the user granted the app access to contacts. Anyone else returns `403`.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Returns all colleagues of the current user if the user granted the app access to contacts. Otherwise, returns only colleagues who also authorized the same app. If the user did not grant contact access and none of the user’s colleagues authorized this app, only the current user is returned. The first record is always the current user.',
	},
	'users.listByProject': {
		riskLevel: 'read',
		description:
			"Returns the members of the specified project, the current user first. External teams' members are left out, except the members of the current user's own external teams. A member who hasn't authorized this app is returned with only `oid`, `id` and the name fields, unless the user granted the app access to contacts.",
	},
	'users.listByProjectById': {
		riskLevel: 'read',
		description:
			"Returns the members of the specified project, the current user first. External teams' members are left out, except the members of the current user's own external teams. A member who hasn't authorized this app is returned with only `oid`, `id` and the name fields, unless the user granted the app access to contacts.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof quireEndpointsNested>;
