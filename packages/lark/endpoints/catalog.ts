// Generated with endpoints/operation-types.ts from Lark's OpenAPI spec:
// one entry per operation in lark-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { larkSchemaEntry } from './openapi-schema';
import { createLarkOperation as op } from './operations';

export const larkEndpointsNested = {
	appFeedCards: {
		create: op('appFeedCards.create'),
		deleteMany: op('appFeedCards.deleteMany'),
		updateMany: op('appFeedCards.updateMany'),
	},
	approvalComments: {
		create: op('approvalComments.create'),
		delete: op('approvalComments.delete'),
		list: op('approvalComments.list'),
		removeAll: op('approvalComments.removeAll'),
	},
	approvalInstances: {
		addApprovers: op('approvalInstances.addApprovers'),
		cancel: op('approvalInstances.cancel'),
		cancelAsUser: op('approvalInstances.cancelAsUser'),
		cc: op('approvalInstances.cc'),
		ccAsUser: op('approvalInstances.ccAsUser'),
		create: op('approvalInstances.create'),
		get: op('approvalInstances.get'),
		getAsUser: op('approvalInstances.getAsUser'),
		listIds: op('approvalInstances.listIds'),
		listInitiated: op('approvalInstances.listInitiated'),
		preview: op('approvalInstances.preview'),
		remind: op('approvalInstances.remind'),
		rollback: op('approvalInstances.rollback'),
		search: op('approvalInstances.search'),
		searchCc: op('approvalInstances.searchCc'),
	},
	approvalTasks: {
		addApproversAsUser: op('approvalTasks.addApproversAsUser'),
		approve: op('approvalTasks.approve'),
		approveAsUser: op('approvalTasks.approveAsUser'),
		listForUser: op('approvalTasks.listForUser'),
		query: op('approvalTasks.query'),
		reject: op('approvalTasks.reject'),
		rejectAsUser: op('approvalTasks.rejectAsUser'),
		resubmit: op('approvalTasks.resubmit'),
		rollbackAsUser: op('approvalTasks.rollbackAsUser'),
		search: op('approvalTasks.search'),
		transfer: op('approvalTasks.transfer'),
		transferAsUser: op('approvalTasks.transferAsUser'),
	},
	approvals: {
		create: op('approvals.create'),
		get: op('approvals.get'),
		subscribe: op('approvals.subscribe'),
		unsubscribe: op('approvals.unsubscribe'),
	},
	baseDashboards: {
		copy: op('baseDashboards.copy'),
		list: op('baseDashboards.list'),
	},
	baseFields: {
		create: op('baseFields.create'),
		createGroup: op('baseFields.createGroup'),
		delete: op('baseFields.delete'),
		list: op('baseFields.list'),
		update: op('baseFields.update'),
	},
	baseForms: {
		get: op('baseForms.get'),
		listFields: op('baseForms.listFields'),
		update: op('baseForms.update'),
		updateField: op('baseForms.updateField'),
		upgrade: op('baseForms.upgrade'),
	},
	baseRecords: {
		create: op('baseRecords.create'),
		createMany: op('baseRecords.createMany'),
		delete: op('baseRecords.delete'),
		deleteMany: op('baseRecords.deleteMany'),
		get: op('baseRecords.get'),
		getMany: op('baseRecords.getMany'),
		list: op('baseRecords.list'),
		search: op('baseRecords.search'),
		update: op('baseRecords.update'),
		updateMany: op('baseRecords.updateMany'),
	},
	baseRoleMembers: {
		create: op('baseRoleMembers.create'),
		createMany: op('baseRoleMembers.createMany'),
		delete: op('baseRoleMembers.delete'),
		deleteMany: op('baseRoleMembers.deleteMany'),
		list: op('baseRoleMembers.list'),
	},
	baseRoles: {
		create: op('baseRoles.create'),
		delete: op('baseRoles.delete'),
		list: op('baseRoles.list'),
		update: op('baseRoles.update'),
	},
	baseTables: {
		create: op('baseTables.create'),
		createMany: op('baseTables.createMany'),
		delete: op('baseTables.delete'),
		deleteMany: op('baseTables.deleteMany'),
		list: op('baseTables.list'),
		rename: op('baseTables.rename'),
	},
	baseViews: {
		create: op('baseViews.create'),
		delete: op('baseViews.delete'),
		get: op('baseViews.get'),
		list: op('baseViews.list'),
		update: op('baseViews.update'),
	},
	baseWorkflows: {
		list: op('baseWorkflows.list'),
		listBlockWorkflows: op('baseWorkflows.listBlockWorkflows'),
		update: op('baseWorkflows.update'),
	},
	bases: {
		copy: op('bases.copy'),
		create: op('bases.create'),
		get: op('bases.get'),
		update: op('bases.update'),
	},
	batchMessages: {
		getProgress: op('batchMessages.getProgress'),
		getReadCounts: op('batchMessages.getReadCounts'),
		recall: op('batchMessages.recall'),
	},
	calendarAcls: {
		create: op('calendarAcls.create'),
		delete: op('calendarAcls.delete'),
		list: op('calendarAcls.list'),
		unwatch: op('calendarAcls.unwatch'),
		watch: op('calendarAcls.watch'),
	},
	calendars: {
		create: op('calendars.create'),
		createCaldavConfig: op('calendars.createCaldavConfig'),
		delete: op('calendars.delete'),
		get: op('calendars.get'),
		getPrimary: op('calendars.getPrimary'),
		list: op('calendars.list'),
		search: op('calendars.search'),
		subscribe: op('calendars.subscribe'),
		unsubscribe: op('calendars.unsubscribe'),
		unwatch: op('calendars.unwatch'),
		update: op('calendars.update'),
		watch: op('calendars.watch'),
	},
	cellStyles: {
		set: op('cellStyles.set'),
		setMany: op('cellStyles.setMany'),
	},
	cells: {
		merge: op('cells.merge'),
		unmerge: op('cells.unmerge'),
	},
	chatAnnouncements: {
		get: op('chatAnnouncements.get'),
		update: op('chatAnnouncements.update'),
	},
	chatButtons: {
		update: op('chatButtons.update'),
	},
	chatManagers: {
		add: op('chatManagers.add'),
		remove: op('chatManagers.remove'),
	},
	chatMembers: {
		add: op('chatMembers.add'),
		check: op('chatMembers.check'),
		join: op('chatMembers.join'),
		list: op('chatMembers.list'),
		remove: op('chatMembers.remove'),
	},
	chatMenus: {
		create: op('chatMenus.create'),
		delete: op('chatMenus.delete'),
		get: op('chatMenus.get'),
		sort: op('chatMenus.sort'),
		updateItem: op('chatMenus.updateItem'),
	},
	chatModeration: {
		get: op('chatModeration.get'),
		update: op('chatModeration.update'),
	},
	chatTabs: {
		create: op('chatTabs.create'),
		delete: op('chatTabs.delete'),
		list: op('chatTabs.list'),
		sort: op('chatTabs.sort'),
		update: op('chatTabs.update'),
	},
	chatTopNotices: {
		remove: op('chatTopNotices.remove'),
		set: op('chatTopNotices.set'),
	},
	chats: {
		create: op('chats.create'),
		delete: op('chats.delete'),
		get: op('chats.get'),
		getShareLink: op('chats.getShareLink'),
		list: op('chats.list'),
		search: op('chats.search'),
		update: op('chats.update'),
	},
	commentReplies: {
		delete: op('commentReplies.delete'),
		list: op('commentReplies.list'),
		update: op('commentReplies.update'),
	},
	comments: {
		create: op('comments.create'),
		get: op('comments.get'),
		getMany: op('comments.getMany'),
		list: op('comments.list'),
		resolve: op('comments.resolve'),
	},
	conditionalFormats: {
		createMany: op('conditionalFormats.createMany'),
		deleteMany: op('conditionalFormats.deleteMany'),
		list: op('conditionalFormats.list'),
		updateMany: op('conditionalFormats.updateMany'),
	},
	contactScopes: {
		list: op('contactScopes.list'),
	},
	customAttributes: {
		list: op('customAttributes.list'),
	},
	dataValidations: {
		create: op('dataValidations.create'),
		deleteMany: op('dataValidations.deleteMany'),
		list: op('dataValidations.list'),
		update: op('dataValidations.update'),
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		get: op('departments.get'),
		getMany: op('departments.getMany'),
		listChildren: op('departments.listChildren'),
		listParents: op('departments.listParents'),
		replace: op('departments.replace'),
		search: op('departments.search'),
		unbindChat: op('departments.unbindChat'),
		update: op('departments.update'),
		updateId: op('departments.updateId'),
	},
	dimensions: {
		add: op('dimensions.add'),
		delete: op('dimensions.delete'),
		insert: op('dimensions.insert'),
		update: op('dimensions.update'),
	},
	documentBlocks: {
		createChildren: op('documentBlocks.createChildren'),
		createDescendants: op('documentBlocks.createDescendants'),
		deleteChildren: op('documentBlocks.deleteChildren'),
		get: op('documentBlocks.get'),
		list: op('documentBlocks.list'),
		listChildren: op('documentBlocks.listChildren'),
		update: op('documentBlocks.update'),
		updateMany: op('documentBlocks.updateMany'),
	},
	documents: {
		convertToBlocks: op('documents.convertToBlocks'),
		create: op('documents.create'),
		get: op('documents.get'),
		getContent: op('documents.getContent'),
		getRawContent: op('documents.getRawContent'),
		search: op('documents.search'),
	},
	driveEvents: {
		getStatus: op('driveEvents.getStatus'),
		subscribe: op('driveEvents.subscribe'),
		unsubscribe: op('driveEvents.unsubscribe'),
	},
	employeeTypes: {
		create: op('employeeTypes.create'),
		delete: op('employeeTypes.delete'),
		list: op('employeeTypes.list'),
		update: op('employeeTypes.update'),
	},
	eventAttendees: {
		add: op('eventAttendees.add'),
		list: op('eventAttendees.list'),
		listChatMembers: op('eventAttendees.listChatMembers'),
		removeMany: op('eventAttendees.removeMany'),
	},
	events: {
		create: op('events.create'),
		createMeetingChat: op('events.createMeetingChat'),
		createMeetingMinutes: op('events.createMeetingMinutes'),
		delete: op('events.delete'),
		deleteMeetingChat: op('events.deleteMeetingChat'),
		get: op('events.get'),
		list: op('events.list'),
		listInstanceView: op('events.listInstanceView'),
		listInstances: op('events.listInstances'),
		search: op('events.search'),
		unwatch: op('events.unwatch'),
		update: op('events.update'),
		watch: op('events.watch'),
	},
	exchangeBindings: {
		create: op('exchangeBindings.create'),
		delete: op('exchangeBindings.delete'),
		get: op('exchangeBindings.get'),
	},
	exportTasks: {
		create: op('exportTasks.create'),
		download: op('exportTasks.download'),
		get: op('exportTasks.get'),
	},
	externalApprovals: {
		checkInstances: op('externalApprovals.checkInstances'),
		create: op('externalApprovals.create'),
		syncInstance: op('externalApprovals.syncInstance'),
	},
	feedCards: {
		update: op('feedCards.update'),
	},
	fileSubscriptions: {
		create: op('fileSubscriptions.create'),
		update: op('fileSubscriptions.update'),
	},
	fileVersions: {
		create: op('fileVersions.create'),
		delete: op('fileVersions.delete'),
		get: op('fileVersions.get'),
		list: op('fileVersions.list'),
	},
	files: {
		copy: op('files.copy'),
		createFolder: op('files.createFolder'),
		delete: op('files.delete'),
		download: op('files.download'),
		getMetas: op('files.getMetas'),
		getStatistics: op('files.getStatistics'),
		getSubscription: op('files.getSubscription'),
		getTaskStatus: op('files.getTaskStatus'),
		list: op('files.list'),
		move: op('files.move'),
		subscribe: op('files.subscribe'),
		unsubscribe: op('files.unsubscribe'),
		upload: op('files.upload'),
		uploadFinish: op('files.uploadFinish'),
		uploadPart: op('files.uploadPart'),
		uploadPrepare: op('files.uploadPrepare'),
	},
	filterViewConditions: {
		create: op('filterViewConditions.create'),
		delete: op('filterViewConditions.delete'),
		get: op('filterViewConditions.get'),
		query: op('filterViewConditions.query'),
		update: op('filterViewConditions.update'),
	},
	filterViews: {
		create: op('filterViews.create'),
		delete: op('filterViews.delete'),
		get: op('filterViews.get'),
		query: op('filterViews.query'),
		update: op('filterViews.update'),
	},
	floatImages: {
		create: op('floatImages.create'),
		delete: op('floatImages.delete'),
		get: op('floatImages.get'),
		query: op('floatImages.query'),
		update: op('floatImages.update'),
	},
	freebusy: {
		list: op('freebusy.list'),
	},
	functionalRoles: {
		addMembers: op('functionalRoles.addMembers'),
		create: op('functionalRoles.create'),
		delete: op('functionalRoles.delete'),
		getMember: op('functionalRoles.getMember'),
		listMembers: op('functionalRoles.listMembers'),
		removeMembers: op('functionalRoles.removeMembers'),
		setMemberScopes: op('functionalRoles.setMemberScopes'),
		update: op('functionalRoles.update'),
	},
	groupAnnouncements: {
		createChildren: op('groupAnnouncements.createChildren'),
		deleteChildren: op('groupAnnouncements.deleteChildren'),
		get: op('groupAnnouncements.get'),
		getBlock: op('groupAnnouncements.getBlock'),
		listBlocks: op('groupAnnouncements.listBlocks'),
		listChildren: op('groupAnnouncements.listChildren'),
		updateBlocks: op('groupAnnouncements.updateBlocks'),
	},
	images: {
		download: op('images.download'),
		upload: op('images.upload'),
	},
	importTasks: {
		create: op('importTasks.create'),
		get: op('importTasks.get'),
	},
	mailContacts: {
		create: op('mailContacts.create'),
		delete: op('mailContacts.delete'),
		list: op('mailContacts.list'),
		update: op('mailContacts.update'),
	},
	mailDrafts: {
		cancelScheduledSend: op('mailDrafts.cancelScheduledSend'),
		create: op('mailDrafts.create'),
		get: op('mailDrafts.get'),
		send: op('mailDrafts.send'),
		update: op('mailDrafts.update'),
	},
	mailEvents: {
		getSubscription: op('mailEvents.getSubscription'),
		subscribe: op('mailEvents.subscribe'),
		unsubscribe: op('mailEvents.unsubscribe'),
	},
	mailFolders: {
		create: op('mailFolders.create'),
		delete: op('mailFolders.delete'),
		list: op('mailFolders.list'),
		update: op('mailFolders.update'),
	},
	mailGroupAliases: {
		create: op('mailGroupAliases.create'),
		delete: op('mailGroupAliases.delete'),
		list: op('mailGroupAliases.list'),
	},
	mailGroupManagers: {
		createMany: op('mailGroupManagers.createMany'),
		deleteMany: op('mailGroupManagers.deleteMany'),
		list: op('mailGroupManagers.list'),
	},
	mailGroupMembers: {
		create: op('mailGroupMembers.create'),
		createMany: op('mailGroupMembers.createMany'),
		delete: op('mailGroupMembers.delete'),
		deleteMany: op('mailGroupMembers.deleteMany'),
		get: op('mailGroupMembers.get'),
		list: op('mailGroupMembers.list'),
	},
	mailGroupPermissionMembers: {
		create: op('mailGroupPermissionMembers.create'),
		createMany: op('mailGroupPermissionMembers.createMany'),
		delete: op('mailGroupPermissionMembers.delete'),
		deleteMany: op('mailGroupPermissionMembers.deleteMany'),
		get: op('mailGroupPermissionMembers.get'),
		list: op('mailGroupPermissionMembers.list'),
	},
	mailGroups: {
		create: op('mailGroups.create'),
		delete: op('mailGroups.delete'),
		get: op('mailGroups.get'),
		list: op('mailGroups.list'),
		replace: op('mailGroups.replace'),
		update: op('mailGroups.update'),
	},
	mailMessages: {
		get: op('mailMessages.get'),
		getAttachmentUrls: op('mailMessages.getAttachmentUrls'),
		getMany: op('mailMessages.getMany'),
		getSendStatus: op('mailMessages.getSendStatus'),
		list: op('mailMessages.list'),
		listByCard: op('mailMessages.listByCard'),
		listThread: op('mailMessages.listThread'),
		search: op('mailMessages.search'),
		send: op('mailMessages.send'),
		update: op('mailMessages.update'),
		updateMany: op('mailMessages.updateMany'),
	},
	mailRules: {
		create: op('mailRules.create'),
		delete: op('mailRules.delete'),
		list: op('mailRules.list'),
		reorder: op('mailRules.reorder'),
		update: op('mailRules.update'),
	},
	mailTemplates: {
		create: op('mailTemplates.create'),
		get: op('mailTemplates.get'),
		update: op('mailTemplates.update'),
	},
	mailboxAliases: {
		create: op('mailboxAliases.create'),
		delete: op('mailboxAliases.delete'),
		list: op('mailboxAliases.list'),
	},
	mailboxes: {
		deleteFromRecycleBin: op('mailboxes.deleteFromRecycleBin'),
		getProfile: op('mailboxes.getProfile'),
		listAccessible: op('mailboxes.listAccessible'),
		listSignatures: op('mailboxes.listSignatures'),
		queryAddresses: op('mailboxes.queryAddresses'),
		searchRecipients: op('mailboxes.searchRecipients'),
	},
	media: {
		download: op('media.download'),
		getDownloadUrls: op('media.getDownloadUrls'),
		upload: op('media.upload'),
		uploadFinish: op('media.uploadFinish'),
		uploadPart: op('media.uploadPart'),
		uploadPrepare: op('media.uploadPrepare'),
	},
	messageFiles: {
		download: op('messageFiles.download'),
		upload: op('messageFiles.upload'),
	},
	messageReactions: {
		create: op('messageReactions.create'),
		delete: op('messageReactions.delete'),
		list: op('messageReactions.list'),
	},
	messageResources: {
		download: op('messageResources.download'),
	},
	messages: {
		buzz: op('messages.buzz'),
		create: op('messages.create'),
		edit: op('messages.edit'),
		forward: op('messages.forward'),
		get: op('messages.get'),
		list: op('messages.list'),
		listReaders: op('messages.listReaders'),
		mergeForward: op('messages.mergeForward'),
		recall: op('messages.recall'),
		reply: op('messages.reply'),
		updateCard: op('messages.updateCard'),
	},
	permissions: {
		addMember: op('permissions.addMember'),
		removeMember: op('permissions.removeMember'),
		updateMember: op('permissions.updateMember'),
		updatePublic: op('permissions.updatePublic'),
	},
	pins: {
		create: op('pins.create'),
		delete: op('pins.delete'),
		list: op('pins.list'),
	},
	protectedRanges: {
		create: op('protectedRanges.create'),
		deleteMany: op('protectedRanges.deleteMany'),
		getMany: op('protectedRanges.getMany'),
		updateMany: op('protectedRanges.updateMany'),
	},
	publicMailboxAliases: {
		create: op('publicMailboxAliases.create'),
		delete: op('publicMailboxAliases.delete'),
		list: op('publicMailboxAliases.list'),
	},
	publicMailboxMembers: {
		clear: op('publicMailboxMembers.clear'),
		create: op('publicMailboxMembers.create'),
		createMany: op('publicMailboxMembers.createMany'),
		delete: op('publicMailboxMembers.delete'),
		deleteMany: op('publicMailboxMembers.deleteMany'),
		get: op('publicMailboxMembers.get'),
		list: op('publicMailboxMembers.list'),
	},
	publicMailboxes: {
		create: op('publicMailboxes.create'),
		delete: op('publicMailboxes.delete'),
		get: op('publicMailboxes.get'),
		list: op('publicMailboxes.list'),
		moveToRecycleBin: op('publicMailboxes.moveToRecycleBin'),
		replace: op('publicMailboxes.replace'),
		update: op('publicMailboxes.update'),
	},
	sheetFilters: {
		create: op('sheetFilters.create'),
		delete: op('sheetFilters.delete'),
		get: op('sheetFilters.get'),
		update: op('sheetFilters.update'),
	},
	sheets: {
		batchUpdate: op('sheets.batchUpdate'),
		find: op('sheets.find'),
		get: op('sheets.get'),
		moveDimension: op('sheets.moveDimension'),
		query: op('sheets.query'),
		replace: op('sheets.replace'),
	},
	spreadsheets: {
		create: op('spreadsheets.create'),
		getImportResult: op('spreadsheets.getImportResult'),
		getMetaInfo: op('spreadsheets.getMetaInfo'),
		import: op('spreadsheets.import'),
		updateProperties: op('spreadsheets.updateProperties'),
	},
	taskAttachments: {
		delete: op('taskAttachments.delete'),
		get: op('taskAttachments.get'),
		list: op('taskAttachments.list'),
		upload: op('taskAttachments.upload'),
	},
	taskComments: {
		create: op('taskComments.create'),
		delete: op('taskComments.delete'),
		get: op('taskComments.get'),
		list: op('taskComments.list'),
		update: op('taskComments.update'),
	},
	taskCustomFields: {
		addToResource: op('taskCustomFields.addToResource'),
		create: op('taskCustomFields.create'),
		createOption: op('taskCustomFields.createOption'),
		get: op('taskCustomFields.get'),
		list: op('taskCustomFields.list'),
		removeFromResource: op('taskCustomFields.removeFromResource'),
		update: op('taskCustomFields.update'),
		updateOption: op('taskCustomFields.updateOption'),
	},
	taskSections: {
		create: op('taskSections.create'),
		delete: op('taskSections.delete'),
		get: op('taskSections.get'),
		list: op('taskSections.list'),
		listTasks: op('taskSections.listTasks'),
		update: op('taskSections.update'),
	},
	tasklistSubscriptions: {
		create: op('tasklistSubscriptions.create'),
		delete: op('tasklistSubscriptions.delete'),
		get: op('tasklistSubscriptions.get'),
		list: op('tasklistSubscriptions.list'),
		update: op('tasklistSubscriptions.update'),
	},
	tasklists: {
		addMembers: op('tasklists.addMembers'),
		create: op('tasklists.create'),
		delete: op('tasklists.delete'),
		get: op('tasklists.get'),
		list: op('tasklists.list'),
		listTasks: op('tasklists.listTasks'),
		removeMembers: op('tasklists.removeMembers'),
		search: op('tasklists.search'),
		update: op('tasklists.update'),
	},
	tasks: {
		addDependencies: op('tasks.addDependencies'),
		addMembers: op('tasks.addMembers'),
		addReminders: op('tasks.addReminders'),
		addTasklist: op('tasks.addTasklist'),
		create: op('tasks.create'),
		createSubtask: op('tasks.createSubtask'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listRelated: op('tasks.listRelated'),
		listSubtasks: op('tasks.listSubtasks'),
		listTasklists: op('tasks.listTasklists'),
		removeDependencies: op('tasks.removeDependencies'),
		removeMembers: op('tasks.removeMembers'),
		removeReminders: op('tasks.removeReminders'),
		removeTasklist: op('tasks.removeTasklist'),
		search: op('tasks.search'),
		setParent: op('tasks.setParent'),
		subscribeEvents: op('tasks.subscribeEvents'),
		update: op('tasks.update'),
	},
	threads: {
		forward: op('threads.forward'),
	},
	timeoffEvents: {
		create: op('timeoffEvents.create'),
		delete: op('timeoffEvents.delete'),
	},
	userGroups: {
		addMember: op('userGroups.addMember'),
		addMembers: op('userGroups.addMembers'),
		create: op('userGroups.create'),
		delete: op('userGroups.delete'),
		get: op('userGroups.get'),
		list: op('userGroups.list'),
		listMembers: op('userGroups.listMembers'),
		removeMember: op('userGroups.removeMember'),
		removeMembers: op('userGroups.removeMembers'),
		update: op('userGroups.update'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		findIds: op('users.findIds'),
		get: op('users.get'),
		getMany: op('users.getMany'),
		getMe: op('users.getMe'),
		listByDepartment: op('users.listByDepartment'),
		replace: op('users.replace'),
		resurrect: op('users.resurrect'),
		update: op('users.update'),
		updateId: op('users.updateId'),
	},
	values: {
		append: op('values.append'),
		get: op('values.get'),
		getMany: op('values.getMany'),
		prepend: op('values.prepend'),
		write: op('values.write'),
		writeImage: op('values.writeImage'),
		writeMany: op('values.writeMany'),
	},
	whiteboards: {
		createDiagram: op('whiteboards.createDiagram'),
		createNodes: op('whiteboards.createNodes'),
		deleteNodes: op('whiteboards.deleteNodes'),
		downloadImage: op('whiteboards.downloadImage'),
		getTheme: op('whiteboards.getTheme'),
		listNodes: op('whiteboards.listNodes'),
		updateTheme: op('whiteboards.updateTheme'),
	},
	wikiNodes: {
		copy: op('wikiNodes.copy'),
		create: op('wikiNodes.create'),
		getTask: op('wikiNodes.getTask'),
		list: op('wikiNodes.list'),
		move: op('wikiNodes.move'),
		moveDocToWiki: op('wikiNodes.moveDocToWiki'),
		updateTitle: op('wikiNodes.updateTitle'),
	},
	wikiSpaces: {
		addMember: op('wikiSpaces.addMember'),
		create: op('wikiSpaces.create'),
		get: op('wikiSpaces.get'),
		getNode: op('wikiSpaces.getNode'),
		list: op('wikiSpaces.list'),
		removeMember: op('wikiSpaces.removeMember'),
		updateSettings: op('wikiSpaces.updateSettings'),
	},
} as const;

export const larkEndpointSchemas = {
	'appFeedCards.create': larkSchemaEntry('appFeedCards.create'),
	'appFeedCards.deleteMany': larkSchemaEntry('appFeedCards.deleteMany'),
	'appFeedCards.updateMany': larkSchemaEntry('appFeedCards.updateMany'),
	'approvalComments.create': larkSchemaEntry('approvalComments.create'),
	'approvalComments.delete': larkSchemaEntry('approvalComments.delete'),
	'approvalComments.list': larkSchemaEntry('approvalComments.list'),
	'approvalComments.removeAll': larkSchemaEntry('approvalComments.removeAll'),
	'approvalInstances.addApprovers': larkSchemaEntry(
		'approvalInstances.addApprovers',
	),
	'approvalInstances.cancel': larkSchemaEntry('approvalInstances.cancel'),
	'approvalInstances.cancelAsUser': larkSchemaEntry(
		'approvalInstances.cancelAsUser',
	),
	'approvalInstances.cc': larkSchemaEntry('approvalInstances.cc'),
	'approvalInstances.ccAsUser': larkSchemaEntry('approvalInstances.ccAsUser'),
	'approvalInstances.create': larkSchemaEntry('approvalInstances.create'),
	'approvalInstances.get': larkSchemaEntry('approvalInstances.get'),
	'approvalInstances.getAsUser': larkSchemaEntry('approvalInstances.getAsUser'),
	'approvalInstances.listIds': larkSchemaEntry('approvalInstances.listIds'),
	'approvalInstances.listInitiated': larkSchemaEntry(
		'approvalInstances.listInitiated',
	),
	'approvalInstances.preview': larkSchemaEntry('approvalInstances.preview'),
	'approvalInstances.remind': larkSchemaEntry('approvalInstances.remind'),
	'approvalInstances.rollback': larkSchemaEntry('approvalInstances.rollback'),
	'approvalInstances.search': larkSchemaEntry('approvalInstances.search'),
	'approvalInstances.searchCc': larkSchemaEntry('approvalInstances.searchCc'),
	'approvalTasks.addApproversAsUser': larkSchemaEntry(
		'approvalTasks.addApproversAsUser',
	),
	'approvalTasks.approve': larkSchemaEntry('approvalTasks.approve'),
	'approvalTasks.approveAsUser': larkSchemaEntry('approvalTasks.approveAsUser'),
	'approvalTasks.listForUser': larkSchemaEntry('approvalTasks.listForUser'),
	'approvalTasks.query': larkSchemaEntry('approvalTasks.query'),
	'approvalTasks.reject': larkSchemaEntry('approvalTasks.reject'),
	'approvalTasks.rejectAsUser': larkSchemaEntry('approvalTasks.rejectAsUser'),
	'approvalTasks.resubmit': larkSchemaEntry('approvalTasks.resubmit'),
	'approvalTasks.rollbackAsUser': larkSchemaEntry(
		'approvalTasks.rollbackAsUser',
	),
	'approvalTasks.search': larkSchemaEntry('approvalTasks.search'),
	'approvalTasks.transfer': larkSchemaEntry('approvalTasks.transfer'),
	'approvalTasks.transferAsUser': larkSchemaEntry(
		'approvalTasks.transferAsUser',
	),
	'approvals.create': larkSchemaEntry('approvals.create'),
	'approvals.get': larkSchemaEntry('approvals.get'),
	'approvals.subscribe': larkSchemaEntry('approvals.subscribe'),
	'approvals.unsubscribe': larkSchemaEntry('approvals.unsubscribe'),
	'baseDashboards.copy': larkSchemaEntry('baseDashboards.copy'),
	'baseDashboards.list': larkSchemaEntry('baseDashboards.list'),
	'baseFields.create': larkSchemaEntry('baseFields.create'),
	'baseFields.createGroup': larkSchemaEntry('baseFields.createGroup'),
	'baseFields.delete': larkSchemaEntry('baseFields.delete'),
	'baseFields.list': larkSchemaEntry('baseFields.list'),
	'baseFields.update': larkSchemaEntry('baseFields.update'),
	'baseForms.get': larkSchemaEntry('baseForms.get'),
	'baseForms.listFields': larkSchemaEntry('baseForms.listFields'),
	'baseForms.update': larkSchemaEntry('baseForms.update'),
	'baseForms.updateField': larkSchemaEntry('baseForms.updateField'),
	'baseForms.upgrade': larkSchemaEntry('baseForms.upgrade'),
	'baseRecords.create': larkSchemaEntry('baseRecords.create'),
	'baseRecords.createMany': larkSchemaEntry('baseRecords.createMany'),
	'baseRecords.delete': larkSchemaEntry('baseRecords.delete'),
	'baseRecords.deleteMany': larkSchemaEntry('baseRecords.deleteMany'),
	'baseRecords.get': larkSchemaEntry('baseRecords.get'),
	'baseRecords.getMany': larkSchemaEntry('baseRecords.getMany'),
	'baseRecords.list': larkSchemaEntry('baseRecords.list'),
	'baseRecords.search': larkSchemaEntry('baseRecords.search'),
	'baseRecords.update': larkSchemaEntry('baseRecords.update'),
	'baseRecords.updateMany': larkSchemaEntry('baseRecords.updateMany'),
	'baseRoleMembers.create': larkSchemaEntry('baseRoleMembers.create'),
	'baseRoleMembers.createMany': larkSchemaEntry('baseRoleMembers.createMany'),
	'baseRoleMembers.delete': larkSchemaEntry('baseRoleMembers.delete'),
	'baseRoleMembers.deleteMany': larkSchemaEntry('baseRoleMembers.deleteMany'),
	'baseRoleMembers.list': larkSchemaEntry('baseRoleMembers.list'),
	'baseRoles.create': larkSchemaEntry('baseRoles.create'),
	'baseRoles.delete': larkSchemaEntry('baseRoles.delete'),
	'baseRoles.list': larkSchemaEntry('baseRoles.list'),
	'baseRoles.update': larkSchemaEntry('baseRoles.update'),
	'baseTables.create': larkSchemaEntry('baseTables.create'),
	'baseTables.createMany': larkSchemaEntry('baseTables.createMany'),
	'baseTables.delete': larkSchemaEntry('baseTables.delete'),
	'baseTables.deleteMany': larkSchemaEntry('baseTables.deleteMany'),
	'baseTables.list': larkSchemaEntry('baseTables.list'),
	'baseTables.rename': larkSchemaEntry('baseTables.rename'),
	'baseViews.create': larkSchemaEntry('baseViews.create'),
	'baseViews.delete': larkSchemaEntry('baseViews.delete'),
	'baseViews.get': larkSchemaEntry('baseViews.get'),
	'baseViews.list': larkSchemaEntry('baseViews.list'),
	'baseViews.update': larkSchemaEntry('baseViews.update'),
	'baseWorkflows.list': larkSchemaEntry('baseWorkflows.list'),
	'baseWorkflows.listBlockWorkflows': larkSchemaEntry(
		'baseWorkflows.listBlockWorkflows',
	),
	'baseWorkflows.update': larkSchemaEntry('baseWorkflows.update'),
	'bases.copy': larkSchemaEntry('bases.copy'),
	'bases.create': larkSchemaEntry('bases.create'),
	'bases.get': larkSchemaEntry('bases.get'),
	'bases.update': larkSchemaEntry('bases.update'),
	'batchMessages.getProgress': larkSchemaEntry('batchMessages.getProgress'),
	'batchMessages.getReadCounts': larkSchemaEntry('batchMessages.getReadCounts'),
	'batchMessages.recall': larkSchemaEntry('batchMessages.recall'),
	'calendarAcls.create': larkSchemaEntry('calendarAcls.create'),
	'calendarAcls.delete': larkSchemaEntry('calendarAcls.delete'),
	'calendarAcls.list': larkSchemaEntry('calendarAcls.list'),
	'calendarAcls.unwatch': larkSchemaEntry('calendarAcls.unwatch'),
	'calendarAcls.watch': larkSchemaEntry('calendarAcls.watch'),
	'calendars.create': larkSchemaEntry('calendars.create'),
	'calendars.createCaldavConfig': larkSchemaEntry(
		'calendars.createCaldavConfig',
	),
	'calendars.delete': larkSchemaEntry('calendars.delete'),
	'calendars.get': larkSchemaEntry('calendars.get'),
	'calendars.getPrimary': larkSchemaEntry('calendars.getPrimary'),
	'calendars.list': larkSchemaEntry('calendars.list'),
	'calendars.search': larkSchemaEntry('calendars.search'),
	'calendars.subscribe': larkSchemaEntry('calendars.subscribe'),
	'calendars.unsubscribe': larkSchemaEntry('calendars.unsubscribe'),
	'calendars.unwatch': larkSchemaEntry('calendars.unwatch'),
	'calendars.update': larkSchemaEntry('calendars.update'),
	'calendars.watch': larkSchemaEntry('calendars.watch'),
	'cellStyles.set': larkSchemaEntry('cellStyles.set'),
	'cellStyles.setMany': larkSchemaEntry('cellStyles.setMany'),
	'cells.merge': larkSchemaEntry('cells.merge'),
	'cells.unmerge': larkSchemaEntry('cells.unmerge'),
	'chatAnnouncements.get': larkSchemaEntry('chatAnnouncements.get'),
	'chatAnnouncements.update': larkSchemaEntry('chatAnnouncements.update'),
	'chatButtons.update': larkSchemaEntry('chatButtons.update'),
	'chatManagers.add': larkSchemaEntry('chatManagers.add'),
	'chatManagers.remove': larkSchemaEntry('chatManagers.remove'),
	'chatMembers.add': larkSchemaEntry('chatMembers.add'),
	'chatMembers.check': larkSchemaEntry('chatMembers.check'),
	'chatMembers.join': larkSchemaEntry('chatMembers.join'),
	'chatMembers.list': larkSchemaEntry('chatMembers.list'),
	'chatMembers.remove': larkSchemaEntry('chatMembers.remove'),
	'chatMenus.create': larkSchemaEntry('chatMenus.create'),
	'chatMenus.delete': larkSchemaEntry('chatMenus.delete'),
	'chatMenus.get': larkSchemaEntry('chatMenus.get'),
	'chatMenus.sort': larkSchemaEntry('chatMenus.sort'),
	'chatMenus.updateItem': larkSchemaEntry('chatMenus.updateItem'),
	'chatModeration.get': larkSchemaEntry('chatModeration.get'),
	'chatModeration.update': larkSchemaEntry('chatModeration.update'),
	'chatTabs.create': larkSchemaEntry('chatTabs.create'),
	'chatTabs.delete': larkSchemaEntry('chatTabs.delete'),
	'chatTabs.list': larkSchemaEntry('chatTabs.list'),
	'chatTabs.sort': larkSchemaEntry('chatTabs.sort'),
	'chatTabs.update': larkSchemaEntry('chatTabs.update'),
	'chatTopNotices.remove': larkSchemaEntry('chatTopNotices.remove'),
	'chatTopNotices.set': larkSchemaEntry('chatTopNotices.set'),
	'chats.create': larkSchemaEntry('chats.create'),
	'chats.delete': larkSchemaEntry('chats.delete'),
	'chats.get': larkSchemaEntry('chats.get'),
	'chats.getShareLink': larkSchemaEntry('chats.getShareLink'),
	'chats.list': larkSchemaEntry('chats.list'),
	'chats.search': larkSchemaEntry('chats.search'),
	'chats.update': larkSchemaEntry('chats.update'),
	'commentReplies.delete': larkSchemaEntry('commentReplies.delete'),
	'commentReplies.list': larkSchemaEntry('commentReplies.list'),
	'commentReplies.update': larkSchemaEntry('commentReplies.update'),
	'comments.create': larkSchemaEntry('comments.create'),
	'comments.get': larkSchemaEntry('comments.get'),
	'comments.getMany': larkSchemaEntry('comments.getMany'),
	'comments.list': larkSchemaEntry('comments.list'),
	'comments.resolve': larkSchemaEntry('comments.resolve'),
	'conditionalFormats.createMany': larkSchemaEntry(
		'conditionalFormats.createMany',
	),
	'conditionalFormats.deleteMany': larkSchemaEntry(
		'conditionalFormats.deleteMany',
	),
	'conditionalFormats.list': larkSchemaEntry('conditionalFormats.list'),
	'conditionalFormats.updateMany': larkSchemaEntry(
		'conditionalFormats.updateMany',
	),
	'contactScopes.list': larkSchemaEntry('contactScopes.list'),
	'customAttributes.list': larkSchemaEntry('customAttributes.list'),
	'dataValidations.create': larkSchemaEntry('dataValidations.create'),
	'dataValidations.deleteMany': larkSchemaEntry('dataValidations.deleteMany'),
	'dataValidations.list': larkSchemaEntry('dataValidations.list'),
	'dataValidations.update': larkSchemaEntry('dataValidations.update'),
	'departments.create': larkSchemaEntry('departments.create'),
	'departments.delete': larkSchemaEntry('departments.delete'),
	'departments.get': larkSchemaEntry('departments.get'),
	'departments.getMany': larkSchemaEntry('departments.getMany'),
	'departments.listChildren': larkSchemaEntry('departments.listChildren'),
	'departments.listParents': larkSchemaEntry('departments.listParents'),
	'departments.replace': larkSchemaEntry('departments.replace'),
	'departments.search': larkSchemaEntry('departments.search'),
	'departments.unbindChat': larkSchemaEntry('departments.unbindChat'),
	'departments.update': larkSchemaEntry('departments.update'),
	'departments.updateId': larkSchemaEntry('departments.updateId'),
	'dimensions.add': larkSchemaEntry('dimensions.add'),
	'dimensions.delete': larkSchemaEntry('dimensions.delete'),
	'dimensions.insert': larkSchemaEntry('dimensions.insert'),
	'dimensions.update': larkSchemaEntry('dimensions.update'),
	'documentBlocks.createChildren': larkSchemaEntry(
		'documentBlocks.createChildren',
	),
	'documentBlocks.createDescendants': larkSchemaEntry(
		'documentBlocks.createDescendants',
	),
	'documentBlocks.deleteChildren': larkSchemaEntry(
		'documentBlocks.deleteChildren',
	),
	'documentBlocks.get': larkSchemaEntry('documentBlocks.get'),
	'documentBlocks.list': larkSchemaEntry('documentBlocks.list'),
	'documentBlocks.listChildren': larkSchemaEntry('documentBlocks.listChildren'),
	'documentBlocks.update': larkSchemaEntry('documentBlocks.update'),
	'documentBlocks.updateMany': larkSchemaEntry('documentBlocks.updateMany'),
	'documents.convertToBlocks': larkSchemaEntry('documents.convertToBlocks'),
	'documents.create': larkSchemaEntry('documents.create'),
	'documents.get': larkSchemaEntry('documents.get'),
	'documents.getContent': larkSchemaEntry('documents.getContent'),
	'documents.getRawContent': larkSchemaEntry('documents.getRawContent'),
	'documents.search': larkSchemaEntry('documents.search'),
	'driveEvents.getStatus': larkSchemaEntry('driveEvents.getStatus'),
	'driveEvents.subscribe': larkSchemaEntry('driveEvents.subscribe'),
	'driveEvents.unsubscribe': larkSchemaEntry('driveEvents.unsubscribe'),
	'employeeTypes.create': larkSchemaEntry('employeeTypes.create'),
	'employeeTypes.delete': larkSchemaEntry('employeeTypes.delete'),
	'employeeTypes.list': larkSchemaEntry('employeeTypes.list'),
	'employeeTypes.update': larkSchemaEntry('employeeTypes.update'),
	'eventAttendees.add': larkSchemaEntry('eventAttendees.add'),
	'eventAttendees.list': larkSchemaEntry('eventAttendees.list'),
	'eventAttendees.listChatMembers': larkSchemaEntry(
		'eventAttendees.listChatMembers',
	),
	'eventAttendees.removeMany': larkSchemaEntry('eventAttendees.removeMany'),
	'events.create': larkSchemaEntry('events.create'),
	'events.createMeetingChat': larkSchemaEntry('events.createMeetingChat'),
	'events.createMeetingMinutes': larkSchemaEntry('events.createMeetingMinutes'),
	'events.delete': larkSchemaEntry('events.delete'),
	'events.deleteMeetingChat': larkSchemaEntry('events.deleteMeetingChat'),
	'events.get': larkSchemaEntry('events.get'),
	'events.list': larkSchemaEntry('events.list'),
	'events.listInstanceView': larkSchemaEntry('events.listInstanceView'),
	'events.listInstances': larkSchemaEntry('events.listInstances'),
	'events.search': larkSchemaEntry('events.search'),
	'events.unwatch': larkSchemaEntry('events.unwatch'),
	'events.update': larkSchemaEntry('events.update'),
	'events.watch': larkSchemaEntry('events.watch'),
	'exchangeBindings.create': larkSchemaEntry('exchangeBindings.create'),
	'exchangeBindings.delete': larkSchemaEntry('exchangeBindings.delete'),
	'exchangeBindings.get': larkSchemaEntry('exchangeBindings.get'),
	'exportTasks.create': larkSchemaEntry('exportTasks.create'),
	'exportTasks.download': larkSchemaEntry('exportTasks.download'),
	'exportTasks.get': larkSchemaEntry('exportTasks.get'),
	'externalApprovals.checkInstances': larkSchemaEntry(
		'externalApprovals.checkInstances',
	),
	'externalApprovals.create': larkSchemaEntry('externalApprovals.create'),
	'externalApprovals.syncInstance': larkSchemaEntry(
		'externalApprovals.syncInstance',
	),
	'feedCards.update': larkSchemaEntry('feedCards.update'),
	'fileSubscriptions.create': larkSchemaEntry('fileSubscriptions.create'),
	'fileSubscriptions.update': larkSchemaEntry('fileSubscriptions.update'),
	'fileVersions.create': larkSchemaEntry('fileVersions.create'),
	'fileVersions.delete': larkSchemaEntry('fileVersions.delete'),
	'fileVersions.get': larkSchemaEntry('fileVersions.get'),
	'fileVersions.list': larkSchemaEntry('fileVersions.list'),
	'files.copy': larkSchemaEntry('files.copy'),
	'files.createFolder': larkSchemaEntry('files.createFolder'),
	'files.delete': larkSchemaEntry('files.delete'),
	'files.download': larkSchemaEntry('files.download'),
	'files.getMetas': larkSchemaEntry('files.getMetas'),
	'files.getStatistics': larkSchemaEntry('files.getStatistics'),
	'files.getSubscription': larkSchemaEntry('files.getSubscription'),
	'files.getTaskStatus': larkSchemaEntry('files.getTaskStatus'),
	'files.list': larkSchemaEntry('files.list'),
	'files.move': larkSchemaEntry('files.move'),
	'files.subscribe': larkSchemaEntry('files.subscribe'),
	'files.unsubscribe': larkSchemaEntry('files.unsubscribe'),
	'files.upload': larkSchemaEntry('files.upload'),
	'files.uploadFinish': larkSchemaEntry('files.uploadFinish'),
	'files.uploadPart': larkSchemaEntry('files.uploadPart'),
	'files.uploadPrepare': larkSchemaEntry('files.uploadPrepare'),
	'filterViewConditions.create': larkSchemaEntry('filterViewConditions.create'),
	'filterViewConditions.delete': larkSchemaEntry('filterViewConditions.delete'),
	'filterViewConditions.get': larkSchemaEntry('filterViewConditions.get'),
	'filterViewConditions.query': larkSchemaEntry('filterViewConditions.query'),
	'filterViewConditions.update': larkSchemaEntry('filterViewConditions.update'),
	'filterViews.create': larkSchemaEntry('filterViews.create'),
	'filterViews.delete': larkSchemaEntry('filterViews.delete'),
	'filterViews.get': larkSchemaEntry('filterViews.get'),
	'filterViews.query': larkSchemaEntry('filterViews.query'),
	'filterViews.update': larkSchemaEntry('filterViews.update'),
	'floatImages.create': larkSchemaEntry('floatImages.create'),
	'floatImages.delete': larkSchemaEntry('floatImages.delete'),
	'floatImages.get': larkSchemaEntry('floatImages.get'),
	'floatImages.query': larkSchemaEntry('floatImages.query'),
	'floatImages.update': larkSchemaEntry('floatImages.update'),
	'freebusy.list': larkSchemaEntry('freebusy.list'),
	'functionalRoles.addMembers': larkSchemaEntry('functionalRoles.addMembers'),
	'functionalRoles.create': larkSchemaEntry('functionalRoles.create'),
	'functionalRoles.delete': larkSchemaEntry('functionalRoles.delete'),
	'functionalRoles.getMember': larkSchemaEntry('functionalRoles.getMember'),
	'functionalRoles.listMembers': larkSchemaEntry('functionalRoles.listMembers'),
	'functionalRoles.removeMembers': larkSchemaEntry(
		'functionalRoles.removeMembers',
	),
	'functionalRoles.setMemberScopes': larkSchemaEntry(
		'functionalRoles.setMemberScopes',
	),
	'functionalRoles.update': larkSchemaEntry('functionalRoles.update'),
	'groupAnnouncements.createChildren': larkSchemaEntry(
		'groupAnnouncements.createChildren',
	),
	'groupAnnouncements.deleteChildren': larkSchemaEntry(
		'groupAnnouncements.deleteChildren',
	),
	'groupAnnouncements.get': larkSchemaEntry('groupAnnouncements.get'),
	'groupAnnouncements.getBlock': larkSchemaEntry('groupAnnouncements.getBlock'),
	'groupAnnouncements.listBlocks': larkSchemaEntry(
		'groupAnnouncements.listBlocks',
	),
	'groupAnnouncements.listChildren': larkSchemaEntry(
		'groupAnnouncements.listChildren',
	),
	'groupAnnouncements.updateBlocks': larkSchemaEntry(
		'groupAnnouncements.updateBlocks',
	),
	'images.download': larkSchemaEntry('images.download'),
	'images.upload': larkSchemaEntry('images.upload'),
	'importTasks.create': larkSchemaEntry('importTasks.create'),
	'importTasks.get': larkSchemaEntry('importTasks.get'),
	'mailContacts.create': larkSchemaEntry('mailContacts.create'),
	'mailContacts.delete': larkSchemaEntry('mailContacts.delete'),
	'mailContacts.list': larkSchemaEntry('mailContacts.list'),
	'mailContacts.update': larkSchemaEntry('mailContacts.update'),
	'mailDrafts.cancelScheduledSend': larkSchemaEntry(
		'mailDrafts.cancelScheduledSend',
	),
	'mailDrafts.create': larkSchemaEntry('mailDrafts.create'),
	'mailDrafts.get': larkSchemaEntry('mailDrafts.get'),
	'mailDrafts.send': larkSchemaEntry('mailDrafts.send'),
	'mailDrafts.update': larkSchemaEntry('mailDrafts.update'),
	'mailEvents.getSubscription': larkSchemaEntry('mailEvents.getSubscription'),
	'mailEvents.subscribe': larkSchemaEntry('mailEvents.subscribe'),
	'mailEvents.unsubscribe': larkSchemaEntry('mailEvents.unsubscribe'),
	'mailFolders.create': larkSchemaEntry('mailFolders.create'),
	'mailFolders.delete': larkSchemaEntry('mailFolders.delete'),
	'mailFolders.list': larkSchemaEntry('mailFolders.list'),
	'mailFolders.update': larkSchemaEntry('mailFolders.update'),
	'mailGroupAliases.create': larkSchemaEntry('mailGroupAliases.create'),
	'mailGroupAliases.delete': larkSchemaEntry('mailGroupAliases.delete'),
	'mailGroupAliases.list': larkSchemaEntry('mailGroupAliases.list'),
	'mailGroupManagers.createMany': larkSchemaEntry(
		'mailGroupManagers.createMany',
	),
	'mailGroupManagers.deleteMany': larkSchemaEntry(
		'mailGroupManagers.deleteMany',
	),
	'mailGroupManagers.list': larkSchemaEntry('mailGroupManagers.list'),
	'mailGroupMembers.create': larkSchemaEntry('mailGroupMembers.create'),
	'mailGroupMembers.createMany': larkSchemaEntry('mailGroupMembers.createMany'),
	'mailGroupMembers.delete': larkSchemaEntry('mailGroupMembers.delete'),
	'mailGroupMembers.deleteMany': larkSchemaEntry('mailGroupMembers.deleteMany'),
	'mailGroupMembers.get': larkSchemaEntry('mailGroupMembers.get'),
	'mailGroupMembers.list': larkSchemaEntry('mailGroupMembers.list'),
	'mailGroupPermissionMembers.create': larkSchemaEntry(
		'mailGroupPermissionMembers.create',
	),
	'mailGroupPermissionMembers.createMany': larkSchemaEntry(
		'mailGroupPermissionMembers.createMany',
	),
	'mailGroupPermissionMembers.delete': larkSchemaEntry(
		'mailGroupPermissionMembers.delete',
	),
	'mailGroupPermissionMembers.deleteMany': larkSchemaEntry(
		'mailGroupPermissionMembers.deleteMany',
	),
	'mailGroupPermissionMembers.get': larkSchemaEntry(
		'mailGroupPermissionMembers.get',
	),
	'mailGroupPermissionMembers.list': larkSchemaEntry(
		'mailGroupPermissionMembers.list',
	),
	'mailGroups.create': larkSchemaEntry('mailGroups.create'),
	'mailGroups.delete': larkSchemaEntry('mailGroups.delete'),
	'mailGroups.get': larkSchemaEntry('mailGroups.get'),
	'mailGroups.list': larkSchemaEntry('mailGroups.list'),
	'mailGroups.replace': larkSchemaEntry('mailGroups.replace'),
	'mailGroups.update': larkSchemaEntry('mailGroups.update'),
	'mailMessages.get': larkSchemaEntry('mailMessages.get'),
	'mailMessages.getAttachmentUrls': larkSchemaEntry(
		'mailMessages.getAttachmentUrls',
	),
	'mailMessages.getMany': larkSchemaEntry('mailMessages.getMany'),
	'mailMessages.getSendStatus': larkSchemaEntry('mailMessages.getSendStatus'),
	'mailMessages.list': larkSchemaEntry('mailMessages.list'),
	'mailMessages.listByCard': larkSchemaEntry('mailMessages.listByCard'),
	'mailMessages.listThread': larkSchemaEntry('mailMessages.listThread'),
	'mailMessages.search': larkSchemaEntry('mailMessages.search'),
	'mailMessages.send': larkSchemaEntry('mailMessages.send'),
	'mailMessages.update': larkSchemaEntry('mailMessages.update'),
	'mailMessages.updateMany': larkSchemaEntry('mailMessages.updateMany'),
	'mailRules.create': larkSchemaEntry('mailRules.create'),
	'mailRules.delete': larkSchemaEntry('mailRules.delete'),
	'mailRules.list': larkSchemaEntry('mailRules.list'),
	'mailRules.reorder': larkSchemaEntry('mailRules.reorder'),
	'mailRules.update': larkSchemaEntry('mailRules.update'),
	'mailTemplates.create': larkSchemaEntry('mailTemplates.create'),
	'mailTemplates.get': larkSchemaEntry('mailTemplates.get'),
	'mailTemplates.update': larkSchemaEntry('mailTemplates.update'),
	'mailboxAliases.create': larkSchemaEntry('mailboxAliases.create'),
	'mailboxAliases.delete': larkSchemaEntry('mailboxAliases.delete'),
	'mailboxAliases.list': larkSchemaEntry('mailboxAliases.list'),
	'mailboxes.deleteFromRecycleBin': larkSchemaEntry(
		'mailboxes.deleteFromRecycleBin',
	),
	'mailboxes.getProfile': larkSchemaEntry('mailboxes.getProfile'),
	'mailboxes.listAccessible': larkSchemaEntry('mailboxes.listAccessible'),
	'mailboxes.listSignatures': larkSchemaEntry('mailboxes.listSignatures'),
	'mailboxes.queryAddresses': larkSchemaEntry('mailboxes.queryAddresses'),
	'mailboxes.searchRecipients': larkSchemaEntry('mailboxes.searchRecipients'),
	'media.download': larkSchemaEntry('media.download'),
	'media.getDownloadUrls': larkSchemaEntry('media.getDownloadUrls'),
	'media.upload': larkSchemaEntry('media.upload'),
	'media.uploadFinish': larkSchemaEntry('media.uploadFinish'),
	'media.uploadPart': larkSchemaEntry('media.uploadPart'),
	'media.uploadPrepare': larkSchemaEntry('media.uploadPrepare'),
	'messageFiles.download': larkSchemaEntry('messageFiles.download'),
	'messageFiles.upload': larkSchemaEntry('messageFiles.upload'),
	'messageReactions.create': larkSchemaEntry('messageReactions.create'),
	'messageReactions.delete': larkSchemaEntry('messageReactions.delete'),
	'messageReactions.list': larkSchemaEntry('messageReactions.list'),
	'messageResources.download': larkSchemaEntry('messageResources.download'),
	'messages.buzz': larkSchemaEntry('messages.buzz'),
	'messages.create': larkSchemaEntry('messages.create'),
	'messages.edit': larkSchemaEntry('messages.edit'),
	'messages.forward': larkSchemaEntry('messages.forward'),
	'messages.get': larkSchemaEntry('messages.get'),
	'messages.list': larkSchemaEntry('messages.list'),
	'messages.listReaders': larkSchemaEntry('messages.listReaders'),
	'messages.mergeForward': larkSchemaEntry('messages.mergeForward'),
	'messages.recall': larkSchemaEntry('messages.recall'),
	'messages.reply': larkSchemaEntry('messages.reply'),
	'messages.updateCard': larkSchemaEntry('messages.updateCard'),
	'permissions.addMember': larkSchemaEntry('permissions.addMember'),
	'permissions.removeMember': larkSchemaEntry('permissions.removeMember'),
	'permissions.updateMember': larkSchemaEntry('permissions.updateMember'),
	'permissions.updatePublic': larkSchemaEntry('permissions.updatePublic'),
	'pins.create': larkSchemaEntry('pins.create'),
	'pins.delete': larkSchemaEntry('pins.delete'),
	'pins.list': larkSchemaEntry('pins.list'),
	'protectedRanges.create': larkSchemaEntry('protectedRanges.create'),
	'protectedRanges.deleteMany': larkSchemaEntry('protectedRanges.deleteMany'),
	'protectedRanges.getMany': larkSchemaEntry('protectedRanges.getMany'),
	'protectedRanges.updateMany': larkSchemaEntry('protectedRanges.updateMany'),
	'publicMailboxAliases.create': larkSchemaEntry('publicMailboxAliases.create'),
	'publicMailboxAliases.delete': larkSchemaEntry('publicMailboxAliases.delete'),
	'publicMailboxAliases.list': larkSchemaEntry('publicMailboxAliases.list'),
	'publicMailboxMembers.clear': larkSchemaEntry('publicMailboxMembers.clear'),
	'publicMailboxMembers.create': larkSchemaEntry('publicMailboxMembers.create'),
	'publicMailboxMembers.createMany': larkSchemaEntry(
		'publicMailboxMembers.createMany',
	),
	'publicMailboxMembers.delete': larkSchemaEntry('publicMailboxMembers.delete'),
	'publicMailboxMembers.deleteMany': larkSchemaEntry(
		'publicMailboxMembers.deleteMany',
	),
	'publicMailboxMembers.get': larkSchemaEntry('publicMailboxMembers.get'),
	'publicMailboxMembers.list': larkSchemaEntry('publicMailboxMembers.list'),
	'publicMailboxes.create': larkSchemaEntry('publicMailboxes.create'),
	'publicMailboxes.delete': larkSchemaEntry('publicMailboxes.delete'),
	'publicMailboxes.get': larkSchemaEntry('publicMailboxes.get'),
	'publicMailboxes.list': larkSchemaEntry('publicMailboxes.list'),
	'publicMailboxes.moveToRecycleBin': larkSchemaEntry(
		'publicMailboxes.moveToRecycleBin',
	),
	'publicMailboxes.replace': larkSchemaEntry('publicMailboxes.replace'),
	'publicMailboxes.update': larkSchemaEntry('publicMailboxes.update'),
	'sheetFilters.create': larkSchemaEntry('sheetFilters.create'),
	'sheetFilters.delete': larkSchemaEntry('sheetFilters.delete'),
	'sheetFilters.get': larkSchemaEntry('sheetFilters.get'),
	'sheetFilters.update': larkSchemaEntry('sheetFilters.update'),
	'sheets.batchUpdate': larkSchemaEntry('sheets.batchUpdate'),
	'sheets.find': larkSchemaEntry('sheets.find'),
	'sheets.get': larkSchemaEntry('sheets.get'),
	'sheets.moveDimension': larkSchemaEntry('sheets.moveDimension'),
	'sheets.query': larkSchemaEntry('sheets.query'),
	'sheets.replace': larkSchemaEntry('sheets.replace'),
	'spreadsheets.create': larkSchemaEntry('spreadsheets.create'),
	'spreadsheets.getImportResult': larkSchemaEntry(
		'spreadsheets.getImportResult',
	),
	'spreadsheets.getMetaInfo': larkSchemaEntry('spreadsheets.getMetaInfo'),
	'spreadsheets.import': larkSchemaEntry('spreadsheets.import'),
	'spreadsheets.updateProperties': larkSchemaEntry(
		'spreadsheets.updateProperties',
	),
	'taskAttachments.delete': larkSchemaEntry('taskAttachments.delete'),
	'taskAttachments.get': larkSchemaEntry('taskAttachments.get'),
	'taskAttachments.list': larkSchemaEntry('taskAttachments.list'),
	'taskAttachments.upload': larkSchemaEntry('taskAttachments.upload'),
	'taskComments.create': larkSchemaEntry('taskComments.create'),
	'taskComments.delete': larkSchemaEntry('taskComments.delete'),
	'taskComments.get': larkSchemaEntry('taskComments.get'),
	'taskComments.list': larkSchemaEntry('taskComments.list'),
	'taskComments.update': larkSchemaEntry('taskComments.update'),
	'taskCustomFields.addToResource': larkSchemaEntry(
		'taskCustomFields.addToResource',
	),
	'taskCustomFields.create': larkSchemaEntry('taskCustomFields.create'),
	'taskCustomFields.createOption': larkSchemaEntry(
		'taskCustomFields.createOption',
	),
	'taskCustomFields.get': larkSchemaEntry('taskCustomFields.get'),
	'taskCustomFields.list': larkSchemaEntry('taskCustomFields.list'),
	'taskCustomFields.removeFromResource': larkSchemaEntry(
		'taskCustomFields.removeFromResource',
	),
	'taskCustomFields.update': larkSchemaEntry('taskCustomFields.update'),
	'taskCustomFields.updateOption': larkSchemaEntry(
		'taskCustomFields.updateOption',
	),
	'taskSections.create': larkSchemaEntry('taskSections.create'),
	'taskSections.delete': larkSchemaEntry('taskSections.delete'),
	'taskSections.get': larkSchemaEntry('taskSections.get'),
	'taskSections.list': larkSchemaEntry('taskSections.list'),
	'taskSections.listTasks': larkSchemaEntry('taskSections.listTasks'),
	'taskSections.update': larkSchemaEntry('taskSections.update'),
	'tasklistSubscriptions.create': larkSchemaEntry(
		'tasklistSubscriptions.create',
	),
	'tasklistSubscriptions.delete': larkSchemaEntry(
		'tasklistSubscriptions.delete',
	),
	'tasklistSubscriptions.get': larkSchemaEntry('tasklistSubscriptions.get'),
	'tasklistSubscriptions.list': larkSchemaEntry('tasklistSubscriptions.list'),
	'tasklistSubscriptions.update': larkSchemaEntry(
		'tasklistSubscriptions.update',
	),
	'tasklists.addMembers': larkSchemaEntry('tasklists.addMembers'),
	'tasklists.create': larkSchemaEntry('tasklists.create'),
	'tasklists.delete': larkSchemaEntry('tasklists.delete'),
	'tasklists.get': larkSchemaEntry('tasklists.get'),
	'tasklists.list': larkSchemaEntry('tasklists.list'),
	'tasklists.listTasks': larkSchemaEntry('tasklists.listTasks'),
	'tasklists.removeMembers': larkSchemaEntry('tasklists.removeMembers'),
	'tasklists.search': larkSchemaEntry('tasklists.search'),
	'tasklists.update': larkSchemaEntry('tasklists.update'),
	'tasks.addDependencies': larkSchemaEntry('tasks.addDependencies'),
	'tasks.addMembers': larkSchemaEntry('tasks.addMembers'),
	'tasks.addReminders': larkSchemaEntry('tasks.addReminders'),
	'tasks.addTasklist': larkSchemaEntry('tasks.addTasklist'),
	'tasks.create': larkSchemaEntry('tasks.create'),
	'tasks.createSubtask': larkSchemaEntry('tasks.createSubtask'),
	'tasks.delete': larkSchemaEntry('tasks.delete'),
	'tasks.get': larkSchemaEntry('tasks.get'),
	'tasks.list': larkSchemaEntry('tasks.list'),
	'tasks.listRelated': larkSchemaEntry('tasks.listRelated'),
	'tasks.listSubtasks': larkSchemaEntry('tasks.listSubtasks'),
	'tasks.listTasklists': larkSchemaEntry('tasks.listTasklists'),
	'tasks.removeDependencies': larkSchemaEntry('tasks.removeDependencies'),
	'tasks.removeMembers': larkSchemaEntry('tasks.removeMembers'),
	'tasks.removeReminders': larkSchemaEntry('tasks.removeReminders'),
	'tasks.removeTasklist': larkSchemaEntry('tasks.removeTasklist'),
	'tasks.search': larkSchemaEntry('tasks.search'),
	'tasks.setParent': larkSchemaEntry('tasks.setParent'),
	'tasks.subscribeEvents': larkSchemaEntry('tasks.subscribeEvents'),
	'tasks.update': larkSchemaEntry('tasks.update'),
	'threads.forward': larkSchemaEntry('threads.forward'),
	'timeoffEvents.create': larkSchemaEntry('timeoffEvents.create'),
	'timeoffEvents.delete': larkSchemaEntry('timeoffEvents.delete'),
	'userGroups.addMember': larkSchemaEntry('userGroups.addMember'),
	'userGroups.addMembers': larkSchemaEntry('userGroups.addMembers'),
	'userGroups.create': larkSchemaEntry('userGroups.create'),
	'userGroups.delete': larkSchemaEntry('userGroups.delete'),
	'userGroups.get': larkSchemaEntry('userGroups.get'),
	'userGroups.list': larkSchemaEntry('userGroups.list'),
	'userGroups.listMembers': larkSchemaEntry('userGroups.listMembers'),
	'userGroups.removeMember': larkSchemaEntry('userGroups.removeMember'),
	'userGroups.removeMembers': larkSchemaEntry('userGroups.removeMembers'),
	'userGroups.update': larkSchemaEntry('userGroups.update'),
	'users.create': larkSchemaEntry('users.create'),
	'users.delete': larkSchemaEntry('users.delete'),
	'users.findIds': larkSchemaEntry('users.findIds'),
	'users.get': larkSchemaEntry('users.get'),
	'users.getMany': larkSchemaEntry('users.getMany'),
	'users.getMe': larkSchemaEntry('users.getMe'),
	'users.listByDepartment': larkSchemaEntry('users.listByDepartment'),
	'users.replace': larkSchemaEntry('users.replace'),
	'users.resurrect': larkSchemaEntry('users.resurrect'),
	'users.update': larkSchemaEntry('users.update'),
	'users.updateId': larkSchemaEntry('users.updateId'),
	'values.append': larkSchemaEntry('values.append'),
	'values.get': larkSchemaEntry('values.get'),
	'values.getMany': larkSchemaEntry('values.getMany'),
	'values.prepend': larkSchemaEntry('values.prepend'),
	'values.write': larkSchemaEntry('values.write'),
	'values.writeImage': larkSchemaEntry('values.writeImage'),
	'values.writeMany': larkSchemaEntry('values.writeMany'),
	'whiteboards.createDiagram': larkSchemaEntry('whiteboards.createDiagram'),
	'whiteboards.createNodes': larkSchemaEntry('whiteboards.createNodes'),
	'whiteboards.deleteNodes': larkSchemaEntry('whiteboards.deleteNodes'),
	'whiteboards.downloadImage': larkSchemaEntry('whiteboards.downloadImage'),
	'whiteboards.getTheme': larkSchemaEntry('whiteboards.getTheme'),
	'whiteboards.listNodes': larkSchemaEntry('whiteboards.listNodes'),
	'whiteboards.updateTheme': larkSchemaEntry('whiteboards.updateTheme'),
	'wikiNodes.copy': larkSchemaEntry('wikiNodes.copy'),
	'wikiNodes.create': larkSchemaEntry('wikiNodes.create'),
	'wikiNodes.getTask': larkSchemaEntry('wikiNodes.getTask'),
	'wikiNodes.list': larkSchemaEntry('wikiNodes.list'),
	'wikiNodes.move': larkSchemaEntry('wikiNodes.move'),
	'wikiNodes.moveDocToWiki': larkSchemaEntry('wikiNodes.moveDocToWiki'),
	'wikiNodes.updateTitle': larkSchemaEntry('wikiNodes.updateTitle'),
	'wikiSpaces.addMember': larkSchemaEntry('wikiSpaces.addMember'),
	'wikiSpaces.create': larkSchemaEntry('wikiSpaces.create'),
	'wikiSpaces.get': larkSchemaEntry('wikiSpaces.get'),
	'wikiSpaces.getNode': larkSchemaEntry('wikiSpaces.getNode'),
	'wikiSpaces.list': larkSchemaEntry('wikiSpaces.list'),
	'wikiSpaces.removeMember': larkSchemaEntry('wikiSpaces.removeMember'),
	'wikiSpaces.updateSettings': larkSchemaEntry('wikiSpaces.updateSettings'),
} satisfies RequiredPluginEndpointSchemas<typeof larkEndpointsNested>;

export const larkEndpointMeta = {
	'appFeedCards.create': {
		riskLevel: 'destructive',
		description:
			"Create app feed card. The feed card appears in the users' Lark message list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:app_feed_card:write`. Rate limit: 10 per second.",
	},
	'appFeedCards.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete app feed card. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:app_feed_card:write`. Rate limit: 10 per second.',
	},
	'appFeedCards.updateMany': {
		riskLevel: 'destructive',
		description:
			"Update app feed card. The change is shown in the users' Lark message list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:app_feed_card:write`. Rate limit: 10 per second.",
	},
	'approvalComments.create': {
		riskLevel: 'destructive',
		description:
			'Create comments. The comment is shown to everyone on the request; people it mentions are notified. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `contact:user.employee_id:readonly`.',
	},
	'approvalComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete comments. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `contact:user.employee_id:readonly`.',
	},
	'approvalComments.list': {
		riskLevel: 'read',
		description:
			'Receive comments. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalComments.removeAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clear comments. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `contact:user.employee_id:readonly`.',
	},
	'approvalInstances.addApprovers': {
		riskLevel: 'destructive',
		description:
			'Add approvers. A single approval task can be signed. It adds approvers to the request, who are notified. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`.',
	},
	'approvalInstances.cancel': {
		riskLevel: 'destructive',
		description:
			'Revoke approval instances. It withdraws the request; approvers are notified. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalInstances.cancelAsUser': {
		riskLevel: 'destructive',
		description:
			'Revoke approval instances (user-scoped). It withdraws the request; approvers are notified. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:instance:write`. Rate limit: 100 per minute.',
	},
	'approvalInstances.cc': {
		riskLevel: 'destructive',
		description:
			'Notify someone of approval instances. Lark sends the request to the people copied. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalInstances.ccAsUser': {
		riskLevel: 'destructive',
		description:
			'Notify someone of approval instances (user-scoped). Lark sends the request to the people copied. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:instance:write`. Rate limit: 100 per minute.',
	},
	'approvalInstances.create': {
		riskLevel: 'destructive',
		description:
			'Create an approval instance. It submits the request and notifies its approvers. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:instance`. Rate limit: 100 per minute.',
	},
	'approvalInstances.get': {
		riskLevel: 'read',
		description:
			'Obtain details of an approval instance. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:approval:readonly`, `approval:instance`, `contact:user.employee_id:readonly`.',
	},
	'approvalInstances.getAsUser': {
		riskLevel: 'read',
		description:
			'Obtain details of an approval instance (user-scoped). Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:instance:read`. Rate limit: 1000 per minute & 50 per second.',
	},
	'approvalInstances.listIds': {
		riskLevel: 'read',
		description:
			'Obtain IDs of multiple approval instances. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`.',
	},
	'approvalInstances.listInitiated': {
		riskLevel: 'read',
		description:
			"Query the user's list of initiated approvals. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:instance:read`. Rate limit: 1000 per minute & 50 per second.",
	},
	'approvalInstances.preview': {
		riskLevel: 'read',
		description:
			'Preview approval instances. You can preview the approval process before submitting an approval. Or you can preview the subsequent processe at current approval node after submitting an approval. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`.',
	},
	'approvalInstances.remind': {
		riskLevel: 'destructive',
		description:
			'approval urge. Lark reminds the approvers. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:instance:write`. Rate limit: 100 per minute.',
	},
	'approvalInstances.rollback': {
		riskLevel: 'destructive',
		description:
			'Return approval task. It sends the request back to an earlier step. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalInstances.search': {
		riskLevel: 'read',
		description:
			'List of instances. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval.list:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'approvalInstances.searchCc': {
		riskLevel: 'read',
		description:
			'List of cc information. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval.list:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalTasks.addApproversAsUser': {
		riskLevel: 'destructive',
		description:
			'Add approvers(user-scoped). It adds approvers to the request, who are notified. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'approvalTasks.approve': {
		riskLevel: 'destructive',
		description:
			'Agree to approval task. It approves the request step (the decision is recorded). Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalTasks.approveAsUser': {
		riskLevel: 'destructive',
		description:
			'Approval of the task (user-scoped). It approves the request step (the decision is recorded). Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:task:write`. Rate limit: 100 per minute.',
	},
	'approvalTasks.listForUser': {
		riskLevel: 'read',
		description:
			"Query the user's task list. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:task:read`. Rate limit: 1000 per minute & 50 per second.",
	},
	'approvalTasks.query': {
		riskLevel: 'read',
		description:
			"Query the user's task list. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.",
	},
	'approvalTasks.reject': {
		riskLevel: 'destructive',
		description:
			'Refuse to approve tasks. It rejects the request (the decision is recorded). Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalTasks.rejectAsUser': {
		riskLevel: 'destructive',
		description:
			'Refuse to approve tasks (user-scoped). It rejects the request (the decision is recorded). Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:task:write`. Rate limit: 100 per minute.',
	},
	'approvalTasks.resubmit': {
		riskLevel: 'destructive',
		description:
			'Resubmit the task for approval. It resubmits the returned request to its approvers. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalTasks.rollbackAsUser': {
		riskLevel: 'destructive',
		description:
			'Return approval task(user-scoped). It sends the request back to an earlier step. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'approvalTasks.search': {
		riskLevel: 'read',
		description:
			'List of tasks. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `approval:approval.list:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalTasks.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfer the approval task. It hands the approval to another person, who is notified. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`, `contact:user.employee_id:readonly`.',
	},
	'approvalTasks.transferAsUser': {
		riskLevel: 'destructive',
		description:
			'Transfer the approval task(user-scoped). It hands the approval to another person, who is notified. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `approval:task:write`. Rate limit: 100 per minute.',
	},
	'approvals.create': {
		riskLevel: 'destructive',
		description:
			'Create an approval definition. It creates an approval process that people in the organization can submit. With the `approval_code` of an existing definition it replaces that definition in full. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:definition`. Rate limit: 1000 per minute & 50 per second.',
	},
	'approvals.get': {
		riskLevel: 'read',
		description:
			'View approval definitions. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:approval:readonly`, `approval:definition`, `contact:user.employee_id:readonly`.',
	},
	'approvals.subscribe': {
		riskLevel: 'destructive',
		description:
			"Subscribe to approval events. Lark sends the approval's events to the app's callback address. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`.",
	},
	'approvals.unsubscribe': {
		riskLevel: 'write',
		description:
			'Unsubscribe from approval events. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`.',
	},
	'baseDashboards.copy': {
		riskLevel: 'write',
		description:
			'Copy dashboards. This interface is used to duplicate a new dashboard from an existing dashboard. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseDashboards.list': {
		riskLevel: 'read',
		description:
			'List dashboards. According to app_token, get all dashboards under app. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseFields.create': {
		riskLevel: 'write',
		description:
			'Create field. Create a field. Scopes (any one): `base:field:create`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseFields.createGroup': {
		riskLevel: 'write',
		description:
			'Create field group. Scopes (any one): `base:field_group:create`. Rate limit: 10 per second.',
	},
	'baseFields.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete field. Delete a field. Scopes (any one): `base:field:delete`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseFields.list': {
		riskLevel: 'read',
		description:
			'List fields. Get all fields according to app_token and table_id. Scopes (any one): `base:field:read`, `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseFields.update': {
		riskLevel: 'write',
		description:
			'Update field. Update a field. Scopes (any one): `base:field:update`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseForms.get': {
		riskLevel: 'read',
		description:
			'List form. Give form according to app_token, table_id and form_id. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseForms.listFields': {
		riskLevel: 'read',
		description:
			'List form fields. Give all form fields according to app_token, table_id and form_id. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseForms.update': {
		riskLevel: 'destructive',
		description:
			'Patch form. Update a form. `shared` and `shared_limit` open the form to people outside the base. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseForms.updateField': {
		riskLevel: 'write',
		description:
			'Patch form fields. Update a form field. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseForms.upgrade': {
		riskLevel: 'write',
		description:
			'Upgrade form. Scopes (any one): `base:form:update`. Rate limit: 20 per second.',
	},
	'baseRecords.create': {
		riskLevel: 'write',
		description:
			'Create a record. Scopes (any one): `base:record:create`, `bitable:app`. Rate limit: 50 per second.',
	},
	'baseRecords.createMany': {
		riskLevel: 'write',
		description:
			'Create records,up to 500 lines at a time. Scopes (any one): `base:record:create`, `bitable:app`. Rate limit: 50 per second.',
	},
	'baseRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a record. Scopes (any one): `base:record:delete`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseRecords.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete records,up to 500 lines at a time. Scopes (any one): `base:record:delete`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseRecords.get': {
		riskLevel: 'read',
		description:
			'Get records. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseRecords.getMany': {
		riskLevel: 'read',
		description:
			'Batch get records. Scopes (any one): `base:record:retrieve`, `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseRecords.list': {
		riskLevel: 'read',
		description:
			'list records,Up to 500 lines at a time, paging is supported（Currently, the return of search reference fields are not supported. The search reference field can be converted into a formula field. The search reference is essentially a lookup formula）. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseRecords.search': {
		riskLevel: 'read',
		description:
			'Search records. Scopes (any one): `base:record:retrieve`, `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseRecords.update': {
		riskLevel: 'write',
		description:
			'Update a record. Scopes (any one): `base:record:update`, `bitable:app`. Rate limit: 50 per second.',
	},
	'baseRecords.updateMany': {
		riskLevel: 'write',
		description:
			'Update records,up to 500 lines at a time. Scopes (any one): `base:record:update`, `bitable:app`. Rate limit: 50 per second.',
	},
	'baseRoleMembers.create': {
		riskLevel: 'destructive',
		description:
			"Create member. Create a member. The person gets the role's access to the base. Scopes (any one): `bitable:app`. Rate limit: 10 per second.",
	},
	'baseRoleMembers.createMany': {
		riskLevel: 'destructive',
		description:
			"Batch create members. Add role members with custom permissions in bulk. The people get the role's access to the base. Scopes (any one): `bitable:app`. Rate limit: 10 per second.",
	},
	'baseRoleMembers.delete': {
		riskLevel: 'destructive',
		description:
			"Delete member. Delete a member. The person loses the role's access to the base. Scopes (any one): `bitable:app`. Rate limit: 10 per second.",
	},
	'baseRoleMembers.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Batch delete members. Batch delete role members. The people lose the role's access to the base. Scopes (any one): `bitable:app`. Rate limit: 10 per second.",
	},
	'baseRoleMembers.list': {
		riskLevel: 'read',
		description:
			'List members. Get all members according to app_token and role_id. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseRoles.create': {
		riskLevel: 'destructive',
		description:
			"Create role. Create a role. Roles grant access to the base's tables to their members. Scopes (any one): `bitable:app`. Rate limit: 10 per second.",
	},
	'baseRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete role. Delete a role. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseRoles.list': {
		riskLevel: 'read',
		description:
			'List roles. Get all roles according to app_token. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseRoles.update': {
		riskLevel: 'destructive',
		description:
			'Update role. Update a role. It changes what every member of the role can see and edit. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseTables.create': {
		riskLevel: 'write',
		description:
			'Create table. Access this API, you can add an empty data table containing only index columns, or specify some initial fields. Scopes (any one): `base:table:create`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseTables.createMany': {
		riskLevel: 'write',
		description:
			'Batch create table. Scopes (any one): `base:table:create`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseTables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Table. Delete a table. Scopes (any one): `base:table:delete`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseTables.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Batch delete table. Scopes (any one): `base:table:delete`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseTables.list': {
		riskLevel: 'read',
		description:
			'List all tables. According to app_token, get all tables under app. Scopes (any one): `base:table:read`, `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseTables.rename': {
		riskLevel: 'write',
		description:
			'Update data table. This interface is used to update the basic information of the data table, including the name of the data table, etc. Scopes (any one): `base:table:update`, `bitable:app`. Rate limit: 10 per second.',
	},
	'baseViews.create': {
		riskLevel: 'write',
		description:
			'Add View. Add a view to the data table. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseViews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete views from data tables. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseViews.get': {
		riskLevel: 'read',
		description:
			'Get View. This interface gets existing views based on view_id. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseViews.list': {
		riskLevel: 'read',
		description:
			'List Views. Get all views of the data table based on app_token and table_id. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseViews.update': {
		riskLevel: 'write',
		description:
			'Update View. This interface is used to incrementally modify view information. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'baseWorkflows.list': {
		riskLevel: 'read',
		description:
			'List automations. Scopes (any one): `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'baseWorkflows.listBlockWorkflows': {
		riskLevel: 'read',
		description:
			'List Workflows. Scopes (any one): `bitable:app`. Rate limit: 20 per minute.',
	},
	'baseWorkflows.update': {
		riskLevel: 'destructive',
		description:
			"Update Workflow status. Turning a workflow on lets it run automatically on the base's records. Scopes (any one): `bitable:app`. Rate limit: 10 per second.",
	},
	'bases.copy': {
		riskLevel: 'destructive',
		description:
			"Copy App. Copy a base app, you can specify to copy to a folder with permissions. The copy takes the permissions of its target folder, so that folder's members can open the base. Scopes (any one): `base:app:copy`, `bitable:app`. Rate limit: 20 per minute.",
	},
	'bases.create': {
		riskLevel: 'write',
		description:
			'Create App. Create a bitable app in user-defined folder. Scopes (any one): `base:app:create`, `bitable:app`. Rate limit: 20 per minute.',
	},
	'bases.get': {
		riskLevel: 'read',
		description:
			'Get App information through app_token. Scopes (any one): `base:app:read`, `bitable:app`, `bitable:app:readonly`. Rate limit: 20 per second.',
	},
	'bases.update': {
		riskLevel: 'destructive',
		description:
			'Update App Name. Update app information according to app_token. `is_advanced` turns on advanced permissions for the base. Scopes (any one): `bitable:app`. Rate limit: 10 per second.',
	},
	'batchMessages.getProgress': {
		riskLevel: 'read',
		description:
			'Query the overall progress of a batch message. Based on the Query the number of users to whom a batch message is pushed and the number of users who have read the batch message , this API increases the number of valid userids in batch requests and the recall progress data of batch messages. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message:send_multi_depts`, `im:message:send_multi_users`. Rate limit: 1000 per minute & 50 per second.',
	},
	'batchMessages.getReadCounts': {
		riskLevel: 'read',
		description:
			'Query the number of pushers and readers of batch messages. After sending messages in batches, you can use this API to query the total number of people and readers of the batch messages pushed. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message:send_multi_depts`, `im:message:send_multi_users`. Rate limit: 1000 per minute & 50 per second.',
	},
	'batchMessages.recall': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Recall messages in batches Recall messages sent through the Send messages in batches API. Every message of the batch disappears for its receivers. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message:send_multi_depts`, `im:message:send_multi_users`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendarAcls.create': {
		riskLevel: 'destructive',
		description:
			'Create ACL. This API is used to add access control (i.e., calendar members) to a calendar as the current identity (user or app). The person gets access to the calendar. Scopes (any one): `calendar:calendar`, `calendar:calendar.acl:create`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendarAcls.delete': {
		riskLevel: 'destructive',
		description:
			'Delete ACL. This API is used to delete access control (i.e., calendar members) from a calendar as the current identity (user or app). The person loses access to the calendar. Scopes (any one): `calendar:calendar`, `calendar:calendar.acl:delete`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendarAcls.list': {
		riskLevel: 'read',
		description:
			'Obtain the ACL. This API is used to obtain the ACL of a calendar as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar.acl:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendarAcls.unwatch': {
		riskLevel: 'write',
		description:
			'Unsubscribe ACL Event. This API is used to unsubscribe to calendar member changes in a calendar as a user. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar.acl:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendarAcls.watch': {
		riskLevel: 'destructive',
		description:
			"Subscribe ACL Event. This API is used to subscribe to calendar member changes in a calendar as a user. Lark sends calendar access changes to the app's callback address. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar.acl:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'calendars.create': {
		riskLevel: 'destructive',
		description:
			'Create a shared calendar. This API is used to create a shared calendar for the current identity (app or user). `permissions` `public` shows the details of every event on the calendar to other people. Scopes (any one): `calendar:calendar`, `calendar:calendar:create`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.createCaldavConfig': {
		riskLevel: 'destructive',
		description:
			"Generate CalDAV configuration. This API is used to generate a CalDAV account and password for the user to sync Lark calendar information to calendars on the local device. The result is a CalDAV user name and password for the user's calendars. The password grants calendar access until the user revokes it in the Lark client; the API has no route to revoke it. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:settings.caldav:create`. Rate limit: 1000 per minute & 50 per second.",
	},
	'calendars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete shared calendar. This API is used to delete a shared calendar as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar:delete`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.get': {
		riskLevel: 'read',
		description:
			'Query calendar information. This API is used to obtain calendar information by calendar ID as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.getPrimary': {
		riskLevel: 'read',
		description:
			'Query primary calendar information. Get the primary calendar information for the current identity. Scopes (any one): `calendar:calendar:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description:
			'Query the calendar list. This API is used to obtain calendar list by pages under the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.search': {
		riskLevel: 'read',
		description:
			"Search Calendar. This API is used to query public calendars or a user's primary calendar based on keywords. Scopes (any one): `calendar:calendar`, `calendar:calendar:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'calendars.subscribe': {
		riskLevel: 'write',
		description:
			'Subscribe Calendar. This API is used to subscribe to a calendar as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar:subscribe`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.unsubscribe': {
		riskLevel: 'write',
		description:
			'Unsubscribe Calendar. This API is used to unsubscribe from a calendar as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar:subscribe`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.unwatch': {
		riskLevel: 'write',
		description:
			'Unsubscribe Calendar Changes. This API is used to unsubscribe to all changes in the calendars under the current identity as a user. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.update': {
		riskLevel: 'destructive',
		description:
			'Update calendar information. This API is used to modify calendar information as the current identity (app or user). `permissions` `public` shows the details of every event on the calendar to other people. Scopes (any one): `calendar:calendar`, `calendar:calendar:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'calendars.watch': {
		riskLevel: 'destructive',
		description:
			"Subscribe Calendar Changes. This API is used to subscribe to all changes in the calendars under the current identity as a user. Lark sends calendar changes to the app's callback address. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'cellStyles.set': {
		riskLevel: 'write',
		description:
			'Set Cell Style. This API is used to set the style of some cells based on the spreadsheetToken, range and style information. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'cellStyles.setMany': {
		riskLevel: 'write',
		description:
			'Batch Set Cell Style. This API is used to batch update cell style based on the spreadsheetToken, range parameter and style information. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'cells.merge': {
		riskLevel: 'write',
		description:
			'Merge Cells. This API is used to merge cells based on the spreadsheetToken and dimension information. Up to 5,000 rows and 100 columns can be inserted at once. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'cells.unmerge': {
		riskLevel: 'write',
		description:
			'Split Cells. This API is used to split cells based on the spreadsheetToken and the dimension information. Up to 5,000 rows and 100 columns can be inserted at once. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'chatAnnouncements.get': {
		riskLevel: 'read',
		description:
			'Obtain group announcement information. Obtains the group announcement in a chat, with the same format as Docs. Scopes (any one): `im:chat`, `im:chat.announcement:read`, `im:chat:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatAnnouncements.update': {
		riskLevel: 'destructive',
		description:
			'Update group announcement info. Updates the group announcement information in a chat, with the same format as Docs. The group announcement is shown to every member. Scopes (any one): `im:chat`, `im:chat.announcement:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatButtons.update': {
		riskLevel: 'destructive',
		description:
			"Update feed card button. It changes the buttons shown in the users' chats. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:app_feed_card:write`. Rate limit: 10 per second.",
	},
	'chatManagers.add': {
		riskLevel: 'destructive',
		description:
			'Specify group administrators. Specifies users or bots as the group administrators. The people become group managers (they can change settings and remove members). Scopes (any one): `im:chat`, `im:chat.managers:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatManagers.remove': {
		riskLevel: 'destructive',
		description:
			'Delete group administrators. Deletes the specified group admins (users or bots). The people stop being group managers. Scopes (any one): `im:chat`, `im:chat.managers:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMembers.add': {
		riskLevel: 'destructive',
		description:
			'Add users or bots to a group. Adds users or bots into a group chat. The people are added to the group and can read its messages. Scopes (any one): `im:chat`, `im:chat.members:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMembers.check': {
		riskLevel: 'read',
		description:
			'Determine whether a user or bot is in a group. Determines whether a user or bot is in a group based on their access_token. Scopes (any one): `im:chat`, `im:chat:readonly`, `im:chat.members:read`, `im:chat.group_info:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMembers.join': {
		riskLevel: 'destructive',
		description:
			'Users or bots join a group chat voluntarily. The user or bot joins the public group and can read its messages. Scopes (any one): `im:chat`, `im:chat.members:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMembers.list': {
		riskLevel: 'read',
		description:
			'Obtain group member list. Get the list of members of the group the user/bot is in. Scopes (any one): `im:chat`, `im:chat:readonly`, `im:chat.members:read`, `im:chat.group_info:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMembers.remove': {
		riskLevel: 'destructive',
		description:
			'Remove users or bots from a group. Removes users or bots from a group chat. The people lose access to the group and its messages. Scopes (any one): `im:chat`, `im:chat.members:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMenus.create': {
		riskLevel: 'destructive',
		description:
			'Add chat menu. This interface is used to add a chat menu to a chat. The menu is shown to every member of the group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:chat`, `im:chat.menu_tree:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMenus.delete': {
		riskLevel: 'destructive',
		description:
			'Delete chat menu. This interface is used to delete the added chat menu in the chat. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:chat`, `im:chat.menu_tree:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMenus.get': {
		riskLevel: 'read',
		description:
			'Get chat menus. Get the menu in the chat through the chat ID. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:chat`, `im:chat.menu_tree:read`, `im:chat:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMenus.sort': {
		riskLevel: 'write',
		description:
			'Sort chat menus. Sort the top level menu in a chat. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:chat`, `im:chat.menu_tree:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatMenus.updateItem': {
		riskLevel: 'destructive',
		description:
			'Patch chat menu item info. Patch the meta information of a top_level menu or second_level menu, including the icon, name, i18n name and redirect link of the chat menu. The changed menu item (name, link) is shown to every member of the group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:chat`, `im:chat.menu_tree:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatModeration.get': {
		riskLevel: 'read',
		description:
			'Obtains the group member speech scopes. Obtains the group speech mode, the list of users who can speak, and more. Scopes (any one): `im:chat`, `im:chat.moderation:read`, `im:chat:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatModeration.update': {
		riskLevel: 'destructive',
		description:
			'Updates group speech scopes. Updates the settings of group speech scopes, which can be granted to all members, only admins, or only specified users. It decides who may speak in the group. Scopes (any one): `im:chat`, `im:chat:moderation:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTabs.create': {
		riskLevel: 'destructive',
		description:
			'Add chat tab. Add a custom chat tab. The tab is shown to every member of the group. Scopes (any one): `im:chat`, `im:chat.tabs:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTabs.delete': {
		riskLevel: 'destructive',
		description:
			'Delete chat tab. Remove chat tags. Scopes (any one): `im:chat`, `im:chat.tabs:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTabs.list': {
		riskLevel: 'read',
		description:
			'Pull chat tabs. Scopes (any one): `im:chat`, `im:chat.tabs:read`, `im:chat:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTabs.sort': {
		riskLevel: 'write',
		description:
			'Sort chat tab. Chat tab sorting. Scopes (any one): `im:chat`, `im:chat.tabs:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTabs.update': {
		riskLevel: 'destructive',
		description:
			'Update chat tab. Update chat tags. The changed tab (name, link) is shown to every member of the group. Scopes (any one): `im:chat`, `im:chat.tabs:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTopNotices.remove': {
		riskLevel: 'write',
		description:
			'Revoke group pinning. Revokes pinning in a chat. Scopes (any one): `im:chat`, `im:chat.top_notice:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chatTopNotices.set': {
		riskLevel: 'destructive',
		description:
			'Update group pinning. Updates the pinned information in a group chat. A group message or announcement can be pinned. The top notice is shown to every member. Scopes (any one): `im:chat`, `im:chat.top_notice:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.create': {
		riskLevel: 'destructive',
		description:
			'Create a group. Creates a group and sets the profile photo, name, and description for the group. It creates a group with the members, who are notified (and can read later messages). Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:chat`, `im:chat:create`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a group. Deletes a group. The group, its messages and files are disbanded for every member. Scopes (any one): `im:chat`, `im:chat:delete`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.get': {
		riskLevel: 'read',
		description:
			'Obtain group information. Obtains basic information such as group name, description, profile photo, and owner ID. Scopes (any one): `im:chat`, `im:chat:read`, `im:chat:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.getShareLink': {
		riskLevel: 'destructive',
		description:
			'Get group share link. Get the share link of the specified group. The result is a share link that lets anyone with it join the group. Scopes (any one): `im:chat`, `im:chat:read`, `im:chat:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.list': {
		riskLevel: 'read',
		description:
			'Obtain groups where the user or bot is a member. Obtains the list of groups with the user or bot. Scopes (any one): `im:chat`, `im:chat:readonly`, `im:chat:read`, `im:chat.group_info:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.search': {
		riskLevel: 'read',
		description:
			'Search for groups visible to a user or bot. Searches for the list of groups visible to a user or bot, including the groups that the user or bot is in, and groups that are open to the user or bot. The group information that can be obtained include group ID (chat_id), group name, and group description. Scopes (any one): `im:chat`, `im:chat:readonly`, `im:chat:read`, `im:chat.group_info:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'chats.update': {
		riskLevel: 'destructive',
		description:
			"Update group information. Updates the group profile photo, name, description, and configuration, or assigns new group owner. It changes the group's name, owner or who may add members, share it and @all. Scopes (any one): `im:chat`, `im:chat:update`. Rate limit: 1000 per minute & 50 per second.",
	},
	'commentReplies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Reply. Deletes a reply to a document in Docs. Scopes (any one): `docs:doc`, `docs:doc:readonly`, `drive:drive`, `drive:drive:readonly` (or 2 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'commentReplies.list': {
		riskLevel: 'read',
		description:
			'Get Replies List. This interface is used to obtain replies according to the comment ID and pagination parameters. Scopes (any one): `docs:document.comment:read`, `drive:drive`, `drive:drive:readonly`. Rate limit: 100 per minute.',
	},
	'commentReplies.update': {
		riskLevel: 'write',
		description:
			'Update Reply. Updates a reply to a document in Docs. Scopes (any one): `docs:doc`, `docs:doc:readonly`, `drive:drive`, `drive:drive:readonly` (or 2 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Add a Global Comment. Adds a global comment to Docs. The comment is shown to everyone with access, and the people it mentions are notified. Scopes (any one): `docs:doc`, `docs:doc:readonly`, `drive:drive`, `drive:drive:readonly` (or 2 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Get a Global Comment. Obtains a specified comment in Docs. Scopes (any one): `docs:doc`, `docs:doc:readonly`, `drive:drive`, `drive:drive:readonly` (or 2 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'comments.getMany': {
		riskLevel: 'read',
		description:
			'Batch Query Comments. This interface is used to query comments based on the ID list. Scopes (any one): `docs:document.comment:read`, `drive:drive`, `drive:drive:readonly`. Rate limit: 100 per minute.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Get Document Comments in Pages. Obtain comments in the cloud document based on the document token. Scopes (any one): `docs:doc`, `docs:doc:readonly`, `drive:drive`, `drive:drive:readonly` (or 2 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'comments.resolve': {
		riskLevel: 'write',
		description:
			'Solve or Restore a Comment. Solves or restores a comment on a document in Docs. Scopes (any one): `docs:doc`, `docs:doc:readonly`, `drive:drive`, `drive:drive:readonly` (or 2 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'conditionalFormats.createMany': {
		riskLevel: 'write',
		description:
			'Create Conditional Formatting Rules. This API can be used to create new conditional formatting rules, and supports up to 10 conditional formats in one request. The creation status will be returned in each request. The failed request may be caused by the verification of the request parameters. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'conditionalFormats.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove Conditional Formatting Rules. This API can be used to remove the existing conditional formatting rules, and one request supports up to 10 deletions. The deletion status will be returned. The failed request may be caused by the verification of the request parameters. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'conditionalFormats.list': {
		riskLevel: 'read',
		description:
			'Obtain Conditional Formatting Rules. This API can be used to get detailed conditional formatting information based on sheetId. One request supports up to 10 queries. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'conditionalFormats.updateMany': {
		riskLevel: 'write',
		description:
			'Update Conditional Formatting Rules. This API can be used to update existing conditional formatting rules, and one request supports up to 10 updates. Each update status will be returned. The failed request may be caused by the verification of the request parameters. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'contactScopes.list': {
		riskLevel: 'read',
		description:
			'Obtain the Contacts permission scope. This API is used to obtain the range of contacts data that an app is authorized to access, including the department list, user list, and user group list. If the access range is all employees, all the first-level departments of the company will be returned. Otherwise, the departments that the administrator selected when setting the access range (excluding sub-departments of selected departments) will be returned. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact.base:readonly`, `contact:contact:access_as_app`, `contact:contact:readonly_as_app`, `contact:user.employee_id:readonly`.',
	},
	'customAttributes.list': {
		riskLevel: 'read',
		description:
			'Obtain Custom User Fields. Obtain customer user field configuration of a company. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact:readonly_as_app`.',
	},
	'dataValidations.create': {
		riskLevel: 'write',
		description:
			'Set Drop-down List. This API can be used to set drop-down list for cells based on the "spreadsheetToken" and "range". One request works for up to 5000 rows and 100 columns. When there are existing values in the cell, the valid values will be converted to the option. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'dataValidations.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Remove the Drop-down List in the Specific Range. The API can be used to remove the drop-down list of the cells according to "spreadsheetToken" and "range", and the values of the cells still exist not in the format of option. A single remove request does not work for over 5000 cells. The maximum number of single request ranges is 100. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'dataValidations.list': {
		riskLevel: 'read',
		description:
			'Query Drop-down List in the Specific Range. The API can be used to query drop-down list settings according to "spreadsheetToken" and "range".One request works for up to 5000 rows and 100 columns. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'dataValidations.update': {
		riskLevel: 'write',
		description:
			'Update Drop-down List Setting. The API can be used to update the the drop-down list settings based on "spreadsheetToken", "sheetId", and "dataValidationId". Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'departments.create': {
		riskLevel: 'destructive',
		description:
			'Create a department. This API is used to create a department in contacts. A department group chat can be created for its members. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`, `contact:department.organize:readonly`, `contact:contact:readonly_as_app`, `contact:department.base:readonly` (or 3 more).',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Department. This API is used to delete a department from contacts. FAQs. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`.',
	},
	'departments.get': {
		riskLevel: 'read',
		description:
			'Obtain single department information. This API is used to obtain the information of a single department in contacts. Scopes (any one): `contact:contact:readonly_as_app`, `contact:contact:access_as_app`, `contact:contact:readonly`, `contact:department.organize:readonly` (or 2 more).',
	},
	'departments.getMany': {
		riskLevel: 'read',
		description:
			'Obtain bulk department information. Scopes (any one): `contact:contact.base:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'departments.listChildren': {
		riskLevel: 'read',
		description:
			'Obtain the list of sub-departments. This API is used to obtain the list of sub-departments by using the department ID. Scopes (any one): `contact:contact:readonly_as_app`, `contact:department.organize:readonly`, `contact:contact:access_as_app`, `contact:contact:readonly` (or 2 more).',
	},
	'departments.listParents': {
		riskLevel: 'read',
		description:
			'Obtain parent department information. This API is used to recursively obtain the information of parent departments, and return the list of the information of parent departments within the permission scope from child departments to parent departments. Scopes (any one): `contact:contact:readonly_as_app`, `contact:department.organize:readonly`, `contact:contact:access_as_app`, `contact:contact:readonly` (or 2 more).',
	},
	'departments.replace': {
		riskLevel: 'destructive',
		description:
			'Update department information in whole. This API is used to update all information of the current department. It moves the department and changes its leaders. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`, `contact:department.organize:readonly`, `contact:contact:readonly_as_app`, `contact:department.base:readonly` (or 3 more).',
	},
	'departments.search': {
		riskLevel: 'read',
		description:
			'Search for departments. This API is used to search for department data with keywords. Department visibility is set by administrators in Admin. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `contact:contact:readonly_as_app`, `contact:contact:access_as_app`, `contact:department.organize:readonly`, `contact:department.base:readonly` (or 2 more).',
	},
	'departments.unbindChat': {
		riskLevel: 'destructive',
		description:
			'change department group to common group. Use this api to change department group to common group. The department group becomes an ordinary group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`.',
	},
	'departments.update': {
		riskLevel: 'destructive',
		description:
			'Modify department information in part. This API is used to update any department field in contacts. It moves the department and changes its leaders. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`. Rate limit: 1000 per minute & 50 per second.',
	},
	'departments.updateId': {
		riskLevel: 'destructive',
		description:
			'Update DepartmentID. Other systems that keep the old department_id stop finding it. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact:update_department_id`. Rate limit: 1000 per minute & 50 per second.',
	},
	'dimensions.add': {
		riskLevel: 'write',
		description:
			'Add Rows or Columns. This API is used to add empty rows/columns to the end of the spreadsheet. Up to 5,000 rows/columns can be added at once. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'dimensions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Rows or Columns. This API is used to delete rows/columns based on the spreadsheetToken and the dimension information. Up to 5,000 rows/columns can be deleted at once. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'dimensions.insert': {
		riskLevel: 'write',
		description:
			'Insert Rows or Columns. This API is used to insert rows/columns based on the spreadsheetToken and the dimension information.For example, startIndex=3, endIndex=7 inserts four rows from row four until row 7. Up to 5,000 rows/columns can be inserted at once. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'dimensions.update': {
		riskLevel: 'write',
		description:
			'Update Rows or Columns. This API is used to update the size of rows/columns and cells based on the spreadsheetToken and the dimension information. Up to 5,000 rows/columns can be updated at once. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'documentBlocks.createChildren': {
		riskLevel: 'write',
		description:
			'Create Block. Creates a batch of child blocks for a given block and inserts them at a specific location. The return value of this API is the rich text content of the newly created child blocks. To learn about the parent-child relationship between blocks, see Document overview-Basic concept. Scopes (any one): `docx:document`.',
	},
	'documentBlocks.createDescendants': {
		riskLevel: 'write',
		description:
			'Create nested blocks. Creates a batch of nested blocks (blocks with parent-child relationship) for a given block and inserts them at a specific location. The return value of this API is the rich text content of the newly created blocks. To learn about the parent-child relationship between blocks, see Document overview-Basic concept. When the created child block contains GridColumn, TableCell, and Callout, it must contain at least one child block. That is, if the content is empty, an empty Text Block must be filled in as a child block. Scopes (any one): `docx:document`, `contact:user.employee_id:readonly`.',
	},
	'documentBlocks.deleteChildren': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Blocks. Deletes a batch of children blocks for a given parent block at a specific location. The return value of this API is the revision ID of the document after the deletion. Scopes (any one): `docx:document`.',
	},
	'documentBlocks.get': {
		riskLevel: 'read',
		description:
			'Query Block. Obtains the rich text content of the specified block. Scopes (any one): `docx:document`, `docx:document:readonly`.',
	},
	'documentBlocks.list': {
		riskLevel: 'read',
		description:
			'Query All Blocks. Obtains the rich text content of all blocks in a specified document and return it paginated. Scopes (any one): `docx:document`, `docx:document:readonly`.',
	},
	'documentBlocks.listChildren': {
		riskLevel: 'read',
		description:
			'Query Block Children. Retrieves the rich text content of all child blocks of a specified block in the document and return it paginated. The document revision number is optional. Scopes (any one): `docx:document`, `docx:document:readonly`.',
	},
	'documentBlocks.update': {
		riskLevel: 'write',
		description:
			'Update Block. Updates a specified block and returns its updated rich text content. Scopes (any one): `docx:document`.',
	},
	'documentBlocks.updateMany': {
		riskLevel: 'write',
		description:
			'Batch update blocks and return their updated rich text content. Scopes (any one): `docx:document`.',
	},
	'documents.convertToBlocks': {
		riskLevel: 'read',
		description:
			'Convert To Blocks. Convert Markdown/HTML formatted content into document blocks to facilitate the insertion of Markdown/HTML formatted content into a document. Currently, the supported block types for conversion include text, heading(1 - 9), bullet, ordered, code, quote, todo, image, table and table_cell. Scopes (any one): `docx:document.block:convert`.',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			'Create Document. Supports specifying the space directory through the folder_token parameter. Scopes (any one): `docx:document`.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Query Document. Query the latest version number, title, etc. of the document. Scopes (any one): `docx:document`, `docx:document:readonly`.',
	},
	'documents.getContent': {
		riskLevel: 'read',
		description:
			'Get docs content. Scopes (any one): `docs:document.content:read`. Rate limit: 5 per second.',
	},
	'documents.getRawContent': {
		riskLevel: 'read',
		description:
			'Query Document Raw Content. Gets the plain text content of the document without rich text formatting information. Scopes (any one): `docx:document`, `docx:document:readonly`.',
	},
	'documents.search': {
		riskLevel: 'read',
		description:
			'Document Search. This API is used for searching documents based on specific search criteria. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `drive:drive`, `drive:drive:readonly`.',
	},
	'driveEvents.getStatus': {
		riskLevel: 'read',
		description:
			'Query the subscription status of user cloud document events. Scopes (any one): `docs:event:subscribe`. Rate limit: 10 per minute.',
	},
	'driveEvents.subscribe': {
		riskLevel: 'destructive',
		description:
			"Subscribe to user cloud document events. Lark sends the user's Drive events to the app's callback address. Scopes (any one): `docs:event:subscribe`. Rate limit: 10 per minute.",
	},
	'driveEvents.unsubscribe': {
		riskLevel: 'destructive',
		description:
			'Cancel user subscription to cloud document events. Scopes (any one): `docs:event:subscribe`. Rate limit: 10 per minute.',
	},
	'employeeTypes.create': {
		riskLevel: 'write',
		description:
			'Create Workforce Type. This API is used to add a workforce type. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`.',
	},
	'employeeTypes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Workforce Type. This API is used to delete custom workforce types. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`.',
	},
	'employeeTypes.list': {
		riskLevel: 'read',
		description:
			"Fetch Workforce Type. This API is used to obtain an employee's workforce type. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact:readonly_as_app`, `contact:contact:access_as_app`.",
	},
	'employeeTypes.update': {
		riskLevel: 'write',
		description:
			'Update Workforce Type. Update the custom workforce type. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`.',
	},
	'eventAttendees.add': {
		riskLevel: 'destructive',
		description:
			'Create event invitees. Adds event invitees to an event in batch. Lark sends the invitation to the attendees (`need_notification`). Scopes (any one): `calendar:calendar`, `calendar:calendar.event:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'eventAttendees.list': {
		riskLevel: 'read',
		description:
			'Obtain event invitee list. Obtains the invitee list of an event. If the event invitee list contains groups, call the Obtain the list of members of group invitees API. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'eventAttendees.listChatMembers': {
		riskLevel: 'read',
		description:
			'Obtain the list of members of group invitees of an event. Obtains the list of members of group invitees of an event. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'eventAttendees.removeMany': {
		riskLevel: 'destructive',
		description:
			'Delete event invitees. Deletes event invitees from an event in batch. The attendees are removed and notified (`need_notification`). Scopes (any one): `calendar:calendar`, `calendar:calendar.event:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description:
			'Create event. This API is used to create an event in a calendar as the current identity (app or user). Attendees added later get the invitation; `vchat` can open the meeting to anyone. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:create`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.createMeetingChat': {
		riskLevel: 'destructive',
		description:
			"Create meeting chat. It creates a group chat with the event's attendees. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:update`. Rate limit: 1000 per minute & 50 per second.",
	},
	'events.createMeetingMinutes': {
		riskLevel: 'write',
		description:
			'Create meeting minute. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Event. This API is used to delete an event from a calendar as the current identity (app or user). Attendees are notified that the event is cancelled (`need_notification`). Scopes (any one): `calendar:calendar`, `calendar:calendar.event:delete`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.deleteMeetingChat': {
		riskLevel: 'destructive',
		description:
			'Unbind meeting chat. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Get Event. This API is used to obtain an event in a calendar as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Get Event List. This API is used to obtain the event list of a calendar as the current identity (app or user). Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.listInstanceView': {
		riskLevel: 'read',
		description:
			'Query event view. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.listInstances': {
		riskLevel: 'read',
		description:
			'Get Event instances. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.search': {
		riskLevel: 'read',
		description:
			'Search Event. This API is used to search for events in a calendar as a user. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.unwatch': {
		riskLevel: 'write',
		description:
			'Unsubscribe Event Changes. This API is used to unsubscribe to event changes in a calendar as a user. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description:
			'Update Event. This API is used to update an event in a calendar as the current identity (app or user). Attendees are notified of the change (`need_notification`). Scopes (any one): `calendar:calendar`, `calendar:calendar.event:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'events.watch': {
		riskLevel: 'destructive',
		description:
			"Subscribe Event Changes. This API is used to subscribe to event changes in a calendar as a user. Lark sends the calendar's event changes to the app's callback address. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar.event:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'exchangeBindings.create': {
		riskLevel: 'destructive',
		description:
			'Bind Exchange account to Lark account. This API is used to connect an Exchange account to a Lark account. After the connection is created, you can import calendar data from Exchange. It binds a Microsoft Exchange account and syncs its calendars. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:calendar:readonly`, `calendar:exchange.bindings:create`. Rate limit: 1000 per minute & 50 per second.',
	},
	'exchangeBindings.delete': {
		riskLevel: 'destructive',
		description:
			'Unbind the Exchange account. This API is used to disconnect an Exchange account from a Lark account. The Exchange account can be connected to other Lark accounts only after it is disconnected. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar`, `calendar:exchange.bindings:delete`. Rate limit: 1000 per minute & 50 per second.',
	},
	'exchangeBindings.get': {
		riskLevel: 'read',
		description:
			'Query the binding status of the Exchange account. This API is used to query the connection status of an Exchange account, as well as whether calendar data is synced from Exchange. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `calendar:calendar:readonly`, `calendar:exchange.bindings:read`. Rate limit: 1000 per minute & 50 per second.',
	},
	'exportTasks.create': {
		riskLevel: 'write',
		description:
			'Create an export task and export the Docs to a local file in the specified format. Currently, the Upgraded Docs, Sheets, Bitable and Docs are supported. This API is asynchronous. The task is created and returned immediately. It will not block and wait until the task is executed successfully. Therefore, it is necessary to combine the Query Export Task Results to obtain the export results. Scopes (any one): `drive:export:readonly`. Rate limit: 100 per minute.',
	},
	'exportTasks.download': {
		riskLevel: 'read',
		description:
			'download export file. According to the export product token returned by the Query export task results, download the export product file to the local. Scopes (any one): `drive:export:readonly`. Rate limit: 100 per minute.',
	},
	'exportTasks.get': {
		riskLevel: 'read',
		description:
			'get export task result. According to the result of the ticket polling export task returned by the Create an export task, after obtaining the file token of the export product through this API, the Download export file API can be invoked to download the export product to the local. Scopes (any one): `drive:export:readonly`. Rate limit: 100 per minute.',
	},
	'externalApprovals.checkInstances': {
		riskLevel: 'read',
		description:
			'Verify instances. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval:readonly`.',
	},
	'externalApprovals.create': {
		riskLevel: 'destructive',
		description:
			"Create a third-party approval definition. Lark sends approvers' decisions to the `action_callback_url` you set. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `contact:user.employee_id:readonly`.",
	},
	'externalApprovals.syncInstance': {
		riskLevel: 'destructive',
		description:
			'Sync instances. Approvers see and act on the synced request in Lark. By default (`update_mode` `REPLACE`) it replaces the instance: tasks and CC entries not sent this time are deleted from the Approval Center; `UPDATE` only adds and updates. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `approval:approval`, `approval:external_instance`.',
	},
	'feedCards.update': {
		riskLevel: 'destructive',
		description:
			"Instant reminder. It pins or unpins the chat in the users' message list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:datasync.feed_card.time_sensitive:write`. Rate limit: 1000 per minute & 50 per second.",
	},
	'fileSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Create Subscription. Lark sends the document's comment events to the app's callback address. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `drive:drive`, `drive:drive:readonly`.",
	},
	'fileSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			"update subscription status. Lark sends the document's comment events to the app's callback address. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `drive:drive`, `drive:drive:readonly`.",
	},
	'fileVersions.create': {
		riskLevel: 'write',
		description:
			'Create document version. Scopes (any one): `drive:drive:version`. Rate limit: 1000 per minute & 50 per second.',
	},
	'fileVersions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete document version. Scopes (any one): `drive:drive:version`. Rate limit: 1000 per minute & 50 per second.',
	},
	'fileVersions.get': {
		riskLevel: 'read',
		description:
			'Get document version. Scopes (any one): `drive:drive:version`, `drive:drive:version:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'fileVersions.list': {
		riskLevel: 'read',
		description:
			'List document version. Get all versions of the document. Scopes (any one): `drive:drive:version`, `drive:drive:version:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'files.copy': {
		riskLevel: 'destructive',
		description:
			'Copy File. Copy a file to a different folder in the user\'s Space. Folders cannot be copied. If the destination folder is My Space, the copied files will be listed in the "Owned by Me" list in "My Space". The copy takes the permissions of its target folder, so that folder\'s members can open the content. Scopes (any one): `drive:drive`.',
	},
	'files.createFolder': {
		riskLevel: 'write',
		description:
			"Create Folder. Creates a new empty folder within the specified parent folder in the user's Space. Scopes (any one): `drive:drive`.",
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete File/Folder. Delete a file or folder from user's Space. After the file or folder is deleted, it will go to the user's recycle bin. Scopes (any one): `drive:drive`.",
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Download Files. This API is used to download files from a directory in My Space, excluding online documents in Lark Docs, Sheets, and MindNotes. You can download a file based on a specified range. Scopes (any one): `drive:file`, `drive:file:readonly`, `drive:drive:readonly`, `drive:drive`.',
	},
	'files.getMetas': {
		riskLevel: 'read',
		description:
			'Obtain Metadata. This API is used to obtain the metadata of various files based on a token. Scopes (any one): `drive:drive`, `drive:drive.metadata:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'files.getStatistics': {
		riskLevel: 'read',
		description:
			'Get File Statistics. This API is used to obtain statistics of a file, including the number of unique visitors (UVs), the number of page views (PVs), and the number of likes. Scopes (any one): `drive:drive.metadata:readonly`, `drive:drive:readonly`, `drive:drive`.',
	},
	'files.getSubscription': {
		riskLevel: 'read',
		description:
			'Get Docs events subscription status. This interface only supports document owners to query the subscription status of their own documents. The document types that can be subscribed are legacy documents , new documents , spreadsheet and Bitable . Before calling this interface, please make sure to correctly configure event callback URL and subscribe to event type, the event type refers to event list. Scopes (any one): `docs:doc`, `docs:event:subscribe`, `drive:drive`, `sheets:spreadsheet`. Rate limit: 10 per minute.',
	},
	'files.getTaskStatus': {
		riskLevel: 'read',
		description:
			'Query Task Status. Query the status information of asynchronous tasks such as delete folder. Scopes (any one): `drive:drive`, `drive:drive.metadata:readonly`, `drive:drive:readonly`.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			"List items in folder. Get the list of files under the specified folder in the user's cloud space. List item types include files, various online documents (doc, sheet, bitable, mindnote), folders, and shortcuts. This interface does support paging, but does not recursively get the list of subfolders. Scopes (any one): `drive:drive`, `drive:drive:readonly`.",
	},
	'files.move': {
		riskLevel: 'destructive',
		description:
			"Move File/Folder. Move a file or folder to a different location in the user's Space. The file moves and takes the permissions of its new folder. Scopes (any one): `drive:drive`.",
	},
	'files.subscribe': {
		riskLevel: 'destructive',
		description:
			"Subscribe Docs events / Subscribe to Events. The API only supports document owner to subscribe to notification events of their own documents. The types of documents that can be subscribed are Docs, Docx, Sheets and Bitable. Before calling the API, please make sure to Configure callbak URL and event subscription , and the event type refers to event list. Lark sends the file's events to the app's callback address. Scopes (any one): `docs:doc`, `docs:event:subscribe`, `drive:drive`, `sheets:spreadsheet`. Rate limit: 1000 per minute & 50 per second.",
	},
	'files.unsubscribe': {
		riskLevel: 'destructive',
		description:
			'Unsubscribe Docs events. This interface only supports document owner unsubscribe the document events for their own documents. The document types that can be subscribed are Doc, Docx, Sheet and Bitable. The specific event type of cancellation cannot be specified for the time being. The event type is subject to the developer background. Before calling this interface, please make sure to Configure callbak URL and event subscription , and the event type refers to event list. Scopes (any one): `docs:doc`, `docs:event:subscribe`, `drive:drive`, `sheets:spreadsheet`. Rate limit: 10 per minute.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			"Upload Files. Uploads a small file to user's Space. Like any new file, it takes the permissions of its folder; unlike a copy or move it exposes no existing Lark content, only what you send. Scopes (any one): `drive:drive`, `drive:file`.",
	},
	'files.uploadFinish': {
		riskLevel: 'write',
		description:
			'Multipart Upload Files (Finish). Completes an upload task. Like any new file, it takes the permissions of its folder; unlike a copy or move it exposes no existing Lark content, only what you send. Scopes (any one): `drive:drive`, `drive:file`.',
	},
	'files.uploadPart': {
		riskLevel: 'write',
		description:
			'Multipart Upload Files (Upload). Uploads blocks of a specified file. Scopes (any one): `drive:drive`, `drive:file`.',
	},
	'files.uploadPrepare': {
		riskLevel: 'write',
		description:
			'Multipart Upload Files (Prepare). Sends an initialization request to obtain an upload transaction ID and a split policy. The current policy is to split a file into 4 MB fixed-length blocks. Scopes (any one): `drive:drive`, `drive:file`.',
	},
	'filterViewConditions.create': {
		riskLevel: 'write',
		description:
			'Create Filter Condition. note For filter conditions, see User guide for using filter conditions in the filter view This API is used to create filter conditions for a column in the range of a filter view. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'filterViewConditions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Filter Condition. This API is used to delete filter conditions for a specified column in the range of a filter view. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'filterViewConditions.get': {
		riskLevel: 'read',
		description:
			'Obtain Filter Condition. note For filter condition explanations, see User guide for using filter conditions in the filter view This API is used to obtain the filter conditions of a specified column in the filter view. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'filterViewConditions.query': {
		riskLevel: 'read',
		description:
			'Query Filter Condition. note For filter condition explanations, see User guide for using filter conditions in the filter view This API is used to query all filter conditions of a filter view. All filter conditions in the range of the filter view are returned. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'filterViewConditions.update': {
		riskLevel: 'write',
		description:
			'Update Filter Condition. note For filter condition parameters, see User guide for using filter conditions in the filter view This API is used to update filter conditions for a column in the range of a filter view. The condition ID is the letter designation of the column. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'filterViews.create': {
		riskLevel: 'write',
		description:
			"Create Filter View. note For range settings, see: User guide for using filter conditions in the filter view This API is used to create a filter view based on passed in parameters. The ID and name fields are optional and default values are generated if none are provided. The range field is required. IDs are 10 characters long and composed of numbers and upper and lowercase English letters. Names can't exceed 100 characters. A single sheet can have up to 150 filter views. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.",
	},
	'filterViews.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Filter View. This API is used to delete the filter view corresponding to the specified ID. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'filterViews.get': {
		riskLevel: 'read',
		description:
			'Obtain Filter View. This API is used to obtain the name and range of a specified filter view ID. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'filterViews.query': {
		riskLevel: 'read',
		description:
			'Query Filter View. This API is used to query the basic information of all filter views in a sheet, including their IDs, names, and ranges. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'filterViews.update': {
		riskLevel: 'write',
		description:
			"Update Filter View. note For range settings, see: User guide for using filter conditions in the filter view This API is used to update the filter view name or range. The name can't exceed 100 characters and must be unique within the sheet. The range can't exceed the maximum range of the sheet. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.",
	},
	'floatImages.create': {
		riskLevel: 'write',
		description:
			'Create Floating Image. note For information about the settings of a floating image, see Floating image guide. This API is used to create a floating image based on the parameters passed in. Float_image_token (obtained after uploading an image to a spreadsheet) and range (only one cell) are required parameters. Float_image_id is optional, and a default ID is generated if this field is not specified. IDs are 10 characters long and composed of numbers (0-9) and upper and lowercase English letters. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'floatImages.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Floating Image. This API is used to delete the floating image with the specified float_image_id. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'floatImages.get': {
		riskLevel: 'read',
		description:
			'Obtain Floating Image. note For information about floating images, see Floating image guide This API is used to obtain floating image information based on a float_image_id. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'floatImages.query': {
		riskLevel: 'read',
		description:
			'Query Floating Image. note For information about floating images, see Floating image guide This API returns information on all floating images in a sheet. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'floatImages.update': {
		riskLevel: 'write',
		description:
			'Update Floating Image. note For information about how to update a floating image, see Floating image guide. This API is used to update the position and size parameters of an existing floating image, including range, width, height, offset_x, and offset_y. This operation cannot update float_image_id or float_image_token. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'freebusy.list': {
		riskLevel: 'read',
		description:
			"Query availability of the primary calendar. Queries the availability information of a user's primary calendar or a room. Scopes (any one): `calendar:calendar`, `calendar:calendar.free_busy:read`, `calendar:calendar:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'functionalRoles.addMembers': {
		riskLevel: 'destructive',
		description:
			'Batch create role members. Members can be added in batches through the "Add role members in batches" interface, and the member information is synchronously displayed to the tenant\'s management background - role management module. Role members get the role\'s permissions (for example approval or HR roles). Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`. Rate limit: 100 per minute.',
	},
	'functionalRoles.create': {
		riskLevel: 'write',
		description:
			'Create role. Through the "Create Role" interface, role creation can be completed in batches, and new roles can be displayed synchronously to the tenant\'s management background - role management module. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`. Rate limit: 100 per minute.',
	},
	'functionalRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete role. A role can be deleted through this interface. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`. Rate limit: 100 per minute.',
	},
	'functionalRoles.getMember': {
		riskLevel: 'read',
		description:
			'The administrative scope of a member under a query role. Through this interface, you can query the management scope of a member. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`, `contact:functional_role:readonly`. Rate limit: 100 per minute.',
	},
	'functionalRoles.listMembers': {
		riskLevel: 'read',
		description:
			'Query all member information under the role. Through this interface, you can query the member information under the role ID (including the member ID and its management scope). Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`, `contact:functional_role:readonly`. Rate limit: 100 per minute.',
	},
	'functionalRoles.removeMembers': {
		riskLevel: 'destructive',
		description:
			"Delete members from roles. Through this interface, you can remove some/some members under the role. Role members lose the role's permissions. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`. Rate limit: 100 per minute.",
	},
	'functionalRoles.setMemberScopes': {
		riskLevel: 'destructive',
		description:
			'Batch update role members scopes. Through this interface, the management scope of role members under this tenant can be set for application in scenarios such as approval. It changes which departments the role members manage. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`. Rate limit: 100 per minute.',
	},
	'functionalRoles.update': {
		riskLevel: 'write',
		description:
			'Update role name. The role name can be modified through this interface. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:functional_role`. Rate limit: 100 per minute.',
	},
	'groupAnnouncements.createChildren': {
		riskLevel: 'destructive',
		description:
			'Create blocks in group announcement. Creates a batch of child blocks for a given block and inserts them at a specific location. The return value of this API is the rich text content of the newly created child blocks. To learn about the parent-child relationship between blocks, see Group announcement overview-Basic concept. The group announcement is shown to every member. Scopes (any one): `im:chat.announcement:write_only`.',
	},
	'groupAnnouncements.deleteChildren': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete blocks in group announcement. Scopes (any one): `im:chat.announcement:write_only`. Rate limit: 5 per second.',
	},
	'groupAnnouncements.get': {
		riskLevel: 'read',
		description:
			'Obtain the basic information of a group announcement. Scopes (any one): `im:chat.announcement:read`. Rate limit: 20 per second.',
	},
	'groupAnnouncements.getBlock': {
		riskLevel: 'read',
		description:
			'Obtain the block content in group announcement. Obtains the rich text content of the specified block. Scopes (any one): `im:chat.announcement:read`.',
	},
	'groupAnnouncements.listBlocks': {
		riskLevel: 'read',
		description:
			'Obtain all blocks of a group announcement. Obtains the rich text content of all blocks in a specified group announcement and return it paginated. Scopes (any one): `im:chat.announcement:read`.',
	},
	'groupAnnouncements.listChildren': {
		riskLevel: 'read',
		description:
			'Obtain all the child blocks. Retrieves the rich text content of all child blocks of a specified block in the group announcement and return it paginated. The document revision number is optional. Scopes (any one): `im:chat.announcement:read`.',
	},
	'groupAnnouncements.updateBlocks': {
		riskLevel: 'destructive',
		description:
			'Batch update blocks and return their updated rich text content. The group announcement is shown to every member. Scopes (any one): `im:chat.announcement:write_only`.',
	},
	'images.download': {
		riskLevel: 'read',
		description:
			'Download image resources. Only images of the message type uploaded by the current application can be downloaded. Needs an app (tenant) token: the `api_key` sign-in. Rate limit: 1000 per minute & 50 per second.',
	},
	'images.upload': {
		riskLevel: 'write',
		description:
			'Upload image. This API can be used to upload an image. You can upload JPEG, PNG, WEBP, GIF, TIFF, BMP, and ICO images. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:resource`, `im:resource:upload`. Rate limit: 1000 per minute & 50 per second.',
	},
	'importTasks.create': {
		riskLevel: 'write',
		description:
			'Create import tasks. Supports importing Upgraded Docs, Sheets, Bitable and Docs. This API is asynchronous, you need to get the import result by Query the import task result . Detailed operation steps can be found in the Import Usage Guide. Scopes (any one): `drive:drive`. Rate limit: 100 per minute.',
	},
	'importTasks.get': {
		riskLevel: 'read',
		description:
			'Query import task result. Polling the import results based on the `ticket` returned from the creation of the import task. Detailed operation steps can be found in the Import Usage Guide. Scopes (any one): `drive:drive`, `drive:drive:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'mailContacts.create': {
		riskLevel: 'write',
		description:
			'Create Email Contact. Scopes (any one): `mail:user_mailbox.mail_contact:write`. Rate limit: 20 per minute.',
	},
	'mailContacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Email Contact. Scopes (any one): `mail:user_mailbox.mail_contact:write`. Rate limit: 20 per minute.',
	},
	'mailContacts.list': {
		riskLevel: 'read',
		description:
			'List Email Contacts. Scopes (any one): `mail:user_mailbox.mail_contact:read`, `mail:user_mailbox.mail_contact:write`. Rate limit: 20 per minute.',
	},
	'mailContacts.update': {
		riskLevel: 'write',
		description:
			"Modify Email Contact's Info. Scopes (any one): `mail:user_mailbox.mail_contact:write`. Rate limit: 20 per minute.",
	},
	'mailDrafts.cancelScheduledSend': {
		riskLevel: 'write',
		description:
			'Cancel Scheduled Send. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:send`. Rate limit: 5 per second.',
	},
	'mailDrafts.create': {
		riskLevel: 'write',
		description:
			'Create Draft. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:modify`. Rate limit: 5 per second.',
	},
	'mailDrafts.get': {
		riskLevel: 'read',
		description:
			'Get Draft Content. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 10 per second.',
	},
	'mailDrafts.send': {
		riskLevel: 'destructive',
		description:
			'Send draft. The draft is sent to its recipients right away. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:send`. Rate limit: 5 per second.',
	},
	'mailDrafts.update': {
		riskLevel: 'write',
		description:
			'Update draft. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:modify`. Rate limit: 5 per second.',
	},
	'mailEvents.getSubscription': {
		riskLevel: 'read',
		description:
			'Get Subscription Status. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:event`. Rate limit: 1 per second.',
	},
	'mailEvents.subscribe': {
		riskLevel: 'destructive',
		description:
			"Subscribe Event. Lark sends the mailbox's new-mail events to the app's callback address. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:event`. Rate limit: 5 per second.",
	},
	'mailEvents.unsubscribe': {
		riskLevel: 'write',
		description:
			'Cancel Subscribe. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:event`. Rate limit: 5 per second.',
	},
	'mailFolders.create': {
		riskLevel: 'write',
		description:
			'Create Email Folder. Scopes (any one): `mail:user_mailbox.folder:write`. Rate limit: 1 per second.',
	},
	'mailFolders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Email Folder. Scopes (any one): `mail:user_mailbox.folder:write`. Rate limit: 1 per second.',
	},
	'mailFolders.list': {
		riskLevel: 'read',
		description:
			'List Email Folders. Scopes (any one): `mail:user_mailbox.folder:read`, `mail:user_mailbox.folder:write`. Rate limit: 5 per second.',
	},
	'mailFolders.update': {
		riskLevel: 'write',
		description:
			'Update Email Folder. Scopes (any one): `mail:user_mailbox.folder:write`. Rate limit: 1 per second.',
	},
	'mailGroupAliases.create': {
		riskLevel: 'write',
		description:
			'Create A Mailing List Alias. Creates a mailing list alias. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 1000 per minute & 50 per second.',
	},
	'mailGroupAliases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete A Mailing List Alias. Deletes a mailing list alias. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 1000 per minute & 50 per second.',
	},
	'mailGroupAliases.list': {
		riskLevel: 'read',
		description:
			'Obtain All Mailing List Aliases. Obtains all mailing list aliases. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'mailGroupManagers.createMany': {
		riskLevel: 'destructive',
		description:
			'Create Mailing List Managers In Batch. Adds managers to a mailing list. The managers can change the group and its members. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 50 per second.',
	},
	'mailGroupManagers.deleteMany': {
		riskLevel: 'write',
		description:
			'Batch Delete Mail Group Managers. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 50 per second.',
	},
	'mailGroupManagers.list': {
		riskLevel: 'read',
		description:
			'Obtain Mailing List Managers In Batch. Obtains the list of mailing list managers by pages. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`. Rate limit: 50 per second.',
	},
	'mailGroupMembers.create': {
		riskLevel: 'destructive',
		description:
			"Create A Mailing List Member. Adds a member to a mailing list. The member starts receiving the group's email. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 50 per second.",
	},
	'mailGroupMembers.createMany': {
		riskLevel: 'destructive',
		description:
			"Batch Create Mail Group Members. You can add multiple members to a mail group at a time. The members start receiving the group's email. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 20 per second.",
	},
	'mailGroupMembers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete A Mailing List Member. Deletes a mailing list member. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 50 per second.',
	},
	'mailGroupMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Batch Delete Mail Group Members. Multiple members of a mail group can be deleted in one request. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 20 per second.',
	},
	'mailGroupMembers.get': {
		riskLevel: 'read',
		description:
			'Obtain Mailing List Member Information. Obtains the information of a mailing list member. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`.',
	},
	'mailGroupMembers.list': {
		riskLevel: 'read',
		description:
			'Obtain Mailing List Members In Batch. Obtains the list of mailing list members by pages. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`.',
	},
	'mailGroupPermissionMembers.create': {
		riskLevel: 'destructive',
		description:
			'Create A Mail Group Permission Member. Adds a member with custom permission to the mailing list, who will then be able to send emails to this mailing list. The member may send email to the whole group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 50 per second.',
	},
	'mailGroupPermissionMembers.createMany': {
		riskLevel: 'destructive',
		description:
			'Batch Create Mail Group Permission Members. A single request can add multiple permission members to a mail group. The members may send email to the whole group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 20 per second.',
	},
	'mailGroupPermissionMembers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete A Mail Group Permission Member. Deletes a member with custom permission, who will then be unable to send emails to this mailing list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 50 per second.',
	},
	'mailGroupPermissionMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Batch Delete Mail Group Permission Members. A single request can delete multiple permission members in a mail group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 20 per second.',
	},
	'mailGroupPermissionMembers.get': {
		riskLevel: 'read',
		description:
			'Get A Mail Group Permission Member. Obtains the information of a member who can send emails to mailing list addresses. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`.',
	},
	'mailGroupPermissionMembers.list': {
		riskLevel: 'read',
		description:
			'List Permission Members Of A Mail Group. Obtains the list of members who can send emails to mailing list addresses by pages. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`.',
	},
	'mailGroups.create': {
		riskLevel: 'write',
		description:
			'Create Mail Group. Creates a mailing list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 100 per second.',
	},
	'mailGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Mail Group. Deletes a mailing list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`.',
	},
	'mailGroups.get': {
		riskLevel: 'read',
		description:
			'Query The Specified Mail Group. Obtains the information of a mailing list. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`.',
	},
	'mailGroups.list': {
		riskLevel: 'read',
		description:
			'Obtain Mailing Lists In Batch. Obtains mailing lists by pages. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`, `mail:mailgroup:readonly`.',
	},
	'mailGroups.replace': {
		riskLevel: 'destructive',
		description:
			"Modify All Information Of Mail Group. Updates all information of a mailing list. It can change who may send to the group and the group's address. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 100 per second.",
	},
	'mailGroups.update': {
		riskLevel: 'destructive',
		description:
			"Modify Some Information Of Mail Group. Updates some fields of a mailing list. The fields not specified are not updated. It can change who may send to the group and the group's address. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:mailgroup`. Rate limit: 100 per second.",
	},
	'mailMessages.get': {
		riskLevel: 'read',
		description:
			'Get Email Details. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 100 per minute.',
	},
	'mailMessages.getAttachmentUrls': {
		riskLevel: 'destructive',
		description:
			'Get Attachment Download Links. The result is a temporary link that downloads the attachment without signing in. Scopes (any one): `mail:user_mailbox.message.body:read`. Rate limit: 1 per second.',
	},
	'mailMessages.getMany': {
		riskLevel: 'read',
		description:
			'Batch Get Email Detail. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 10 per second.',
	},
	'mailMessages.getSendStatus': {
		riskLevel: 'read',
		description:
			'Send status of user mailbox message. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 10 per second.',
	},
	'mailMessages.list': {
		riskLevel: 'read',
		description:
			'List Emails. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 10 per second.',
	},
	'mailMessages.listByCard': {
		riskLevel: 'read',
		description:
			'list mail of card. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 10 per second.',
	},
	'mailMessages.listThread': {
		riskLevel: 'read',
		description:
			'List Thread Message. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 100 per minute.',
	},
	'mailMessages.search': {
		riskLevel: 'read',
		description:
			'Search Mail. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'mailMessages.send': {
		riskLevel: 'destructive',
		description:
			'Send Message. The email is sent to its recipients right away. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox.message:send`. Rate limit: 100 per minute.',
	},
	'mailMessages.update': {
		riskLevel: 'write',
		description:
			'Modify Mail Message. Scopes (any one): `mail:user_mailbox.message:modify`. Rate limit: 5 per second.',
	},
	'mailMessages.updateMany': {
		riskLevel: 'write',
		description:
			'Batch Modify Mail Messages. Scopes (any one): `mail:user_mailbox.message:modify`. Rate limit: 5 per second.',
	},
	'mailRules.create': {
		riskLevel: 'write',
		description:
			'Create Auto FIlter. Scopes (any one): `mail:user_mailbox.rule:write`. Rate limit: 1 per second.',
	},
	'mailRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Auto Filter. Scopes (any one): `mail:user_mailbox.rule:write`. Rate limit: 1 per second.',
	},
	'mailRules.list': {
		riskLevel: 'read',
		description:
			'List Auto FIlters. Scopes (any one): `mail:user_mailbox.rule:read`, `mail:user_mailbox.rule:write`. Rate limit: 5 per second.',
	},
	'mailRules.reorder': {
		riskLevel: 'write',
		description:
			'Reorder Auto Filters. Scopes (any one): `mail:user_mailbox.rule:write`. Rate limit: 1 per second.',
	},
	'mailRules.update': {
		riskLevel: 'write',
		description:
			'Update Auto FIlter. Scopes (any one): `mail:user_mailbox.rule:write`. Rate limit: 5 per second.',
	},
	'mailTemplates.create': {
		riskLevel: 'write',
		description:
			'Create user mailbox template. Scopes (any one): `mail:user_mailbox.message:modify`. Rate limit: 5 per second.',
	},
	'mailTemplates.get': {
		riskLevel: 'read',
		description:
			'Get user mailbox template. Scopes (any one): `mail:user_mailbox.message:modify`, `mail:user_mailbox.message:readonly`. Rate limit: 5 per second.',
	},
	'mailTemplates.update': {
		riskLevel: 'write',
		description:
			'Update user mailbox template. Scopes (any one): `mail:user_mailbox.message:modify`. Rate limit: 5 per second.',
	},
	'mailboxAliases.create': {
		riskLevel: 'write',
		description:
			"Create A Member's Email Alias. Creates a member's email alias. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:user_mailbox`. Rate limit: 1000 per minute & 50 per second.",
	},
	'mailboxAliases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete A Member's Email Alias. Deletes a member's email alias. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:user_mailbox`. Rate limit: 1000 per minute & 50 per second.",
	},
	'mailboxAliases.list': {
		riskLevel: 'read',
		description:
			"Obtain All Member's Email Aliases. Obtains all member's email aliases. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:user_mailbox`, `mail:user_mailbox:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'mailboxes.deleteFromRecycleBin': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Release Address From Recycle Bin. Deletes a member's email address from the email recycle bin. This deletes a member's email address forever, which means the email address cannot be recovered once deleted. This API also allows you to transfer emails from the mailbox to be released to another mailbox. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:user_mailbox`. Rate limit: 20 per minute.",
	},
	'mailboxes.getProfile': {
		riskLevel: 'read',
		description:
			'Get Mail Profile. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox:readonly`. Rate limit: 20 per minute.',
	},
	'mailboxes.listAccessible': {
		riskLevel: 'read',
		description:
			'List Accessible Mailboxes. Scopes (any one): `mail:user_mailbox`, `mail:user_mailbox:readonly`. Rate limit: 10 per second.',
	},
	'mailboxes.listSignatures': {
		riskLevel: 'read',
		description:
			'List Mail Signatures. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox:readonly`. Rate limit: 5 per second.',
	},
	'mailboxes.queryAddresses': {
		riskLevel: 'read',
		description:
			'Email Address Query. Using the query API, you can enter an email address to query the type and status corresponding to the email address. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:user_mailbox`. Rate limit: 20 per second.',
	},
	'mailboxes.searchRecipients': {
		riskLevel: 'read',
		description:
			'Multi-entity search. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `mail:user_mailbox:readonly`. Rate limit: 100 per minute.',
	},
	'media.download': {
		riskLevel: 'read',
		description:
			'Download Media. This API is used to download materials. Materials refer to files in various production containers, for example, images in a document and files. You can download a material based on a specified range. Scopes (any one): `bitable:app`, `bitable:app:readonly`, `docs:doc`, `docs:doc:readonly` (or 8 more).',
	},
	'media.getDownloadUrls': {
		riskLevel: 'destructive',
		description:
			'Get Temporary Download URL of Media. Obtain the temporary download URL of a material based on a file_token. The URL is valid for 24 hours. The result is a temporary download link that works without signing in. Scopes (any one): `vc:material:readonly`, `vc:material`, `moments:moments:readonly`, `drive:drive:readonly` (or 8 more).',
	},
	'media.upload': {
		riskLevel: 'write',
		description:
			"Upload Media. Uploads a material file such as file, picture, and video to the specified cloud document. The material file will not be displayed in the user's Space, but only in the corresponding cloud document. Scopes (any one): `bitable:app`, `docs:doc`, `drive:drive`, `sheets:spreadsheet` (or 1 more).",
	},
	'media.uploadFinish': {
		riskLevel: 'write',
		description:
			'Multipart Upload Media (Finish). Completes an upload task. Scopes (any one): `bitable:app`, `docs:doc`, `drive:drive`, `sheets:spreadsheet` (or 1 more).',
	},
	'media.uploadPart': {
		riskLevel: 'write',
		description:
			'Multipart Upload Media (Upload). Uploads blocks of a specified file. Scopes (any one): `bitable:app`, `docs:doc`, `drive:drive`, `sheets:spreadsheet` (or 1 more).',
	},
	'media.uploadPrepare': {
		riskLevel: 'write',
		description:
			'Multipart Upload Media (Prepare). Sends an initialization request to obtain an upload transaction ID and a split policy. The current policy is to split a file into 4 MB fixed-length blocks. Scopes (any one): `bitable:app`, `docs:doc`, `drive:drive`, `sheets:spreadsheet` (or 1 more).',
	},
	'messageFiles.download': {
		riskLevel: 'read',
		description:
			'Download files. Only files uploaded by an app itself can be downloaded. Needs an app (tenant) token: the `api_key` sign-in. Rate limit: 1000 per minute & 50 per second.',
	},
	'messageFiles.upload': {
		riskLevel: 'write',
		description:
			'Upload files, with videos, audios, and common file types supported. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:resource`, `im:resource:upload`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messageReactions.create': {
		riskLevel: 'destructive',
		description:
			'Add a reaction for a message. Adds a reaction of the specified type for a specified message. The reaction is shown to everyone in the chat. Scopes (any one): `im:message`, `im:message.reactions:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messageReactions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a reaction for a message. Deletes a reaction for a specified message. Scopes (any one): `im:message`, `im:message.reactions:write_only`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messageReactions.list': {
		riskLevel: 'read',
		description:
			'List message reactions. Obtains a list of reactions of the specified type for a specified message. Scopes (any one): `im:message.reactions:read`, `im:message:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messageResources.download': {
		riskLevel: 'read',
		description:
			'Obtain resource files in messages. Obtains resource files in messages, including audios, videos, images, and files. Emoji resources can’t be downloaded, and the resource files for download can’t exceed 100 MB. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:readonly`, `im:message.history:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.buzz': {
		riskLevel: 'destructive',
		description:
			'Send buzz messages in apps. Performs in-app buzz on the specified message. Lark sends an in-app buzz notification to the users. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message.urgent`, `im:message.urgent:app_send`, `contact:user.employee_id:readonly`.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Send message. Sends messages to a specific user or chat, with text, rich text, interactive message cards, group cards, name cards, images, videos, audios, files, and emojis supported. The message is delivered to the people in the chat (or the user) right away. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:send_as_bot`, `im:message:send`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.edit': {
		riskLevel: 'destructive',
		description:
			'Edit message. The edit is shown to everyone in the chat. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:send_as_bot`, `im:message:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.forward': {
		riskLevel: 'destructive',
		description:
			'Forward a message. Forwards a specified message to a user or group chat. The message is forwarded to the receiver right away. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:send_as_bot`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Obtain the content of the specified message. Query message content with message_id. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'Get chat history. Obtains chat history (chat records) of chats (including private chats and group chats). Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:readonly`, `im:message.history:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.listReaders': {
		riskLevel: 'read',
		description:
			'Query the read status of message. Query the read information of the message. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:readonly`, `im:message:basic`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.mergeForward': {
		riskLevel: 'destructive',
		description:
			'Merge forward messages. merges and forwards multiple messages from the same group to the specified user or group. The messages are forwarded to the receiver right away. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:send_as_bot`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.recall': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Recall message. The bot recalls messages it sent or the group owner recalls messages within a group. The message disappears for everyone in the chat. Scopes (any one): `im:message`, `im:message:recall`, `im:message:send_as_bot`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.reply': {
		riskLevel: 'destructive',
		description:
			'Reply message. Replies to a specific message, with text, rich text, cards, group cards, name cards, images, videos, audios, files, and emojis supported. The message is delivered to the people in the chat (or the user) right away. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:send_as_bot`, `im:message:send`. Rate limit: 1000 per minute & 50 per second.',
	},
	'messages.updateCard': {
		riskLevel: 'destructive',
		description:
			'Update the message card sent by the app. Updates the content of message cards sent by an app. The updated card is shown to everyone in the chat. Scopes (any one): `im:message`, `im:message:send_as_bot`, `im:message:update`. Rate limit: 1000 per minute & 50 per second.',
	},
	'permissions.addMember': {
		riskLevel: 'destructive',
		description:
			'Add permissions. This API is used to add permissions on a document for a user based on a filetoken. The person or group gets access to the document (and is notified with need_notification). Scopes (any one): `drive:file`, `docs:doc`, `sheets:spreadsheet`, `drive:drive` (or 1 more).',
	},
	'permissions.removeMember': {
		riskLevel: 'destructive',
		description:
			'DeletePermissionMember. This API is used to delete permissions of a document collaborator based on a filetoken. The collaborator loses access to the document. Scopes (any one): `drive:file`, `docs:doc`, `sheets:spreadsheet`, `drive:drive` (or 1 more).',
	},
	'permissions.updateMember': {
		riskLevel: 'destructive',
		description:
			'UpdatePermissionMember. This API is used to update permissions of a document collaborator based on a filetoken. It changes what the collaborator can do with the document. Scopes (any one): `drive:file`, `docs:doc`, `sheets:spreadsheet`, `drive:drive` (or 1 more).',
	},
	'permissions.updatePublic': {
		riskLevel: 'destructive',
		description:
			'Update document sharing settings. This API is used to update the common settings of a document based on a filetoken. Link sharing settings decide who can open the document without being added. Scopes (any one): `drive:file`, `docs:doc`, `sheets:spreadsheet`, `drive:drive` (or 1 more).',
	},
	'pins.create': {
		riskLevel: 'destructive',
		description:
			'Pin a message. Pin a specified message. The pin is shown to everyone in the chat. Scopes (any one): `im:message`, `im:message.pins:write_only`, `im:message:send_as_bot`. Rate limit: 1000 per minute & 50 per second.',
	},
	'pins.delete': {
		riskLevel: 'destructive',
		description:
			'Unpin a message. Remove the pin of a specified message. Scopes (any one): `im:message`, `im:message.pins:write_only`, `im:message:send_as_bot`. Rate limit: 1000 per minute & 50 per second.',
	},
	'pins.list': {
		riskLevel: 'read',
		description:
			'Get pins in group. Get all pin data within the specified time range in the chat. Scopes (any one): `im:message`, `im:message.pins:read`, `im:message:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'protectedRanges.create': {
		riskLevel: 'destructive',
		description:
			'Add Locked Cells. This API is used to lock cells in multiple ranges based on the spreadsheetToken and the dimension information. It decides who may edit the protected rows or columns (`editors`); everyone else loses edit access to them. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'protectedRanges.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Protection Scopes. This API deletes protection scopes based on protection scope IDs. Up to 10 IDs can be deleted at a time. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'protectedRanges.getMany': {
		riskLevel: 'read',
		description:
			'Retrieve Protection Scopes. This API queries the details of protected rows and columns based on protection scope IDs. Up to five IDs can be queried at a time. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'protectedRanges.updateMany': {
		riskLevel: 'destructive',
		description:
			'Modify Protection Scopes. This API modifies protection scopes based on protection scope IDs. Up to 10 IDs can be modified at a time. It adds or removes the editors of protected ranges and can change what they protect. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'publicMailboxAliases.create': {
		riskLevel: 'write',
		description:
			'Create A Public Mailbox Alias. Creates a public mailbox alias. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 1000 per minute & 50 per second.',
	},
	'publicMailboxAliases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete A Public Mailbox Alias. Deletes a public mailbox alias. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 1000 per minute & 50 per second.',
	},
	'publicMailboxAliases.list': {
		riskLevel: 'read',
		description:
			'Obtain All Public Mailbox Aliases. Obtains all public mailbox aliases. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`, `mail:public_mailbox:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'publicMailboxMembers.clear': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clear Public Mailbox Members. Deletes all members of a public mailbox. Every member loses access to the public mailbox. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`.',
	},
	'publicMailboxMembers.create': {
		riskLevel: 'destructive',
		description:
			"Create A Public Mailbox Member. Adds a member to a public mailbox. The member can read and send the public mailbox's email. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 50 per second.",
	},
	'publicMailboxMembers.createMany': {
		riskLevel: 'destructive',
		description:
			"Batch Create Public Mailbox Members. A single request can add multiple members to a public mailbox. The members can read and send the public mailbox's email. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 20 per second.",
	},
	'publicMailboxMembers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete A Public Mailbox Member. Deletes a member of a public mailbox. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 50 per second.',
	},
	'publicMailboxMembers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Batch Delete Public Mailbox Members. A single request can delete multiple members of a public mailbox. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 20 per second.',
	},
	'publicMailboxMembers.get': {
		riskLevel: 'read',
		description:
			'Get A Public Mailbox Member. Obtains the information of a public mailbox member. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`, `mail:public_mailbox:readonly`.',
	},
	'publicMailboxMembers.list': {
		riskLevel: 'read',
		description:
			'List Public Mailbox Members. Obtains the list of public mailbox members by pages. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`, `mail:public_mailbox:readonly`.',
	},
	'publicMailboxes.create': {
		riskLevel: 'write',
		description:
			'Create A Public Mailbox. Creates a public mailbox. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 50 per second.',
	},
	'publicMailboxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently Delete Public Mailbox Address. Releases a public mailbox address from the email recycle bin. This deletes a public mailbox address forever, which means the mailbox address cannot be recovered once deleted. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 20 per minute.',
	},
	'publicMailboxes.get': {
		riskLevel: 'read',
		description:
			'Query The Specified Public Mailbox. Obtains public mailbox information. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`, `mail:public_mailbox:readonly`.',
	},
	'publicMailboxes.list': {
		riskLevel: 'read',
		description:
			'Check All Public Mailboxes. Obtains the list of public mailboxes by pages. Scopes (any one): `mail:public_mailbox`, `mail:public_mailbox:readonly`.',
	},
	'publicMailboxes.moveToRecycleBin': {
		riskLevel: 'destructive',
		description:
			'Move Public Mailbox To The Recycle Bin. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`. Rate limit: 20 per minute.',
	},
	'publicMailboxes.replace': {
		riskLevel: 'write',
		description:
			'Modify All Information Of Public Mailbox. Updates all information of a public mailbox. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`.',
	},
	'publicMailboxes.update': {
		riskLevel: 'write',
		description:
			'Modify Some Information Of Public Mailbox. Updates some fields of a public mailbox. The fields not specified are not updated. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `mail:public_mailbox`.',
	},
	'sheetFilters.create': {
		riskLevel: 'write',
		description:
			'Create Filter. note For parameter values, see Filter guide This API is used to create a filter in a sheet. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'sheetFilters.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Filter. This API is used to delete the filter of a sheet. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'sheetFilters.get': {
		riskLevel: 'read',
		description:
			'Obtain Filter. This API is used to obtain the filter details for a sheet. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'sheetFilters.update': {
		riskLevel: 'write',
		description:
			'Update Filter. note For parameter values, see Filter guide This API is used to update column filter conditions in the sheet range. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'sheets.batchUpdate': {
		riskLevel: 'destructive',
		description:
			'Operate Sheets / Update Sheet Properties. This API is used to update sheet properties based on the spreadsheetToken. The same body can delete a sheet (`deleteSheet`) and lock a sheet or change who may edit it (`updateSheet.protect`). Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'sheets.find': {
		riskLevel: 'read',
		description:
			'Find cells. Search cell locations that match specified conditions in a certain range of the sheet. The range and find fields are required in the request body. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'sheets.get': {
		riskLevel: 'read',
		description:
			'Query sheet. This interface is used to query worksheet attribute information by worksheet ID. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`. Rate limit: 100 per minute.',
	},
	'sheets.moveDimension': {
		riskLevel: 'write',
		description:
			'Move Dimension. This API is used to move rows and columns. After rows and columns are moved to a target location, the rows and columns already at the target location are shifted right or down. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'sheets.query': {
		riskLevel: 'read',
		description:
			'Get sheet. This interface is used to get all sheets and their properties under the spreadsheet. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`. Rate limit: 100 per minute.',
	},
	'sheets.replace': {
		riskLevel: 'destructive',
		description:
			'Replace cells. Find data that matches specified conditions in a certain range of the sheet, replace the values, and return the location of the successfully replaced cell. You can replace up to 5,000 cells at a time. If the number of matching cells exceeds the limit, narrow the range before the action. Every match in the range is overwritten, so `find` and `range` must not be empty. The range, find, and replacement fields are required in the request body. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'spreadsheets.create': {
		riskLevel: 'write',
		description:
			'Create Spreadsheet. Use this API to create an online spreadsheet under the specified directory. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'spreadsheets.getImportResult': {
		riskLevel: 'read',
		description:
			'Query Import Results. This API queries file import results. When no results are returned for a query after 30 minutes, this indicates an import failure. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'spreadsheets.getMetaInfo': {
		riskLevel: 'read',
		description:
			'Obtain Spreadsheet Metadata. This API is used to obtain the spreadsheet meta data based on the spreadsheetToken. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'spreadsheets.import': {
		riskLevel: 'write',
		description:
			'Import Spreadsheet. This API imports local spreadsheet to Drive. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'spreadsheets.updateProperties': {
		riskLevel: 'write',
		description:
			'Update Spreadsheet Properties. This API is used to update the properties of a spreadsheet, such as changing the spreadsheet title, based on the spreadsheetToken. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'taskAttachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Attachment. Scopes (any one): `task:attachment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskAttachments.get': {
		riskLevel: 'destructive',
		description:
			'Get Attachment. The result has a temporary download link (3 minutes, 3 downloads) that works without signing in. Scopes (any one): `task:attachment:read`, `task:attachment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskAttachments.list': {
		riskLevel: 'read',
		description:
			'List Attachment. Scopes (any one): `task:attachment:read`, `task:attachment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskAttachments.upload': {
		riskLevel: 'write',
		description:
			'Upload Attachment. Scopes (any one): `task:attachment:write`. Rate limit: 10 per second.',
	},
	'taskComments.create': {
		riskLevel: 'destructive',
		description:
			'Create Comment. The comment is shown to everyone on the task; mentioned people are notified. Scopes (any one): `task:comment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Comment. Scopes (any one): `task:comment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskComments.get': {
		riskLevel: 'read',
		description:
			'Get Comment. Scopes (any one): `task:comment:read`, `task:comment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskComments.list': {
		riskLevel: 'read',
		description:
			'List Comments. Scopes (any one): `task:comment:read`, `task:comment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskComments.update': {
		riskLevel: 'write',
		description:
			'Patch Comment. Scopes (any one): `task:comment:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskCustomFields.addToResource': {
		riskLevel: 'write',
		description:
			'Add Custom Field To Resource. Scopes (any one): `task:custom_field:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.create': {
		riskLevel: 'write',
		description:
			'Create Custom Field. Scopes (any one): `task:custom_field:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.createOption': {
		riskLevel: 'write',
		description:
			'Create Custom Field Option. Scopes (any one): `task:tasklist:read`, `task:tasklist:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.get': {
		riskLevel: 'read',
		description:
			'Get Custom Field. Scopes (any one): `task:custom_field:read`, `task:custom_field:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.list': {
		riskLevel: 'read',
		description:
			'List Custom Field. Scopes (any one): `task:custom_field:read`, `task:custom_field:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.removeFromResource': {
		riskLevel: 'write',
		description:
			'Remove Custom Field From Resource. Scopes (any one): `task:custom_field:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.update': {
		riskLevel: 'write',
		description:
			'Patch Custom Field. Scopes (any one): `task:custom_field:write`. Rate limit: 100 per minute.',
	},
	'taskCustomFields.updateOption': {
		riskLevel: 'write',
		description:
			'Patch Custom Field Option. Scopes (any one): `task:tasklist:write`. Rate limit: 100 per minute.',
	},
	'taskSections.create': {
		riskLevel: 'write',
		description:
			'Create Section. Scopes (any one): `task:section:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskSections.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Section. Scopes (any one): `task:section:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskSections.get': {
		riskLevel: 'read',
		description:
			'Get Section. Scopes (any one): `task:section:read`, `task:section:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskSections.list': {
		riskLevel: 'read',
		description:
			'List Section. Scopes (any one): `task:section:read`, `task:section:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskSections.listTasks': {
		riskLevel: 'read',
		description:
			'List Tasks of Section. Scopes (any one): `task:section:read`, `task:section:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'taskSections.update': {
		riskLevel: 'write',
		description:
			'Patch Section. Scopes (any one): `task:section:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklistSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Create Activity Subscription. Lark sends the tasklist's activity to the app's callback address. Scopes (any one): `task:tasklist:write`. Rate limit: 100 per minute.",
	},
	'tasklistSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Activity Subscription. Scopes (any one): `task:tasklist:write`. Rate limit: 100 per minute.',
	},
	'tasklistSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Get Activity Subscription. Scopes (any one): `task:tasklist:read`, `task:tasklist:write`. Rate limit: 100 per minute.',
	},
	'tasklistSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List Activity Subscription. Scopes (any one): `task:tasklist:read`, `task:tasklist:write`. Rate limit: 100 per minute.',
	},
	'tasklistSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			"Patch Activity Subscription. Lark sends the tasklist's activity to the app's callback address. Scopes (any one): `task:tasklist:write`. Rate limit: 100 per minute.",
	},
	'tasklists.addMembers': {
		riskLevel: 'destructive',
		description:
			'Add Tasklist Members. The people get access to the tasklist and its tasks. Scopes (any one): `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.create': {
		riskLevel: 'destructive',
		description:
			'Create Tasklist. The `members` (editor or viewer) get access to the tasklist and its tasks. Scopes (any one): `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Tasklist. Scopes (any one): `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.get': {
		riskLevel: 'read',
		description:
			'Get Tasklist Details. Scopes (any one): `task:tasklist:read`, `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.list': {
		riskLevel: 'read',
		description:
			'List Tasklists. Scopes (any one): `task:tasklist:read`, `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.listTasks': {
		riskLevel: 'read',
		description:
			'Get Tasks of Tasklist. Scopes (any one): `task:tasklist:read`, `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.removeMembers': {
		riskLevel: 'destructive',
		description:
			'Remove Tasklist Members. The people lose access to the tasklist. Scopes (any one): `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasklists.search': {
		riskLevel: 'read',
		description:
			'Search Tasklists. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `task:tasklist:read`. Rate limit: 100 per minute.',
	},
	'tasklists.update': {
		riskLevel: 'destructive',
		description:
			'Patch Tasklist. With `owner` in `update_fields` it hands the tasklist to a new owner; the old owner keeps only the `origin_owner_to_role` role (none by default). Scopes (any one): `task:tasklist:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.addDependencies': {
		riskLevel: 'write',
		description:
			'Add Dependency. Scopes (any one): `task:task:write`. Rate limit: 100 per minute.',
	},
	'tasks.addMembers': {
		riskLevel: 'destructive',
		description:
			'Add members to task. The people are added to the task and notified. Scopes (any one): `task:task:write`. Rate limit: 100 per minute.',
	},
	'tasks.addReminders': {
		riskLevel: 'write',
		description:
			'Add reminders to task. Scopes (any one): `task:task:write`. Rate limit: 100 per minute.',
	},
	'tasks.addTasklist': {
		riskLevel: 'write',
		description:
			'Add task to tasklist. Scopes (any one): `task:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create Task. Assignees and followers are notified. Scopes (any one): `task:task:write`. Rate limit: 10 per second.',
	},
	'tasks.createSubtask': {
		riskLevel: 'destructive',
		description:
			'Create Subtask. Assignees and followers are notified. Scopes (any one): `task:task:write`. Rate limit: 10 per second.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Task. Scopes (any one): `task:task:write`. Rate limit: 10 per second.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Get Task Details. Scopes (any one): `task:task:read`, `task:task:write`. Rate limit: 10 per second.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `task:task:read`, `task:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.listRelated': {
		riskLevel: 'read',
		description:
			'List My Related Tasks. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `task:task:read`, `task:task:write`. Rate limit: 50 per second.',
	},
	'tasks.listSubtasks': {
		riskLevel: 'read',
		description:
			'List Subtask. Scopes (any one): `task:task:read`, `task:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.listTasklists': {
		riskLevel: 'read',
		description:
			'List tasklists of task. Scopes (any one): `task:task:read`, `task:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.removeDependencies': {
		riskLevel: 'write',
		description:
			'Remove Dependency. Scopes (any one): `task:task:write`. Rate limit: 100 per minute.',
	},
	'tasks.removeMembers': {
		riskLevel: 'destructive',
		description:
			'Remove members from task. The people are removed from the task. Scopes (any one): `task:task:write`. Rate limit: 100 per minute.',
	},
	'tasks.removeReminders': {
		riskLevel: 'write',
		description:
			'Remove task reminders. Scopes (any one): `task:task:write`. Rate limit: 100 per minute.',
	},
	'tasks.removeTasklist': {
		riskLevel: 'write',
		description:
			'Remove task from tasklist. Scopes (any one): `task:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.search': {
		riskLevel: 'read',
		description:
			'Search Task. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `task:task:read`. Rate limit: 100 per minute.',
	},
	'tasks.setParent': {
		riskLevel: 'write',
		description:
			'Set Parent Task. Scopes (any one): `task:task:write`. Rate limit: 1000 per minute & 50 per second.',
	},
	'tasks.subscribeEvents': {
		riskLevel: 'destructive',
		description:
			"Subscription Task Change Events. Lark sends the user's task changes to the app's callback address. Scopes (any one): `task:task:read`. Rate limit: 10 per second.",
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Patch Task. Scopes (any one): `task:task:write`. Rate limit: 10 per second.',
	},
	'threads.forward': {
		riskLevel: 'destructive',
		description:
			'Forward a thread. The thread is forwarded to the receiver right away. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `im:message`, `im:message:send_as_bot`. Rate limit: 1000 per minute & 50 per second.',
	},
	'timeoffEvents.create': {
		riskLevel: 'destructive',
		description:
			"Create Timeoff Event. Creates a leave event for a specified user. The event can be a common leave event or an all-day event. After a leave event is created, the leave information will be displayed in the personal signature page within a specified period of time. Everyone who sees the user's calendar sees the leave. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `calendar:time_off:create`, `calendar:timeoff`. Rate limit: 1000 per minute & 50 per second.",
	},
	'timeoffEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Timeoff Event. Deletes a specified leave event. After a leave event is deleted, the leave information disappears from the personal signature page of the user. An app can only delete leave events created by the app. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `calendar:time_off:delete`, `calendar:timeoff`. Rate limit: 1000 per minute & 50 per second.',
	},
	'userGroups.addMember': {
		riskLevel: 'destructive',
		description:
			'Add User Group Member. Group membership decides access to documents and apps shared with the group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`.',
	},
	'userGroups.addMembers': {
		riskLevel: 'destructive',
		description:
			'Batch add user group members. This API is used to batch add members to a user group (member type can only be users currently). If the app\'s contact scope is "All employees", you can add any member to any user group. If not, you can only add members in the contact scope to the user groups in the contact scope. Click to learn about the range of contacts data that an app can access. Group membership decides access to documents and apps shared with the group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`. Rate limit: 100 per minute.',
	},
	'userGroups.create': {
		riskLevel: 'write',
		description:
			'Add User Group. This API is used to create a user group. Note that the app\'s contact scope must be "All employees" so as to create a user group. Click to learn about the range of contacts data that an app can access. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`.',
	},
	'userGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete User Group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`.',
	},
	'userGroups.get': {
		riskLevel: 'read',
		description:
			'Get User Group. This API is used to query the basic information of a user group by user group ID. You can query a common user group or a dynamic user groupsMake sure that the app\'s contact scope includes the user group or is "All employees". Click to learn about the range of contacts data that an app can access. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group:readonly`.',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description:
			'List User Group. This API is used to query the user group list of a company. You can query common user groups or dynamic user groups respectively.If the app\'s contact scope is "All employees", you can obtain all user groups in the company. If not, you can only obtain the user groups in the app\'s contact scope. Click to learn about the range of contacts data that an app can access. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group:readonly`.',
	},
	'userGroups.listMembers': {
		riskLevel: 'read',
		description:
			'List User Group Member. This API is used to query the member list of a user group (member type can be user or department)，supports normal user groups and dynamic user groups. If the app\'s contact scope is "All employees", you can query the member list of any user group in the company. If not, you can only query the member list of the user groups in the app\'s contact scope. Click to learn about the range of contacts data that an app can access. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group:readonly`.',
	},
	'userGroups.removeMember': {
		riskLevel: 'destructive',
		description:
			'Remove User Group Member. The person loses what was shared with the group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`.',
	},
	'userGroups.removeMembers': {
		riskLevel: 'destructive',
		description:
			'Batch remove user group members. This API is used to batch remove members to a user group (members type can only be user currently). If the app\'s contact scope is "All employees", you can remove any member to any user group. If not, you can only remove members in the contact scope to the user groups in the contact scope. Click to learn about the range of contacts data that an app can access. The people lose what was shared with the group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`. Rate limit: 100 per minute.',
	},
	'userGroups.update': {
		riskLevel: 'write',
		description:
			'Update User Group. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:group`.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a user. This API is used to create a user in Contacts when a new employee is employed. After a user is created, only data within the data scope will be returned. For the relationship between data scopes and fields, refer to App scopes. It creates a Lark account in the organization (a paid seat); Lark can send the invitation. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`. Rate limit: 1000 per minute & 50 per second.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete User. This API is used to delete a user from Contacts when an employee is terminated. FAQs. The user leaves the organization; their documents, groups and calendars go to the receivers you name. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`, `contact:user.employee_id:readonly`.',
	},
	'users.findIds': {
		riskLevel: 'read',
		description:
			'Obtain user ID via email or mobile number. This API is used to obtain user ID information via mobile number or email. The supported ID types are open_id, user_id, and union_id, which can be specified by using the query parameters. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:user.id:readonly`. Rate limit: 1000 per minute & 50 per second.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Obtain single user's information. This API is used to obtain the information of a single user in Contacts. Scopes (any one): `contact:contact.base:readonly`, `contact:contact:access_as_app`, `contact:contact:readonly`, `contact:contact:readonly_as_app`. Rate limit: 1000 per minute & 50 per second.",
	},
	'users.getMany': {
		riskLevel: 'read',
		description:
			"Obtain multiple users' information. Scopes (any one): `contact:contact.base:readonly`. Rate limit: 1000 per minute & 50 per second.",
	},
	'users.getMe': {
		riskLevel: 'read',
		description:
			'Get User Information. Get the information of the logged-in user via `user_access_token`. Needs a user token: the `oauth_2` sign-in.',
	},
	'users.listByDepartment': {
		riskLevel: 'read',
		description:
			'Obtain the list of users directly under a department. This API is used to obtain the list of users directly under a department based on the department ID. Scopes (any one): `contact:contact.base:readonly`, `contact:department.organize:readonly`, `contact:contact:access_as_app`, `contact:contact:readonly` (or 1 more). Rate limit: 1000 per minute & 50 per second.',
	},
	'users.replace': {
		riskLevel: 'destructive',
		description:
			"Fully Update User Information. This API is used to update a user's fields in Contacts. FAQs. It replaces the user's profile, department, leader and sign-in mobile or email. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`, `contact:contact:readonly_as_app`, `contact:user.base:readonly`, `contact:user.department:readonly` (or 5 more).",
	},
	'users.resurrect': {
		riskLevel: 'destructive',
		description:
			"Restore deleted users. This API is used to restore deleted users (members who have left the organization). This API is applicable to custom apps only. Store apps are not authorized to send API requests. The departed user's account comes back with sign-in access. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact`. Rate limit: 10 per minute.",
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Modify user information in part. This API is used to update a user's fields in Contacts. Parameters that are not specified will not be updated. It changes the user's profile, department, leader and sign-in mobile or email. Scopes (any one): `contact:user.base`, `contact:contact`. Rate limit: 1000 per minute & 50 per second.",
	},
	'users.updateId': {
		riskLevel: 'destructive',
		description:
			'Update UserID. Other systems that keep the old user_id stop finding the user. Needs an app (tenant) token: the `api_key` sign-in. Scopes (any one): `contact:contact:update_user_id`. Rate limit: 20 per second.',
	},
	'values.append': {
		riskLevel: 'write',
		description:
			'Append Data. This API appends data to empty rows by overwriting existing data or adding new rows. Data is appended using the spreadsheetToken and range parameters. Up to 5,000 rows and 100 columns can be inserted at once. No more than 50,000 characters per cell. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'values.get': {
		riskLevel: 'read',
		description:
			'Reading a Single Range. This API is used to read the values in a single range of a spreadsheet based on the spreadsheetToken and range parameters. Returned data is limited to 10M. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'values.getMany': {
		riskLevel: 'read',
		description:
			'Reading Multiple Ranges. This API is used to read the values in multiple ranges of a spreadsheet based on the spreadsheetToken and range parameters. Returned data is limited to 10M. Scopes (any one): `drive:drive`, `drive:drive:readonly`, `sheets:spreadsheet`, `sheets:spreadsheet:readonly`.',
	},
	'values.prepend': {
		riskLevel: 'write',
		description:
			'Prepend Data. This API is used to insert rows and their corresponding data before a particular range based on the spreadsheetToken and range parameters. It’s similar to inserting an array. Up to 5,000 rows and 100 columns can be inserted at once.No more than 50,000 characters per cell. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'values.write': {
		riskLevel: 'write',
		description:
			'Write Data to a Single Range. This API is used to write data to a single range based on the spreadsheetToken and range parameters. Any existing data will be overwritten. Up to 5,000 rows and 100 columns can be inserted at once.No more than 50,000 characters per cell. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'values.writeImage': {
		riskLevel: 'write',
		description:
			'Write Images. This API writes images to individual grids based on spreadsheetToken and range. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'values.writeMany': {
		riskLevel: 'write',
		description:
			'Write Data to Multiple Ranges. This API is used to write data to multiple ranges based on the spreadsheetToken and range parameters. Any existing data will be overwritten. Up to 5,000 rows and 100 columns can be inserted at once. No more than 50,000 characters per cell. Scopes (any one): `drive:drive`, `sheets:spreadsheet`.',
	},
	'whiteboards.createDiagram': {
		riskLevel: 'write',
		description:
			'whiteboard syntactic parse. Scopes (any one): `board:whiteboard:node:create`. Rate limit: 5 per second.',
	},
	'whiteboards.createNodes': {
		riskLevel: 'write',
		description:
			'Create nodes. Scopes (any one): `board:whiteboard:node:create`. Rate limit: 50 per second.',
	},
	'whiteboards.deleteNodes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'batch delete nodes. Scopes (any one): `board:whiteboard:node:delete`. Rate limit: 20 per second.',
	},
	'whiteboards.downloadImage': {
		riskLevel: 'read',
		description:
			'whiteboard image. Scopes (any one): `board:whiteboard:node:read`. Rate limit: 50 per second.',
	},
	'whiteboards.getTheme': {
		riskLevel: 'read',
		description:
			'Get board theme. Scopes (any one): `board:whiteboard:node:read`. Rate limit: 20 per minute.',
	},
	'whiteboards.listNodes': {
		riskLevel: 'read',
		description:
			'list nodes. Scopes (any one): `board:whiteboard:node:read`. Rate limit: 10 per second.',
	},
	'whiteboards.updateTheme': {
		riskLevel: 'write',
		description:
			'Update Theme. Scopes (any one): `board:whiteboard:node:create`. Rate limit: 100 per minute.',
	},
	'wikiNodes.copy': {
		riskLevel: 'destructive',
		description:
			'Create a node copy. This interface is used for creating a copy of a node to a specified location. The copy takes the permissions of its target space and parent page, so their members can open it. Scopes (any one): `wiki:wiki`.',
	},
	'wikiNodes.create': {
		riskLevel: 'destructive',
		description:
			"Create node. This interface is used to create node in the wiki space at given location. The page takes the permissions of its space and parent page, and a `shortcut` node puts an existing page (`origin_node_token`) in front of this space's members. Scopes (any one): `wiki:wiki`.",
	},
	'wikiNodes.getTask': {
		riskLevel: 'read',
		description:
			'Retrieve the result of Wiki task. This method is used to retrieve the result of a wiki task. Scopes (any one): `wiki:wiki`, `wiki:wiki:readonly`.',
	},
	'wikiNodes.list': {
		riskLevel: 'read',
		description:
			'Get the list of child nodes. This interface is used for pagination to get the list of child nodes of Wiki nodes. This interface is a paging interface. Due to permission filtering, the return list may be empty, but the paging flag (has_more) is true and can continue the paging request. Scopes (any one): `wiki:wiki`, `wiki:wiki:readonly`.',
	},
	'wikiNodes.move': {
		riskLevel: 'destructive',
		description:
			'Move node. This method is used to move nodes within the Wiki and supports movement across the Wiki space. The page moves and takes the permissions of its new place. Scopes (any one): `wiki:wiki`, `wiki:wiki:readonly`.',
	},
	'wikiNodes.moveDocToWiki': {
		riskLevel: 'destructive',
		description:
			"Add an existing document to Wiki space. This interface allows to move existing cloud documents to the Wiki at given location. The document moves into the wiki space and takes the space's permissions. Scopes (any one): `wiki:wiki`.",
	},
	'wikiNodes.updateTitle': {
		riskLevel: 'write',
		description:
			'Update title. This interface is used for updating node title. Scopes (any one): `wiki:wiki`.',
	},
	'wikiSpaces.addMember': {
		riskLevel: 'destructive',
		description:
			'Add Wiki space members. The person becomes a member or admin of the wiki space. Scopes (any one): `wiki:wiki`.',
	},
	'wikiSpaces.create': {
		riskLevel: 'write',
		description:
			'Create Wiki space. This interface is used to create a Wiki space. Needs a user token: the `oauth_2` sign-in. Scopes (any one): `wiki:wiki`.',
	},
	'wikiSpaces.get': {
		riskLevel: 'read',
		description:
			'Access to Wiki space information. This interface is used to query the information of the Wiki space according to the Wiki space ID. Space type: Person Space: Managed by individuals. One person can only have one personal space, and no other administrators can be added. Team Space: Managed by a team (multiple people), multiple administrators can be added. Space visibility: Public Space: Visible to all users within the tenant and defaults to member permissions. Additional members cannot be added, but administrators can be added. Scopes (any one): `wiki:wiki`, `wiki:wiki:readonly`.',
	},
	'wikiSpaces.getNode': {
		riskLevel: 'read',
		description:
			'Get Wiki node information. Get wiki node inforamtion. Scopes (any one): `wiki:wiki`, `wiki:wiki:readonly`.',
	},
	'wikiSpaces.list': {
		riskLevel: 'read',
		description:
			'Get a list of Wiki spaces. This interface is used to get a list of Wiki spaces that have permission to access. This interface is a paging interface. Due to permission filtering, the return list may be empty, but the paging flag (has_more) is true, and can continue the paging request. For the description of each attribute of the Wiki space, please refer to Access to Wiki space information. Scopes (any one): `wiki:wiki`, `wiki:wiki:readonly`.',
	},
	'wikiSpaces.removeMember': {
		riskLevel: 'destructive',
		description:
			'Delete Wiki space members. This method is used to delete Wiki space members. The person loses access to the wiki space. Scopes (any one): `wiki:wiki`.',
	},
	'wikiSpaces.updateSettings': {
		riskLevel: 'destructive',
		description:
			'Update Wiki space settings. Update the public settings of the Wiki space according to space_id. It decides who may create pages and share the space. Scopes (any one): `wiki:wiki`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof larkEndpointsNested>;
