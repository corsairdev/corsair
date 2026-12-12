// Generated with endpoints/operation-types.ts from Mattermost's OpenAPI spec:
// one entry per operation in mattermost-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mattermostSchemaEntry } from './openapi-schema';
import { createMattermostOperation as op } from './operations';

export const mattermostEndpointsNested = {
	bookmarks: {
		createChannelBookmark: op('bookmarks.createChannelBookmark'),
		deleteChannelBookmark: op('bookmarks.deleteChannelBookmark'),
		listChannelBookmarksForChannel: op(
			'bookmarks.listChannelBookmarksForChannel',
		),
		updateChannelBookmark: op('bookmarks.updateChannelBookmark'),
		updateChannelBookmarkSortOrder: op(
			'bookmarks.updateChannelBookmarkSortOrder',
		),
	},
	bots: {
		assignBot: op('bots.assignBot'),
		convertBotToUser: op('bots.convertBotToUser'),
		create: op('bots.create'),
		disableBot: op('bots.disableBot'),
		enableBot: op('bots.enableBot'),
		get: op('bots.get'),
		list: op('bots.list'),
		patch: op('bots.patch'),
	},
	channels: {
		addMember: op('channels.addMember'),
		autocompleteChannelsForTeam: op('channels.autocompleteChannelsForTeam'),
		autocompleteChannelsForTeamForSearch: op(
			'channels.autocompleteChannelsForTeamForSearch',
		),
		channelMembersMinusGroupMembers: op(
			'channels.channelMembersMinusGroupMembers',
		),
		convertGroupMessageToChannel: op('channels.convertGroupMessageToChannel'),
		create: op('channels.create'),
		createDirectChannel: op('channels.createDirectChannel'),
		createGroupChannel: op('channels.createGroupChannel'),
		createSidebarCategoryForTeamForUser: op(
			'channels.createSidebarCategoryForTeamForUser',
		),
		delete: op('channels.delete'),
		get: op('channels.get'),
		getByName: op('channels.getByName'),
		getByNameForTeamName: op('channels.getByNameForTeamName'),
		getForUser: op('channels.getForUser'),
		getGroupMessageMembersCommonTeams: op(
			'channels.getGroupMessageMembersCommonTeams',
		),
		getManagedCategories: op('channels.getManagedCategories'),
		getMember: op('channels.getMember'),
		getMemberCount: op('channels.getMemberCount'),
		getMemberCountsByGroup: op('channels.getMemberCountsByGroup'),
		getMembersByIds: op('channels.getMembersByIds'),
		getMembersForUser: op('channels.getMembersForUser'),
		getMembersTimezones: op('channels.getMembersTimezones'),
		getModerations: op('channels.getModerations'),
		getPinnedPosts: op('channels.getPinnedPosts'),
		getRecommendedChannelsForTeam: op('channels.getRecommendedChannelsForTeam'),
		getSidebarCategoriesForTeamForUser: op(
			'channels.getSidebarCategoriesForTeamForUser',
		),
		getSidebarCategoryForTeamForUser: op(
			'channels.getSidebarCategoryForTeamForUser',
		),
		getSidebarCategoryOrderForTeamForUser: op(
			'channels.getSidebarCategoryOrderForTeamForUser',
		),
		getStats: op('channels.getStats'),
		getUnread: op('channels.getUnread'),
		list: op('channels.list'),
		listDeletedChannelsForTeam: op('channels.listDeletedChannelsForTeam'),
		listForUser: op('channels.listForUser'),
		listMembers: op('channels.listMembers'),
		listPrivateChannelsForTeam: op('channels.listPrivateChannelsForTeam'),
		listPublic: op('channels.listPublic'),
		listPublicChannelsByIdsForTeam: op(
			'channels.listPublicChannelsByIdsForTeam',
		),
		markAllDirectMessagesRead: op('channels.markAllDirectMessagesRead'),
		markAllTeamChannelsRead: op('channels.markAllTeamChannelsRead'),
		markChannelsReadForUser: op('channels.markChannelsReadForUser'),
		moveChannel: op('channels.moveChannel'),
		patch: op('channels.patch'),
		patchModerations: op('channels.patchModerations'),
		removeSidebarCategoryForTeamForUser: op(
			'channels.removeSidebarCategoryForTeamForUser',
		),
		removeUserFromChannel: op('channels.removeUserFromChannel'),
		restoreChannel: op('channels.restoreChannel'),
		searchAllChannels: op('channels.searchAllChannels'),
		searchChannels: op('channels.searchChannels'),
		searchGroupChannels: op('channels.searchGroupChannels'),
		setChannelMembers: op('channels.setChannelMembers'),
		update: op('channels.update'),
		updateMemberAutotranslation: op('channels.updateMemberAutotranslation'),
		updateMemberSchemeRoles: op('channels.updateMemberSchemeRoles'),
		updateNotifyProps: op('channels.updateNotifyProps'),
		updatePrivacy: op('channels.updatePrivacy'),
		updateRoles: op('channels.updateRoles'),
		updateScheme: op('channels.updateScheme'),
		updateSidebarCategoriesForTeamForUser: op(
			'channels.updateSidebarCategoriesForTeamForUser',
		),
		updateSidebarCategoryForTeamForUser: op(
			'channels.updateSidebarCategoryForTeamForUser',
		),
		updateSidebarCategoryOrderForTeamForUser: op(
			'channels.updateSidebarCategoryOrderForTeamForUser',
		),
		viewChannel: op('channels.viewChannel'),
	},
	contentFlagging: {
		generateCFPostExposureReport: op(
			'contentFlagging.generateCFPostExposureReport',
		),
		generateCFPostReport: op('contentFlagging.generateCFPostReport'),
		getCFConfig: op('contentFlagging.getCFConfig'),
		getCFFields: op('contentFlagging.getCFFields'),
		getCFFlagConfig: op('contentFlagging.getCFFlagConfig'),
		getCFPost: op('contentFlagging.getCFPost'),
		getCFPostFieldValues: op('contentFlagging.getCFPostFieldValues'),
		getCFTeamStatus: op('contentFlagging.getCFTeamStatus'),
		keepCFPost: op('contentFlagging.keepCFPost'),
		postCFPostFlag: op('contentFlagging.postCFPostFlag'),
		postCFPostReviewer: op('contentFlagging.postCFPostReviewer'),
		removeCFPost: op('contentFlagging.removeCFPost'),
		searchCFTeamReviewers: op('contentFlagging.searchCFTeamReviewers'),
		updateCFConfig: op('contentFlagging.updateCFConfig'),
	},
	emoji: {
		autocompleteEmoji: op('emoji.autocompleteEmoji'),
		create: op('emoji.create'),
		delete: op('emoji.delete'),
		downloadImage: op('emoji.downloadImage'),
		get: op('emoji.get'),
		getByName: op('emoji.getByName'),
		getEmojisByNames: op('emoji.getEmojisByNames'),
		list: op('emoji.list'),
		searchEmoji: op('emoji.searchEmoji'),
	},
	files: {
		download: op('files.download'),
		downloadPreview: op('files.downloadPreview'),
		downloadThumbnail: op('files.downloadThumbnail'),
		getMetadata: op('files.getMetadata'),
		search: op('files.search'),
		searchForTeam: op('files.searchForTeam'),
		upload: op('files.upload'),
	},
	groups: {
		addGroupMembers: op('groups.addGroupMembers'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		deleteMembers: op('groups.deleteMembers'),
		get: op('groups.get'),
		getByNames: op('groups.getByNames'),
		getByUserId: op('groups.getByUserId'),
		getStats: op('groups.getStats'),
		getSyncableForChannelId: op('groups.getSyncableForChannelId'),
		getSyncableForTeamId: op('groups.getSyncableForTeamId'),
		getSyncablesChannels: op('groups.getSyncablesChannels'),
		getSyncablesTeams: op('groups.getSyncablesTeams'),
		linkGroupSyncableForChannel: op('groups.linkGroupSyncableForChannel'),
		linkGroupSyncableForTeam: op('groups.linkGroupSyncableForTeam'),
		list: op('groups.list'),
		listAssociatedToChannelsByTeam: op('groups.listAssociatedToChannelsByTeam'),
		listByChannel: op('groups.listByChannel'),
		listByTeam: op('groups.listByTeam'),
		listUsers: op('groups.listUsers'),
		patch: op('groups.patch'),
		patchSyncableForChannel: op('groups.patchSyncableForChannel'),
		patchSyncableForTeam: op('groups.patchSyncableForTeam'),
		restoreGroup: op('groups.restoreGroup'),
		unlinkGroupSyncableForChannel: op('groups.unlinkGroupSyncableForChannel'),
		unlinkGroupSyncableForTeam: op('groups.unlinkGroupSyncableForTeam'),
		unlinkLdapGroup: op('groups.unlinkLdapGroup'),
	},
	outgoingWebhooks: {
		delete: op('outgoingWebhooks.delete'),
		get: op('outgoingWebhooks.get'),
		list: op('outgoingWebhooks.list'),
		update: op('outgoingWebhooks.update'),
	},
	posts: {
		burnPost: op('posts.burnPost'),
		create: op('posts.create'),
		createEphemeral: op('posts.createEphemeral'),
		delete: op('posts.delete'),
		deleteAcknowledgementForPost: op('posts.deleteAcknowledgementForPost'),
		doPostAction: op('posts.doPostAction'),
		get: op('posts.get'),
		getAroundLastUnread: op('posts.getAroundLastUnread'),
		getEditHistoryForPost: op('posts.getEditHistoryForPost'),
		getFileInfosForPost: op('posts.getFileInfosForPost'),
		getInfo: op('posts.getInfo'),
		getPostsByIds: op('posts.getPostsByIds'),
		getThread: op('posts.getThread'),
		listFlaggedPostsForUser: op('posts.listFlaggedPostsForUser'),
		listInChannel: op('posts.listInChannel'),
		patch: op('posts.patch'),
		pinPost: op('posts.pinPost'),
		restorePostVersion: op('posts.restorePostVersion'),
		revealPost: op('posts.revealPost'),
		rewriteMessage: op('posts.rewriteMessage'),
		saveAcknowledgementForPost: op('posts.saveAcknowledgementForPost'),
		search: op('posts.search'),
		searchPostsInAllTeams: op('posts.searchPostsInAllTeams'),
		setPostReminder: op('posts.setPostReminder'),
		setPostUnread: op('posts.setPostUnread'),
		unpinPost: op('posts.unpinPost'),
		update: op('posts.update'),
	},
	preferences: {
		delete: op('preferences.delete'),
		get: op('preferences.get'),
		getByCategoryByName: op('preferences.getByCategoryByName'),
		listByCategory: op('preferences.listByCategory'),
		update: op('preferences.update'),
	},
	properties: {
		createPropertyField: op('properties.createPropertyField'),
		createPropertyFieldOptions: op('properties.createPropertyFieldOptions'),
		deletePropertyField: op('properties.deletePropertyField'),
		deletePropertyFieldOptions: op('properties.deletePropertyFieldOptions'),
		getChannelAttributeComplianceSummary: op(
			'properties.getChannelAttributeComplianceSummary',
		),
		getChannelAttributeComplianceSummaryForNewField: op(
			'properties.getChannelAttributeComplianceSummaryForNewField',
		),
		getPropertyFieldOptions: op('properties.getPropertyFieldOptions'),
		getPropertyFieldOptionsInUse: op('properties.getPropertyFieldOptionsInUse'),
		getPropertyFieldValueCount: op('properties.getPropertyFieldValueCount'),
		getPropertyFields: op('properties.getPropertyFields'),
		getPropertyValues: op('properties.getPropertyValues'),
		getSystemPropertyValues: op('properties.getSystemPropertyValues'),
		listChannelsMissingAttributeValue: op(
			'properties.listChannelsMissingAttributeValue',
		),
		notifyChannelAdminsOfMissingAttributeValue: op(
			'properties.notifyChannelAdminsOfMissingAttributeValue',
		),
		searchGlobalAttributes: op('properties.searchGlobalAttributes'),
		searchPropertyFields: op('properties.searchPropertyFields'),
		updatePropertyField: op('properties.updatePropertyField'),
		updatePropertyFieldOptions: op('properties.updatePropertyFieldOptions'),
		updatePropertyValues: op('properties.updatePropertyValues'),
		updateSystemPropertyValues: op('properties.updateSystemPropertyValues'),
	},
	reactions: {
		delete: op('reactions.delete'),
		list: op('reactions.list'),
		saveReaction: op('reactions.saveReaction'),
	},
	recaps: {
		create: op('recaps.create'),
		delete: op('recaps.delete'),
		get: op('recaps.get'),
		getLimitStatus: op('recaps.getLimitStatus'),
		listForUser: op('recaps.listForUser'),
		markRecapAsRead: op('recaps.markRecapAsRead'),
		markRecapsAsViewed: op('recaps.markRecapsAsViewed'),
		regenerateRecap: op('recaps.regenerateRecap'),
	},
	reports: {
		getPostsForReporting: op('reports.getPostsForReporting'),
		getUserCountForReporting: op('reports.getUserCountForReporting'),
		listUsersForReporting: op('reports.listUsersForReporting'),
		startBatchUsersExport: op('reports.startBatchUsersExport'),
	},
	roles: {
		get: op('roles.get'),
		getByName: op('roles.getByName'),
		list: op('roles.list'),
		listByNames: op('roles.listByNames'),
		patch: op('roles.patch'),
	},
	scheduledPost: {
		create: op('scheduledPost.create'),
		delete: op('scheduledPost.delete'),
		getUserScheduledPosts: op('scheduledPost.getUserScheduledPosts'),
		update: op('scheduledPost.update'),
	},
	scheduledRecaps: {
		create: op('scheduledRecaps.create'),
		delete: op('scheduledRecaps.delete'),
		get: op('scheduledRecaps.get'),
		list: op('scheduledRecaps.list'),
		pauseScheduledRecap: op('scheduledRecaps.pauseScheduledRecap'),
		resumeScheduledRecap: op('scheduledRecaps.resumeScheduledRecap'),
		update: op('scheduledRecaps.update'),
	},
	status: {
		getUserStatus: op('status.getUserStatus'),
		getUsersStatusesByIds: op('status.getUsersStatusesByIds'),
		postUserRecentCustomStatusDelete: op(
			'status.postUserRecentCustomStatusDelete',
		),
		removeRecentCustomStatus: op('status.removeRecentCustomStatus'),
		unsetUserCustomStatus: op('status.unsetUserCustomStatus'),
		updateUserCustomStatus: op('status.updateUserCustomStatus'),
		updateUserStatus: op('status.updateUserStatus'),
	},
	system: {
		getAnalyticsOld: op('system.getAnalyticsOld'),
		getPing: op('system.getPing'),
		listSupportedTimezone: op('system.listSupportedTimezone'),
	},
	teams: {
		addMember: op('teams.addMember'),
		addTeamMemberFromInvite: op('teams.addTeamMemberFromInvite'),
		addTeamMembers: op('teams.addTeamMembers'),
		create: op('teams.create'),
		deleteMember: op('teams.deleteMember'),
		downloadIcon: op('teams.downloadIcon'),
		get: op('teams.get'),
		getAccessControlAttributes: op('teams.getAccessControlAttributes'),
		getAccessControlPolicy: op('teams.getAccessControlPolicy'),
		getByName: op('teams.getByName'),
		getInviteInfo: op('teams.getInviteInfo'),
		getMember: op('teams.getMember'),
		getMembersByIds: op('teams.getMembersByIds'),
		getMembersForUser: op('teams.getMembersForUser'),
		getStats: op('teams.getStats'),
		getUnread: op('teams.getUnread'),
		getUnreadForUser: op('teams.getUnreadForUser'),
		invalidateEmailInvites: op('teams.invalidateEmailInvites'),
		inviteGuestsToTeam: op('teams.inviteGuestsToTeam'),
		inviteUsersToTeam: op('teams.inviteUsersToTeam'),
		list: op('teams.list'),
		listForUser: op('teams.listForUser'),
		listMembers: op('teams.listMembers'),
		patch: op('teams.patch'),
		regenerateTeamInviteId: op('teams.regenerateTeamInviteId'),
		removeTeamIcon: op('teams.removeTeamIcon'),
		restoreTeam: op('teams.restoreTeam'),
		searchTeams: op('teams.searchTeams'),
		setTeamIcon: op('teams.setTeamIcon'),
		softDeleteTeam: op('teams.softDeleteTeam'),
		teamExists: op('teams.teamExists'),
		teamMembersMinusGroupMembers: op('teams.teamMembersMinusGroupMembers'),
		update: op('teams.update'),
		updateMemberRoles: op('teams.updateMemberRoles'),
		updateMemberSchemeRoles: op('teams.updateMemberSchemeRoles'),
		updatePrivacy: op('teams.updatePrivacy'),
		updateScheme: op('teams.updateScheme'),
	},
	termsOfService: {
		create: op('termsOfService.create'),
		get: op('termsOfService.get'),
	},
	threads: {
		getUserThread: op('threads.getUserThread'),
		listUserThreads: op('threads.listUserThreads'),
		setThreadUnreadByPostId: op('threads.setThreadUnreadByPostId'),
		startFollowingThread: op('threads.startFollowingThread'),
		stopFollowingThread: op('threads.stopFollowingThread'),
		updateReadForUser: op('threads.updateReadForUser'),
		updateThreadReadForUser: op('threads.updateThreadReadForUser'),
	},
	uploads: {
		create: op('uploads.create'),
		get: op('uploads.get'),
		uploadBytes: op('uploads.uploadBytes'),
	},
	users: {
		autocompleteUsers: op('users.autocompleteUsers'),
		create: op('users.create'),
		delete: op('users.delete'),
		deleteDraft: op('users.deleteDraft'),
		deleteDraftForThread: op('users.deleteDraftForThread'),
		demoteUserToGuest: op('users.demoteUserToGuest'),
		downloadDefaultImage: op('users.downloadDefaultImage'),
		downloadProfileImage: op('users.downloadProfileImage'),
		get: op('users.get'),
		getAudits: op('users.getAudits'),
		getByAuthData: op('users.getByAuthData'),
		getByEmail: op('users.getByEmail'),
		getByGroupChannelIds: op('users.getByGroupChannelIds'),
		getByUsername: op('users.getByUsername'),
		getByUsernames: op('users.getByUsernames'),
		getDrafts: op('users.getDrafts'),
		getKnownUsers: op('users.getKnownUsers'),
		getServerLimits: op('users.getServerLimits'),
		getTermsOfService: op('users.getTermsOfService'),
		getTotalUsersStats: op('users.getTotalUsersStats'),
		getTotalUsersStatsFiltered: op('users.getTotalUsersStatsFiltered'),
		getUploadsForUser: op('users.getUploadsForUser'),
		list: op('users.list'),
		listByIds: op('users.listByIds'),
		listChannelMembersWithTeamDataForUser: op(
			'users.listChannelMembersWithTeamDataForUser',
		),
		listWithInvalidEmails: op('users.listWithInvalidEmails'),
		notifyAdmin: op('users.notifyAdmin'),
		patch: op('users.patch'),
		permanentDeleteAllUsers: op('users.permanentDeleteAllUsers'),
		promoteGuestToUser: op('users.promoteGuestToUser'),
		publishUserTyping: op('users.publishUserTyping'),
		registerTermsOfServiceAction: op('users.registerTermsOfServiceAction'),
		search: op('users.search'),
		setDefaultProfileImage: op('users.setDefaultProfileImage'),
		setProfileImage: op('users.setProfileImage'),
		triggerNotifyAdminPosts: op('users.triggerNotifyAdminPosts'),
		update: op('users.update'),
		updateActive: op('users.updateActive'),
		updateAuth: op('users.updateAuth'),
		updateRoles: op('users.updateRoles'),
		upsertDraft: op('users.upsertDraft'),
	},
} as const;

export const mattermostEndpointSchemas = {
	'bookmarks.createChannelBookmark': mattermostSchemaEntry(
		'bookmarks.createChannelBookmark',
	),
	'bookmarks.deleteChannelBookmark': mattermostSchemaEntry(
		'bookmarks.deleteChannelBookmark',
	),
	'bookmarks.listChannelBookmarksForChannel': mattermostSchemaEntry(
		'bookmarks.listChannelBookmarksForChannel',
	),
	'bookmarks.updateChannelBookmark': mattermostSchemaEntry(
		'bookmarks.updateChannelBookmark',
	),
	'bookmarks.updateChannelBookmarkSortOrder': mattermostSchemaEntry(
		'bookmarks.updateChannelBookmarkSortOrder',
	),
	'bots.assignBot': mattermostSchemaEntry('bots.assignBot'),
	'bots.convertBotToUser': mattermostSchemaEntry('bots.convertBotToUser'),
	'bots.create': mattermostSchemaEntry('bots.create'),
	'bots.disableBot': mattermostSchemaEntry('bots.disableBot'),
	'bots.enableBot': mattermostSchemaEntry('bots.enableBot'),
	'bots.get': mattermostSchemaEntry('bots.get'),
	'bots.list': mattermostSchemaEntry('bots.list'),
	'bots.patch': mattermostSchemaEntry('bots.patch'),
	'channels.addMember': mattermostSchemaEntry('channels.addMember'),
	'channels.autocompleteChannelsForTeam': mattermostSchemaEntry(
		'channels.autocompleteChannelsForTeam',
	),
	'channels.autocompleteChannelsForTeamForSearch': mattermostSchemaEntry(
		'channels.autocompleteChannelsForTeamForSearch',
	),
	'channels.channelMembersMinusGroupMembers': mattermostSchemaEntry(
		'channels.channelMembersMinusGroupMembers',
	),
	'channels.convertGroupMessageToChannel': mattermostSchemaEntry(
		'channels.convertGroupMessageToChannel',
	),
	'channels.create': mattermostSchemaEntry('channels.create'),
	'channels.createDirectChannel': mattermostSchemaEntry(
		'channels.createDirectChannel',
	),
	'channels.createGroupChannel': mattermostSchemaEntry(
		'channels.createGroupChannel',
	),
	'channels.createSidebarCategoryForTeamForUser': mattermostSchemaEntry(
		'channels.createSidebarCategoryForTeamForUser',
	),
	'channels.delete': mattermostSchemaEntry('channels.delete'),
	'channels.get': mattermostSchemaEntry('channels.get'),
	'channels.getByName': mattermostSchemaEntry('channels.getByName'),
	'channels.getByNameForTeamName': mattermostSchemaEntry(
		'channels.getByNameForTeamName',
	),
	'channels.getForUser': mattermostSchemaEntry('channels.getForUser'),
	'channels.getGroupMessageMembersCommonTeams': mattermostSchemaEntry(
		'channels.getGroupMessageMembersCommonTeams',
	),
	'channels.getManagedCategories': mattermostSchemaEntry(
		'channels.getManagedCategories',
	),
	'channels.getMember': mattermostSchemaEntry('channels.getMember'),
	'channels.getMemberCount': mattermostSchemaEntry('channels.getMemberCount'),
	'channels.getMemberCountsByGroup': mattermostSchemaEntry(
		'channels.getMemberCountsByGroup',
	),
	'channels.getMembersByIds': mattermostSchemaEntry('channels.getMembersByIds'),
	'channels.getMembersForUser': mattermostSchemaEntry(
		'channels.getMembersForUser',
	),
	'channels.getMembersTimezones': mattermostSchemaEntry(
		'channels.getMembersTimezones',
	),
	'channels.getModerations': mattermostSchemaEntry('channels.getModerations'),
	'channels.getPinnedPosts': mattermostSchemaEntry('channels.getPinnedPosts'),
	'channels.getRecommendedChannelsForTeam': mattermostSchemaEntry(
		'channels.getRecommendedChannelsForTeam',
	),
	'channels.getSidebarCategoriesForTeamForUser': mattermostSchemaEntry(
		'channels.getSidebarCategoriesForTeamForUser',
	),
	'channels.getSidebarCategoryForTeamForUser': mattermostSchemaEntry(
		'channels.getSidebarCategoryForTeamForUser',
	),
	'channels.getSidebarCategoryOrderForTeamForUser': mattermostSchemaEntry(
		'channels.getSidebarCategoryOrderForTeamForUser',
	),
	'channels.getStats': mattermostSchemaEntry('channels.getStats'),
	'channels.getUnread': mattermostSchemaEntry('channels.getUnread'),
	'channels.list': mattermostSchemaEntry('channels.list'),
	'channels.listDeletedChannelsForTeam': mattermostSchemaEntry(
		'channels.listDeletedChannelsForTeam',
	),
	'channels.listForUser': mattermostSchemaEntry('channels.listForUser'),
	'channels.listMembers': mattermostSchemaEntry('channels.listMembers'),
	'channels.listPrivateChannelsForTeam': mattermostSchemaEntry(
		'channels.listPrivateChannelsForTeam',
	),
	'channels.listPublic': mattermostSchemaEntry('channels.listPublic'),
	'channels.listPublicChannelsByIdsForTeam': mattermostSchemaEntry(
		'channels.listPublicChannelsByIdsForTeam',
	),
	'channels.markAllDirectMessagesRead': mattermostSchemaEntry(
		'channels.markAllDirectMessagesRead',
	),
	'channels.markAllTeamChannelsRead': mattermostSchemaEntry(
		'channels.markAllTeamChannelsRead',
	),
	'channels.markChannelsReadForUser': mattermostSchemaEntry(
		'channels.markChannelsReadForUser',
	),
	'channels.moveChannel': mattermostSchemaEntry('channels.moveChannel'),
	'channels.patch': mattermostSchemaEntry('channels.patch'),
	'channels.patchModerations': mattermostSchemaEntry(
		'channels.patchModerations',
	),
	'channels.removeSidebarCategoryForTeamForUser': mattermostSchemaEntry(
		'channels.removeSidebarCategoryForTeamForUser',
	),
	'channels.removeUserFromChannel': mattermostSchemaEntry(
		'channels.removeUserFromChannel',
	),
	'channels.restoreChannel': mattermostSchemaEntry('channels.restoreChannel'),
	'channels.searchAllChannels': mattermostSchemaEntry(
		'channels.searchAllChannels',
	),
	'channels.searchChannels': mattermostSchemaEntry('channels.searchChannels'),
	'channels.searchGroupChannels': mattermostSchemaEntry(
		'channels.searchGroupChannels',
	),
	'channels.setChannelMembers': mattermostSchemaEntry(
		'channels.setChannelMembers',
	),
	'channels.update': mattermostSchemaEntry('channels.update'),
	'channels.updateMemberAutotranslation': mattermostSchemaEntry(
		'channels.updateMemberAutotranslation',
	),
	'channels.updateMemberSchemeRoles': mattermostSchemaEntry(
		'channels.updateMemberSchemeRoles',
	),
	'channels.updateNotifyProps': mattermostSchemaEntry(
		'channels.updateNotifyProps',
	),
	'channels.updatePrivacy': mattermostSchemaEntry('channels.updatePrivacy'),
	'channels.updateRoles': mattermostSchemaEntry('channels.updateRoles'),
	'channels.updateScheme': mattermostSchemaEntry('channels.updateScheme'),
	'channels.updateSidebarCategoriesForTeamForUser': mattermostSchemaEntry(
		'channels.updateSidebarCategoriesForTeamForUser',
	),
	'channels.updateSidebarCategoryForTeamForUser': mattermostSchemaEntry(
		'channels.updateSidebarCategoryForTeamForUser',
	),
	'channels.updateSidebarCategoryOrderForTeamForUser': mattermostSchemaEntry(
		'channels.updateSidebarCategoryOrderForTeamForUser',
	),
	'channels.viewChannel': mattermostSchemaEntry('channels.viewChannel'),
	'contentFlagging.generateCFPostExposureReport': mattermostSchemaEntry(
		'contentFlagging.generateCFPostExposureReport',
	),
	'contentFlagging.generateCFPostReport': mattermostSchemaEntry(
		'contentFlagging.generateCFPostReport',
	),
	'contentFlagging.getCFConfig': mattermostSchemaEntry(
		'contentFlagging.getCFConfig',
	),
	'contentFlagging.getCFFields': mattermostSchemaEntry(
		'contentFlagging.getCFFields',
	),
	'contentFlagging.getCFFlagConfig': mattermostSchemaEntry(
		'contentFlagging.getCFFlagConfig',
	),
	'contentFlagging.getCFPost': mattermostSchemaEntry(
		'contentFlagging.getCFPost',
	),
	'contentFlagging.getCFPostFieldValues': mattermostSchemaEntry(
		'contentFlagging.getCFPostFieldValues',
	),
	'contentFlagging.getCFTeamStatus': mattermostSchemaEntry(
		'contentFlagging.getCFTeamStatus',
	),
	'contentFlagging.keepCFPost': mattermostSchemaEntry(
		'contentFlagging.keepCFPost',
	),
	'contentFlagging.postCFPostFlag': mattermostSchemaEntry(
		'contentFlagging.postCFPostFlag',
	),
	'contentFlagging.postCFPostReviewer': mattermostSchemaEntry(
		'contentFlagging.postCFPostReviewer',
	),
	'contentFlagging.removeCFPost': mattermostSchemaEntry(
		'contentFlagging.removeCFPost',
	),
	'contentFlagging.searchCFTeamReviewers': mattermostSchemaEntry(
		'contentFlagging.searchCFTeamReviewers',
	),
	'contentFlagging.updateCFConfig': mattermostSchemaEntry(
		'contentFlagging.updateCFConfig',
	),
	'emoji.autocompleteEmoji': mattermostSchemaEntry('emoji.autocompleteEmoji'),
	'emoji.create': mattermostSchemaEntry('emoji.create'),
	'emoji.delete': mattermostSchemaEntry('emoji.delete'),
	'emoji.downloadImage': mattermostSchemaEntry('emoji.downloadImage'),
	'emoji.get': mattermostSchemaEntry('emoji.get'),
	'emoji.getByName': mattermostSchemaEntry('emoji.getByName'),
	'emoji.getEmojisByNames': mattermostSchemaEntry('emoji.getEmojisByNames'),
	'emoji.list': mattermostSchemaEntry('emoji.list'),
	'emoji.searchEmoji': mattermostSchemaEntry('emoji.searchEmoji'),
	'files.download': mattermostSchemaEntry('files.download'),
	'files.downloadPreview': mattermostSchemaEntry('files.downloadPreview'),
	'files.downloadThumbnail': mattermostSchemaEntry('files.downloadThumbnail'),
	'files.getMetadata': mattermostSchemaEntry('files.getMetadata'),
	'files.search': mattermostSchemaEntry('files.search'),
	'files.searchForTeam': mattermostSchemaEntry('files.searchForTeam'),
	'files.upload': mattermostSchemaEntry('files.upload'),
	'groups.addGroupMembers': mattermostSchemaEntry('groups.addGroupMembers'),
	'groups.create': mattermostSchemaEntry('groups.create'),
	'groups.delete': mattermostSchemaEntry('groups.delete'),
	'groups.deleteMembers': mattermostSchemaEntry('groups.deleteMembers'),
	'groups.get': mattermostSchemaEntry('groups.get'),
	'groups.getByNames': mattermostSchemaEntry('groups.getByNames'),
	'groups.getByUserId': mattermostSchemaEntry('groups.getByUserId'),
	'groups.getStats': mattermostSchemaEntry('groups.getStats'),
	'groups.getSyncableForChannelId': mattermostSchemaEntry(
		'groups.getSyncableForChannelId',
	),
	'groups.getSyncableForTeamId': mattermostSchemaEntry(
		'groups.getSyncableForTeamId',
	),
	'groups.getSyncablesChannels': mattermostSchemaEntry(
		'groups.getSyncablesChannels',
	),
	'groups.getSyncablesTeams': mattermostSchemaEntry('groups.getSyncablesTeams'),
	'groups.linkGroupSyncableForChannel': mattermostSchemaEntry(
		'groups.linkGroupSyncableForChannel',
	),
	'groups.linkGroupSyncableForTeam': mattermostSchemaEntry(
		'groups.linkGroupSyncableForTeam',
	),
	'groups.list': mattermostSchemaEntry('groups.list'),
	'groups.listAssociatedToChannelsByTeam': mattermostSchemaEntry(
		'groups.listAssociatedToChannelsByTeam',
	),
	'groups.listByChannel': mattermostSchemaEntry('groups.listByChannel'),
	'groups.listByTeam': mattermostSchemaEntry('groups.listByTeam'),
	'groups.listUsers': mattermostSchemaEntry('groups.listUsers'),
	'groups.patch': mattermostSchemaEntry('groups.patch'),
	'groups.patchSyncableForChannel': mattermostSchemaEntry(
		'groups.patchSyncableForChannel',
	),
	'groups.patchSyncableForTeam': mattermostSchemaEntry(
		'groups.patchSyncableForTeam',
	),
	'groups.restoreGroup': mattermostSchemaEntry('groups.restoreGroup'),
	'groups.unlinkGroupSyncableForChannel': mattermostSchemaEntry(
		'groups.unlinkGroupSyncableForChannel',
	),
	'groups.unlinkGroupSyncableForTeam': mattermostSchemaEntry(
		'groups.unlinkGroupSyncableForTeam',
	),
	'groups.unlinkLdapGroup': mattermostSchemaEntry('groups.unlinkLdapGroup'),
	'outgoingWebhooks.delete': mattermostSchemaEntry('outgoingWebhooks.delete'),
	'outgoingWebhooks.get': mattermostSchemaEntry('outgoingWebhooks.get'),
	'outgoingWebhooks.list': mattermostSchemaEntry('outgoingWebhooks.list'),
	'outgoingWebhooks.update': mattermostSchemaEntry('outgoingWebhooks.update'),
	'posts.burnPost': mattermostSchemaEntry('posts.burnPost'),
	'posts.create': mattermostSchemaEntry('posts.create'),
	'posts.createEphemeral': mattermostSchemaEntry('posts.createEphemeral'),
	'posts.delete': mattermostSchemaEntry('posts.delete'),
	'posts.deleteAcknowledgementForPost': mattermostSchemaEntry(
		'posts.deleteAcknowledgementForPost',
	),
	'posts.doPostAction': mattermostSchemaEntry('posts.doPostAction'),
	'posts.get': mattermostSchemaEntry('posts.get'),
	'posts.getAroundLastUnread': mattermostSchemaEntry(
		'posts.getAroundLastUnread',
	),
	'posts.getEditHistoryForPost': mattermostSchemaEntry(
		'posts.getEditHistoryForPost',
	),
	'posts.getFileInfosForPost': mattermostSchemaEntry(
		'posts.getFileInfosForPost',
	),
	'posts.getInfo': mattermostSchemaEntry('posts.getInfo'),
	'posts.getPostsByIds': mattermostSchemaEntry('posts.getPostsByIds'),
	'posts.getThread': mattermostSchemaEntry('posts.getThread'),
	'posts.listFlaggedPostsForUser': mattermostSchemaEntry(
		'posts.listFlaggedPostsForUser',
	),
	'posts.listInChannel': mattermostSchemaEntry('posts.listInChannel'),
	'posts.patch': mattermostSchemaEntry('posts.patch'),
	'posts.pinPost': mattermostSchemaEntry('posts.pinPost'),
	'posts.restorePostVersion': mattermostSchemaEntry('posts.restorePostVersion'),
	'posts.revealPost': mattermostSchemaEntry('posts.revealPost'),
	'posts.rewriteMessage': mattermostSchemaEntry('posts.rewriteMessage'),
	'posts.saveAcknowledgementForPost': mattermostSchemaEntry(
		'posts.saveAcknowledgementForPost',
	),
	'posts.search': mattermostSchemaEntry('posts.search'),
	'posts.searchPostsInAllTeams': mattermostSchemaEntry(
		'posts.searchPostsInAllTeams',
	),
	'posts.setPostReminder': mattermostSchemaEntry('posts.setPostReminder'),
	'posts.setPostUnread': mattermostSchemaEntry('posts.setPostUnread'),
	'posts.unpinPost': mattermostSchemaEntry('posts.unpinPost'),
	'posts.update': mattermostSchemaEntry('posts.update'),
	'preferences.delete': mattermostSchemaEntry('preferences.delete'),
	'preferences.get': mattermostSchemaEntry('preferences.get'),
	'preferences.getByCategoryByName': mattermostSchemaEntry(
		'preferences.getByCategoryByName',
	),
	'preferences.listByCategory': mattermostSchemaEntry(
		'preferences.listByCategory',
	),
	'preferences.update': mattermostSchemaEntry('preferences.update'),
	'properties.createPropertyField': mattermostSchemaEntry(
		'properties.createPropertyField',
	),
	'properties.createPropertyFieldOptions': mattermostSchemaEntry(
		'properties.createPropertyFieldOptions',
	),
	'properties.deletePropertyField': mattermostSchemaEntry(
		'properties.deletePropertyField',
	),
	'properties.deletePropertyFieldOptions': mattermostSchemaEntry(
		'properties.deletePropertyFieldOptions',
	),
	'properties.getChannelAttributeComplianceSummary': mattermostSchemaEntry(
		'properties.getChannelAttributeComplianceSummary',
	),
	'properties.getChannelAttributeComplianceSummaryForNewField':
		mattermostSchemaEntry(
			'properties.getChannelAttributeComplianceSummaryForNewField',
		),
	'properties.getPropertyFieldOptions': mattermostSchemaEntry(
		'properties.getPropertyFieldOptions',
	),
	'properties.getPropertyFieldOptionsInUse': mattermostSchemaEntry(
		'properties.getPropertyFieldOptionsInUse',
	),
	'properties.getPropertyFieldValueCount': mattermostSchemaEntry(
		'properties.getPropertyFieldValueCount',
	),
	'properties.getPropertyFields': mattermostSchemaEntry(
		'properties.getPropertyFields',
	),
	'properties.getPropertyValues': mattermostSchemaEntry(
		'properties.getPropertyValues',
	),
	'properties.getSystemPropertyValues': mattermostSchemaEntry(
		'properties.getSystemPropertyValues',
	),
	'properties.listChannelsMissingAttributeValue': mattermostSchemaEntry(
		'properties.listChannelsMissingAttributeValue',
	),
	'properties.notifyChannelAdminsOfMissingAttributeValue':
		mattermostSchemaEntry(
			'properties.notifyChannelAdminsOfMissingAttributeValue',
		),
	'properties.searchGlobalAttributes': mattermostSchemaEntry(
		'properties.searchGlobalAttributes',
	),
	'properties.searchPropertyFields': mattermostSchemaEntry(
		'properties.searchPropertyFields',
	),
	'properties.updatePropertyField': mattermostSchemaEntry(
		'properties.updatePropertyField',
	),
	'properties.updatePropertyFieldOptions': mattermostSchemaEntry(
		'properties.updatePropertyFieldOptions',
	),
	'properties.updatePropertyValues': mattermostSchemaEntry(
		'properties.updatePropertyValues',
	),
	'properties.updateSystemPropertyValues': mattermostSchemaEntry(
		'properties.updateSystemPropertyValues',
	),
	'reactions.delete': mattermostSchemaEntry('reactions.delete'),
	'reactions.list': mattermostSchemaEntry('reactions.list'),
	'reactions.saveReaction': mattermostSchemaEntry('reactions.saveReaction'),
	'recaps.create': mattermostSchemaEntry('recaps.create'),
	'recaps.delete': mattermostSchemaEntry('recaps.delete'),
	'recaps.get': mattermostSchemaEntry('recaps.get'),
	'recaps.getLimitStatus': mattermostSchemaEntry('recaps.getLimitStatus'),
	'recaps.listForUser': mattermostSchemaEntry('recaps.listForUser'),
	'recaps.markRecapAsRead': mattermostSchemaEntry('recaps.markRecapAsRead'),
	'recaps.markRecapsAsViewed': mattermostSchemaEntry(
		'recaps.markRecapsAsViewed',
	),
	'recaps.regenerateRecap': mattermostSchemaEntry('recaps.regenerateRecap'),
	'reports.getPostsForReporting': mattermostSchemaEntry(
		'reports.getPostsForReporting',
	),
	'reports.getUserCountForReporting': mattermostSchemaEntry(
		'reports.getUserCountForReporting',
	),
	'reports.listUsersForReporting': mattermostSchemaEntry(
		'reports.listUsersForReporting',
	),
	'reports.startBatchUsersExport': mattermostSchemaEntry(
		'reports.startBatchUsersExport',
	),
	'roles.get': mattermostSchemaEntry('roles.get'),
	'roles.getByName': mattermostSchemaEntry('roles.getByName'),
	'roles.list': mattermostSchemaEntry('roles.list'),
	'roles.listByNames': mattermostSchemaEntry('roles.listByNames'),
	'roles.patch': mattermostSchemaEntry('roles.patch'),
	'scheduledPost.create': mattermostSchemaEntry('scheduledPost.create'),
	'scheduledPost.delete': mattermostSchemaEntry('scheduledPost.delete'),
	'scheduledPost.getUserScheduledPosts': mattermostSchemaEntry(
		'scheduledPost.getUserScheduledPosts',
	),
	'scheduledPost.update': mattermostSchemaEntry('scheduledPost.update'),
	'scheduledRecaps.create': mattermostSchemaEntry('scheduledRecaps.create'),
	'scheduledRecaps.delete': mattermostSchemaEntry('scheduledRecaps.delete'),
	'scheduledRecaps.get': mattermostSchemaEntry('scheduledRecaps.get'),
	'scheduledRecaps.list': mattermostSchemaEntry('scheduledRecaps.list'),
	'scheduledRecaps.pauseScheduledRecap': mattermostSchemaEntry(
		'scheduledRecaps.pauseScheduledRecap',
	),
	'scheduledRecaps.resumeScheduledRecap': mattermostSchemaEntry(
		'scheduledRecaps.resumeScheduledRecap',
	),
	'scheduledRecaps.update': mattermostSchemaEntry('scheduledRecaps.update'),
	'status.getUserStatus': mattermostSchemaEntry('status.getUserStatus'),
	'status.getUsersStatusesByIds': mattermostSchemaEntry(
		'status.getUsersStatusesByIds',
	),
	'status.postUserRecentCustomStatusDelete': mattermostSchemaEntry(
		'status.postUserRecentCustomStatusDelete',
	),
	'status.removeRecentCustomStatus': mattermostSchemaEntry(
		'status.removeRecentCustomStatus',
	),
	'status.unsetUserCustomStatus': mattermostSchemaEntry(
		'status.unsetUserCustomStatus',
	),
	'status.updateUserCustomStatus': mattermostSchemaEntry(
		'status.updateUserCustomStatus',
	),
	'status.updateUserStatus': mattermostSchemaEntry('status.updateUserStatus'),
	'system.getAnalyticsOld': mattermostSchemaEntry('system.getAnalyticsOld'),
	'system.getPing': mattermostSchemaEntry('system.getPing'),
	'system.listSupportedTimezone': mattermostSchemaEntry(
		'system.listSupportedTimezone',
	),
	'teams.addMember': mattermostSchemaEntry('teams.addMember'),
	'teams.addTeamMemberFromInvite': mattermostSchemaEntry(
		'teams.addTeamMemberFromInvite',
	),
	'teams.addTeamMembers': mattermostSchemaEntry('teams.addTeamMembers'),
	'teams.create': mattermostSchemaEntry('teams.create'),
	'teams.deleteMember': mattermostSchemaEntry('teams.deleteMember'),
	'teams.downloadIcon': mattermostSchemaEntry('teams.downloadIcon'),
	'teams.get': mattermostSchemaEntry('teams.get'),
	'teams.getAccessControlAttributes': mattermostSchemaEntry(
		'teams.getAccessControlAttributes',
	),
	'teams.getAccessControlPolicy': mattermostSchemaEntry(
		'teams.getAccessControlPolicy',
	),
	'teams.getByName': mattermostSchemaEntry('teams.getByName'),
	'teams.getInviteInfo': mattermostSchemaEntry('teams.getInviteInfo'),
	'teams.getMember': mattermostSchemaEntry('teams.getMember'),
	'teams.getMembersByIds': mattermostSchemaEntry('teams.getMembersByIds'),
	'teams.getMembersForUser': mattermostSchemaEntry('teams.getMembersForUser'),
	'teams.getStats': mattermostSchemaEntry('teams.getStats'),
	'teams.getUnread': mattermostSchemaEntry('teams.getUnread'),
	'teams.getUnreadForUser': mattermostSchemaEntry('teams.getUnreadForUser'),
	'teams.invalidateEmailInvites': mattermostSchemaEntry(
		'teams.invalidateEmailInvites',
	),
	'teams.inviteGuestsToTeam': mattermostSchemaEntry('teams.inviteGuestsToTeam'),
	'teams.inviteUsersToTeam': mattermostSchemaEntry('teams.inviteUsersToTeam'),
	'teams.list': mattermostSchemaEntry('teams.list'),
	'teams.listForUser': mattermostSchemaEntry('teams.listForUser'),
	'teams.listMembers': mattermostSchemaEntry('teams.listMembers'),
	'teams.patch': mattermostSchemaEntry('teams.patch'),
	'teams.regenerateTeamInviteId': mattermostSchemaEntry(
		'teams.regenerateTeamInviteId',
	),
	'teams.removeTeamIcon': mattermostSchemaEntry('teams.removeTeamIcon'),
	'teams.restoreTeam': mattermostSchemaEntry('teams.restoreTeam'),
	'teams.searchTeams': mattermostSchemaEntry('teams.searchTeams'),
	'teams.setTeamIcon': mattermostSchemaEntry('teams.setTeamIcon'),
	'teams.softDeleteTeam': mattermostSchemaEntry('teams.softDeleteTeam'),
	'teams.teamExists': mattermostSchemaEntry('teams.teamExists'),
	'teams.teamMembersMinusGroupMembers': mattermostSchemaEntry(
		'teams.teamMembersMinusGroupMembers',
	),
	'teams.update': mattermostSchemaEntry('teams.update'),
	'teams.updateMemberRoles': mattermostSchemaEntry('teams.updateMemberRoles'),
	'teams.updateMemberSchemeRoles': mattermostSchemaEntry(
		'teams.updateMemberSchemeRoles',
	),
	'teams.updatePrivacy': mattermostSchemaEntry('teams.updatePrivacy'),
	'teams.updateScheme': mattermostSchemaEntry('teams.updateScheme'),
	'termsOfService.create': mattermostSchemaEntry('termsOfService.create'),
	'termsOfService.get': mattermostSchemaEntry('termsOfService.get'),
	'threads.getUserThread': mattermostSchemaEntry('threads.getUserThread'),
	'threads.listUserThreads': mattermostSchemaEntry('threads.listUserThreads'),
	'threads.setThreadUnreadByPostId': mattermostSchemaEntry(
		'threads.setThreadUnreadByPostId',
	),
	'threads.startFollowingThread': mattermostSchemaEntry(
		'threads.startFollowingThread',
	),
	'threads.stopFollowingThread': mattermostSchemaEntry(
		'threads.stopFollowingThread',
	),
	'threads.updateReadForUser': mattermostSchemaEntry(
		'threads.updateReadForUser',
	),
	'threads.updateThreadReadForUser': mattermostSchemaEntry(
		'threads.updateThreadReadForUser',
	),
	'uploads.create': mattermostSchemaEntry('uploads.create'),
	'uploads.get': mattermostSchemaEntry('uploads.get'),
	'uploads.uploadBytes': mattermostSchemaEntry('uploads.uploadBytes'),
	'users.autocompleteUsers': mattermostSchemaEntry('users.autocompleteUsers'),
	'users.create': mattermostSchemaEntry('users.create'),
	'users.delete': mattermostSchemaEntry('users.delete'),
	'users.deleteDraft': mattermostSchemaEntry('users.deleteDraft'),
	'users.deleteDraftForThread': mattermostSchemaEntry(
		'users.deleteDraftForThread',
	),
	'users.demoteUserToGuest': mattermostSchemaEntry('users.demoteUserToGuest'),
	'users.downloadDefaultImage': mattermostSchemaEntry(
		'users.downloadDefaultImage',
	),
	'users.downloadProfileImage': mattermostSchemaEntry(
		'users.downloadProfileImage',
	),
	'users.get': mattermostSchemaEntry('users.get'),
	'users.getAudits': mattermostSchemaEntry('users.getAudits'),
	'users.getByAuthData': mattermostSchemaEntry('users.getByAuthData'),
	'users.getByEmail': mattermostSchemaEntry('users.getByEmail'),
	'users.getByGroupChannelIds': mattermostSchemaEntry(
		'users.getByGroupChannelIds',
	),
	'users.getByUsername': mattermostSchemaEntry('users.getByUsername'),
	'users.getByUsernames': mattermostSchemaEntry('users.getByUsernames'),
	'users.getDrafts': mattermostSchemaEntry('users.getDrafts'),
	'users.getKnownUsers': mattermostSchemaEntry('users.getKnownUsers'),
	'users.getServerLimits': mattermostSchemaEntry('users.getServerLimits'),
	'users.getTermsOfService': mattermostSchemaEntry('users.getTermsOfService'),
	'users.getTotalUsersStats': mattermostSchemaEntry('users.getTotalUsersStats'),
	'users.getTotalUsersStatsFiltered': mattermostSchemaEntry(
		'users.getTotalUsersStatsFiltered',
	),
	'users.getUploadsForUser': mattermostSchemaEntry('users.getUploadsForUser'),
	'users.list': mattermostSchemaEntry('users.list'),
	'users.listByIds': mattermostSchemaEntry('users.listByIds'),
	'users.listChannelMembersWithTeamDataForUser': mattermostSchemaEntry(
		'users.listChannelMembersWithTeamDataForUser',
	),
	'users.listWithInvalidEmails': mattermostSchemaEntry(
		'users.listWithInvalidEmails',
	),
	'users.notifyAdmin': mattermostSchemaEntry('users.notifyAdmin'),
	'users.patch': mattermostSchemaEntry('users.patch'),
	'users.permanentDeleteAllUsers': mattermostSchemaEntry(
		'users.permanentDeleteAllUsers',
	),
	'users.promoteGuestToUser': mattermostSchemaEntry('users.promoteGuestToUser'),
	'users.publishUserTyping': mattermostSchemaEntry('users.publishUserTyping'),
	'users.registerTermsOfServiceAction': mattermostSchemaEntry(
		'users.registerTermsOfServiceAction',
	),
	'users.search': mattermostSchemaEntry('users.search'),
	'users.setDefaultProfileImage': mattermostSchemaEntry(
		'users.setDefaultProfileImage',
	),
	'users.setProfileImage': mattermostSchemaEntry('users.setProfileImage'),
	'users.triggerNotifyAdminPosts': mattermostSchemaEntry(
		'users.triggerNotifyAdminPosts',
	),
	'users.update': mattermostSchemaEntry('users.update'),
	'users.updateActive': mattermostSchemaEntry('users.updateActive'),
	'users.updateAuth': mattermostSchemaEntry('users.updateAuth'),
	'users.updateRoles': mattermostSchemaEntry('users.updateRoles'),
	'users.upsertDraft': mattermostSchemaEntry('users.upsertDraft'),
} satisfies RequiredPluginEndpointSchemas<typeof mattermostEndpointsNested>;

export const mattermostEndpointMeta = {
	'bookmarks.createChannelBookmark': {
		riskLevel: 'write',
		description:
			'Creates a new channel bookmark for this channel. __Minimum server version__: 9.5.',
	},
	'bookmarks.deleteChannelBookmark': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archives a channel bookmark. This will set the deleteAt to the current timestamp in the database. __Minimum server version__: 9.5.',
	},
	'bookmarks.listChannelBookmarksForChannel': {
		riskLevel: 'read',
		description: '__Minimum server version__: 9.5.',
	},
	'bookmarks.updateChannelBookmark': {
		riskLevel: 'write',
		description:
			'Partially update a channel bookmark by providing only the fields you want to update. Ommited fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored. __Minimum server version__: 9.5.',
	},
	'bookmarks.updateChannelBookmarkSortOrder': {
		riskLevel: 'write',
		description:
			'Updates the order of a channel bookmark, setting its new order from the parameters and updating the rest of the bookmarks of the channel to accomodate for this change. __Minimum server version__: 9.5.',
	},
	'bots.assignBot': {
		riskLevel: 'destructive',
		description: 'Assign a bot to a specified user.',
	},
	'bots.convertBotToUser': {
		riskLevel: 'destructive',
		description: 'Convert a bot into a user. __Minimum server version__: 5.26.',
	},
	'bots.create': {
		riskLevel: 'destructive',
		description:
			'Create a new bot account on the system. Username is required.',
	},
	'bots.disableBot': {
		riskLevel: 'destructive',
		description: 'Disable a bot.',
	},
	'bots.enableBot': {
		riskLevel: 'destructive',
		description: 'Enable a bot.',
	},
	'bots.get': {
		riskLevel: 'read',
		description: 'Get a bot specified by its bot id.',
	},
	'bots.list': {
		riskLevel: 'read',
		description: 'Get a page of a list of bots.',
	},
	'bots.patch': {
		riskLevel: 'destructive',
		description:
			'Partially update a bot by providing only the fields you want to update. Omitted fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'channels.addMember': {
		riskLevel: 'destructive',
		description:
			'Add a user(s) to a channel by creating a channel member object(s).',
	},
	'channels.autocompleteChannelsForTeam': {
		riskLevel: 'read',
		description:
			'Autocomplete public channels on a team based on the search term provided in the request URL. __Minimum server version__: 4.7.',
	},
	'channels.autocompleteChannelsForTeamForSearch': {
		riskLevel: 'read',
		description:
			'Autocomplete your channels on a team based on the search term provided in the request URL. __Minimum server version__: 5.4.',
	},
	'channels.channelMembersMinusGroupMembers': {
		riskLevel: 'read',
		description:
			'Get the set of users who are members of the channel minus the set of users who are members of the given groups. Each user object contains an array of group objects representing the group memberships for that user. Each user object contains the boolean fields scheme_guest, scheme_user, and scheme_admin representing the roles that user has for the given channel.',
	},
	'channels.convertGroupMessageToChannel': {
		riskLevel: 'destructive',
		description:
			'Converts a group message channel into a private channel in the specified team.',
	},
	'channels.create': {
		riskLevel: 'destructive',
		description: 'Create a new channel.',
	},
	'channels.createDirectChannel': {
		riskLevel: 'destructive',
		description: 'Create a new direct message channel between two users.',
	},
	'channels.createGroupChannel': {
		riskLevel: 'destructive',
		description:
			"Create a new group message channel to group of users. If the logged in user's id is not included in the list, it will be appended to the end.",
	},
	'channels.createSidebarCategoryForTeamForUser': {
		riskLevel: 'destructive',
		description:
			'Create a custom sidebar category for the user on the given team. __Minimum server version__: 5.26.',
	},
	'channels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Archives a channel. This will set the deleteAt to the current timestamp in the database. Soft deleted channels may not be accessible in the user interface. They can be viewed and unarchived in the **System Console > User Management > Channels** based on your license. Direct and group message channels cannot be deleted. As of server version 5.28, optionally use the permanent=true query parameter to permanently delete the channel for compliance reasons. To use this feature ServiceSettings.EnableAPIChannelDeletion must be set to true in the server's configuration. If you permanently delete a channel this action is not recoverable outside of a database backup. Before permanently deleting a large number of channels (on the order of 100,000 channel memberships), set ElasticsearchSettings.EnableIndexing to false so live indexing does not reindex every channel member. Leave the Elasticsearch or OpenSearch cluster running. After the deletes finish, set ElasticsearchSettings.EnableIndexing back to true and run a bulk index. See the Enable Elasticsearch indexing documentation.",
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Get channel from the provided channel id string.',
	},
	'channels.getByName': {
		riskLevel: 'read',
		description:
			'Gets channel from the provided team id and channel name strings.',
	},
	'channels.getByNameForTeamName': {
		riskLevel: 'read',
		description:
			'Gets a channel from the provided team name and channel name strings.',
	},
	'channels.getForUser': {
		riskLevel: 'read',
		description:
			'Get all channels from all teams that a user is a member of. __Minimum server version__: 6.1.',
	},
	'channels.getGroupMessageMembersCommonTeams': {
		riskLevel: 'read',
		description:
			'Gets all the common teams for all active members of a Group Message channel. Returns empty list of no common teams are found. __Minimum server version__: 9.1.',
	},
	'channels.getManagedCategories': {
		riskLevel: 'read',
		description:
			'Returns a map of channel ID to managed category name for all channels the requesting user is a member of in the given team that have a managed category assigned. Requires an Enterprise license and the ManagedChannelCategories feature flag to be enabled.',
	},
	'channels.getMember': {
		riskLevel: 'read',
		description: 'Get a channel member.',
	},
	'channels.getMemberCount': {
		riskLevel: 'write',
		description: 'Get channel member counts for a list of channel IDs.',
	},
	'channels.getMemberCountsByGroup': {
		riskLevel: 'read',
		description:
			'Returns a set of ChannelMemberCountByGroup objects which contain a group_id, channel_member_count and a channel_member_timezones_count.',
	},
	'channels.getMembersByIds': {
		riskLevel: 'write',
		description:
			'Get a list of channel members based on the provided user ids.',
	},
	'channels.getMembersForUser': {
		riskLevel: 'read',
		description:
			'Get all channel memberships and associated membership roles (i.e. channel_user, channel_admin) for a user on a specific team.',
	},
	'channels.getMembersTimezones': {
		riskLevel: 'read',
		description:
			'Get a list of timezones for the users who are in this channel. __Minimum server version__: 5.6.',
	},
	'channels.getModerations': {
		riskLevel: 'read',
		description:
			'##### Permissions Must have manage_system permission. __Minimum server version__: 5.22.',
	},
	'channels.getPinnedPosts': {
		riskLevel: 'read',
		description: 'Get a list of pinned posts for channel.',
	},
	'channels.getRecommendedChannelsForTeam': {
		riskLevel: 'read',
		description:
			'Return the public channels on a team that have a membership policy assigned, where the requesting user\'s attributes match to the policy. Membership policies on public channels are advisory: anyone can still join these channels. This endpoint surfaces them as "Recommended channels" for the requester. Returns an empty list if the Enterprise Advanced license is not active, if AccessControlSettings.EnableAttributeBasedAccessControl is false, or if the user\'s attributes do not match any active public-channel policy in the team. __Minimum server version__: 11.8.',
	},
	'channels.getSidebarCategoriesForTeamForUser': {
		riskLevel: 'read',
		description:
			"Get a list of sidebar categories that will appear in the user's sidebar on the given team, including a list of channel IDs in each category. __Minimum server version__: 5.26.",
	},
	'channels.getSidebarCategoryForTeamForUser': {
		riskLevel: 'read',
		description:
			'Returns a single sidebar category for the user on the given team. __Minimum server version__: 5.26.',
	},
	'channels.getSidebarCategoryOrderForTeamForUser': {
		riskLevel: 'read',
		description:
			'Returns the order of the sidebar categories for a user on the given team as an array of IDs. __Minimum server version__: 5.26.',
	},
	'channels.getStats': {
		riskLevel: 'read',
		description: 'Get statistics for a channel.',
	},
	'channels.getUnread': {
		riskLevel: 'read',
		description:
			'Get the total unread messages and mentions for a channel for a user.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: '##### Permissions manage_system.',
	},
	'channels.listDeletedChannelsForTeam': {
		riskLevel: 'read',
		description:
			'Get a page of deleted channels on a team based on query string parameters - team_id, page and per_page. __Minimum server version__: 3.10.',
	},
	'channels.listForUser': {
		riskLevel: 'read',
		description: 'Get all the channels on a team for a user.',
	},
	'channels.listMembers': {
		riskLevel: 'read',
		description: 'Get a page of members for a channel.',
	},
	'channels.listPrivateChannelsForTeam': {
		riskLevel: 'read',
		description:
			'Get a page of private channels on a team based on query string parameters - team_id, page and per_page. __Minimum server version__: 5.26.',
	},
	'channels.listPublic': {
		riskLevel: 'read',
		description:
			'Get a page of public channels on a team based on query string parameters - page and per_page.',
	},
	'channels.listPublicChannelsByIdsForTeam': {
		riskLevel: 'write',
		description: 'Get a list of public channels on a team by id.',
	},
	'channels.markAllDirectMessagesRead': {
		riskLevel: 'write',
		description: 'Mark all direct and group messages as read for a user.',
	},
	'channels.markAllTeamChannelsRead': {
		riskLevel: 'write',
		description: 'Mark all channels and threads in a team as read for a user.',
	},
	'channels.markChannelsReadForUser': {
		riskLevel: 'write',
		description: 'Mark multiple channels as viewed for the given user.',
	},
	'channels.moveChannel': {
		riskLevel: 'write',
		description:
			'Move a channel to another team. __Minimum server version__: 5.26.',
	},
	'channels.patch': {
		riskLevel: 'destructive',
		description:
			'Partially update a channel by providing only the fields you want to update. Omitted fields will not be updated. At least one of the allowed fields must be provided. **Public and private channels:** Can update name, display_name, purpose, header, group_constrained, autotranslation, and banner_info (subject to permissions and channel type). **Direct and group message channels:** Only header and (when not restricted by config) autotranslation can be updated; the caller must be a channel member. Updating name, display_name, or purpose is not allowed. The default channel (e.g. Town Square) cannot have its name changed.',
	},
	'channels.patchModerations': {
		riskLevel: 'destructive',
		description:
			'##### Permissions Must have manage_system permission. __Minimum server version__: 5.22.',
	},
	'channels.removeSidebarCategoryForTeamForUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a single sidebar category for the user on the given team. Only custom categories can be deleted. __Minimum server version__: 5.26.',
	},
	'channels.removeUserFromChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a channel member, effectively removing them from a channel. In server version 5.3 and later, channel members can only be deleted from public or private channels.',
	},
	'channels.restoreChannel': {
		riskLevel: 'destructive',
		description:
			'Restore channel from the provided channel id string. __Minimum server version__: 3.10.',
	},
	'channels.searchAllChannels': {
		riskLevel: 'write',
		description:
			"Returns all private and open type channels where 'term' matches on the name, display name, or purpose of the channel. Configured 'default' channels (ex Town Square and Off-Topic) can be excluded from the results with the exclude_default_channels boolean parameter. Channels that are associated (via GroupChannel records) to a given group can be excluded from the results with the not_associated_to_group parameter and a group id string.",
	},
	'channels.searchChannels': {
		riskLevel: 'write',
		description:
			'Search public channels on a team based on the search term provided in the request body.',
	},
	'channels.searchGroupChannels': {
		riskLevel: 'destructive',
		description:
			"Get a list of group channels for a user which members' usernames match the search term. __Minimum server version__: 5.14.",
	},
	'channels.setChannelMembers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Set the complete membership list for a channel, with optional channel admin designation. The server compares the provided list against the current membership and adds or removes users as needed. Users already in the channel are left untouched (no-op). When channel_admins is provided, a role reconciliation phase runs after membership changes: listed users are promoted to channel admin, all other members are demoted. When channel_admins is omitted (null), existing admin roles are preserved. Results are streamed back as NDJSON (application/x-ndjson), one line per batch. Each line is a JSON object with added, removed, promoted, demoted, and errors arrays for that batch. Removals are processed before additions, then role changes. Private channels cannot be emptied entirely. DM/GM and group-constrained channels are rejected. #### Example: membership only Request (using batch_size=2 and batch_delay_ms=200): bash curl -X PUT \\ \'https://mattermost.example.com/api/v4/channels/channel123/members?batch_size=2&batch_delay_ms=200\' \\ -H \'Authorization: Bearer <token>\' \\ -H \'Content-Type: application/json\' \\ -d \'{"members": ["user_id_1", "user_id_2", "user_id_3", "user_id_4"]}\' Streamed NDJSON response (one JSON object per line, one line per batch): text {"added":[],"removed":["user_id_5","user_id_6"],"errors":[]} {"added":["user_id_3","user_id_4"],"removed":[],"errors":[]} {"added":[],"removed":[],"errors":[{"user_id":"user_id_7","id":"api.channel.add_members.user_denied","error":"user is not a member of the team"}]} In this example, user_id_1 and user_id_2 were already members (no-op), user_id_5 and user_id_6 were removed, user_id_3 and user_id_4 were added, and user_id_7 could not be added because the user is not on the team. #### Example: membership with admin roles bash curl -X PUT \\ \'https://mattermost.example.com/api/v4/channels/channel123/members\' \\ -H \'Authorization: Bearer <token>\' \\ -H \'Content-Type: application/json\' \\ -d \'{"members": ["user_id_1", "user_id_2", "user_id_3"], "channel_admins": ["user_id_1"]}\' Response: text {"added":["user_id_3"],"removed":["user_id_4"]} {"promoted":["user_id_1"],"demoted":["user_id_2"]} In this example, user_id_1 was promoted to channel admin and user_id_2 was demoted. When channel_admins is omitted, existing admin roles are preserved. __Minimum server version__: 11.7.',
	},
	'channels.update': {
		riskLevel: 'destructive',
		description:
			'Update a channel. The fields that can be updated are listed as parameters. Omitted fields will be treated as blanks.',
	},
	'channels.updateMemberAutotranslation': {
		riskLevel: 'destructive',
		description:
			"Update a user's autotranslation setting for a channel. This controls whether messages in the channel should not be automatically translated for the user. By default, autotranslations are enabled for all users if the channel is enabled for autotranslation.",
	},
	'channels.updateMemberSchemeRoles': {
		riskLevel: 'destructive',
		description:
			"Update a channel member's scheme_admin/scheme_user properties. Typically this should either be scheme_admin=false, scheme_user=true for ordinary channel member, or scheme_admin=true, scheme_user=true for a channel admin. __Minimum server version__: 5.0.",
	},
	'channels.updateNotifyProps': {
		riskLevel: 'destructive',
		description:
			"Update a user's notification properties for a channel. Only the provided fields are updated.",
	},
	'channels.updatePrivacy': {
		riskLevel: 'destructive',
		description:
			"Updates channel's privacy allowing changing a channel from Public to Private and back. __Minimum server version__: 5.16.",
	},
	'channels.updateRoles': {
		riskLevel: 'destructive',
		description: "Update a user's roles for a channel.",
	},
	'channels.updateScheme': {
		riskLevel: 'destructive',
		description:
			"Set a channel's scheme, more specifically sets the scheme_id value of a channel record.",
	},
	'channels.updateSidebarCategoriesForTeamForUser': {
		riskLevel: 'destructive',
		description:
			'Update any number of sidebar categories for the user on the given team. This can be used to reorder the channels in these categories. __Minimum server version__: 5.26.',
	},
	'channels.updateSidebarCategoryForTeamForUser': {
		riskLevel: 'destructive',
		description:
			'Updates a single sidebar category for the user on the given team. __Minimum server version__: 5.26.',
	},
	'channels.updateSidebarCategoryOrderForTeamForUser': {
		riskLevel: 'destructive',
		description:
			'Updates the order of the sidebar categories for a user on the given team. The provided array must include the IDs of all categories on the team. __Minimum server version__: 5.26.',
	},
	'channels.viewChannel': {
		riskLevel: 'write',
		description:
			'Perform all the actions involved in viewing a channel. This includes marking channels as read, clearing push notifications, and updating the active channel.',
	},
	'contentFlagging.generateCFPostExposureReport': {
		riskLevel: 'destructive',
		description:
			"Generates a CSV report listing the users who may have been exposed to a flagged post, derived from the channel membership history between the post's creation and it being flagged, and from each member's channel read state. All other content reviewers of the post's team are notified that an exposure report has been generated. The user must be a content reviewer of the team to which the post belongs to, and the post must be flagged. The report remains available after the review is closed, in any status. Exposure reports are not available for direct or group message channels. An enterprise advanced license is required.",
	},
	'contentFlagging.generateCFPostReport': {
		riskLevel: 'destructive',
		description:
			"Generates a ZIP archive containing the flagged post, its edit history, content review details, post metadata, and any associated file attachments, then streams the archive back to the caller as a download. All other content reviewers of the post's team are notified that a report has been generated. The user must be a content reviewer of the team to which the post belongs to, and the post must be flagged. An enterprise advanced license is required.",
	},
	'contentFlagging.getCFConfig': {
		riskLevel: 'read',
		description:
			'Returns the system configuration for content flagging, including settings related to notifications, flagging configurations, etc.. Only system admins can access this endpoint.',
	},
	'contentFlagging.getCFFields': {
		riskLevel: 'read',
		description:
			"Returns the list of property fields that can be associated with content flagging reports. These fields are used for storing metadata about a post's flag. An enterprise advanced license is required.",
	},
	'contentFlagging.getCFFlagConfig': {
		riskLevel: 'read',
		description:
			'Returns the configuration for content flagging, including the list of available reasons for flagging content. This data is used to gather details from the user when they flag content. An enterprise advanced license is required.',
	},
	'contentFlagging.getCFPost': {
		riskLevel: 'read',
		description:
			"Returns the flagged post with all its data, even if it is soft-deleted. This endpoint is only accessible by content reviewers. A content reviewer can only fetch flagged posts from this API if the post is indeed flagged and they are a content reviewer of the post's team. An enterprise advanced license is required.",
	},
	'contentFlagging.getCFPostFieldValues': {
		riskLevel: 'read',
		description:
			'Returns the property field values associated with content flagging reports for a specific post. These values provide additional context about the flags on the post. An enterprise advanced license is required.',
	},
	'contentFlagging.getCFTeamStatus': {
		riskLevel: 'read',
		description:
			'Returns the content flagging status for a specific team, indicating whether content flagging is enabled on the specified team or not. An enterprise advanced license is required.',
	},
	'contentFlagging.keepCFPost': {
		riskLevel: 'destructive',
		description:
			'Marks a flagged post as reviewed and keeps it in the system without any changes. This action is typically performed by content reviewers after they have reviewed the flagged content and determined that it does not violate any guidelines. The user must be a content reviewer of the team to which the post belongs to. An enterprise advanced license is required.',
	},
	'contentFlagging.postCFPostFlag': {
		riskLevel: 'destructive',
		description:
			'Flags a post with a reason and a comment. The user must have access to the channel to which the post belongs to. An enterprise advanced license is required.',
	},
	'contentFlagging.postCFPostReviewer': {
		riskLevel: 'destructive',
		description:
			'Assigns a content reviewer to a specific flagged post for review. The user must be a content reviewer of the team to which the post belongs to. An enterprise advanced license is required.',
	},
	'contentFlagging.removeCFPost': {
		riskLevel: 'destructive',
		description:
			'Permanently removes a flagged post and all its associated contents from the system. This action is typically performed by content reviewers after they have reviewed the flagged content. This action is irreversible. The user must be a content reviewer of the team to which the post belongs to. An enterprise advanced license is required.',
	},
	'contentFlagging.searchCFTeamReviewers': {
		riskLevel: 'read',
		description:
			'Searches for content reviewers of a specific team based on a provided term. Only a content reviewer can access this endpoint. An enterprise advanced license is required.',
	},
	'contentFlagging.updateCFConfig': {
		riskLevel: 'destructive',
		description:
			'Updates the system configuration for content flagging, including settings related to notifications, flagging configurations, etc.. Only system admins can access this endpoint.',
	},
	'emoji.autocompleteEmoji': {
		riskLevel: 'read',
		description:
			'Get a list of custom emoji with names starting with or matching the provided name. Returns a maximum of 100 results.',
	},
	'emoji.create': {
		riskLevel: 'write',
		description: 'Create a custom emoji for the team.',
	},
	'emoji.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom emoji.',
	},
	'emoji.downloadImage': {
		riskLevel: 'read',
		description: 'Get the image for a custom emoji.',
	},
	'emoji.get': {
		riskLevel: 'read',
		description: 'Get some metadata for a custom emoji.',
	},
	'emoji.getByName': {
		riskLevel: 'read',
		description: 'Get some metadata for a custom emoji using its name.',
	},
	'emoji.getEmojisByNames': {
		riskLevel: 'write',
		description:
			'Get a list of custom emoji based on a provided list of emoji names. A maximum of 200 results are returned.',
	},
	'emoji.list': {
		riskLevel: 'read',
		description:
			'Get a page of metadata for custom emoji on the system. Since server version 4.7, sort using the sort query parameter.',
	},
	'emoji.searchEmoji': {
		riskLevel: 'write',
		description:
			'Search for custom emoji by name based on search criteria provided in the request body. A maximum of 200 results are returned.',
	},
	'files.download': {
		riskLevel: 'read',
		description: 'Gets a file that has been uploaded previously.',
	},
	'files.downloadPreview': {
		riskLevel: 'read',
		description: "Gets a file's preview.",
	},
	'files.downloadThumbnail': {
		riskLevel: 'read',
		description: "Gets a file's thumbnail.",
	},
	'files.getMetadata': {
		riskLevel: 'read',
		description: "Gets a file's info.",
	},
	'files.search': {
		riskLevel: 'write',
		description:
			'Search for files in the teams of the current user based on file name, extention and file content (if file content extraction is enabled and supported for the files). __Minimum server version__: 10.2.',
	},
	'files.searchForTeam': {
		riskLevel: 'write',
		description:
			'Search for files in a team based on file name, extention and file content (if file content extraction is enabled and supported for the files). __Minimum server version__: 5.34.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Uploads a file that can later be attached to a post. This request can either be a multipart/form-data request with a channel_id, files and optional client_ids defined in the FormData, or it can be a request with the channel_id and filename defined as query parameters with the contents of a single file in the body of the request. Only multipart/form-data requests are supported by server versions up to and including 4.7. Server versions 4.8 and higher support both types of requests. __Minimum server version__: 9.4 Starting with server version 9.4 when uploading a file for a channel bookmark, the bookmark=true query parameter should be included in the query string.',
	},
	'groups.addGroupMembers': {
		riskLevel: 'destructive',
		description: 'Adds members to a custom group.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description:
			'Create a custom type group. #### Permission Must have create_custom_group permission. __Minimum server version__: 6.3.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Soft deletes a custom group.',
	},
	'groups.deleteMembers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Soft deletes a custom group members.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get group from the provided group id string.',
	},
	'groups.getByNames': {
		riskLevel: 'destructive',
		description: 'Get a list of groups based on a provided list of names.',
	},
	'groups.getByUserId': {
		riskLevel: 'read',
		description:
			'Retrieve the list of groups associated to the user __Minimum server version__: 5.24.',
	},
	'groups.getStats': {
		riskLevel: 'read',
		description: 'Retrieve the stats of a given group.',
	},
	'groups.getSyncableForChannelId': {
		riskLevel: 'read',
		description:
			'Get the GroupSyncableChannel object with the provided group and channel identifiers.',
	},
	'groups.getSyncableForTeamId': {
		riskLevel: 'read',
		description:
			'Get the GroupSyncableTeam object with the provided group and team identifiers.',
	},
	'groups.getSyncablesChannels': {
		riskLevel: 'read',
		description:
			'Retrieve the list of channel syncables associated with the group.',
	},
	'groups.getSyncablesTeams': {
		riskLevel: 'read',
		description:
			'Retrieve the list of team syncables associated with the group.',
	},
	'groups.linkGroupSyncableForChannel': {
		riskLevel: 'destructive',
		description: 'Link a channel to a group.',
	},
	'groups.linkGroupSyncableForTeam': {
		riskLevel: 'destructive',
		description: 'Link a team to a group.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all groups not associated to a particular channel or team. If you use not_associated_to_team, you must be a team admin for that particular team (permission to manage that team). If you use not_associated_to_channel, you must be a channel admin for that particular channel (permission to manage that channel). __Minimum server version__: 5.11.',
	},
	'groups.listAssociatedToChannelsByTeam': {
		riskLevel: 'read',
		description:
			'Retrieve the set of groups associated with the channels in the given team grouped by channel.',
	},
	'groups.listByChannel': {
		riskLevel: 'read',
		description: 'Retrieve the list of groups associated with a given channel.',
	},
	'groups.listByTeam': {
		riskLevel: 'read',
		description: 'Retrieve the list of groups associated with a given team.',
	},
	'groups.listUsers': {
		riskLevel: 'read',
		description: 'Retrieve the list of users associated with a given group.',
	},
	'groups.patch': {
		riskLevel: 'destructive',
		description:
			'Partially update a group by providing only the fields you want to update. Omitted fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'groups.patchSyncableForChannel': {
		riskLevel: 'destructive',
		description:
			'Partially update a GroupSyncableChannel by providing only the fields you want to update. Omitted fields will not be updated.',
	},
	'groups.patchSyncableForTeam': {
		riskLevel: 'destructive',
		description:
			'Partially update a GroupSyncableTeam by providing only the fields you want to update. Omitted fields will not be updated.',
	},
	'groups.restoreGroup': {
		riskLevel: 'destructive',
		description:
			'Restores a previously deleted custom group, allowing it to be used normally. May not be used with LDAP groups.',
	},
	'groups.unlinkGroupSyncableForChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a link between a channel and a group.',
	},
	'groups.unlinkGroupSyncableForTeam': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a link between a team and a group.',
	},
	'groups.unlinkLdapGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'##### Permissions Must have manage_system permission. __Minimum server version__: 5.11.',
	},
	'outgoingWebhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an outgoing webhook given the hook id.',
	},
	'outgoingWebhooks.get': {
		riskLevel: 'read',
		description: 'Get an outgoing webhook given the hook id.',
	},
	'outgoingWebhooks.list': {
		riskLevel: 'read',
		description:
			'Get a page of a list of outgoing webhooks. Optionally filter for a specific team or channel using query parameters.',
	},
	'outgoingWebhooks.update': {
		riskLevel: 'destructive',
		description: 'Update an outgoing webhook given the hook id.',
	},
	'posts.burnPost': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Burn a burn-on-read post. This endpoint allows a user to burn a post that was created with burn-on-read functionality. If the user is the author of the post, the post will be permanently deleted. If the user is not the author, the post will be expired for that user by updating their read receipt expiration time. If the user has not revealed the post yet, an error will be returned. If the post is already expired for the user, this is a no-op.',
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Create a new post in a channel. To create the post as a comment on another post, provide root_id.',
	},
	'posts.createEphemeral': {
		riskLevel: 'destructive',
		description: 'Create a new ephemeral post in a channel.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Soft deletes a post, by marking the post as deleted in the database. Soft deleted posts will not be returned in post queries.',
	},
	'posts.deleteAcknowledgementForPost': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an acknowledgement form a post that you had previously acknowledged.',
	},
	'posts.doPostAction': {
		riskLevel: 'destructive',
		description:
			'Perform a post action, which allows users to interact with integrations through posts.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Get a single post.',
	},
	'posts.getAroundLastUnread': {
		riskLevel: 'read',
		description:
			'Get the oldest unread post in the channel for the given user as well as the posts around it. The returned list is sorted in descending order (most recent post first).',
	},
	'posts.getEditHistoryForPost': {
		riskLevel: 'read',
		description: 'Get edit history entries for a post.',
	},
	'posts.getFileInfosForPost': {
		riskLevel: 'read',
		description:
			'Gets a list of file information objects for the files attached to a post.',
	},
	'posts.getInfo': {
		riskLevel: 'read',
		description: 'Get additional metadata and access information for a post.',
	},
	'posts.getPostsByIds': {
		riskLevel: 'destructive',
		description: 'Fetch a list of posts based on the provided postIDs.',
	},
	'posts.getThread': {
		riskLevel: 'read',
		description: 'Get a post and the rest of the posts in the same thread.',
	},
	'posts.listFlaggedPostsForUser': {
		riskLevel: 'read',
		description:
			'Get a page of flagged posts of a user provided user id string. Selects from a channel, team, or all flagged posts by a user. Will only return posts from channels in which the user is member.',
	},
	'posts.listInChannel': {
		riskLevel: 'read',
		description:
			'Get a page of posts in a channel. Use the query parameters to modify the behaviour of this endpoint. The parameter since must not be used with any of before, after, page, and per_page parameters. If since is used, it will always return all posts modified since that time, ordered by their create time limited till 1000. A caveat with this parameter is that there is no guarantee that the returned posts will be consecutive. It is left to the clients to maintain state and fill any missing holes in the post order.',
	},
	'posts.patch': {
		riskLevel: 'destructive',
		description:
			'Partially update a post by providing only the fields you want to update. Omitted fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'posts.pinPost': {
		riskLevel: 'destructive',
		description:
			'Pin a post to a channel it is in based from the provided post id string.',
	},
	'posts.restorePostVersion': {
		riskLevel: 'destructive',
		description:
			'Restores the post with post_id to its past version having the ID restore_version_id.',
	},
	'posts.revealPost': {
		riskLevel: 'read',
		description:
			'Reveal a burn-on-read post. This endpoint allows a user to reveal a post that was created with burn-on-read functionality. Once revealed, the post content becomes visible to the user. If the post is already revealed and not expired, this is a no-op. If the post has expired, an error will be returned.',
	},
	'posts.rewriteMessage': {
		riskLevel: 'destructive',
		description:
			'Rewrite a message using AI based on the specified action. The message will be processed by an AI agent and returned in a rewritten form.',
	},
	'posts.saveAcknowledgementForPost': {
		riskLevel: 'destructive',
		description: 'Acknowledge a post that has a request for acknowledgements.',
	},
	'posts.search': {
		riskLevel: 'destructive',
		description: 'Search posts in the team and from the provided terms string.',
	},
	'posts.searchPostsInAllTeams': {
		riskLevel: 'destructive',
		description: 'Search posts visible to the current user across all teams.',
	},
	'posts.setPostReminder': {
		riskLevel: 'destructive',
		description: 'Set a reminder for the user for the post.',
	},
	'posts.setPostUnread': {
		riskLevel: 'destructive',
		description: 'Mark a channel as being unread from a given post.',
	},
	'posts.unpinPost': {
		riskLevel: 'destructive',
		description:
			'Unpin a post to a channel it is in based from the provided post id string.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description:
			'Update a post. Only the fields listed below are updatable, omitted fields will be treated as blank.',
	},
	'preferences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a list of the user's preferences.",
	},
	'preferences.get': {
		riskLevel: 'read',
		description: "Get a list of the user's preferences.",
	},
	'preferences.getByCategoryByName': {
		riskLevel: 'read',
		description:
			'Gets a single preference for the current user with the given category and name.',
	},
	'preferences.listByCategory': {
		riskLevel: 'read',
		description:
			"Lists the current user's stored preferences in the given category.",
	},
	'preferences.update': {
		riskLevel: 'write',
		description: "Save a list of the user's preferences.",
	},
	'properties.createPropertyField': {
		riskLevel: 'write',
		description:
			'Create a new property field for a specific group and object type. __Minimum server version__: 11.7.',
	},
	'properties.createPropertyFieldOptions': {
		riskLevel: 'write',
		description:
			"Add options to a property field. Either every option in the request is created or none is. On a hierarchical (graph) field, an option's parents can name options the field already has or other options in the same request. __Minimum server version__: 12.0.",
	},
	'properties.deletePropertyField': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a property field and all its associated values. __Minimum server version__: 11.7.',
	},
	'properties.deletePropertyFieldOptions': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete options that a property field owns, together with their parent links. Values that refer to a deleted option are kept but ignored. On a hierarchical (graph) field, an option with options below it must be deleted together with them in the same request. __Minimum server version__: 12.0.',
	},
	'properties.getChannelAttributeComplianceSummary': {
		riskLevel: 'read',
		description:
			'Returns how many active channels have no value for the channel attribute, how many channel admins could be notified, and a preview of the message they would receive.',
	},
	'properties.getChannelAttributeComplianceSummaryForNewField': {
		riskLevel: 'read',
		description:
			'Returns counts for the active channels that would lack a value for a channel attribute that has not been created yet.',
	},
	'properties.getPropertyFieldOptions': {
		riskLevel: 'read',
		description:
			"Get one page of a property field's options in creation order, including options inherited from a linked template. Use it to read a field with more than 1000 options, which is returned without attrs.options. Keep requesting pages while has_more is true, passing back next_cursor_create_at and next_cursor_id as cursor_create_at and cursor_id. A short or empty page doesn't mean the listing has ended. __Minimum server version__: 12.0.",
	},
	'properties.getPropertyFieldOptionsInUse': {
		riskLevel: 'write',
		description:
			"Report which of the given options can't be deleted because a value of any channel, archived or not, holds them on the field or on any channel field linking to it. Only those options are returned: never how many channels hold them, or which. None are returned while required channel attributes are not enforced, or for a field its plugin or sync source manages, since their options can be deleted. __Minimum server version__: 12.0.",
	},
	'properties.getPropertyFieldValueCount': {
		riskLevel: 'read',
		description:
			'Returns how many live, non-empty property values are stored for the field across every target. Empty values (null, "", and []) and soft-deleted rows are not counted. The count is advisory: values can change between this call and a later delete. Template fields never store values. Request object_type template and the endpoint returns 400. Count each linked resource field (user, channel, or post) instead. __Minimum server version__: 12.2.',
	},
	'properties.getPropertyFields': {
		riskLevel: 'read',
		description:
			"Get a list of property fields for a specific group and object type. Uses cursor-based pagination. **Scope modes (mutually exclusive):** - **Hierarchical scope** (channel_id and/or team_id): returns fields scoped to the named resource *and every ancestor scope above it*. System-level rows are always included; team-level rows are included when team_id is set; channel-level rows are included only when channel_id is set. When channel_id is provided, the channel's team is resolved server-side, so any team_id the caller passes is ignored. For DM and GM channels there is no parent team, so the hierarchy collapses to system → channel and no team-scoped rows are returned. Requires the caller to have read_channel for the channel and/or view_team for the team. - **Single-target scope** (target_type + target_id): returns fields scoped to exactly one resource. target_type must be system, team, or channel; target_id is required for team and channel. Mixing the two modes (any of channel_id/team_id together with any of target_type/target_id) returns 400. Omitting both modes also returns 400, except for the system case below. **System-object:** when object_type is system, the endpoint always resolves to target_type=system and ignores any channel_id, team_id, target_type, or target_id the caller may have passed. System-object fields can only live at the system scope by invariant, so any other scope is a semantic no-op rather than an error. **Delta sync via since:** When since > 0, the endpoint returns rows whose update_at is **greater than or equal to** the cutoff, *including* tombstoned rows (delete_at > 0). The inclusive boundary lets clients safely re-use the highest update_at seen on a previous page as the next since value without missing rows that happened to share that millisecond. Rows within a delta page are ordered by (update_at, id) and the cursor disambiguates same-millisecond rows across pages. **Cursor source:** the client owns the cursor. The initial delta-sync request omits since (or sends since=0). For subsequent requests the client persists the update_at and id of the last row in the response and passes them back as cursor_update_at and cursor_id alongside the same since value. This mirrors the cursor convention used by the shared-channel post-sync API. **Cursor key must match the active ordering:** in delta mode (since > 0) the endpoint orders by update_at and pagination requires cursor_update_at; otherwise it orders by create_at and pagination requires cursor_create_at. Passing the wrong key for the active mode returns 400. __Minimum server version__: 11.7.",
	},
	'properties.getPropertyValues': {
		riskLevel: 'read',
		description:
			'Get all property values for a specific target within a group. Uses cursor-based pagination. Values of the system object type are read through the dedicated /api/v4/properties/groups/{group_name}/system/values endpoint. **Delta sync via since:** When since > 0, the endpoint returns only rows whose update_at is greater than or equal to the cutoff, *including* tombstoned rows. **Cursor key must match the active ordering:** in delta mode (since > 0) the endpoint orders by update_at and pagination requires cursor_update_at; otherwise it orders by create_at and pagination requires cursor_create_at. __Minimum server version__: 11.7.',
	},
	'properties.getSystemPropertyValues': {
		riskLevel: 'read',
		description:
			'Get all property values attached to the Mattermost instance itself within a group. System-scoped values are readable by any authenticated user. This endpoint is the dedicated route for system object type; the {object_type}/values/{target_id} route returns 400 for system. **Delta sync via since:** When since > 0, the endpoint returns only rows whose update_at is greater than or equal to the cutoff, *including* tombstones. **Cursor key must match the active ordering:** in delta mode (since > 0) the endpoint orders by update_at and pagination requires cursor_update_at; otherwise it orders by create_at and pagination requires cursor_create_at. __Minimum server version__: 11.8.',
	},
	'properties.listChannelsMissingAttributeValue': {
		riskLevel: 'read',
		description:
			"Lists the active channels that have no value for the channel attribute, with each channel's admins. Shared channels are included for information but are marked with is_local: false and do not block making the attribute required.",
	},
	'properties.notifyChannelAdminsOfMissingAttributeValue': {
		riskLevel: 'destructive',
		description:
			'Sends a direct message from the system bot to the admins of every active channel that has no value for the channel attribute. Messages are sent in the background after the response. Can be sent at most once an hour per attribute.',
	},
	'properties.searchGlobalAttributes': {
		riskLevel: 'write',
		description:
			'Returns every row of the Global Attributes listing matching the search term, source, and resource type: every system-level access_control template, plus every system-level user, channel, or post field linked to no template. Each row carries the values derived from the fields linked to it (the resources it applies to, its owners, its source, and any user attribute whose name it collides with). Rows are sorted by display name (falling back to the field name), ignoring case. Resource types this server does not offer (channels below Enterprise Advanced or with channel attributes disabled, posts below Enterprise Advanced or with post attributes disabled) are left out of rows and of applies_to, and the Classification Markings template is left out unless Classification Markings is available.',
	},
	'properties.searchPropertyFields': {
		riskLevel: 'write',
		description:
			'Returns matching fields across every requested object type in one response. The request body is a PropertyFieldSearch object whose object_types field lists the object types to include. Scope, since, cursor, and permission semantics are identical to the get property fields endpoint, including the system-object collapse: when object_types is exactly ["system"], any scope or target params in the body are ignored and the endpoint resolves to target_type=system. Any other combination without an explicit scope returns 400. Requesting a single value in object_types is equivalent to calling the singular endpoint and is supported for client uniformity. __Minimum server version__: 11.10.',
	},
	'properties.updatePropertyField': {
		riskLevel: 'write',
		description:
			'Partially update a property field by providing only the fields you want to update. Omitted fields will not be updated. The attrs object uses merge semantics: only the keys present in the patch are updated; omitted keys are preserved. Setting a key to null removes it from attrs. **Immutable fields:** target_type, target_id, and object_type cannot be changed after creation and are ignored if included in the patch. **Linked fields:** Fields with a linked_field_id cannot have their type or attrs.options modified (returns 400). The linked_field_id can only be cleared (set to empty string "") to unlink the field; it cannot be changed to a different value. For non-linked fields, linked_field_id cannot be set to a new value (linking is only allowed at creation time). **Propagation:** When a template field\'s options are updated, the changes propagate atomically to all fields that link to it. __Minimum server version__: 11.7.',
	},
	'properties.updatePropertyFieldOptions': {
		riskLevel: 'write',
		description:
			"Update options that a property field owns. Identify each option by its id and include its name, even if the name isn't changing. Options inherited from a template (read_only) can only be changed on the template. __Minimum server version__: 12.0.",
	},
	'properties.updatePropertyValues': {
		riskLevel: 'write',
		description:
			"Update one or more property values for a specific target within a group. Uses upsert semantics: creates the value if it doesn't exist, updates it if it does. A request sets up to 50 values, each for a different field in the group. Values of the system object type are set through the dedicated /api/v4/properties/groups/{group_name}/system/values endpoint. __Minimum server version__: 11.7.",
	},
	'properties.updateSystemPropertyValues': {
		riskLevel: 'write',
		description:
			"Update one or more property values attached to the Mattermost instance itself. Uses upsert semantics: creates the value if it doesn't exist, updates it if it does. A request sets up to 50 values, each for a different system object-type field in the specified group. __Minimum server version__: 11.8.",
	},
	'reactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a reaction made by a user from the given post.',
	},
	'reactions.list': {
		riskLevel: 'read',
		description: 'Get a list of reactions made by all users to a given post.',
	},
	'reactions.saveReaction': {
		riskLevel: 'destructive',
		description: 'Create a reaction.',
	},
	'recaps.create': {
		riskLevel: 'write',
		description:
			'Create a new AI-powered recap for the specified channels. The recap will summarize unread messages in the selected channels, extracting highlights and action items. This creates a background job that processes the recap asynchronously. The recap is created for the authenticated user.',
	},
	'recaps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a recap by its ID. Only the authenticated user who created the recap can delete it.',
	},
	'recaps.get': {
		riskLevel: 'read',
		description:
			'Get a recap by its ID, including all channel summaries. Only the authenticated user who created the recap can retrieve it.',
	},
	'recaps.getLimitStatus': {
		riskLevel: 'read',
		description:
			"Get the current user's recap usage limits and status, including daily usage, effective limits, and cooldown information.",
	},
	'recaps.listForUser': {
		riskLevel: 'read',
		description:
			'Get a paginated list of recaps created by the authenticated user.',
	},
	'recaps.markRecapAsRead': {
		riskLevel: 'write',
		description:
			"Mark a recap as read by the authenticated user. This updates the recap's read status and timestamp.",
	},
	'recaps.markRecapsAsViewed': {
		riskLevel: 'write',
		description:
			'Mark every not-yet-viewed completed or failed recap belonging to the authenticated user as viewed at the current time. Pending and processing recaps are not affected. Returns the IDs of the recaps that were updated. The server broadcasts a recap_updated WebSocket event for each affected recap. Typically called once when the recaps page is opened so the sidebar unread badge can be cleared in bulk.',
	},
	'recaps.regenerateRecap': {
		riskLevel: 'write',
		description:
			'Regenerate a recap by its ID. This creates a new background job to regenerate the AI-powered recap with the latest messages from the specified channels.',
	},
	'reports.getPostsForReporting': {
		riskLevel: 'destructive',
		description:
			'Get posts from a specific channel for reporting, compliance, and auditing purposes. This endpoint uses cursor-based pagination to efficiently retrieve large datasets. The cursor is an opaque, base64-encoded token that contains all pagination state. Clients should treat the cursor as an opaque string and pass it back unchanged. When a cursor is provided, query parameters from the initial request are embedded in the cursor and take precedence over request body parameters.',
	},
	'reports.getUserCountForReporting': {
		riskLevel: 'read',
		description:
			'Get the full count of users admin reporting purposes, based on provided parameters.',
	},
	'reports.listUsersForReporting': {
		riskLevel: 'read',
		description:
			'Get a list of paged users for admin reporting purposes, based on provided parameters.',
	},
	'reports.startBatchUsersExport': {
		riskLevel: 'write',
		description: 'Starts a job to export the users to a report file.',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Get a role from the provided role id.',
	},
	'roles.getByName': {
		riskLevel: 'read',
		description: 'Get a role from the provided role name.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'##### Permissions manage_system permission is required. __Minimum server version__: 5.33.',
	},
	'roles.listByNames': {
		riskLevel: 'destructive',
		description: 'Get a list of roles from their names.',
	},
	'roles.patch': {
		riskLevel: 'destructive',
		description:
			'Partially update a role by providing only the fields you want to update. Omitted fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'scheduledPost.create': {
		riskLevel: 'destructive',
		description: 'Creates a scheduled post.',
	},
	'scheduledPost.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a scheduled post __Minimum server version__: 10.3.',
	},
	'scheduledPost.getUserScheduledPosts': {
		riskLevel: 'read',
		description: 'Get user-team scheduled posts.',
	},
	'scheduledPost.update': {
		riskLevel: 'destructive',
		description: 'Updates a scheduled post.',
	},
	'scheduledRecaps.create': {
		riskLevel: 'destructive',
		description:
			'Create a new scheduled recap configuration. Scheduled recaps run on a recurring or one-time schedule, generating AI-powered channel summaries at the configured time and day(s).',
	},
	'scheduledRecaps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a scheduled recap by its ID. Only the user who owns the scheduled recap can delete it.',
	},
	'scheduledRecaps.get': {
		riskLevel: 'read',
		description:
			'Get a scheduled recap by its ID. Only the user who owns the scheduled recap can retrieve it.',
	},
	'scheduledRecaps.list': {
		riskLevel: 'read',
		description:
			'Get a paginated list of scheduled recaps for the authenticated user.',
	},
	'scheduledRecaps.pauseScheduledRecap': {
		riskLevel: 'destructive',
		description:
			'Pause a scheduled recap, preventing it from running until resumed. Only the user who owns the scheduled recap can pause it.',
	},
	'scheduledRecaps.resumeScheduledRecap': {
		riskLevel: 'destructive',
		description:
			'Resume a previously paused scheduled recap, allowing it to run on its configured schedule again. Only the user who owns the scheduled recap can resume it.',
	},
	'scheduledRecaps.update': {
		riskLevel: 'destructive',
		description:
			'Update a scheduled recap configuration. Only the user who owns the scheduled recap can update it. The user_id and create_at fields are preserved from the original and cannot be changed.',
	},
	'status.getUserStatus': {
		riskLevel: 'read',
		description: 'Get user status by id from the server.',
	},
	'status.getUsersStatusesByIds': {
		riskLevel: 'write',
		description: 'Get a list of user statuses by id from the server.',
	},
	'status.postUserRecentCustomStatusDelete': {
		riskLevel: 'destructive',
		description:
			"Deletes a user's recent custom status by removing the specific status from the recentCustomStatuses in the user's props and updates the user.",
	},
	'status.removeRecentCustomStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a user's recent custom status by removing the specific status from the recentCustomStatuses in the user's props and updates the user.",
	},
	'status.unsetUserCustomStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unsets a user's custom status by updating the user's props and updates the user.",
	},
	'status.updateUserCustomStatus': {
		riskLevel: 'write',
		description:
			"Updates a user's custom status by setting the value in the user's props and updates the user. Also save the given custom status to the recent custom statuses in the user's props.",
	},
	'status.updateUserStatus': {
		riskLevel: 'write',
		description:
			'Manually set a user\'s status. When setting a user\'s status, the status will remain that value until set "online" again, which will return the status to being automatically updated based on user activity.',
	},
	'system.getAnalyticsOld': {
		riskLevel: 'read',
		description:
			'Get some analytics data about the system. This endpoint uses the old format, the /analytics route is reserved for the new format when it gets implemented. The returned JSON changes based on the name query parameter but is always key/value pairs. __Minimum server version__: 4.0.',
	},
	'system.getPing': {
		riskLevel: 'read',
		description:
			'Check if the server is up and healthy based on the configuration setting GoRoutineHealthThreshold. If GoRoutineHealthThreshold and the number of goroutines on the server exceeds that threshold the server is considered unhealthy. If GoRoutineHealthThreshold is not set or the number of goroutines is below the threshold the server is considered healthy. __Minimum server version__: 3.10 If a "device_id" is passed in the query, it will test the Push Notification Proxy in order to discover whether the device is able to receive notifications. The response will have a "CanReceiveNotifications" property with one of the following values: - true: It can receive notifications - false: It cannot receive notifications - unknown: There has been an unknown error, and it is not certain whether it can receive notifications. __Minimum server version__: 6.5 If "use_rest_semantics" is set to true in the query, the endpoint will not return an error status code in the header if the request is somehow completed successfully. __Minimum server version__: 9.6.',
	},
	'system.listSupportedTimezone': {
		riskLevel: 'read',
		description: '__Minimum server version__: 3.10.',
	},
	'teams.addMember': {
		riskLevel: 'destructive',
		description: 'Add user to the team by user_id.',
	},
	'teams.addTeamMemberFromInvite': {
		riskLevel: 'destructive',
		description:
			'Using either an invite id or hash/data pair from an email invite link, add a user to a team.',
	},
	'teams.addTeamMembers': {
		riskLevel: 'write',
		description: 'Add a number of users to the team by user_id.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create a new team on the system.',
	},
	'teams.deleteMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the team member object for a user, effectively removing them from a team.',
	},
	'teams.downloadIcon': {
		riskLevel: 'read',
		description:
			'Get the team icon of the team. __Minimum server version__: 4.9.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get a team on the system.',
	},
	'teams.getAccessControlAttributes': {
		riskLevel: 'read',
		description:
			"Get the attributes used by the team's membership access control policy, as a map of attribute name to the values that satisfy the rule. This lets membership surfaces explain the requirement to join the team. Values that are source-only or shared-only are stripped, so no sensitive value is disclosed. The map is empty when no membership policy governs the team. __Minimum server version__: 11.10.",
	},
	'teams.getAccessControlPolicy': {
		riskLevel: 'read',
		description:
			'Get the attribute-based access control policy assigned to a team, along with whether the team currently enforces a membership policy. policy is null when no policy is assigned or attribute-based access control is not available on the server. __Minimum server version__: 11.9.',
	},
	'teams.getByName': {
		riskLevel: 'read',
		description: 'Get a team based on provided name string.',
	},
	'teams.getInviteInfo': {
		riskLevel: 'read',
		description:
			'Get the name, display_name, description and id for a team from the invite id. __Minimum server version__: 4.0.',
	},
	'teams.getMember': {
		riskLevel: 'read',
		description: 'Get a team member on the system.',
	},
	'teams.getMembersByIds': {
		riskLevel: 'write',
		description:
			'Get a list of team members based on a provided array of user ids.',
	},
	'teams.getMembersForUser': {
		riskLevel: 'read',
		description:
			'Get a list of team members for a user. Useful for getting the ids of teams the user is on and the roles they have in those teams.',
	},
	'teams.getStats': {
		riskLevel: 'read',
		description: 'Get a team stats on the system.',
	},
	'teams.getUnread': {
		riskLevel: 'read',
		description:
			'Get the unread mention and message counts for a team for the specified user.',
	},
	'teams.getUnreadForUser': {
		riskLevel: 'read',
		description:
			'Get the count for unread messages and mentions in the teams the user is a member of.',
	},
	'teams.invalidateEmailInvites': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Invalidate active email invitations that have not been accepted by the user.',
	},
	'teams.inviteGuestsToTeam': {
		riskLevel: 'destructive',
		description:
			"Invite guests to existing team channels usign the user's email. The number of emails that can be sent is rate limited to 20 per hour with a burst of 20 emails. If the rate limit exceeds, the error message contains details on when to retry and when the timer will be reset. __Minimum server version__: 5.16.",
	},
	'teams.inviteUsersToTeam': {
		riskLevel: 'destructive',
		description:
			"Invite users to the existing team using the user's email. The number of emails that can be sent is rate limited to 20 per hour with a burst of 20 emails. If the rate limit exceeds, the error message contains details on when to retry and when the timer will be reset.",
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'For regular users only returns open teams. Users with the "manage_system" permission will return teams regardless of type. The result is based on query string parameters - page and per_page.',
	},
	'teams.listForUser': {
		riskLevel: 'read',
		description: 'Get a list of teams that a user is on.',
	},
	'teams.listMembers': {
		riskLevel: 'read',
		description:
			'Get a page team members list based on query string parameters - team id, page and per page.',
	},
	'teams.patch': {
		riskLevel: 'write',
		description:
			'Partially update a team by providing only the fields you want to update. Omitted fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'teams.regenerateTeamInviteId': {
		riskLevel: 'destructive',
		description: 'Regenerates the invite ID used in invite links of a team.',
	},
	'teams.removeTeamIcon': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove the team icon for the team. __Minimum server version__: 4.10.',
	},
	'teams.restoreTeam': {
		riskLevel: 'destructive',
		description:
			'Restore a team that was previously soft deleted. __Minimum server version__: 5.24.',
	},
	'teams.searchTeams': {
		riskLevel: 'write',
		description:
			'Search teams based on search term and options provided in the request body.',
	},
	'teams.setTeamIcon': {
		riskLevel: 'destructive',
		description:
			'Sets the team icon for the team. __Minimum server version__: 4.9.',
	},
	'teams.softDeleteTeam': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Soft deletes a team, by marking the team as deleted in the database. Soft deleted teams will not be accessible in the user interface. Optionally use the permanent query parameter to hard delete the team for compliance reasons. As of server version 5.0, to use this feature ServiceSettings.EnableAPITeamDeletion must be set to true in the server's configuration.",
	},
	'teams.teamExists': {
		riskLevel: 'read',
		description: 'Check if the team exists based on a team name.',
	},
	'teams.teamMembersMinusGroupMembers': {
		riskLevel: 'read',
		description:
			'Get the set of users who are members of the team minus the set of users who are members of the given groups. Each user object contains an array of group objects representing the group memberships for that user. Each user object contains the boolean fields scheme_guest, scheme_user, and scheme_admin representing the roles that user has for the given team.',
	},
	'teams.update': {
		riskLevel: 'write',
		description:
			'Update a team by providing the team object. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'teams.updateMemberRoles': {
		riskLevel: 'destructive',
		description:
			'Update a team member roles. Valid team roles are "team_user", "team_admin" or both of them. Overwrites any previously assigned team roles.',
	},
	'teams.updateMemberSchemeRoles': {
		riskLevel: 'destructive',
		description:
			"Update a team member's scheme_admin/scheme_user properties. Typically this should either be scheme_admin=false, scheme_user=true for ordinary team member, or scheme_admin=true, scheme_user=true for a team admin. __Minimum server version__: 5.0.",
	},
	'teams.updatePrivacy': {
		riskLevel: 'write',
		description:
			"Updates team's privacy allowing changing a team from Public (open) to Private (invitation only) and back. __Minimum server version__: 5.24.",
	},
	'teams.updateScheme': {
		riskLevel: 'destructive',
		description:
			"Set a team's scheme, more specifically sets the scheme_id value of a team record.",
	},
	'termsOfService.create': {
		riskLevel: 'write',
		description:
			'Creates new terms of service __Minimum server version__: 5.4.',
	},
	'termsOfService.get': {
		riskLevel: 'read',
		description:
			'Get latest terms of service from the server __Minimum server version__: 5.4.',
	},
	'threads.getUserThread': {
		riskLevel: 'read',
		description: 'Get a thread __Minimum server version__: 5.29.',
	},
	'threads.listUserThreads': {
		riskLevel: 'read',
		description:
			'Get all threads that user is following __Minimum server version__: 5.29.',
	},
	'threads.setThreadUnreadByPostId': {
		riskLevel: 'destructive',
		description:
			'Mark a thread that user is following as unread __Minimum server version__: 6.7.',
	},
	'threads.startFollowingThread': {
		riskLevel: 'write',
		description: 'Start following a thread __Minimum server version__: 5.29.',
	},
	'threads.stopFollowingThread': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Stop following a thread __Minimum server version__: 5.29.',
	},
	'threads.updateReadForUser': {
		riskLevel: 'write',
		description:
			'Mark all threads that user is following as read __Minimum server version__: 5.29.',
	},
	'threads.updateThreadReadForUser': {
		riskLevel: 'write',
		description:
			'Mark a thread that user is following as read __Minimum server version__: 5.29.',
	},
	'uploads.create': {
		riskLevel: 'write',
		description:
			'Creates a new upload session. __Minimum server version__: 5.28.',
	},
	'uploads.get': {
		riskLevel: 'read',
		description: 'Gets an upload session that has been previously created.',
	},
	'uploads.uploadBytes': {
		riskLevel: 'write',
		description:
			"Starts or resumes a file upload. To resume an existing (incomplete) upload, data should be sent starting from the offset specified in the upload session object. The request body can be in one of two formats: - Binary file content streamed in request's body - multipart/form-data.",
	},
	'users.autocompleteUsers': {
		riskLevel: 'read',
		description:
			'Get a list of users for the purpose of autocompleting based on the provided search term. Specify a combination of team_id and channel_id to filter results further.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a new user on the system. Password is required for email login. For other authentication types such as LDAP or SAML, auth_data and auth_service fields are required.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deactivates the user and revokes all its sessions by archiving its user object. As of server version 5.28, optionally use the permanent=true query parameter to permanently delete the user for compliance reasons. To use this feature ServiceSettings.EnableAPIUserDeletion must be set to true in the server's configuration.",
	},
	'users.deleteDraft': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a synced draft for a channel.',
	},
	'users.deleteDraftForThread': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a synced draft for a channel thread.',
	},
	'users.demoteUserToGuest': {
		riskLevel: 'write',
		description:
			'Convert a regular user into a guest. This will convert the user into a guest for the whole system while retaining their existing team and channel memberships. __Minimum server version__: 5.16.',
	},
	'users.downloadDefaultImage': {
		riskLevel: 'read',
		description:
			'Returns the default (generated) user profile image based on user_id string parameter.',
	},
	'users.downloadProfileImage': {
		riskLevel: 'read',
		description:
			"Get a user's profile image based on user_id string parameter.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get a user a object. Sensitive information will be sanitized out.',
	},
	'users.getAudits': {
		riskLevel: 'read',
		description: 'Get a list of audit by providing the user GUID.',
	},
	'users.getByAuthData': {
		riskLevel: 'read',
		description:
			"Get a user by their external auth data identifier. The value is matched against what is stored in Users.AuthData, which for most identity providers is the identifier as the provider issues it. The exception is Active Directory objectGUID: under auth_service: ldap it is stored as the LDAP filter hex-escape form (e.g. \\61\\14\\e1\\d1\\c5\\35\\18\\4a\\b6\\60\\d6\\78\\50\\fd\\0d\\5d), and under auth_service: saml it is stored as the standard Base64 of the same bytes (e.g. YRTh0cU1GEq2YNZ4UP0NXQ==). Use the form matching the user's current AuthService.",
	},
	'users.getByEmail': {
		riskLevel: 'read',
		description:
			'Get a user object by providing a user email. Sensitive information will be sanitized out.',
	},
	'users.getByGroupChannelIds': {
		riskLevel: 'destructive',
		description:
			'Get an object containing a key per group channel id in the query and its value as a list of users members of that group channel. The user must be a member of the group ids in the query, or they will be omitted from the response.',
	},
	'users.getByUsername': {
		riskLevel: 'read',
		description:
			'Get a user object by providing a username. Sensitive information will be sanitized out.',
	},
	'users.getByUsernames': {
		riskLevel: 'write',
		description: 'Get a list of users based on a provided list of usernames.',
	},
	'users.getDrafts': {
		riskLevel: 'read',
		description: 'Get synced drafts for the current user in a team.',
	},
	'users.getKnownUsers': {
		riskLevel: 'read',
		description:
			'Get the list of user IDs of users with any direct relationship with a user. That means any user sharing any channel, including direct and group channels.',
	},
	'users.getServerLimits': {
		riskLevel: 'read',
		description: 'Gets the server limits for the server.',
	},
	'users.getTermsOfService': {
		riskLevel: 'read',
		description:
			"Will be deprecated in v6.0 Fetches user's latest terms of service action if the latest action was for acceptance. __Minimum server version__: 5.6.",
	},
	'users.getTotalUsersStats': {
		riskLevel: 'read',
		description: 'Get a total count of users in the system.',
	},
	'users.getTotalUsersStatsFiltered': {
		riskLevel: 'read',
		description:
			'Get a count of users in the system matching the specified filters. __Minimum server version__: 5.26.',
	},
	'users.getUploadsForUser': {
		riskLevel: 'read',
		description:
			'Gets all the upload sessions belonging to a user. __Minimum server version__: 5.28.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Get a page of a list of users. Based on query string parameters, select users from a team, channel, or select users not in a specific channel. Since server version 4.0, some basic sorting is available using the sort query parameter. Sorting is currently only supported when selecting users on a team. Some fields, like email_verified and notify_props, are only visible for the authorized user or if the authorized user has the manage_system permission.',
	},
	'users.listByIds': {
		riskLevel: 'write',
		description: 'Get a list of users based on a provided list of user ids.',
	},
	'users.listChannelMembersWithTeamDataForUser': {
		riskLevel: 'read',
		description:
			'Get all channel members from all teams for a user. __Minimum server version__: 6.2.0.',
	},
	'users.listWithInvalidEmails': {
		riskLevel: 'read',
		description:
			'Get users whose emails are considered invalid. It is an error to invoke this API if your team settings enable an open server.',
	},
	'users.notifyAdmin': {
		riskLevel: 'destructive',
		description: 'Save a notify-admin request for upgrade or trial flows.',
	},
	'users.patch': {
		riskLevel: 'write',
		description:
			'Partially update a user by providing only the fields you want to update. Omitted fields will not be updated. The fields that can be updated are defined in the request body, all other provided fields will be ignored.',
	},
	'users.permanentDeleteAllUsers': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes all users and all their related information, including posts. __Minimum server version__: 5.26.0 __Local mode only__: This endpoint is only available through local mode.',
	},
	'users.promoteGuestToUser': {
		riskLevel: 'write',
		description:
			'Convert a guest into a regular user. This will convert the guest into a user for the whole system while retaining any team and channel memberships and automatically joining them to the default channels. __Minimum server version__: 5.16.',
	},
	'users.publishUserTyping': {
		riskLevel: 'destructive',
		description:
			'Notify users in the given channel via websocket that the given user is typing. __Minimum server version__: 5.26.',
	},
	'users.registerTermsOfServiceAction': {
		riskLevel: 'write',
		description:
			"Records user action when they accept or decline custom terms of service. Records the action in audit table. Updates user's last accepted terms of service ID if they accepted it. __Minimum server version__: 5.4.",
	},
	'users.search': {
		riskLevel: 'write',
		description:
			'Get a list of users based on search criteria provided in the request body. Searches are typically done against username, full name, nickname and email unless otherwise configured by the server.',
	},
	'users.setDefaultProfileImage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete user's profile image and reset to default image based on user_id string parameter.",
	},
	'users.setProfileImage': {
		riskLevel: 'destructive',
		description:
			"Set a user's profile image based on user_id string parameter.",
	},
	'users.triggerNotifyAdminPosts': {
		riskLevel: 'destructive',
		description:
			'Trigger admin notification posts manually when enabled by configuration.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update a user by providing the user object. The fields that can be updated are defined in the request body, all other provided fields will be ignored. Any fields not included in the request body will be set to null or reverted to default values.',
	},
	'users.updateActive': {
		riskLevel: 'destructive',
		description:
			"Activate or deactivate a user's account. A deactivated user can't log into Mattermost or use it without being reactivated. __Since server version 4.6, users using a SSO provider to login can be activated or deactivated with this endpoint. However, if their activation status in Mattermost does not reflect their status in the SSO provider, the next synchronization or login by that user will reset the activation status to that of their account in the SSO provider. Server versions 4.5 and before do not allow activation or deactivation of SSO users from this endpoint.__.",
	},
	'users.updateAuth': {
		riskLevel: 'destructive',
		description:
			"Updates a user's authentication method. This can be used to change them to/from LDAP authentication for example. For auth_service set to email, omit auth_data; this clears external authentication and switches the user to email authentication. For other authentication services, auth_data must be present and non-empty. __Minimum server version__: 4.6.",
	},
	'users.updateRoles': {
		riskLevel: 'destructive',
		description:
			'Update a user\'s system-level roles. Valid user roles are "system_user", "system_admin" or both of them. Overwrites any previously assigned system-level roles.',
	},
	'users.upsertDraft': {
		riskLevel: 'write',
		description: 'Create or update a synced draft for the current user.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof mattermostEndpointsNested
>;
