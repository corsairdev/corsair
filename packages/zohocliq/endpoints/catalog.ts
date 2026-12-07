// Generated with endpoints/operation-types.ts from ZohoCliq's OpenAPI spec:
// one entry per operation in zohocliq-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohocliqSchemaEntry } from './openapi-schema';
import { createZohoCliqOperation as op } from './operations';

export const zohocliqEndpointsNested = {
	attachments: {
		downloadFile: op('attachments.downloadFile'),
		edit: op('attachments.edit'),
		get: op('attachments.get'),
		list: op('attachments.list'),
		upload: op('attachments.upload'),
	},
	autoResponses: {
		getAutoResponsesSettings: op('autoResponses.getAutoResponsesSettings'),
		updateAutoResponsesSettings: op(
			'autoResponses.updateAutoResponsesSettings',
		),
	},
	bots: {
		createHandlerFor: op('bots.createHandlerFor'),
		createNew: op('bots.createNew'),
		deleteHandlerFrom: op('bots.deleteHandlerFrom'),
		deleteSpecific: op('bots.deleteSpecific'),
		getDetailsSpecific: op('bots.getDetailsSpecific'),
		getDetailsSpecificHandler: op('bots.getDetailsSpecificHandler'),
		list: op('bots.list'),
		listHandlerExecutions: op('bots.listHandlerExecutions'),
		listSubscribers: op('bots.listSubscribers'),
		sendIncomingWebhookMessage: op('bots.sendIncomingWebhookMessage'),
		sendMessage: op('bots.sendMessage'),
		triggerCalls: op('bots.triggerCalls'),
		updateExisting: op('bots.updateExisting'),
		updateHandlerFor: op('bots.updateHandlerFor'),
	},
	channels: {
		addBotTo: op('channels.addBotTo'),
		addMembers: op('channels.addMembers'),
		bulkRemoveMembers: op('channels.bulkRemoveMembers'),
		bulkUpdateMemberRoles: op('channels.bulkUpdateMemberRoles'),
		changeStatus: op('channels.changeStatus'),
		create: op('channels.create'),
		delete: op('channels.delete'),
		getConfigurations: op('channels.getConfigurations'),
		getMyMembership: op('channels.getMyMembership'),
		getPermissions: op('channels.getPermissions'),
		getSpecific: op('channels.getSpecific'),
		join: op('channels.join'),
		leave: op('channels.leave'),
		list: op('channels.list'),
		listMembers: op('channels.listMembers'),
		removeSingleMember: op('channels.removeSingleMember'),
		updateConfigurations: op('channels.updateConfigurations'),
		updateMembershipPreference: op('channels.updateMembershipPreference'),
		updateMeta: op('channels.updateMeta'),
		updatePermissions: op('channels.updatePermissions'),
		updateSingleMemberRole: op('channels.updateSingleMemberRole'),
	},
	chats: {
		addMembersTo: op('chats.addMembersTo'),
		bulkUpdate: op('chats.bulkUpdate'),
		create: op('chats.create'),
		fork: op('chats.fork'),
		get: op('chats.get'),
		getMembers: op('chats.getMembers'),
		leave: op('chats.leave'),
		list: op('chats.list'),
		listBySearch: op('chats.listBySearch'),
		mute: op('chats.mute'),
		removeMembersFrom: op('chats.removeMembersFrom'),
		sendTypingActivity: op('chats.sendTypingActivity'),
		unmute: op('chats.unmute'),
		update: op('chats.update'),
	},
	commands: {
		createHandler: op('commands.createHandler'),
		creatingExtension: op('commands.creatingExtension'),
		deleteHandler: op('commands.deleteHandler'),
		deletingExtension: op('commands.deletingExtension'),
		editingExtension: op('commands.editingExtension'),
		get: op('commands.get'),
		getDetailsSpecificComm: op('commands.getDetailsSpecificComm'),
		getList: op('commands.getList'),
		listSlashHandlerExecutions: op('commands.listSlashHandlerExecutions'),
		updateHandler: op('commands.updateHandler'),
	},
	customEmail: {
		createEmailConfig: op('customEmail.createEmailConfig'),
		deleteEmailConfig: op('customEmail.deleteEmailConfig'),
		getEmailConfig: op('customEmail.getEmailConfig'),
		updateEmailConfig: op('customEmail.updateEmailConfig'),
	},
	datastores: {
		addFields: op('datastores.addFields'),
		creatingForOrg: op('datastores.creatingForOrg'),
		delete: op('datastores.delete'),
		deleteFields: op('datastores.deleteFields'),
		deleteRecordInStorage: op('datastores.deleteRecordInStorage'),
		deleteRecordsGivenIdsIn: op('datastores.deleteRecordsGivenIdsIn'),
		edit: op('datastores.edit'),
		editFields: op('datastores.editFields'),
		exportRecords: op('datastores.exportRecords'),
		get: op('datastores.get'),
		getList: op('datastores.getList'),
		getRecord: op('datastores.getRecord'),
		getRecords: op('datastores.getRecords'),
		insertRecordInStorage: op('datastores.insertRecordInStorage'),
		updateRecordInStorage: op('datastores.updateRecordInStorage'),
		updateRecordsInStorage: op('datastores.updateRecordsInStorage'),
	},
	doNotDisturb: {
		getDndPreferences: op('doNotDisturb.getDndPreferences'),
		updateDndPreferences: op('doNotDisturb.updateDndPreferences'),
	},
	domains: {
		createCustom: op('domains.createCustom'),
		deleteCustom: op('domains.deleteCustom'),
		getCustom: op('domains.getCustom'),
		updateCustom: op('domains.updateCustom'),
	},
	extensions: {
		addOrUpdateProper: op('extensions.addOrUpdateProper'),
		createHandler: op('extensions.createHandler'),
		deleteHandler: op('extensions.deleteHandler'),
		deleteProperty: op('extensions.deleteProperty'),
		getHandler: op('extensions.getHandler'),
		getProperties: op('extensions.getProperties'),
		getProperty: op('extensions.getProperty'),
		install: op('extensions.install'),
		listHandlerExecutions: op('extensions.listHandlerExecutions'),
		update: op('extensions.update'),
		updateHandler: op('extensions.updateHandler'),
	},
	folders: {
		createPinCategory: op('folders.createPinCategory'),
		deletePinCategory: op('folders.deletePinCategory'),
		getPinCategories: op('folders.getPinCategories'),
		pinChat: op('folders.pinChat'),
		removeChatsAcrossCategories: op('folders.removeChatsAcrossCategories'),
		unpinChat: op('folders.unpinChat'),
		updatePinCategory: op('folders.updatePinCategory'),
	},
	functions: {
		createHandler: op('functions.createHandler'),
		createNew: op('functions.createNew'),
		deleteHandler: op('functions.deleteHandler'),
		deleteSpecific: op('functions.deleteSpecific'),
		getDetailsSpecificFunc: op('functions.getDetailsSpecificFunc'),
		getHandler: op('functions.getHandler'),
		list: op('functions.list'),
		listHandlerExecutions: op('functions.listHandlerExecutions'),
		updateExisting: op('functions.updateExisting'),
		updateHandler: op('functions.updateHandler'),
	},
	keyboardShortcuts: {
		deleteKeyboardShortcuts: op('keyboardShortcuts.deleteKeyboardShortcuts'),
		fetchKeyboardShortcuts: op('keyboardShortcuts.fetchKeyboardShortcuts'),
		updateKeyboardShortcuts: op('keyboardShortcuts.updateKeyboardShortcuts'),
	},
	mentions: {
		list: op('mentions.list'),
	},
	messageActions: {
		createNewMessageAction: op('messageActions.createNewMessageAction'),
		deleteSpecificMessageActi: op('messageActions.deleteSpecificMessageActi'),
		getDetailsSpecificMess: op('messageActions.getDetailsSpecificMess'),
		getMessageActionHandler: op('messageActions.getMessageActionHandler'),
		listMessageActionHandlerExecutions: op(
			'messageActions.listMessageActionHandlerExecutions',
		),
		listMessageActions: op('messageActions.listMessageActions'),
		updateExistingMessageAct: op('messageActions.updateExistingMessageAct'),
		updateMessageActionHandler: op('messageActions.updateMessageActionHandler'),
	},
	messages: {
		deleteMany: op('messages.deleteMany'),
		edit: op('messages.edit'),
		forward: op('messages.forward'),
		list: op('messages.list'),
		report: op('messages.report'),
		send: op('messages.send'),
		sendToChannel: op('messages.sendToChannel'),
		sendToNamedChannel: op('messages.sendToNamedChannel'),
	},
	mobileSettings: {
		getMobileSettings: op('mobileSettings.getMobileSettings'),
		updateMobileSettings: op('mobileSettings.updateMobileSettings'),
	},
	pins: {
		addPinnedMessage: op('pins.addPinnedMessage'),
		deletePinnedMessages: op('pins.deletePinnedMessages'),
		getPinnedMessages: op('pins.getPinnedMessages'),
		reorderPinnedMessages: op('pins.reorderPinnedMessages'),
	},
	preferences: {
		getUser: op('preferences.getUser'),
		updateUser: op('preferences.updateUser'),
	},
	reminders: {
		batchEdit: op('reminders.batchEdit'),
		getInChat: op('reminders.getInChat'),
		triggerNotification: op('reminders.triggerNotification'),
		updateStatus: op('reminders.updateStatus'),
	},
	scheduledMessages: {
		bulkRescheduleScheduledMessages: op(
			'scheduledMessages.bulkRescheduleScheduledMessages',
		),
		deleteScheduledMessage: op('scheduledMessages.deleteScheduledMessage'),
		deleteScheduledMessagesInChat: op(
			'scheduledMessages.deleteScheduledMessagesInChat',
		),
		editScheduledMessage: op('scheduledMessages.editScheduledMessage'),
		listScheduledMessages: op('scheduledMessages.listScheduledMessages'),
		listScheduledMessagesInChat: op(
			'scheduledMessages.listScheduledMessagesInChat',
		),
		sendScheduledMessagesNow: op('scheduledMessages.sendScheduledMessagesNow'),
	},
	schedulers: {
		create: op('schedulers.create'),
		delete: op('schedulers.delete'),
		disable: op('schedulers.disable'),
		edit: op('schedulers.edit'),
		enable: op('schedulers.enable'),
		get: op('schedulers.get'),
		getDetailsSpecificSche: op('schedulers.getDetailsSpecificSche'),
		list: op('schedulers.list'),
		listHandlerExecutions: op('schedulers.listHandlerExecutions'),
		updateHandler: op('schedulers.updateHandler'),
	},
	stars: {
		listStarredMessages: op('stars.listStarredMessages'),
		starMessage: op('stars.starMessage'),
		unstarMessage: op('stars.unstarMessage'),
	},
	tags: {
		follow: op('tags.follow'),
		get: op('tags.get'),
		list: op('tags.list'),
		unfollow: op('tags.unfollow'),
	},
	threads: {
		addFollowersTo: op('threads.addFollowersTo'),
		getDetails: op('threads.getDetails'),
		getFollowers: op('threads.getFollowers'),
		getMainMessage: op('threads.getMainMessage'),
		getMembers: op('threads.getMembers'),
		getNonFollowers: op('threads.getNonFollowers'),
		joinFollow: op('threads.joinFollow'),
		leave: op('threads.leave'),
		leaveUnfollow: op('threads.leaveUnfollow'),
		list: op('threads.list'),
		mute: op('threads.mute'),
		removeFollowersFrom: op('threads.removeFollowersFrom'),
		sendMessageToExisting: op('threads.sendMessageToExisting'),
		unmute: op('threads.unmute'),
		updateState: op('threads.updateState'),
	},
} as const;

export const zohocliqEndpointSchemas = {
	'attachments.downloadFile': zohocliqSchemaEntry('attachments.downloadFile'),
	'attachments.edit': zohocliqSchemaEntry('attachments.edit'),
	'attachments.get': zohocliqSchemaEntry('attachments.get'),
	'attachments.list': zohocliqSchemaEntry('attachments.list'),
	'attachments.upload': zohocliqSchemaEntry('attachments.upload'),
	'autoResponses.getAutoResponsesSettings': zohocliqSchemaEntry(
		'autoResponses.getAutoResponsesSettings',
	),
	'autoResponses.updateAutoResponsesSettings': zohocliqSchemaEntry(
		'autoResponses.updateAutoResponsesSettings',
	),
	'bots.createHandlerFor': zohocliqSchemaEntry('bots.createHandlerFor'),
	'bots.createNew': zohocliqSchemaEntry('bots.createNew'),
	'bots.deleteHandlerFrom': zohocliqSchemaEntry('bots.deleteHandlerFrom'),
	'bots.deleteSpecific': zohocliqSchemaEntry('bots.deleteSpecific'),
	'bots.getDetailsSpecific': zohocliqSchemaEntry('bots.getDetailsSpecific'),
	'bots.getDetailsSpecificHandler': zohocliqSchemaEntry(
		'bots.getDetailsSpecificHandler',
	),
	'bots.list': zohocliqSchemaEntry('bots.list'),
	'bots.listHandlerExecutions': zohocliqSchemaEntry(
		'bots.listHandlerExecutions',
	),
	'bots.listSubscribers': zohocliqSchemaEntry('bots.listSubscribers'),
	'bots.sendIncomingWebhookMessage': zohocliqSchemaEntry(
		'bots.sendIncomingWebhookMessage',
	),
	'bots.sendMessage': zohocliqSchemaEntry('bots.sendMessage'),
	'bots.triggerCalls': zohocliqSchemaEntry('bots.triggerCalls'),
	'bots.updateExisting': zohocliqSchemaEntry('bots.updateExisting'),
	'bots.updateHandlerFor': zohocliqSchemaEntry('bots.updateHandlerFor'),
	'channels.addBotTo': zohocliqSchemaEntry('channels.addBotTo'),
	'channels.addMembers': zohocliqSchemaEntry('channels.addMembers'),
	'channels.bulkRemoveMembers': zohocliqSchemaEntry(
		'channels.bulkRemoveMembers',
	),
	'channels.bulkUpdateMemberRoles': zohocliqSchemaEntry(
		'channels.bulkUpdateMemberRoles',
	),
	'channels.changeStatus': zohocliqSchemaEntry('channels.changeStatus'),
	'channels.create': zohocliqSchemaEntry('channels.create'),
	'channels.delete': zohocliqSchemaEntry('channels.delete'),
	'channels.getConfigurations': zohocliqSchemaEntry(
		'channels.getConfigurations',
	),
	'channels.getMyMembership': zohocliqSchemaEntry('channels.getMyMembership'),
	'channels.getPermissions': zohocliqSchemaEntry('channels.getPermissions'),
	'channels.getSpecific': zohocliqSchemaEntry('channels.getSpecific'),
	'channels.join': zohocliqSchemaEntry('channels.join'),
	'channels.leave': zohocliqSchemaEntry('channels.leave'),
	'channels.list': zohocliqSchemaEntry('channels.list'),
	'channels.listMembers': zohocliqSchemaEntry('channels.listMembers'),
	'channels.removeSingleMember': zohocliqSchemaEntry(
		'channels.removeSingleMember',
	),
	'channels.updateConfigurations': zohocliqSchemaEntry(
		'channels.updateConfigurations',
	),
	'channels.updateMembershipPreference': zohocliqSchemaEntry(
		'channels.updateMembershipPreference',
	),
	'channels.updateMeta': zohocliqSchemaEntry('channels.updateMeta'),
	'channels.updatePermissions': zohocliqSchemaEntry(
		'channels.updatePermissions',
	),
	'channels.updateSingleMemberRole': zohocliqSchemaEntry(
		'channels.updateSingleMemberRole',
	),
	'chats.addMembersTo': zohocliqSchemaEntry('chats.addMembersTo'),
	'chats.bulkUpdate': zohocliqSchemaEntry('chats.bulkUpdate'),
	'chats.create': zohocliqSchemaEntry('chats.create'),
	'chats.fork': zohocliqSchemaEntry('chats.fork'),
	'chats.get': zohocliqSchemaEntry('chats.get'),
	'chats.getMembers': zohocliqSchemaEntry('chats.getMembers'),
	'chats.leave': zohocliqSchemaEntry('chats.leave'),
	'chats.list': zohocliqSchemaEntry('chats.list'),
	'chats.listBySearch': zohocliqSchemaEntry('chats.listBySearch'),
	'chats.mute': zohocliqSchemaEntry('chats.mute'),
	'chats.removeMembersFrom': zohocliqSchemaEntry('chats.removeMembersFrom'),
	'chats.sendTypingActivity': zohocliqSchemaEntry('chats.sendTypingActivity'),
	'chats.unmute': zohocliqSchemaEntry('chats.unmute'),
	'chats.update': zohocliqSchemaEntry('chats.update'),
	'commands.createHandler': zohocliqSchemaEntry('commands.createHandler'),
	'commands.creatingExtension': zohocliqSchemaEntry(
		'commands.creatingExtension',
	),
	'commands.deleteHandler': zohocliqSchemaEntry('commands.deleteHandler'),
	'commands.deletingExtension': zohocliqSchemaEntry(
		'commands.deletingExtension',
	),
	'commands.editingExtension': zohocliqSchemaEntry('commands.editingExtension'),
	'commands.get': zohocliqSchemaEntry('commands.get'),
	'commands.getDetailsSpecificComm': zohocliqSchemaEntry(
		'commands.getDetailsSpecificComm',
	),
	'commands.getList': zohocliqSchemaEntry('commands.getList'),
	'commands.listSlashHandlerExecutions': zohocliqSchemaEntry(
		'commands.listSlashHandlerExecutions',
	),
	'commands.updateHandler': zohocliqSchemaEntry('commands.updateHandler'),
	'customEmail.createEmailConfig': zohocliqSchemaEntry(
		'customEmail.createEmailConfig',
	),
	'customEmail.deleteEmailConfig': zohocliqSchemaEntry(
		'customEmail.deleteEmailConfig',
	),
	'customEmail.getEmailConfig': zohocliqSchemaEntry(
		'customEmail.getEmailConfig',
	),
	'customEmail.updateEmailConfig': zohocliqSchemaEntry(
		'customEmail.updateEmailConfig',
	),
	'datastores.addFields': zohocliqSchemaEntry('datastores.addFields'),
	'datastores.creatingForOrg': zohocliqSchemaEntry('datastores.creatingForOrg'),
	'datastores.delete': zohocliqSchemaEntry('datastores.delete'),
	'datastores.deleteFields': zohocliqSchemaEntry('datastores.deleteFields'),
	'datastores.deleteRecordInStorage': zohocliqSchemaEntry(
		'datastores.deleteRecordInStorage',
	),
	'datastores.deleteRecordsGivenIdsIn': zohocliqSchemaEntry(
		'datastores.deleteRecordsGivenIdsIn',
	),
	'datastores.edit': zohocliqSchemaEntry('datastores.edit'),
	'datastores.editFields': zohocliqSchemaEntry('datastores.editFields'),
	'datastores.exportRecords': zohocliqSchemaEntry('datastores.exportRecords'),
	'datastores.get': zohocliqSchemaEntry('datastores.get'),
	'datastores.getList': zohocliqSchemaEntry('datastores.getList'),
	'datastores.getRecord': zohocliqSchemaEntry('datastores.getRecord'),
	'datastores.getRecords': zohocliqSchemaEntry('datastores.getRecords'),
	'datastores.insertRecordInStorage': zohocliqSchemaEntry(
		'datastores.insertRecordInStorage',
	),
	'datastores.updateRecordInStorage': zohocliqSchemaEntry(
		'datastores.updateRecordInStorage',
	),
	'datastores.updateRecordsInStorage': zohocliqSchemaEntry(
		'datastores.updateRecordsInStorage',
	),
	'doNotDisturb.getDndPreferences': zohocliqSchemaEntry(
		'doNotDisturb.getDndPreferences',
	),
	'doNotDisturb.updateDndPreferences': zohocliqSchemaEntry(
		'doNotDisturb.updateDndPreferences',
	),
	'domains.createCustom': zohocliqSchemaEntry('domains.createCustom'),
	'domains.deleteCustom': zohocliqSchemaEntry('domains.deleteCustom'),
	'domains.getCustom': zohocliqSchemaEntry('domains.getCustom'),
	'domains.updateCustom': zohocliqSchemaEntry('domains.updateCustom'),
	'extensions.addOrUpdateProper': zohocliqSchemaEntry(
		'extensions.addOrUpdateProper',
	),
	'extensions.createHandler': zohocliqSchemaEntry('extensions.createHandler'),
	'extensions.deleteHandler': zohocliqSchemaEntry('extensions.deleteHandler'),
	'extensions.deleteProperty': zohocliqSchemaEntry('extensions.deleteProperty'),
	'extensions.getHandler': zohocliqSchemaEntry('extensions.getHandler'),
	'extensions.getProperties': zohocliqSchemaEntry('extensions.getProperties'),
	'extensions.getProperty': zohocliqSchemaEntry('extensions.getProperty'),
	'extensions.install': zohocliqSchemaEntry('extensions.install'),
	'extensions.listHandlerExecutions': zohocliqSchemaEntry(
		'extensions.listHandlerExecutions',
	),
	'extensions.update': zohocliqSchemaEntry('extensions.update'),
	'extensions.updateHandler': zohocliqSchemaEntry('extensions.updateHandler'),
	'folders.createPinCategory': zohocliqSchemaEntry('folders.createPinCategory'),
	'folders.deletePinCategory': zohocliqSchemaEntry('folders.deletePinCategory'),
	'folders.getPinCategories': zohocliqSchemaEntry('folders.getPinCategories'),
	'folders.pinChat': zohocliqSchemaEntry('folders.pinChat'),
	'folders.removeChatsAcrossCategories': zohocliqSchemaEntry(
		'folders.removeChatsAcrossCategories',
	),
	'folders.unpinChat': zohocliqSchemaEntry('folders.unpinChat'),
	'folders.updatePinCategory': zohocliqSchemaEntry('folders.updatePinCategory'),
	'functions.createHandler': zohocliqSchemaEntry('functions.createHandler'),
	'functions.createNew': zohocliqSchemaEntry('functions.createNew'),
	'functions.deleteHandler': zohocliqSchemaEntry('functions.deleteHandler'),
	'functions.deleteSpecific': zohocliqSchemaEntry('functions.deleteSpecific'),
	'functions.getDetailsSpecificFunc': zohocliqSchemaEntry(
		'functions.getDetailsSpecificFunc',
	),
	'functions.getHandler': zohocliqSchemaEntry('functions.getHandler'),
	'functions.list': zohocliqSchemaEntry('functions.list'),
	'functions.listHandlerExecutions': zohocliqSchemaEntry(
		'functions.listHandlerExecutions',
	),
	'functions.updateExisting': zohocliqSchemaEntry('functions.updateExisting'),
	'functions.updateHandler': zohocliqSchemaEntry('functions.updateHandler'),
	'keyboardShortcuts.deleteKeyboardShortcuts': zohocliqSchemaEntry(
		'keyboardShortcuts.deleteKeyboardShortcuts',
	),
	'keyboardShortcuts.fetchKeyboardShortcuts': zohocliqSchemaEntry(
		'keyboardShortcuts.fetchKeyboardShortcuts',
	),
	'keyboardShortcuts.updateKeyboardShortcuts': zohocliqSchemaEntry(
		'keyboardShortcuts.updateKeyboardShortcuts',
	),
	'mentions.list': zohocliqSchemaEntry('mentions.list'),
	'messageActions.createNewMessageAction': zohocliqSchemaEntry(
		'messageActions.createNewMessageAction',
	),
	'messageActions.deleteSpecificMessageActi': zohocliqSchemaEntry(
		'messageActions.deleteSpecificMessageActi',
	),
	'messageActions.getDetailsSpecificMess': zohocliqSchemaEntry(
		'messageActions.getDetailsSpecificMess',
	),
	'messageActions.getMessageActionHandler': zohocliqSchemaEntry(
		'messageActions.getMessageActionHandler',
	),
	'messageActions.listMessageActionHandlerExecutions': zohocliqSchemaEntry(
		'messageActions.listMessageActionHandlerExecutions',
	),
	'messageActions.listMessageActions': zohocliqSchemaEntry(
		'messageActions.listMessageActions',
	),
	'messageActions.updateExistingMessageAct': zohocliqSchemaEntry(
		'messageActions.updateExistingMessageAct',
	),
	'messageActions.updateMessageActionHandler': zohocliqSchemaEntry(
		'messageActions.updateMessageActionHandler',
	),
	'messages.deleteMany': zohocliqSchemaEntry('messages.deleteMany'),
	'messages.edit': zohocliqSchemaEntry('messages.edit'),
	'messages.forward': zohocliqSchemaEntry('messages.forward'),
	'messages.list': zohocliqSchemaEntry('messages.list'),
	'messages.report': zohocliqSchemaEntry('messages.report'),
	'messages.send': zohocliqSchemaEntry('messages.send'),
	'messages.sendToChannel': zohocliqSchemaEntry('messages.sendToChannel'),
	'messages.sendToNamedChannel': zohocliqSchemaEntry(
		'messages.sendToNamedChannel',
	),
	'mobileSettings.getMobileSettings': zohocliqSchemaEntry(
		'mobileSettings.getMobileSettings',
	),
	'mobileSettings.updateMobileSettings': zohocliqSchemaEntry(
		'mobileSettings.updateMobileSettings',
	),
	'pins.addPinnedMessage': zohocliqSchemaEntry('pins.addPinnedMessage'),
	'pins.deletePinnedMessages': zohocliqSchemaEntry('pins.deletePinnedMessages'),
	'pins.getPinnedMessages': zohocliqSchemaEntry('pins.getPinnedMessages'),
	'pins.reorderPinnedMessages': zohocliqSchemaEntry(
		'pins.reorderPinnedMessages',
	),
	'preferences.getUser': zohocliqSchemaEntry('preferences.getUser'),
	'preferences.updateUser': zohocliqSchemaEntry('preferences.updateUser'),
	'reminders.batchEdit': zohocliqSchemaEntry('reminders.batchEdit'),
	'reminders.getInChat': zohocliqSchemaEntry('reminders.getInChat'),
	'reminders.triggerNotification': zohocliqSchemaEntry(
		'reminders.triggerNotification',
	),
	'reminders.updateStatus': zohocliqSchemaEntry('reminders.updateStatus'),
	'scheduledMessages.bulkRescheduleScheduledMessages': zohocliqSchemaEntry(
		'scheduledMessages.bulkRescheduleScheduledMessages',
	),
	'scheduledMessages.deleteScheduledMessage': zohocliqSchemaEntry(
		'scheduledMessages.deleteScheduledMessage',
	),
	'scheduledMessages.deleteScheduledMessagesInChat': zohocliqSchemaEntry(
		'scheduledMessages.deleteScheduledMessagesInChat',
	),
	'scheduledMessages.editScheduledMessage': zohocliqSchemaEntry(
		'scheduledMessages.editScheduledMessage',
	),
	'scheduledMessages.listScheduledMessages': zohocliqSchemaEntry(
		'scheduledMessages.listScheduledMessages',
	),
	'scheduledMessages.listScheduledMessagesInChat': zohocliqSchemaEntry(
		'scheduledMessages.listScheduledMessagesInChat',
	),
	'scheduledMessages.sendScheduledMessagesNow': zohocliqSchemaEntry(
		'scheduledMessages.sendScheduledMessagesNow',
	),
	'schedulers.create': zohocliqSchemaEntry('schedulers.create'),
	'schedulers.delete': zohocliqSchemaEntry('schedulers.delete'),
	'schedulers.disable': zohocliqSchemaEntry('schedulers.disable'),
	'schedulers.edit': zohocliqSchemaEntry('schedulers.edit'),
	'schedulers.enable': zohocliqSchemaEntry('schedulers.enable'),
	'schedulers.get': zohocliqSchemaEntry('schedulers.get'),
	'schedulers.getDetailsSpecificSche': zohocliqSchemaEntry(
		'schedulers.getDetailsSpecificSche',
	),
	'schedulers.list': zohocliqSchemaEntry('schedulers.list'),
	'schedulers.listHandlerExecutions': zohocliqSchemaEntry(
		'schedulers.listHandlerExecutions',
	),
	'schedulers.updateHandler': zohocliqSchemaEntry('schedulers.updateHandler'),
	'stars.listStarredMessages': zohocliqSchemaEntry('stars.listStarredMessages'),
	'stars.starMessage': zohocliqSchemaEntry('stars.starMessage'),
	'stars.unstarMessage': zohocliqSchemaEntry('stars.unstarMessage'),
	'tags.follow': zohocliqSchemaEntry('tags.follow'),
	'tags.get': zohocliqSchemaEntry('tags.get'),
	'tags.list': zohocliqSchemaEntry('tags.list'),
	'tags.unfollow': zohocliqSchemaEntry('tags.unfollow'),
	'threads.addFollowersTo': zohocliqSchemaEntry('threads.addFollowersTo'),
	'threads.getDetails': zohocliqSchemaEntry('threads.getDetails'),
	'threads.getFollowers': zohocliqSchemaEntry('threads.getFollowers'),
	'threads.getMainMessage': zohocliqSchemaEntry('threads.getMainMessage'),
	'threads.getMembers': zohocliqSchemaEntry('threads.getMembers'),
	'threads.getNonFollowers': zohocliqSchemaEntry('threads.getNonFollowers'),
	'threads.joinFollow': zohocliqSchemaEntry('threads.joinFollow'),
	'threads.leave': zohocliqSchemaEntry('threads.leave'),
	'threads.leaveUnfollow': zohocliqSchemaEntry('threads.leaveUnfollow'),
	'threads.list': zohocliqSchemaEntry('threads.list'),
	'threads.mute': zohocliqSchemaEntry('threads.mute'),
	'threads.removeFollowersFrom': zohocliqSchemaEntry(
		'threads.removeFollowersFrom',
	),
	'threads.sendMessageToExisting': zohocliqSchemaEntry(
		'threads.sendMessageToExisting',
	),
	'threads.unmute': zohocliqSchemaEntry('threads.unmute'),
	'threads.updateState': zohocliqSchemaEntry('threads.updateState'),
} satisfies RequiredPluginEndpointSchemas<typeof zohocliqEndpointsNested>;

export const zohocliqEndpointMeta = {
	'attachments.downloadFile': {
		riskLevel: 'read',
		description: 'Download an attachment file.',
	},
	'attachments.edit': {
		riskLevel: 'write',
		description: 'Edit an attachment in Zoho Cliq.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description: 'Get an attachment in Zoho Cliq.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'List attachments in Zoho Cliq.',
	},
	'attachments.upload': {
		riskLevel: 'write',
		description: 'Upload and share attachments.',
	},
	'autoResponses.getAutoResponsesSettings': {
		riskLevel: 'read',
		description: 'Get Auto Responses in Zoho Cliq.',
	},
	'autoResponses.updateAutoResponsesSettings': {
		riskLevel: 'write',
		description: 'Update Auto Responses.',
	},
	'bots.createHandlerFor': {
		riskLevel: 'write',
		description: 'Create a handler for a specific bot.',
	},
	'bots.createNew': {
		riskLevel: 'write',
		description: 'Create a bot in Zoho Cliq.',
	},
	'bots.deleteHandlerFrom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a handler from a specific bot.',
	},
	'bots.deleteSpecific': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific bot.',
	},
	'bots.getDetailsSpecific': {
		riskLevel: 'read',
		description: 'Retrieve details of a specific bot.',
	},
	'bots.getDetailsSpecificHandler': {
		riskLevel: 'read',
		description: 'Get details of a specific bot handler.',
	},
	'bots.list': {
		riskLevel: 'read',
		description: 'List all bots in Zoho Cliq.',
	},
	'bots.listHandlerExecutions': {
		riskLevel: 'read',
		description: 'List execution records of a specific bot handler.',
	},
	'bots.listSubscribers': {
		riskLevel: 'read',
		description: 'List all subscribers of a specific bot.',
	},
	'bots.sendIncomingWebhookMessage': {
		riskLevel: 'destructive',
		description: 'Send an incoming webhook message to a bot.',
	},
	'bots.sendMessage': {
		riskLevel: 'destructive',
		description: 'Send a bot message in Zoho Cliq.',
	},
	'bots.triggerCalls': {
		riskLevel: 'write',
		description: 'Trigger Bot Calls in Zoho Cliq.',
	},
	'bots.updateExisting': {
		riskLevel: 'write',
		description: 'Update an existing bot.',
	},
	'bots.updateHandlerFor': {
		riskLevel: 'write',
		description: 'Update a handler for a specific bot.',
	},
	'channels.addBotTo': {
		riskLevel: 'write',
		description: 'Add a bot to a channel.',
	},
	'channels.addMembers': {
		riskLevel: 'write',
		description: 'Add members in Zoho Cliq.',
	},
	'channels.bulkRemoveMembers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Bulk remove members.',
	},
	'channels.bulkUpdateMemberRoles': {
		riskLevel: 'write',
		description: 'Bulk update member roles.',
	},
	'channels.changeStatus': {
		riskLevel: 'write',
		description: 'Change channel status.',
	},
	'channels.create': {
		riskLevel: 'write',
		description: 'Create a channel in Zoho Cliq.',
	},
	'channels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a channel in Zoho Cliq.',
	},
	'channels.getConfigurations': {
		riskLevel: 'read',
		description: 'Get channel configurations.',
	},
	'channels.getMyMembership': {
		riskLevel: 'read',
		description: 'Get my membership in Zoho Cliq.',
	},
	'channels.getPermissions': {
		riskLevel: 'read',
		description: 'Get channel permissions.',
	},
	'channels.getSpecific': {
		riskLevel: 'read',
		description: 'Get a specific channel.',
	},
	'channels.join': {
		riskLevel: 'write',
		description: 'Join a channel in Zoho Cliq.',
	},
	'channels.leave': {
		riskLevel: 'write',
		description: 'Leave a channel in Zoho Cliq.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'List channels in Zoho Cliq.',
	},
	'channels.listMembers': {
		riskLevel: 'read',
		description: 'List channel members.',
	},
	'channels.removeSingleMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a single member.',
	},
	'channels.updateConfigurations': {
		riskLevel: 'write',
		description: 'Update channel configurations.',
	},
	'channels.updateMembershipPreference': {
		riskLevel: 'write',
		description: 'Mute/unmute or pin/unpin a channel.',
	},
	'channels.updateMeta': {
		riskLevel: 'write',
		description: 'Update channel meta.',
	},
	'channels.updatePermissions': {
		riskLevel: 'write',
		description: 'Update channel permissions.',
	},
	'channels.updateSingleMemberRole': {
		riskLevel: 'write',
		description: "Update a single member's role.",
	},
	'chats.addMembersTo': {
		riskLevel: 'write',
		description: 'Add members to a chat.',
	},
	'chats.bulkUpdate': {
		riskLevel: 'write',
		description: 'Mark Multiple Chats as Read or Clear Unread Count.',
	},
	'chats.create': {
		riskLevel: 'write',
		description: 'Create chat in Zoho Cliq.',
	},
	'chats.fork': {
		riskLevel: 'write',
		description: 'Fork a chat in Zoho Cliq.',
	},
	'chats.get': {
		riskLevel: 'read',
		description: 'Retrieve chat details.',
	},
	'chats.getMembers': {
		riskLevel: 'read',
		description: 'Retrieve members of a chat.',
	},
	'chats.leave': {
		riskLevel: 'write',
		description: 'Leave a chat in Zoho Cliq.',
	},
	'chats.list': {
		riskLevel: 'read',
		description: 'Retrieve all direct chats.',
	},
	'chats.listBySearch': {
		riskLevel: 'read',
		description: 'Search chats in Zoho Cliq.',
	},
	'chats.mute': {
		riskLevel: 'write',
		description: 'Mute a chat in Zoho Cliq.',
	},
	'chats.removeMembersFrom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove members from a chat.',
	},
	'chats.sendTypingActivity': {
		riskLevel: 'destructive',
		description: 'Send Typing Indicator.',
	},
	'chats.unmute': {
		riskLevel: 'write',
		description: 'Unmute a chat in Zoho Cliq.',
	},
	'chats.update': {
		riskLevel: 'write',
		description: 'Update chat title or history status.',
	},
	'commands.createHandler': {
		riskLevel: 'write',
		description: 'Create a handler for a specific command.',
	},
	'commands.creatingExtension': {
		riskLevel: 'write',
		description: 'Create a slash command.',
	},
	'commands.deleteHandler': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a handler from a specific command.',
	},
	'commands.deletingExtension': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a slash command.',
	},
	'commands.editingExtension': {
		riskLevel: 'write',
		description: 'Update a slash command.',
	},
	'commands.get': {
		riskLevel: 'read',
		description: 'Get a command in Zoho Cliq.',
	},
	'commands.getDetailsSpecificComm': {
		riskLevel: 'read',
		description: 'Get details of a specific command handler.',
	},
	'commands.getList': {
		riskLevel: 'read',
		description: 'List all commands in Zoho Cliq.',
	},
	'commands.listSlashHandlerExecutions': {
		riskLevel: 'read',
		description: 'List execution records of a specific slash command handler.',
	},
	'commands.updateHandler': {
		riskLevel: 'write',
		description: 'Update a handler for a specific command.',
	},
	'customEmail.createEmailConfig': {
		riskLevel: 'write',
		description: 'Add custom email configuration.',
	},
	'customEmail.deleteEmailConfig': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom email configuration.',
	},
	'customEmail.getEmailConfig': {
		riskLevel: 'read',
		description: 'Retrieve custom email configuration.',
	},
	'customEmail.updateEmailConfig': {
		riskLevel: 'write',
		description: 'Update custom email configuration.',
	},
	'datastores.addFields': {
		riskLevel: 'write',
		description: 'Add fields to a datastore.',
	},
	'datastores.creatingForOrg': {
		riskLevel: 'write',
		description: 'Create a datastore in Zoho Cliq.',
	},
	'datastores.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a datastore in Zoho Cliq.',
	},
	'datastores.deleteFields': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete fields of a datastore.',
	},
	'datastores.deleteRecordInStorage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a record from a datastore.',
	},
	'datastores.deleteRecordsGivenIdsIn': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete records from a datastore.',
	},
	'datastores.edit': {
		riskLevel: 'write',
		description: 'Edit a datastore in Zoho Cliq.',
	},
	'datastores.editFields': {
		riskLevel: 'write',
		description: 'Edit datastore fields.',
	},
	'datastores.exportRecords': {
		riskLevel: 'write',
		description: 'Export datastore records.',
	},
	'datastores.get': {
		riskLevel: 'read',
		description: 'Get a datastore in Zoho Cliq.',
	},
	'datastores.getList': {
		riskLevel: 'read',
		description: 'List all datastores.',
	},
	'datastores.getRecord': {
		riskLevel: 'read',
		description: 'Get a record from a datastore.',
	},
	'datastores.getRecords': {
		riskLevel: 'read',
		description: 'List records from a datastore.',
	},
	'datastores.insertRecordInStorage': {
		riskLevel: 'write',
		description: 'Add records to a datastore.',
	},
	'datastores.updateRecordInStorage': {
		riskLevel: 'write',
		description: 'Update a record in a datastore.',
	},
	'datastores.updateRecordsInStorage': {
		riskLevel: 'write',
		description: 'Bulk update records in a datastore.',
	},
	'doNotDisturb.getDndPreferences': {
		riskLevel: 'read',
		description: 'Get DND preferences.',
	},
	'doNotDisturb.updateDndPreferences': {
		riskLevel: 'write',
		description: 'Update DND preferences.',
	},
	'domains.createCustom': {
		riskLevel: 'write',
		description: 'Add custom domain in Zoho Cliq.',
	},
	'domains.deleteCustom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete custom domain.',
	},
	'domains.getCustom': {
		riskLevel: 'read',
		description: 'Retrieve custom domain.',
	},
	'domains.updateCustom': {
		riskLevel: 'write',
		description: 'Activate or deactivate custom domain.',
	},
	'extensions.addOrUpdateProper': {
		riskLevel: 'write',
		description: 'Add or update extension properties.',
	},
	'extensions.createHandler': {
		riskLevel: 'write',
		description: 'Create a handler for a specific extension.',
	},
	'extensions.deleteHandler': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a handler from a specific extension.',
	},
	'extensions.deleteProperty': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific extension property.',
	},
	'extensions.getHandler': {
		riskLevel: 'read',
		description: 'Get details of a specific extension handler.',
	},
	'extensions.getProperties': {
		riskLevel: 'read',
		description: 'Get extension properties.',
	},
	'extensions.getProperty': {
		riskLevel: 'read',
		description: 'Get a specific extension property.',
	},
	'extensions.install': {
		riskLevel: 'write',
		description: 'Install an extension.',
	},
	'extensions.listHandlerExecutions': {
		riskLevel: 'read',
		description: 'List execution records of a specific extension handler.',
	},
	'extensions.update': {
		riskLevel: 'write',
		description: 'Upgrade an extension.',
	},
	'extensions.updateHandler': {
		riskLevel: 'write',
		description: 'Update a handler for a specific extension.',
	},
	'folders.createPinCategory': {
		riskLevel: 'write',
		description: 'Create a chat folder.',
	},
	'folders.deletePinCategory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a chat folder.',
	},
	'folders.getPinCategories': {
		riskLevel: 'read',
		description: 'Retrieve chat folders.',
	},
	'folders.pinChat': {
		riskLevel: 'write',
		description: 'Pin a chat to a chat folder.',
	},
	'folders.removeChatsAcrossCategories': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove pinned chats across chat folders.',
	},
	'folders.unpinChat': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unpin a chat in Zoho Cliq.',
	},
	'folders.updatePinCategory': {
		riskLevel: 'write',
		description: 'Modify a chat folder.',
	},
	'functions.createHandler': {
		riskLevel: 'write',
		description: 'Create a handler for a specific function.',
	},
	'functions.createNew': {
		riskLevel: 'write',
		description: 'Create a new function.',
	},
	'functions.deleteHandler': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a handler from a specific function.',
	},
	'functions.deleteSpecific': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific function.',
	},
	'functions.getDetailsSpecificFunc': {
		riskLevel: 'read',
		description: 'Get details of a specific function.',
	},
	'functions.getHandler': {
		riskLevel: 'read',
		description: 'Get details of a specific function handler.',
	},
	'functions.list': {
		riskLevel: 'read',
		description: 'List all functions in Zoho Cliq.',
	},
	'functions.listHandlerExecutions': {
		riskLevel: 'read',
		description: 'List execution records of a specific function handler.',
	},
	'functions.updateExisting': {
		riskLevel: 'write',
		description: 'Update an existing function.',
	},
	'functions.updateHandler': {
		riskLevel: 'write',
		description: 'Update a handler for a specific function.',
	},
	'keyboardShortcuts.deleteKeyboardShortcuts': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete keyboard shortcuts customization.',
	},
	'keyboardShortcuts.fetchKeyboardShortcuts': {
		riskLevel: 'read',
		description: 'Fetch all keyboard shortcuts.',
	},
	'keyboardShortcuts.updateKeyboardShortcuts': {
		riskLevel: 'write',
		description: 'Update keyboard shortcuts.',
	},
	'mentions.list': {
		riskLevel: 'read',
		description: 'Retrieve Mentions and Replies.',
	},
	'messageActions.createNewMessageAction': {
		riskLevel: 'write',
		description: 'Create a new message action.',
	},
	'messageActions.deleteSpecificMessageActi': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a specific message action.',
	},
	'messageActions.getDetailsSpecificMess': {
		riskLevel: 'read',
		description: 'Get details of a specific message action.',
	},
	'messageActions.getMessageActionHandler': {
		riskLevel: 'read',
		description: 'Get details of a specific message action handler.',
	},
	'messageActions.listMessageActionHandlerExecutions': {
		riskLevel: 'read',
		description: 'List execution records of a specific message action handler.',
	},
	'messageActions.listMessageActions': {
		riskLevel: 'read',
		description: 'List all message actions.',
	},
	'messageActions.updateExistingMessageAct': {
		riskLevel: 'write',
		description: 'Update an existing message action.',
	},
	'messageActions.updateMessageActionHandler': {
		riskLevel: 'write',
		description: 'Update a handler for a specific message action.',
	},
	'messages.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple messages.',
	},
	'messages.edit': {
		riskLevel: 'destructive',
		description: 'Edit a message in a chat.',
	},
	'messages.forward': {
		riskLevel: 'destructive',
		description: 'Forward Messages in Zoho Cliq.',
	},
	'messages.list': {
		riskLevel: 'read',
		description: 'Search Messages in Zoho Cliq.',
	},
	'messages.report': {
		riskLevel: 'destructive',
		description: 'Report messages in a chat or channel.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description: 'Post message in chat.',
	},
	'messages.sendToChannel': {
		riskLevel: 'destructive',
		description: 'Post message in a channel with CHANNEL_ID.',
	},
	'messages.sendToNamedChannel': {
		riskLevel: 'destructive',
		description: 'Post message in a channel with CHANNEL_UNIQUE_NAME.',
	},
	'mobileSettings.getMobileSettings': {
		riskLevel: 'read',
		description: 'Get mobile settings.',
	},
	'mobileSettings.updateMobileSettings': {
		riskLevel: 'write',
		description: 'Update mobile settings.',
	},
	'pins.addPinnedMessage': {
		riskLevel: 'write',
		description: 'Add a pinned message.',
	},
	'pins.deletePinnedMessages': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete pinned messages.',
	},
	'pins.getPinnedMessages': {
		riskLevel: 'read',
		description: 'Get pinned messages.',
	},
	'pins.reorderPinnedMessages': {
		riskLevel: 'write',
		description: 'Reorder pinned messages.',
	},
	'preferences.getUser': {
		riskLevel: 'read',
		description: 'Get user preferences.',
	},
	'preferences.updateUser': {
		riskLevel: 'write',
		description: 'Update user preferences.',
	},
	'reminders.batchEdit': {
		riskLevel: 'write',
		description: 'Batch edit reminders.',
	},
	'reminders.getInChat': {
		riskLevel: 'read',
		description: 'Get reminders in a chat.',
	},
	'reminders.triggerNotification': {
		riskLevel: 'write',
		description: 'Trigger reminder notification to assignees.',
	},
	'reminders.updateStatus': {
		riskLevel: 'write',
		description: 'Update reminder status.',
	},
	'scheduledMessages.bulkRescheduleScheduledMessages': {
		riskLevel: 'write',
		description: 'Bulk reschedule scheduled messages.',
	},
	'scheduledMessages.deleteScheduledMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a scheduled message.',
	},
	'scheduledMessages.deleteScheduledMessagesInChat': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all scheduled messages in a chat.',
	},
	'scheduledMessages.editScheduledMessage': {
		riskLevel: 'write',
		description: 'Edit a scheduled message.',
	},
	'scheduledMessages.listScheduledMessages': {
		riskLevel: 'read',
		description: 'List all scheduled messages.',
	},
	'scheduledMessages.listScheduledMessagesInChat': {
		riskLevel: 'read',
		description: 'List scheduled messages in a chat.',
	},
	'scheduledMessages.sendScheduledMessagesNow': {
		riskLevel: 'destructive',
		description: 'Send scheduled messages now.',
	},
	'schedulers.create': {
		riskLevel: 'write',
		description: 'Create a scheduler in Zoho Cliq.',
	},
	'schedulers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a scheduler in Zoho Cliq.',
	},
	'schedulers.disable': {
		riskLevel: 'write',
		description: 'Disable a scheduler.',
	},
	'schedulers.edit': {
		riskLevel: 'write',
		description: 'Edit a scheduler in Zoho Cliq.',
	},
	'schedulers.enable': {
		riskLevel: 'write',
		description: 'Enable a scheduler in Zoho Cliq.',
	},
	'schedulers.get': {
		riskLevel: 'read',
		description: 'Get a specific scheduler.',
	},
	'schedulers.getDetailsSpecificSche': {
		riskLevel: 'read',
		description: 'Get details of a specific scheduler handler.',
	},
	'schedulers.list': {
		riskLevel: 'read',
		description: 'List all schedulers.',
	},
	'schedulers.listHandlerExecutions': {
		riskLevel: 'read',
		description: 'List execution records of a specific scheduler handler.',
	},
	'schedulers.updateHandler': {
		riskLevel: 'write',
		description: 'Update a handler for a specific scheduler.',
	},
	'stars.listStarredMessages': {
		riskLevel: 'read',
		description: 'List starred messages.',
	},
	'stars.starMessage': {
		riskLevel: 'write',
		description: 'Star a Message or Update Star Type.',
	},
	'stars.unstarMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unstar a Message in Zoho Cliq.',
	},
	'tags.follow': {
		riskLevel: 'write',
		description: 'Follow a hashtag in Zoho Cliq.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Get a hashtag in Zoho Cliq.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List hashtags in Zoho Cliq.',
	},
	'tags.unfollow': {
		riskLevel: 'write',
		description: 'Unfollow a hashtag in Zoho Cliq.',
	},
	'threads.addFollowersTo': {
		riskLevel: 'write',
		description: 'Add followers to a thread.',
	},
	'threads.getDetails': {
		riskLevel: 'read',
		description: 'Retrieve thread details.',
	},
	'threads.getFollowers': {
		riskLevel: 'read',
		description: 'Get thread followers.',
	},
	'threads.getMainMessage': {
		riskLevel: 'read',
		description: 'Get main message of a thread.',
	},
	'threads.getMembers': {
		riskLevel: 'read',
		description: 'Retrieve members of a thread.',
	},
	'threads.getNonFollowers': {
		riskLevel: 'read',
		description: 'Get non-followers of a thread.',
	},
	'threads.joinFollow': {
		riskLevel: 'write',
		description: 'Join (follow) a thread.',
	},
	'threads.leave': {
		riskLevel: 'write',
		description: 'Leave a thread in Zoho Cliq.',
	},
	'threads.leaveUnfollow': {
		riskLevel: 'write',
		description: 'Leave (unfollow) a thread.',
	},
	'threads.list': {
		riskLevel: 'read',
		description: 'List threads in a chat.',
	},
	'threads.mute': {
		riskLevel: 'write',
		description: 'Mute a thread in Zoho Cliq.',
	},
	'threads.removeFollowersFrom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove followers from a thread.',
	},
	'threads.sendMessageToExisting': {
		riskLevel: 'destructive',
		description: 'Send a message to an existing thread.',
	},
	'threads.unmute': {
		riskLevel: 'write',
		description: 'Unmute a thread in Zoho Cliq.',
	},
	'threads.updateState': {
		riskLevel: 'write',
		description: 'Update the state of a thread.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zohocliqEndpointsNested>;
