// Generated with endpoints/operation-types.ts from Salesmsg's OpenAPI spec:
// one entry per operation in salesmsg-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { salesmsgSchemaEntry } from './openapi-schema';
import { createSalesmsgOperation as op } from './operations';

export const salesmsgEndpointsNested = {
	analytics: {
		getAnalyticsCalling: op('analytics.getAnalyticsCalling'),
		queryAnalyticsCreditsUsageDetails: op(
			'analytics.queryAnalyticsCreditsUsageDetails',
		),
	},
	attachments: {
		createByAttachment: op('attachments.createByAttachment'),
		createConvert: op('attachments.createConvert'),
		createDownload: op('attachments.createDownload'),
		createDownloadLink: op('attachments.createDownloadLink'),
		createUpload: op('attachments.createUpload'),
		deleteAttachments: op('attachments.deleteAttachments'),
		getPreview: op('attachments.getPreview'),
		getRecently: op('attachments.getRecently'),
		getUploadInfo: op('attachments.getUploadInfo'),
		listList: op('attachments.listList'),
		searchSearch: op('attachments.searchSearch'),
	},
	billing: {
		getAutoRecharge: op('billing.getAutoRecharge'),
	},
	broadcasts: {
		createBroadcasts: op('broadcasts.createBroadcasts'),
		createFields: op('broadcasts.createFields'),
		createTest: op('broadcasts.createTest'),
		deleteById: op('broadcasts.deleteById'),
		getById: op('broadcasts.getById'),
		getContactsByBroadcast: op('broadcasts.getContactsByBroadcast'),
		getContactsByBroadcastExport: op('broadcasts.getContactsByBroadcastExport'),
		getFailedByBroadcastId: op('broadcasts.getFailedByBroadcastId'),
		getSchedule: op('broadcasts.getSchedule'),
		listBroadcasts: op('broadcasts.listBroadcasts'),
		queryAll: op('broadcasts.queryAll'),
		queryCountEstimatedCredits: op('broadcasts.queryCountEstimatedCredits'),
		updateByBroadcastByStatus: op('broadcasts.updateByBroadcastByStatus'),
		updateByBroadcastId: op('broadcasts.updateByBroadcastId'),
	},
	broadcastsRecurring: {
		deleteRecurringByTemplateBroadcastDelete: op(
			'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete',
		),
		updateRecurringByBroadcastStopAllFuture: op(
			'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture',
		),
		updateRecurringByTemplateBroadcastActive: op(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastActive',
		),
		updateRecurringByTemplateBroadcastFinish: op(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish',
		),
		updateRecurringByTemplateBroadcastInactive: op(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive',
		),
		updateRecurringByTemplateBroadcastRename: op(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastRename',
		),
	},
	callHistory: {
		getCallHistory: op('callHistory.getCallHistory'),
		getStatistics: op('callHistory.getStatistics'),
	},
	contactImport: {
		createImportFinishByContactImport: op(
			'contactImport.createImportFinishByContactImport',
		),
		createImportList: op('contactImport.createImportList'),
		createImportRequestReviewByContactImport: op(
			'contactImport.createImportRequestReviewByContactImport',
		),
		createImportStartByContactImport: op(
			'contactImport.createImportStartByContactImport',
		),
		createImportUpload: op('contactImport.createImportUpload'),
		deleteImportByContactImport: op(
			'contactImport.deleteImportByContactImport',
		),
		getImportProgressByContactImport: op(
			'contactImport.getImportProgressByContactImport',
		),
		getImportStatus: op('contactImport.getImportStatus'),
		listImport: op('contactImport.listImport'),
	},
	contacts: {
		create: op('contacts.create'),
		createBlockByContact: op('contacts.createBlockByContact'),
		createByContactLink: op('contacts.createByContactLink'),
		createByContactTags: op('contacts.createByContactTags'),
		createFields: op('contacts.createFields'),
		createMergeDuplicateResolve: op('contacts.createMergeDuplicateResolve'),
		createNoteByContactCreate: op('contacts.createNoteByContactCreate'),
		createOptInRequestByConversation: op(
			'contacts.createOptInRequestByConversation',
		),
		createTags: op('contacts.createTags'),
		createUnblockByContact: op('contacts.createUnblockByContact'),
		delete: op('contacts.delete'),
		deleteContacts: op('contacts.deleteContacts'),
		deleteNoteByNote: op('contacts.deleteNoteByNote'),
		deleteTagsRemove: op('contacts.deleteTagsRemove'),
		filter: op('contacts.filter'),
		get: op('contacts.get'),
		getByContactConversationHistoryMessages: op(
			'contacts.getByContactConversationHistoryMessages',
		),
		getByContactConversations: op('contacts.getByContactConversations'),
		getCustomFieldsByContact: op('contacts.getCustomFieldsByContact'),
		getExport: op('contacts.getExport'),
		getFilters: op('contacts.getFilters'),
		getFiltersOptInStatuses: op('contacts.getFiltersOptInStatuses'),
		getFiltersRegions: op('contacts.getFiltersRegions'),
		getFiltersTimeZones: op('contacts.getFiltersTimeZones'),
		getMergeAllCount: op('contacts.getMergeAllCount'),
		getMergeDuplicatePair: op('contacts.getMergeDuplicatePair'),
		getTagsByTag: op('contacts.getTagsByTag'),
		list: op('contacts.list'),
		listMergeDuplicate: op('contacts.listMergeDuplicate'),
		listMergeUnlinked: op('contacts.listMergeUnlinked'),
		patchByContactFields: op('contacts.patchByContactFields'),
		patchNoteByNote: op('contacts.patchNoteByNote'),
		queryBulkCheck: op('contacts.queryBulkCheck'),
		queryByIds: op('contacts.queryByIds'),
		queryFiltersCount: op('contacts.queryFiltersCount'),
		queryFiltersSkippedCount: op('contacts.queryFiltersSkippedCount'),
		queryLookupStatistics: op('contacts.queryLookupStatistics'),
		queryTagCount: op('contacts.queryTagCount'),
		queryValidateNumber: op('contacts.queryValidateNumber'),
		queryValidation: op('contacts.queryValidation'),
		searchSearch: op('contacts.searchSearch'),
		update: op('contacts.update'),
		updateAttributes: op('contacts.updateAttributes'),
		updateBulk: op('contacts.updateBulk'),
		updateByContactCustomFields: op('contacts.updateByContactCustomFields'),
		updateOptInByContact: op('contacts.updateOptInByContact'),
		updateOptOut: op('contacts.updateOptOut'),
		updateOptOutBulk: op('contacts.updateOptOutBulk'),
		updateOptOutByContact: op('contacts.updateOptOutByContact'),
	},
	conversations: {
		createByConversationReassign: op(
			'conversations.createByConversationReassign',
		),
		createByConversationSwitch: op('conversations.createByConversationSwitch'),
		createFavorite: op('conversations.createFavorite'),
		deleteBatchClose: op('conversations.deleteBatchClose'),
		get: op('conversations.get'),
		getByConversationExport: op('conversations.getByConversationExport'),
		getDowngradeStatistic: op('conversations.getDowngradeStatistic'),
		getFindByContacts: op('conversations.getFindByContacts'),
		list: op('conversations.list'),
		listFiltersList: op('conversations.listFiltersList'),
		listOrdersList: op('conversations.listOrdersList'),
		patchByConversationMessagesMarkRead: op(
			'conversations.patchByConversationMessagesMarkRead',
		),
		queryTeamsNumber: op('conversations.queryTeamsNumber'),
		searchSearch: op('conversations.searchSearch'),
		start: op('conversations.start'),
		updateBatchQueueClose: op('conversations.updateBatchQueueClose'),
		updateBatchQueueFavorite: op('conversations.updateBatchQueueFavorite'),
		updateBatchQueueNeedResponse: op(
			'conversations.updateBatchQueueNeedResponse',
		),
		updateBatchQueueOpen: op('conversations.updateBatchQueueOpen'),
		updateBatchQueueRead: op('conversations.updateBatchQueueRead'),
		updateBatchQueueReassign: op('conversations.updateBatchQueueReassign'),
		updateBatchQueueUnread: op('conversations.updateBatchQueueUnread'),
		updateByConversation: op('conversations.updateByConversation'),
		updateByConversationClose: op('conversations.updateByConversationClose'),
		updateByConversationNeedResponse: op(
			'conversations.updateByConversationNeedResponse',
		),
		updateByConversationOpen: op('conversations.updateByConversationOpen'),
		updateByConversationRead: op('conversations.updateByConversationRead'),
		updateByConversationUnread: op('conversations.updateByConversationUnread'),
	},
	conversions: {
		createConversions: op('conversions.createConversions'),
		listConversions: op('conversions.listConversions'),
	},
	customFields: {
		createField: op('customFields.createField'),
		deleteFieldByCustomField: op('customFields.deleteFieldByCustomField'),
		getByCustomField: op('customFields.getByCustomField'),
		getFields: op('customFields.getFields'),
		getTypes: op('customFields.getTypes'),
		updateFieldByCustomField: op('customFields.updateFieldByCustomField'),
	},
	followUp: {
		createFollowup: op('followUp.createFollowup'),
	},
	groups: {
		createCreateIntegrationGroup: op('groups.createCreateIntegrationGroup'),
		createGroups: op('groups.createGroups'),
		deleteByGroupId: op('groups.deleteByGroupId'),
		deleteClientMappingByOrganization: op(
			'groups.deleteClientMappingByOrganization',
		),
		getImportIntegrationTeams: op('groups.getImportIntegrationTeams'),
		getIntegrationTeams: op('groups.getIntegrationTeams'),
		getRefreshIntegrationTeamContactsByGroup: op(
			'groups.getRefreshIntegrationTeamContactsByGroup',
		),
		listGroups: op('groups.listGroups'),
		updateMapClientByOrganization: op('groups.updateMapClientByOrganization'),
		updateUpdate: op('groups.updateUpdate'),
	},
	keywords: {
		createKeywords: op('keywords.createKeywords'),
		deleteByKeyword: op('keywords.deleteByKeyword'),
		deleteKeywords: op('keywords.deleteKeywords'),
		getByKeyword: op('keywords.getByKeyword'),
		getByKeywordContacts: op('keywords.getByKeywordContacts'),
		getByKeywordStats: op('keywords.getByKeywordStats'),
		getMandated: op('keywords.getMandated'),
		searchKeywords: op('keywords.searchKeywords'),
		updateByKeyword: op('keywords.updateByKeyword'),
		updateSubscribeToggleByKeywordByContact: op(
			'keywords.updateSubscribeToggleByKeywordByContact',
		),
		updateToggleByKeyword: op('keywords.updateToggleByKeyword'),
	},
	messages: {
		createByMessageMediaRetry: op('messages.createByMessageMediaRetry'),
		createByMessageMentionsByTaggingUserActivate: op(
			'messages.createByMessageMentionsByTaggingUserActivate',
		),
		createByMessageMentionsByTaggingUserCancel: op(
			'messages.createByMessageMentionsByTaggingUserCancel',
		),
		createByMessageMentionsByTaggingUserGotIt: op(
			'messages.createByMessageMentionsByTaggingUserGotIt',
		),
		createByMessageRetry: op('messages.createByMessageRetry'),
		createByMessageTranscriptManual: op(
			'messages.createByMessageTranscriptManual',
		),
		createByMessageTranscriptRetry: op(
			'messages.createByMessageTranscriptRetry',
		),
		createCheck: op('messages.createCheck'),
		createFilesUpload: op('messages.createFilesUpload'),
		createForward: op('messages.createForward'),
		createMessages: op('messages.createMessages'),
		createMessagesByConversation: op('messages.createMessagesByConversation'),
		createShortUrls: op('messages.createShortUrls'),
		deleteByMessage: op('messages.deleteByMessage'),
		deleteDraft: op('messages.deleteDraft'),
		getByConversationScheduledCount: op(
			'messages.getByConversationScheduledCount',
		),
		getByMessageMediaDownload: op('messages.getByMessageMediaDownload'),
		getByMessageTranscript: op('messages.getByMessageTranscript'),
		getContacts: op('messages.getContacts'),
		getContactsByContactTeamsByTeam: op(
			'messages.getContactsByContactTeamsByTeam',
		),
		getConversation: op('messages.getConversation'),
		getDraftByConversationId: op('messages.getDraftByConversationId'),
		getLastOutbound: op('messages.getLastOutbound'),
		getScheduled: op('messages.getScheduled'),
		listByConversation: op('messages.listByConversation'),
		listDraft: op('messages.listDraft'),
		sendByConversation: op('messages.sendByConversation'),
		sendByNumber: op('messages.sendByNumber'),
		updateByMessage: op('messages.updateByMessage'),
	},
	numbers: {
		createAssignInboxByTeam: op('numbers.createAssignInboxByTeam'),
		createByNumberAssignInboxByTeam: op(
			'numbers.createByNumberAssignInboxByTeam',
		),
		createByNumberCallForwarding: op('numbers.createByNumberCallForwarding'),
		createByNumberUnassignFromInbox: op(
			'numbers.createByNumberUnassignFromInbox',
		),
		createNumbers: op('numbers.createNumbers'),
		createPft: op('numbers.createPft'),
		createUnassignedCreate: op('numbers.createUnassignedCreate'),
		deleteByNumberRelease: op('numbers.deleteByNumberRelease'),
		getLookup: op('numbers.getLookup'),
		getShortcodes: op('numbers.getShortcodes'),
		getVendors: op('numbers.getVendors'),
		listVendorsIntegration: op('numbers.listVendorsIntegration'),
		querySearch: op('numbers.querySearch'),
		searchGetFromPool: op('numbers.searchGetFromPool'),
	},
	numbersLandline: {
		createLandlineCreate: op('numbersLandline.createLandlineCreate'),
		createLandlineDocumentCreate: op(
			'numbersLandline.createLandlineDocumentCreate',
		),
		createLandlineInboxUpdate: op('numbersLandline.createLandlineInboxUpdate'),
		createLandlineTeamCreate: op('numbersLandline.createLandlineTeamCreate'),
		createLandlineVerifyRequest: op(
			'numbersLandline.createLandlineVerifyRequest',
		),
		deleteLandlineDelete: op('numbersLandline.deleteLandlineDelete'),
		getLandlineFetch: op('numbersLandline.getLandlineFetch'),
	},
	offHours: {
		createBusinessHours: op('offHours.createBusinessHours'),
	},
	optInDataFiles: {
		queryOptInDataOptInDataFilesValidate: op(
			'optInDataFiles.queryOptInDataOptInDataFilesValidate',
		),
	},
	organizations: {
		createAutoCloseDays: op('organizations.createAutoCloseDays'),
		createAutoCloseSetting: op('organizations.createAutoCloseSetting'),
		createAutoCloseUnsubscribe: op('organizations.createAutoCloseUnsubscribe'),
		createCallSettingsByTitle: op('organizations.createCallSettingsByTitle'),
		createCallStatus: op('organizations.createCallStatus'),
		createConversationHistorySettings: op(
			'organizations.createConversationHistorySettings',
		),
		createMembersLogout: op('organizations.createMembersLogout'),
		createPhoneCheckerDisable: op('organizations.createPhoneCheckerDisable'),
		createPhoneCheckerEnable: op('organizations.createPhoneCheckerEnable'),
		createProfile: op('organizations.createProfile'),
		createSegmentsCreate: op('organizations.createSegmentsCreate'),
		createSetFallbackInboxByTeam: op(
			'organizations.createSetFallbackInboxByTeam',
		),
		createUpdateMessagingCanadaOnly: op(
			'organizations.createUpdateMessagingCanadaOnly',
		),
		deleteFallbackInbox: op('organizations.deleteFallbackInbox'),
		deleteMembersByMember: op('organizations.deleteMembersByMember'),
		deleteSegmentsByOrganizationFilterDelete: op(
			'organizations.deleteSegmentsByOrganizationFilterDelete',
		),
		getAnalytics: op('organizations.getAnalytics'),
		getCallSettings: op('organizations.getCallSettings'),
		getCurrent: op('organizations.getCurrent'),
		getMembers: op('organizations.getMembers'),
		getNumber: op('organizations.getNumber'),
		getOrganizationAnalytics: op('organizations.getOrganizationAnalytics'),
		getSettings: op('organizations.getSettings'),
		getSubscription: op('organizations.getSubscription'),
		listCallQueueParticipantsByTeam: op(
			'organizations.listCallQueueParticipantsByTeam',
		),
		listCallQueueParticipantsByTeamAcrossTeams: op(
			'organizations.listCallQueueParticipantsByTeamAcrossTeams',
		),
		listMultiorganizationsList: op('organizations.listMultiorganizationsList'),
		patchSettings: op('organizations.patchSettings'),
		searchSegmentsSearch: op('organizations.searchSegmentsSearch'),
		updateDoubleOptIn: op('organizations.updateDoubleOptIn'),
		updateMembersByMember: op('organizations.updateMembersByMember'),
		updateSegmentsByOrganizationFilterUpdate: op(
			'organizations.updateSegmentsByOrganizationFilterUpdate',
		),
	},
	organizationsInvitations: {
		createInvites: op('organizationsInvitations.createInvites'),
		createInvitesByInvitation: op(
			'organizationsInvitations.createInvitesByInvitation',
		),
		createInvitesByInvitationResend: op(
			'organizationsInvitations.createInvitesByInvitationResend',
		),
		deleteInvitesByInvitation: op(
			'organizationsInvitations.deleteInvitesByInvitation',
		),
		getInvites: op('organizationsInvitations.getInvites'),
		getInvitesByInvitation: op(
			'organizationsInvitations.getInvitesByInvitation',
		),
	},
	savedReplies: {
		create: op('savedReplies.create'),
		delete: op('savedReplies.delete'),
		get: op('savedReplies.get'),
		list: op('savedReplies.list'),
		patchByCannedMessageFavorite: op(
			'savedReplies.patchByCannedMessageFavorite',
		),
		searchSearch: op('savedReplies.searchSearch'),
		update: op('savedReplies.update'),
	},
	tags: {
		createContactByContactCreate: op('tags.createContactByContactCreate'),
		createTags: op('tags.createTags'),
		deleteByTag: op('tags.deleteByTag'),
		deleteContactByContactByTag: op('tags.deleteContactByContactByTag'),
		deleteTags: op('tags.deleteTags'),
		getByTag: op('tags.getByTag'),
		getTags: op('tags.getTags'),
		listPaginated: op('tags.listPaginated'),
		searchSearch: op('tags.searchSearch'),
		updateByTag: op('tags.updateByTag'),
		updateContactByContactByTag: op('tags.updateContactByContactByTag'),
	},
	teams: {
		createByTeam: op('teams.createByTeam'),
		createByTeamAssigmentSettings: op('teams.createByTeamAssigmentSettings'),
		createByTeamCallSettingsAudio: op('teams.createByTeamCallSettingsAudio'),
		createByTeamCallSettingsByTitle: op(
			'teams.createByTeamCallSettingsByTitle',
		),
		createByTeamConversationHistorySettings: op(
			'teams.createByTeamConversationHistorySettings',
		),
		createByTeamMakeDefault: op('teams.createByTeamMakeDefault'),
		createByTeamMakeDefaultForByMember: op(
			'teams.createByTeamMakeDefaultForByMember',
		),
		createByTeamMembers: op('teams.createByTeamMembers'),
		createByTeamMute: op('teams.createByTeamMute'),
		createByTeamNumbers: op('teams.createByTeamNumbers'),
		createByTeamRoundRobinUsers: op('teams.createByTeamRoundRobinUsers'),
		createFavorite: op('teams.createFavorite'),
		createGroupsByTeamsGroupAddTeams: op(
			'teams.createGroupsByTeamsGroupAddTeams',
		),
		createGroupsCreate: op('teams.createGroupsCreate'),
		createGroupsMoveTeam: op('teams.createGroupsMoveTeam'),
		createSort: op('teams.createSort'),
		createTeams: op('teams.createTeams'),
		createUnassigned: op('teams.createUnassigned'),
		deleteByTeam: op('teams.deleteByTeam'),
		deleteByTeamMembersByMember: op('teams.deleteByTeamMembersByMember'),
		deleteGroupsByTeamsGroup: op('teams.deleteGroupsByTeamsGroup'),
		deleteGroupsByTeamsGroupRemoveTeamByTeam: op(
			'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam',
		),
		getByTeam: op('teams.getByTeam'),
		getByTeamAssigmentSettings: op('teams.getByTeamAssigmentSettings'),
		getByTeamAssigmentSettingsHubspotFields: op(
			'teams.getByTeamAssigmentSettingsHubspotFields',
		),
		getByTeamCallSettings: op('teams.getByTeamCallSettings'),
		getByTeamDefaultAssignee: op('teams.getByTeamDefaultAssignee'),
		getByTeamMembers: op('teams.getByTeamMembers'),
		getByTeamNumbers: op('teams.getByTeamNumbers'),
		getByTeamQueueByCallSid: op('teams.getByTeamQueueByCallSid'),
		getByTeamRoundRobinUsers: op('teams.getByTeamRoundRobinUsers'),
		getGroupsByTeamsGroup: op('teams.getGroupsByTeamsGroup'),
		getGroupsList: op('teams.getGroupsList'),
		getGroupsPersonal: op('teams.getGroupsPersonal'),
		getPersonal: op('teams.getPersonal'),
		getSort: op('teams.getSort'),
		getSorted: op('teams.getSorted'),
		getTeams: op('teams.getTeams'),
		listAll: op('teams.listAll'),
		searchByTeamMembersSearch: op('teams.searchByTeamMembersSearch'),
		searchSearch: op('teams.searchSearch'),
		updateByTeamCallSettings: op('teams.updateByTeamCallSettings'),
		updateByTeamChangeOwner: op('teams.updateByTeamChangeOwner'),
		updateByTeamColorCoding: op('teams.updateByTeamColorCoding'),
		updateByTeamDefaultAssignee: op('teams.updateByTeamDefaultAssignee'),
		updateByTeamGeoMatch: op('teams.updateByTeamGeoMatch'),
		updateByTeamHubspot: op('teams.updateByTeamHubspot'),
		updateByTeamRoundRobin: op('teams.updateByTeamRoundRobin'),
		updateGroupsByTeamsGroup: op('teams.updateGroupsByTeamsGroup'),
		updateUpdateEmailsToSms: op('teams.updateUpdateEmailsToSms'),
	},
	triggers: {
		createTest: op('triggers.createTest'),
		createTriggers: op('triggers.createTriggers'),
		deleteByTrigger: op('triggers.deleteByTrigger'),
		deleteTriggers: op('triggers.deleteTriggers'),
		getByTrigger: op('triggers.getByTrigger'),
		getContactsByTrigger: op('triggers.getContactsByTrigger'),
		getContactsByTriggerExport: op('triggers.getContactsByTriggerExport'),
		listTriggers: op('triggers.listTriggers'),
		searchSearch: op('triggers.searchSearch'),
		updateByTrigger: op('triggers.updateByTrigger'),
		updateToggleByTrigger: op('triggers.updateToggleByTrigger'),
	},
	users: {
		createAssignInboxRequest: op('users.createAssignInboxRequest'),
		createAwayStatus: op('users.createAwayStatus'),
		createFeedback: op('users.createFeedback'),
		createMessageSignature: op('users.createMessageSignature'),
		createProfile: op('users.createProfile'),
		createToggleRecordAutomatically: op(
			'users.createToggleRecordAutomatically',
		),
		createUiSettingsSync: op('users.createUiSettingsSync'),
		getAccessRequests: op('users.getAccessRequests'),
		getAssignInboxRequest: op('users.getAssignInboxRequest'),
		getBusinessHours: op('users.getBusinessHours'),
		getByUser: op('users.getByUser'),
		getConfig: op('users.getConfig'),
		getIntegration: op('users.getIntegration'),
		getMe: op('users.getMe'),
		getMessageSignature: op('users.getMessageSignature'),
		getPermissions: op('users.getPermissions'),
		getProfile: op('users.getProfile'),
		getSettings: op('users.getSettings'),
		getUiSettingsByType: op('users.getUiSettingsByType'),
		getUser: op('users.getUser'),
		getUsers: op('users.getUsers'),
		listRoles: op('users.listRoles'),
		listUiSettings: op('users.listUiSettings'),
		patchSettings: op('users.patchSettings'),
		patchSettingsMultiple: op('users.patchSettingsMultiple'),
		searchSearch: op('users.searchSearch'),
		updateTeam: op('users.updateTeam'),
	},
	voice: {
		createIvrGreetingByTeam: op('voice.createIvrGreetingByTeam'),
		createIvrSettingsByTeam: op('voice.createIvrSettingsByTeam'),
		createVoicemailDropsUpload: op('voice.createVoicemailDropsUpload'),
		createVoicemailGreetingUploadByTeam: op(
			'voice.createVoicemailGreetingUploadByTeam',
		),
		createVoicemailSettingsByTeam: op('voice.createVoicemailSettingsByTeam'),
		deleteIvrGreetingByGreeting: op('voice.deleteIvrGreetingByGreeting'),
		deleteVoicemailDropsDeleteByVoicemailDrop: op(
			'voice.deleteVoicemailDropsDeleteByVoicemailDrop',
		),
		deleteVoicemailGreetingDeleteByGreeting: op(
			'voice.deleteVoicemailGreetingDeleteByGreeting',
		),
		getIvrGreetingSynthesize: op('voice.getIvrGreetingSynthesize'),
		getVoicemailGreetingSynthesize: op('voice.getVoicemailGreetingSynthesize'),
		listVoicemailDrops: op('voice.listVoicemailDrops'),
		updateIvrGreetingByGreeting: op('voice.updateIvrGreetingByGreeting'),
		updateVoicemailDropsUpdateByVoicemailDrop: op(
			'voice.updateVoicemailDropsUpdateByVoicemailDrop',
		),
		updateVoicemailGreetingUpdateByGreeting: op(
			'voice.updateVoicemailGreetingUpdateByGreeting',
		),
	},
	websiteChat: {
		createChats: op('websiteChat.createChats'),
		createStatus: op('websiteChat.createStatus'),
		getChats: op('websiteChat.getChats'),
	},
} as const;

export const salesmsgEndpointSchemas = {
	'analytics.getAnalyticsCalling': salesmsgSchemaEntry(
		'analytics.getAnalyticsCalling',
	),
	'analytics.queryAnalyticsCreditsUsageDetails': salesmsgSchemaEntry(
		'analytics.queryAnalyticsCreditsUsageDetails',
	),
	'attachments.createByAttachment': salesmsgSchemaEntry(
		'attachments.createByAttachment',
	),
	'attachments.createConvert': salesmsgSchemaEntry('attachments.createConvert'),
	'attachments.createDownload': salesmsgSchemaEntry(
		'attachments.createDownload',
	),
	'attachments.createDownloadLink': salesmsgSchemaEntry(
		'attachments.createDownloadLink',
	),
	'attachments.createUpload': salesmsgSchemaEntry('attachments.createUpload'),
	'attachments.deleteAttachments': salesmsgSchemaEntry(
		'attachments.deleteAttachments',
	),
	'attachments.getPreview': salesmsgSchemaEntry('attachments.getPreview'),
	'attachments.getRecently': salesmsgSchemaEntry('attachments.getRecently'),
	'attachments.getUploadInfo': salesmsgSchemaEntry('attachments.getUploadInfo'),
	'attachments.listList': salesmsgSchemaEntry('attachments.listList'),
	'attachments.searchSearch': salesmsgSchemaEntry('attachments.searchSearch'),
	'billing.getAutoRecharge': salesmsgSchemaEntry('billing.getAutoRecharge'),
	'broadcasts.createBroadcasts': salesmsgSchemaEntry(
		'broadcasts.createBroadcasts',
	),
	'broadcasts.createFields': salesmsgSchemaEntry('broadcasts.createFields'),
	'broadcasts.createTest': salesmsgSchemaEntry('broadcasts.createTest'),
	'broadcasts.deleteById': salesmsgSchemaEntry('broadcasts.deleteById'),
	'broadcasts.getById': salesmsgSchemaEntry('broadcasts.getById'),
	'broadcasts.getContactsByBroadcast': salesmsgSchemaEntry(
		'broadcasts.getContactsByBroadcast',
	),
	'broadcasts.getContactsByBroadcastExport': salesmsgSchemaEntry(
		'broadcasts.getContactsByBroadcastExport',
	),
	'broadcasts.getFailedByBroadcastId': salesmsgSchemaEntry(
		'broadcasts.getFailedByBroadcastId',
	),
	'broadcasts.getSchedule': salesmsgSchemaEntry('broadcasts.getSchedule'),
	'broadcasts.listBroadcasts': salesmsgSchemaEntry('broadcasts.listBroadcasts'),
	'broadcasts.queryAll': salesmsgSchemaEntry('broadcasts.queryAll'),
	'broadcasts.queryCountEstimatedCredits': salesmsgSchemaEntry(
		'broadcasts.queryCountEstimatedCredits',
	),
	'broadcasts.updateByBroadcastByStatus': salesmsgSchemaEntry(
		'broadcasts.updateByBroadcastByStatus',
	),
	'broadcasts.updateByBroadcastId': salesmsgSchemaEntry(
		'broadcasts.updateByBroadcastId',
	),
	'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete':
		salesmsgSchemaEntry(
			'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete',
		),
	'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture':
		salesmsgSchemaEntry(
			'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture',
		),
	'broadcastsRecurring.updateRecurringByTemplateBroadcastActive':
		salesmsgSchemaEntry(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastActive',
		),
	'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish':
		salesmsgSchemaEntry(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish',
		),
	'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive':
		salesmsgSchemaEntry(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive',
		),
	'broadcastsRecurring.updateRecurringByTemplateBroadcastRename':
		salesmsgSchemaEntry(
			'broadcastsRecurring.updateRecurringByTemplateBroadcastRename',
		),
	'callHistory.getCallHistory': salesmsgSchemaEntry(
		'callHistory.getCallHistory',
	),
	'callHistory.getStatistics': salesmsgSchemaEntry('callHistory.getStatistics'),
	'contactImport.createImportFinishByContactImport': salesmsgSchemaEntry(
		'contactImport.createImportFinishByContactImport',
	),
	'contactImport.createImportList': salesmsgSchemaEntry(
		'contactImport.createImportList',
	),
	'contactImport.createImportRequestReviewByContactImport': salesmsgSchemaEntry(
		'contactImport.createImportRequestReviewByContactImport',
	),
	'contactImport.createImportStartByContactImport': salesmsgSchemaEntry(
		'contactImport.createImportStartByContactImport',
	),
	'contactImport.createImportUpload': salesmsgSchemaEntry(
		'contactImport.createImportUpload',
	),
	'contactImport.deleteImportByContactImport': salesmsgSchemaEntry(
		'contactImport.deleteImportByContactImport',
	),
	'contactImport.getImportProgressByContactImport': salesmsgSchemaEntry(
		'contactImport.getImportProgressByContactImport',
	),
	'contactImport.getImportStatus': salesmsgSchemaEntry(
		'contactImport.getImportStatus',
	),
	'contactImport.listImport': salesmsgSchemaEntry('contactImport.listImport'),
	'contacts.create': salesmsgSchemaEntry('contacts.create'),
	'contacts.createBlockByContact': salesmsgSchemaEntry(
		'contacts.createBlockByContact',
	),
	'contacts.createByContactLink': salesmsgSchemaEntry(
		'contacts.createByContactLink',
	),
	'contacts.createByContactTags': salesmsgSchemaEntry(
		'contacts.createByContactTags',
	),
	'contacts.createFields': salesmsgSchemaEntry('contacts.createFields'),
	'contacts.createMergeDuplicateResolve': salesmsgSchemaEntry(
		'contacts.createMergeDuplicateResolve',
	),
	'contacts.createNoteByContactCreate': salesmsgSchemaEntry(
		'contacts.createNoteByContactCreate',
	),
	'contacts.createOptInRequestByConversation': salesmsgSchemaEntry(
		'contacts.createOptInRequestByConversation',
	),
	'contacts.createTags': salesmsgSchemaEntry('contacts.createTags'),
	'contacts.createUnblockByContact': salesmsgSchemaEntry(
		'contacts.createUnblockByContact',
	),
	'contacts.delete': salesmsgSchemaEntry('contacts.delete'),
	'contacts.deleteContacts': salesmsgSchemaEntry('contacts.deleteContacts'),
	'contacts.deleteNoteByNote': salesmsgSchemaEntry('contacts.deleteNoteByNote'),
	'contacts.deleteTagsRemove': salesmsgSchemaEntry('contacts.deleteTagsRemove'),
	'contacts.filter': salesmsgSchemaEntry('contacts.filter'),
	'contacts.get': salesmsgSchemaEntry('contacts.get'),
	'contacts.getByContactConversationHistoryMessages': salesmsgSchemaEntry(
		'contacts.getByContactConversationHistoryMessages',
	),
	'contacts.getByContactConversations': salesmsgSchemaEntry(
		'contacts.getByContactConversations',
	),
	'contacts.getCustomFieldsByContact': salesmsgSchemaEntry(
		'contacts.getCustomFieldsByContact',
	),
	'contacts.getExport': salesmsgSchemaEntry('contacts.getExport'),
	'contacts.getFilters': salesmsgSchemaEntry('contacts.getFilters'),
	'contacts.getFiltersOptInStatuses': salesmsgSchemaEntry(
		'contacts.getFiltersOptInStatuses',
	),
	'contacts.getFiltersRegions': salesmsgSchemaEntry(
		'contacts.getFiltersRegions',
	),
	'contacts.getFiltersTimeZones': salesmsgSchemaEntry(
		'contacts.getFiltersTimeZones',
	),
	'contacts.getMergeAllCount': salesmsgSchemaEntry('contacts.getMergeAllCount'),
	'contacts.getMergeDuplicatePair': salesmsgSchemaEntry(
		'contacts.getMergeDuplicatePair',
	),
	'contacts.getTagsByTag': salesmsgSchemaEntry('contacts.getTagsByTag'),
	'contacts.list': salesmsgSchemaEntry('contacts.list'),
	'contacts.listMergeDuplicate': salesmsgSchemaEntry(
		'contacts.listMergeDuplicate',
	),
	'contacts.listMergeUnlinked': salesmsgSchemaEntry(
		'contacts.listMergeUnlinked',
	),
	'contacts.patchByContactFields': salesmsgSchemaEntry(
		'contacts.patchByContactFields',
	),
	'contacts.patchNoteByNote': salesmsgSchemaEntry('contacts.patchNoteByNote'),
	'contacts.queryBulkCheck': salesmsgSchemaEntry('contacts.queryBulkCheck'),
	'contacts.queryByIds': salesmsgSchemaEntry('contacts.queryByIds'),
	'contacts.queryFiltersCount': salesmsgSchemaEntry(
		'contacts.queryFiltersCount',
	),
	'contacts.queryFiltersSkippedCount': salesmsgSchemaEntry(
		'contacts.queryFiltersSkippedCount',
	),
	'contacts.queryLookupStatistics': salesmsgSchemaEntry(
		'contacts.queryLookupStatistics',
	),
	'contacts.queryTagCount': salesmsgSchemaEntry('contacts.queryTagCount'),
	'contacts.queryValidateNumber': salesmsgSchemaEntry(
		'contacts.queryValidateNumber',
	),
	'contacts.queryValidation': salesmsgSchemaEntry('contacts.queryValidation'),
	'contacts.searchSearch': salesmsgSchemaEntry('contacts.searchSearch'),
	'contacts.update': salesmsgSchemaEntry('contacts.update'),
	'contacts.updateAttributes': salesmsgSchemaEntry('contacts.updateAttributes'),
	'contacts.updateBulk': salesmsgSchemaEntry('contacts.updateBulk'),
	'contacts.updateByContactCustomFields': salesmsgSchemaEntry(
		'contacts.updateByContactCustomFields',
	),
	'contacts.updateOptInByContact': salesmsgSchemaEntry(
		'contacts.updateOptInByContact',
	),
	'contacts.updateOptOut': salesmsgSchemaEntry('contacts.updateOptOut'),
	'contacts.updateOptOutBulk': salesmsgSchemaEntry('contacts.updateOptOutBulk'),
	'contacts.updateOptOutByContact': salesmsgSchemaEntry(
		'contacts.updateOptOutByContact',
	),
	'conversations.createByConversationReassign': salesmsgSchemaEntry(
		'conversations.createByConversationReassign',
	),
	'conversations.createByConversationSwitch': salesmsgSchemaEntry(
		'conversations.createByConversationSwitch',
	),
	'conversations.createFavorite': salesmsgSchemaEntry(
		'conversations.createFavorite',
	),
	'conversations.deleteBatchClose': salesmsgSchemaEntry(
		'conversations.deleteBatchClose',
	),
	'conversations.get': salesmsgSchemaEntry('conversations.get'),
	'conversations.getByConversationExport': salesmsgSchemaEntry(
		'conversations.getByConversationExport',
	),
	'conversations.getDowngradeStatistic': salesmsgSchemaEntry(
		'conversations.getDowngradeStatistic',
	),
	'conversations.getFindByContacts': salesmsgSchemaEntry(
		'conversations.getFindByContacts',
	),
	'conversations.list': salesmsgSchemaEntry('conversations.list'),
	'conversations.listFiltersList': salesmsgSchemaEntry(
		'conversations.listFiltersList',
	),
	'conversations.listOrdersList': salesmsgSchemaEntry(
		'conversations.listOrdersList',
	),
	'conversations.patchByConversationMessagesMarkRead': salesmsgSchemaEntry(
		'conversations.patchByConversationMessagesMarkRead',
	),
	'conversations.queryTeamsNumber': salesmsgSchemaEntry(
		'conversations.queryTeamsNumber',
	),
	'conversations.searchSearch': salesmsgSchemaEntry(
		'conversations.searchSearch',
	),
	'conversations.start': salesmsgSchemaEntry('conversations.start'),
	'conversations.updateBatchQueueClose': salesmsgSchemaEntry(
		'conversations.updateBatchQueueClose',
	),
	'conversations.updateBatchQueueFavorite': salesmsgSchemaEntry(
		'conversations.updateBatchQueueFavorite',
	),
	'conversations.updateBatchQueueNeedResponse': salesmsgSchemaEntry(
		'conversations.updateBatchQueueNeedResponse',
	),
	'conversations.updateBatchQueueOpen': salesmsgSchemaEntry(
		'conversations.updateBatchQueueOpen',
	),
	'conversations.updateBatchQueueRead': salesmsgSchemaEntry(
		'conversations.updateBatchQueueRead',
	),
	'conversations.updateBatchQueueReassign': salesmsgSchemaEntry(
		'conversations.updateBatchQueueReassign',
	),
	'conversations.updateBatchQueueUnread': salesmsgSchemaEntry(
		'conversations.updateBatchQueueUnread',
	),
	'conversations.updateByConversation': salesmsgSchemaEntry(
		'conversations.updateByConversation',
	),
	'conversations.updateByConversationClose': salesmsgSchemaEntry(
		'conversations.updateByConversationClose',
	),
	'conversations.updateByConversationNeedResponse': salesmsgSchemaEntry(
		'conversations.updateByConversationNeedResponse',
	),
	'conversations.updateByConversationOpen': salesmsgSchemaEntry(
		'conversations.updateByConversationOpen',
	),
	'conversations.updateByConversationRead': salesmsgSchemaEntry(
		'conversations.updateByConversationRead',
	),
	'conversations.updateByConversationUnread': salesmsgSchemaEntry(
		'conversations.updateByConversationUnread',
	),
	'conversions.createConversions': salesmsgSchemaEntry(
		'conversions.createConversions',
	),
	'conversions.listConversions': salesmsgSchemaEntry(
		'conversions.listConversions',
	),
	'customFields.createField': salesmsgSchemaEntry('customFields.createField'),
	'customFields.deleteFieldByCustomField': salesmsgSchemaEntry(
		'customFields.deleteFieldByCustomField',
	),
	'customFields.getByCustomField': salesmsgSchemaEntry(
		'customFields.getByCustomField',
	),
	'customFields.getFields': salesmsgSchemaEntry('customFields.getFields'),
	'customFields.getTypes': salesmsgSchemaEntry('customFields.getTypes'),
	'customFields.updateFieldByCustomField': salesmsgSchemaEntry(
		'customFields.updateFieldByCustomField',
	),
	'followUp.createFollowup': salesmsgSchemaEntry('followUp.createFollowup'),
	'groups.createCreateIntegrationGroup': salesmsgSchemaEntry(
		'groups.createCreateIntegrationGroup',
	),
	'groups.createGroups': salesmsgSchemaEntry('groups.createGroups'),
	'groups.deleteByGroupId': salesmsgSchemaEntry('groups.deleteByGroupId'),
	'groups.deleteClientMappingByOrganization': salesmsgSchemaEntry(
		'groups.deleteClientMappingByOrganization',
	),
	'groups.getImportIntegrationTeams': salesmsgSchemaEntry(
		'groups.getImportIntegrationTeams',
	),
	'groups.getIntegrationTeams': salesmsgSchemaEntry(
		'groups.getIntegrationTeams',
	),
	'groups.getRefreshIntegrationTeamContactsByGroup': salesmsgSchemaEntry(
		'groups.getRefreshIntegrationTeamContactsByGroup',
	),
	'groups.listGroups': salesmsgSchemaEntry('groups.listGroups'),
	'groups.updateMapClientByOrganization': salesmsgSchemaEntry(
		'groups.updateMapClientByOrganization',
	),
	'groups.updateUpdate': salesmsgSchemaEntry('groups.updateUpdate'),
	'keywords.createKeywords': salesmsgSchemaEntry('keywords.createKeywords'),
	'keywords.deleteByKeyword': salesmsgSchemaEntry('keywords.deleteByKeyword'),
	'keywords.deleteKeywords': salesmsgSchemaEntry('keywords.deleteKeywords'),
	'keywords.getByKeyword': salesmsgSchemaEntry('keywords.getByKeyword'),
	'keywords.getByKeywordContacts': salesmsgSchemaEntry(
		'keywords.getByKeywordContacts',
	),
	'keywords.getByKeywordStats': salesmsgSchemaEntry(
		'keywords.getByKeywordStats',
	),
	'keywords.getMandated': salesmsgSchemaEntry('keywords.getMandated'),
	'keywords.searchKeywords': salesmsgSchemaEntry('keywords.searchKeywords'),
	'keywords.updateByKeyword': salesmsgSchemaEntry('keywords.updateByKeyword'),
	'keywords.updateSubscribeToggleByKeywordByContact': salesmsgSchemaEntry(
		'keywords.updateSubscribeToggleByKeywordByContact',
	),
	'keywords.updateToggleByKeyword': salesmsgSchemaEntry(
		'keywords.updateToggleByKeyword',
	),
	'messages.createByMessageMediaRetry': salesmsgSchemaEntry(
		'messages.createByMessageMediaRetry',
	),
	'messages.createByMessageMentionsByTaggingUserActivate': salesmsgSchemaEntry(
		'messages.createByMessageMentionsByTaggingUserActivate',
	),
	'messages.createByMessageMentionsByTaggingUserCancel': salesmsgSchemaEntry(
		'messages.createByMessageMentionsByTaggingUserCancel',
	),
	'messages.createByMessageMentionsByTaggingUserGotIt': salesmsgSchemaEntry(
		'messages.createByMessageMentionsByTaggingUserGotIt',
	),
	'messages.createByMessageRetry': salesmsgSchemaEntry(
		'messages.createByMessageRetry',
	),
	'messages.createByMessageTranscriptManual': salesmsgSchemaEntry(
		'messages.createByMessageTranscriptManual',
	),
	'messages.createByMessageTranscriptRetry': salesmsgSchemaEntry(
		'messages.createByMessageTranscriptRetry',
	),
	'messages.createCheck': salesmsgSchemaEntry('messages.createCheck'),
	'messages.createFilesUpload': salesmsgSchemaEntry(
		'messages.createFilesUpload',
	),
	'messages.createForward': salesmsgSchemaEntry('messages.createForward'),
	'messages.createMessages': salesmsgSchemaEntry('messages.createMessages'),
	'messages.createMessagesByConversation': salesmsgSchemaEntry(
		'messages.createMessagesByConversation',
	),
	'messages.createShortUrls': salesmsgSchemaEntry('messages.createShortUrls'),
	'messages.deleteByMessage': salesmsgSchemaEntry('messages.deleteByMessage'),
	'messages.deleteDraft': salesmsgSchemaEntry('messages.deleteDraft'),
	'messages.getByConversationScheduledCount': salesmsgSchemaEntry(
		'messages.getByConversationScheduledCount',
	),
	'messages.getByMessageMediaDownload': salesmsgSchemaEntry(
		'messages.getByMessageMediaDownload',
	),
	'messages.getByMessageTranscript': salesmsgSchemaEntry(
		'messages.getByMessageTranscript',
	),
	'messages.getContacts': salesmsgSchemaEntry('messages.getContacts'),
	'messages.getContactsByContactTeamsByTeam': salesmsgSchemaEntry(
		'messages.getContactsByContactTeamsByTeam',
	),
	'messages.getConversation': salesmsgSchemaEntry('messages.getConversation'),
	'messages.getDraftByConversationId': salesmsgSchemaEntry(
		'messages.getDraftByConversationId',
	),
	'messages.getLastOutbound': salesmsgSchemaEntry('messages.getLastOutbound'),
	'messages.getScheduled': salesmsgSchemaEntry('messages.getScheduled'),
	'messages.listByConversation': salesmsgSchemaEntry(
		'messages.listByConversation',
	),
	'messages.listDraft': salesmsgSchemaEntry('messages.listDraft'),
	'messages.sendByConversation': salesmsgSchemaEntry(
		'messages.sendByConversation',
	),
	'messages.sendByNumber': salesmsgSchemaEntry('messages.sendByNumber'),
	'messages.updateByMessage': salesmsgSchemaEntry('messages.updateByMessage'),
	'numbers.createAssignInboxByTeam': salesmsgSchemaEntry(
		'numbers.createAssignInboxByTeam',
	),
	'numbers.createByNumberAssignInboxByTeam': salesmsgSchemaEntry(
		'numbers.createByNumberAssignInboxByTeam',
	),
	'numbers.createByNumberCallForwarding': salesmsgSchemaEntry(
		'numbers.createByNumberCallForwarding',
	),
	'numbers.createByNumberUnassignFromInbox': salesmsgSchemaEntry(
		'numbers.createByNumberUnassignFromInbox',
	),
	'numbers.createNumbers': salesmsgSchemaEntry('numbers.createNumbers'),
	'numbers.createPft': salesmsgSchemaEntry('numbers.createPft'),
	'numbers.createUnassignedCreate': salesmsgSchemaEntry(
		'numbers.createUnassignedCreate',
	),
	'numbers.deleteByNumberRelease': salesmsgSchemaEntry(
		'numbers.deleteByNumberRelease',
	),
	'numbers.getLookup': salesmsgSchemaEntry('numbers.getLookup'),
	'numbers.getShortcodes': salesmsgSchemaEntry('numbers.getShortcodes'),
	'numbers.getVendors': salesmsgSchemaEntry('numbers.getVendors'),
	'numbers.listVendorsIntegration': salesmsgSchemaEntry(
		'numbers.listVendorsIntegration',
	),
	'numbers.querySearch': salesmsgSchemaEntry('numbers.querySearch'),
	'numbers.searchGetFromPool': salesmsgSchemaEntry('numbers.searchGetFromPool'),
	'numbersLandline.createLandlineCreate': salesmsgSchemaEntry(
		'numbersLandline.createLandlineCreate',
	),
	'numbersLandline.createLandlineDocumentCreate': salesmsgSchemaEntry(
		'numbersLandline.createLandlineDocumentCreate',
	),
	'numbersLandline.createLandlineInboxUpdate': salesmsgSchemaEntry(
		'numbersLandline.createLandlineInboxUpdate',
	),
	'numbersLandline.createLandlineTeamCreate': salesmsgSchemaEntry(
		'numbersLandline.createLandlineTeamCreate',
	),
	'numbersLandline.createLandlineVerifyRequest': salesmsgSchemaEntry(
		'numbersLandline.createLandlineVerifyRequest',
	),
	'numbersLandline.deleteLandlineDelete': salesmsgSchemaEntry(
		'numbersLandline.deleteLandlineDelete',
	),
	'numbersLandline.getLandlineFetch': salesmsgSchemaEntry(
		'numbersLandline.getLandlineFetch',
	),
	'offHours.createBusinessHours': salesmsgSchemaEntry(
		'offHours.createBusinessHours',
	),
	'optInDataFiles.queryOptInDataOptInDataFilesValidate': salesmsgSchemaEntry(
		'optInDataFiles.queryOptInDataOptInDataFilesValidate',
	),
	'organizations.createAutoCloseDays': salesmsgSchemaEntry(
		'organizations.createAutoCloseDays',
	),
	'organizations.createAutoCloseSetting': salesmsgSchemaEntry(
		'organizations.createAutoCloseSetting',
	),
	'organizations.createAutoCloseUnsubscribe': salesmsgSchemaEntry(
		'organizations.createAutoCloseUnsubscribe',
	),
	'organizations.createCallSettingsByTitle': salesmsgSchemaEntry(
		'organizations.createCallSettingsByTitle',
	),
	'organizations.createCallStatus': salesmsgSchemaEntry(
		'organizations.createCallStatus',
	),
	'organizations.createConversationHistorySettings': salesmsgSchemaEntry(
		'organizations.createConversationHistorySettings',
	),
	'organizations.createMembersLogout': salesmsgSchemaEntry(
		'organizations.createMembersLogout',
	),
	'organizations.createPhoneCheckerDisable': salesmsgSchemaEntry(
		'organizations.createPhoneCheckerDisable',
	),
	'organizations.createPhoneCheckerEnable': salesmsgSchemaEntry(
		'organizations.createPhoneCheckerEnable',
	),
	'organizations.createProfile': salesmsgSchemaEntry(
		'organizations.createProfile',
	),
	'organizations.createSegmentsCreate': salesmsgSchemaEntry(
		'organizations.createSegmentsCreate',
	),
	'organizations.createSetFallbackInboxByTeam': salesmsgSchemaEntry(
		'organizations.createSetFallbackInboxByTeam',
	),
	'organizations.createUpdateMessagingCanadaOnly': salesmsgSchemaEntry(
		'organizations.createUpdateMessagingCanadaOnly',
	),
	'organizations.deleteFallbackInbox': salesmsgSchemaEntry(
		'organizations.deleteFallbackInbox',
	),
	'organizations.deleteMembersByMember': salesmsgSchemaEntry(
		'organizations.deleteMembersByMember',
	),
	'organizations.deleteSegmentsByOrganizationFilterDelete': salesmsgSchemaEntry(
		'organizations.deleteSegmentsByOrganizationFilterDelete',
	),
	'organizations.getAnalytics': salesmsgSchemaEntry(
		'organizations.getAnalytics',
	),
	'organizations.getCallSettings': salesmsgSchemaEntry(
		'organizations.getCallSettings',
	),
	'organizations.getCurrent': salesmsgSchemaEntry('organizations.getCurrent'),
	'organizations.getMembers': salesmsgSchemaEntry('organizations.getMembers'),
	'organizations.getNumber': salesmsgSchemaEntry('organizations.getNumber'),
	'organizations.getOrganizationAnalytics': salesmsgSchemaEntry(
		'organizations.getOrganizationAnalytics',
	),
	'organizations.getSettings': salesmsgSchemaEntry('organizations.getSettings'),
	'organizations.getSubscription': salesmsgSchemaEntry(
		'organizations.getSubscription',
	),
	'organizations.listCallQueueParticipantsByTeam': salesmsgSchemaEntry(
		'organizations.listCallQueueParticipantsByTeam',
	),
	'organizations.listCallQueueParticipantsByTeamAcrossTeams':
		salesmsgSchemaEntry(
			'organizations.listCallQueueParticipantsByTeamAcrossTeams',
		),
	'organizations.listMultiorganizationsList': salesmsgSchemaEntry(
		'organizations.listMultiorganizationsList',
	),
	'organizations.patchSettings': salesmsgSchemaEntry(
		'organizations.patchSettings',
	),
	'organizations.searchSegmentsSearch': salesmsgSchemaEntry(
		'organizations.searchSegmentsSearch',
	),
	'organizations.updateDoubleOptIn': salesmsgSchemaEntry(
		'organizations.updateDoubleOptIn',
	),
	'organizations.updateMembersByMember': salesmsgSchemaEntry(
		'organizations.updateMembersByMember',
	),
	'organizations.updateSegmentsByOrganizationFilterUpdate': salesmsgSchemaEntry(
		'organizations.updateSegmentsByOrganizationFilterUpdate',
	),
	'organizationsInvitations.createInvites': salesmsgSchemaEntry(
		'organizationsInvitations.createInvites',
	),
	'organizationsInvitations.createInvitesByInvitation': salesmsgSchemaEntry(
		'organizationsInvitations.createInvitesByInvitation',
	),
	'organizationsInvitations.createInvitesByInvitationResend':
		salesmsgSchemaEntry(
			'organizationsInvitations.createInvitesByInvitationResend',
		),
	'organizationsInvitations.deleteInvitesByInvitation': salesmsgSchemaEntry(
		'organizationsInvitations.deleteInvitesByInvitation',
	),
	'organizationsInvitations.getInvites': salesmsgSchemaEntry(
		'organizationsInvitations.getInvites',
	),
	'organizationsInvitations.getInvitesByInvitation': salesmsgSchemaEntry(
		'organizationsInvitations.getInvitesByInvitation',
	),
	'savedReplies.create': salesmsgSchemaEntry('savedReplies.create'),
	'savedReplies.delete': salesmsgSchemaEntry('savedReplies.delete'),
	'savedReplies.get': salesmsgSchemaEntry('savedReplies.get'),
	'savedReplies.list': salesmsgSchemaEntry('savedReplies.list'),
	'savedReplies.patchByCannedMessageFavorite': salesmsgSchemaEntry(
		'savedReplies.patchByCannedMessageFavorite',
	),
	'savedReplies.searchSearch': salesmsgSchemaEntry('savedReplies.searchSearch'),
	'savedReplies.update': salesmsgSchemaEntry('savedReplies.update'),
	'tags.createContactByContactCreate': salesmsgSchemaEntry(
		'tags.createContactByContactCreate',
	),
	'tags.createTags': salesmsgSchemaEntry('tags.createTags'),
	'tags.deleteByTag': salesmsgSchemaEntry('tags.deleteByTag'),
	'tags.deleteContactByContactByTag': salesmsgSchemaEntry(
		'tags.deleteContactByContactByTag',
	),
	'tags.deleteTags': salesmsgSchemaEntry('tags.deleteTags'),
	'tags.getByTag': salesmsgSchemaEntry('tags.getByTag'),
	'tags.getTags': salesmsgSchemaEntry('tags.getTags'),
	'tags.listPaginated': salesmsgSchemaEntry('tags.listPaginated'),
	'tags.searchSearch': salesmsgSchemaEntry('tags.searchSearch'),
	'tags.updateByTag': salesmsgSchemaEntry('tags.updateByTag'),
	'tags.updateContactByContactByTag': salesmsgSchemaEntry(
		'tags.updateContactByContactByTag',
	),
	'teams.createByTeam': salesmsgSchemaEntry('teams.createByTeam'),
	'teams.createByTeamAssigmentSettings': salesmsgSchemaEntry(
		'teams.createByTeamAssigmentSettings',
	),
	'teams.createByTeamCallSettingsAudio': salesmsgSchemaEntry(
		'teams.createByTeamCallSettingsAudio',
	),
	'teams.createByTeamCallSettingsByTitle': salesmsgSchemaEntry(
		'teams.createByTeamCallSettingsByTitle',
	),
	'teams.createByTeamConversationHistorySettings': salesmsgSchemaEntry(
		'teams.createByTeamConversationHistorySettings',
	),
	'teams.createByTeamMakeDefault': salesmsgSchemaEntry(
		'teams.createByTeamMakeDefault',
	),
	'teams.createByTeamMakeDefaultForByMember': salesmsgSchemaEntry(
		'teams.createByTeamMakeDefaultForByMember',
	),
	'teams.createByTeamMembers': salesmsgSchemaEntry('teams.createByTeamMembers'),
	'teams.createByTeamMute': salesmsgSchemaEntry('teams.createByTeamMute'),
	'teams.createByTeamNumbers': salesmsgSchemaEntry('teams.createByTeamNumbers'),
	'teams.createByTeamRoundRobinUsers': salesmsgSchemaEntry(
		'teams.createByTeamRoundRobinUsers',
	),
	'teams.createFavorite': salesmsgSchemaEntry('teams.createFavorite'),
	'teams.createGroupsByTeamsGroupAddTeams': salesmsgSchemaEntry(
		'teams.createGroupsByTeamsGroupAddTeams',
	),
	'teams.createGroupsCreate': salesmsgSchemaEntry('teams.createGroupsCreate'),
	'teams.createGroupsMoveTeam': salesmsgSchemaEntry(
		'teams.createGroupsMoveTeam',
	),
	'teams.createSort': salesmsgSchemaEntry('teams.createSort'),
	'teams.createTeams': salesmsgSchemaEntry('teams.createTeams'),
	'teams.createUnassigned': salesmsgSchemaEntry('teams.createUnassigned'),
	'teams.deleteByTeam': salesmsgSchemaEntry('teams.deleteByTeam'),
	'teams.deleteByTeamMembersByMember': salesmsgSchemaEntry(
		'teams.deleteByTeamMembersByMember',
	),
	'teams.deleteGroupsByTeamsGroup': salesmsgSchemaEntry(
		'teams.deleteGroupsByTeamsGroup',
	),
	'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam': salesmsgSchemaEntry(
		'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam',
	),
	'teams.getByTeam': salesmsgSchemaEntry('teams.getByTeam'),
	'teams.getByTeamAssigmentSettings': salesmsgSchemaEntry(
		'teams.getByTeamAssigmentSettings',
	),
	'teams.getByTeamAssigmentSettingsHubspotFields': salesmsgSchemaEntry(
		'teams.getByTeamAssigmentSettingsHubspotFields',
	),
	'teams.getByTeamCallSettings': salesmsgSchemaEntry(
		'teams.getByTeamCallSettings',
	),
	'teams.getByTeamDefaultAssignee': salesmsgSchemaEntry(
		'teams.getByTeamDefaultAssignee',
	),
	'teams.getByTeamMembers': salesmsgSchemaEntry('teams.getByTeamMembers'),
	'teams.getByTeamNumbers': salesmsgSchemaEntry('teams.getByTeamNumbers'),
	'teams.getByTeamQueueByCallSid': salesmsgSchemaEntry(
		'teams.getByTeamQueueByCallSid',
	),
	'teams.getByTeamRoundRobinUsers': salesmsgSchemaEntry(
		'teams.getByTeamRoundRobinUsers',
	),
	'teams.getGroupsByTeamsGroup': salesmsgSchemaEntry(
		'teams.getGroupsByTeamsGroup',
	),
	'teams.getGroupsList': salesmsgSchemaEntry('teams.getGroupsList'),
	'teams.getGroupsPersonal': salesmsgSchemaEntry('teams.getGroupsPersonal'),
	'teams.getPersonal': salesmsgSchemaEntry('teams.getPersonal'),
	'teams.getSort': salesmsgSchemaEntry('teams.getSort'),
	'teams.getSorted': salesmsgSchemaEntry('teams.getSorted'),
	'teams.getTeams': salesmsgSchemaEntry('teams.getTeams'),
	'teams.listAll': salesmsgSchemaEntry('teams.listAll'),
	'teams.searchByTeamMembersSearch': salesmsgSchemaEntry(
		'teams.searchByTeamMembersSearch',
	),
	'teams.searchSearch': salesmsgSchemaEntry('teams.searchSearch'),
	'teams.updateByTeamCallSettings': salesmsgSchemaEntry(
		'teams.updateByTeamCallSettings',
	),
	'teams.updateByTeamChangeOwner': salesmsgSchemaEntry(
		'teams.updateByTeamChangeOwner',
	),
	'teams.updateByTeamColorCoding': salesmsgSchemaEntry(
		'teams.updateByTeamColorCoding',
	),
	'teams.updateByTeamDefaultAssignee': salesmsgSchemaEntry(
		'teams.updateByTeamDefaultAssignee',
	),
	'teams.updateByTeamGeoMatch': salesmsgSchemaEntry(
		'teams.updateByTeamGeoMatch',
	),
	'teams.updateByTeamHubspot': salesmsgSchemaEntry('teams.updateByTeamHubspot'),
	'teams.updateByTeamRoundRobin': salesmsgSchemaEntry(
		'teams.updateByTeamRoundRobin',
	),
	'teams.updateGroupsByTeamsGroup': salesmsgSchemaEntry(
		'teams.updateGroupsByTeamsGroup',
	),
	'teams.updateUpdateEmailsToSms': salesmsgSchemaEntry(
		'teams.updateUpdateEmailsToSms',
	),
	'triggers.createTest': salesmsgSchemaEntry('triggers.createTest'),
	'triggers.createTriggers': salesmsgSchemaEntry('triggers.createTriggers'),
	'triggers.deleteByTrigger': salesmsgSchemaEntry('triggers.deleteByTrigger'),
	'triggers.deleteTriggers': salesmsgSchemaEntry('triggers.deleteTriggers'),
	'triggers.getByTrigger': salesmsgSchemaEntry('triggers.getByTrigger'),
	'triggers.getContactsByTrigger': salesmsgSchemaEntry(
		'triggers.getContactsByTrigger',
	),
	'triggers.getContactsByTriggerExport': salesmsgSchemaEntry(
		'triggers.getContactsByTriggerExport',
	),
	'triggers.listTriggers': salesmsgSchemaEntry('triggers.listTriggers'),
	'triggers.searchSearch': salesmsgSchemaEntry('triggers.searchSearch'),
	'triggers.updateByTrigger': salesmsgSchemaEntry('triggers.updateByTrigger'),
	'triggers.updateToggleByTrigger': salesmsgSchemaEntry(
		'triggers.updateToggleByTrigger',
	),
	'users.createAssignInboxRequest': salesmsgSchemaEntry(
		'users.createAssignInboxRequest',
	),
	'users.createAwayStatus': salesmsgSchemaEntry('users.createAwayStatus'),
	'users.createFeedback': salesmsgSchemaEntry('users.createFeedback'),
	'users.createMessageSignature': salesmsgSchemaEntry(
		'users.createMessageSignature',
	),
	'users.createProfile': salesmsgSchemaEntry('users.createProfile'),
	'users.createToggleRecordAutomatically': salesmsgSchemaEntry(
		'users.createToggleRecordAutomatically',
	),
	'users.createUiSettingsSync': salesmsgSchemaEntry(
		'users.createUiSettingsSync',
	),
	'users.getAccessRequests': salesmsgSchemaEntry('users.getAccessRequests'),
	'users.getAssignInboxRequest': salesmsgSchemaEntry(
		'users.getAssignInboxRequest',
	),
	'users.getBusinessHours': salesmsgSchemaEntry('users.getBusinessHours'),
	'users.getByUser': salesmsgSchemaEntry('users.getByUser'),
	'users.getConfig': salesmsgSchemaEntry('users.getConfig'),
	'users.getIntegration': salesmsgSchemaEntry('users.getIntegration'),
	'users.getMe': salesmsgSchemaEntry('users.getMe'),
	'users.getMessageSignature': salesmsgSchemaEntry('users.getMessageSignature'),
	'users.getPermissions': salesmsgSchemaEntry('users.getPermissions'),
	'users.getProfile': salesmsgSchemaEntry('users.getProfile'),
	'users.getSettings': salesmsgSchemaEntry('users.getSettings'),
	'users.getUiSettingsByType': salesmsgSchemaEntry('users.getUiSettingsByType'),
	'users.getUser': salesmsgSchemaEntry('users.getUser'),
	'users.getUsers': salesmsgSchemaEntry('users.getUsers'),
	'users.listRoles': salesmsgSchemaEntry('users.listRoles'),
	'users.listUiSettings': salesmsgSchemaEntry('users.listUiSettings'),
	'users.patchSettings': salesmsgSchemaEntry('users.patchSettings'),
	'users.patchSettingsMultiple': salesmsgSchemaEntry(
		'users.patchSettingsMultiple',
	),
	'users.searchSearch': salesmsgSchemaEntry('users.searchSearch'),
	'users.updateTeam': salesmsgSchemaEntry('users.updateTeam'),
	'voice.createIvrGreetingByTeam': salesmsgSchemaEntry(
		'voice.createIvrGreetingByTeam',
	),
	'voice.createIvrSettingsByTeam': salesmsgSchemaEntry(
		'voice.createIvrSettingsByTeam',
	),
	'voice.createVoicemailDropsUpload': salesmsgSchemaEntry(
		'voice.createVoicemailDropsUpload',
	),
	'voice.createVoicemailGreetingUploadByTeam': salesmsgSchemaEntry(
		'voice.createVoicemailGreetingUploadByTeam',
	),
	'voice.createVoicemailSettingsByTeam': salesmsgSchemaEntry(
		'voice.createVoicemailSettingsByTeam',
	),
	'voice.deleteIvrGreetingByGreeting': salesmsgSchemaEntry(
		'voice.deleteIvrGreetingByGreeting',
	),
	'voice.deleteVoicemailDropsDeleteByVoicemailDrop': salesmsgSchemaEntry(
		'voice.deleteVoicemailDropsDeleteByVoicemailDrop',
	),
	'voice.deleteVoicemailGreetingDeleteByGreeting': salesmsgSchemaEntry(
		'voice.deleteVoicemailGreetingDeleteByGreeting',
	),
	'voice.getIvrGreetingSynthesize': salesmsgSchemaEntry(
		'voice.getIvrGreetingSynthesize',
	),
	'voice.getVoicemailGreetingSynthesize': salesmsgSchemaEntry(
		'voice.getVoicemailGreetingSynthesize',
	),
	'voice.listVoicemailDrops': salesmsgSchemaEntry('voice.listVoicemailDrops'),
	'voice.updateIvrGreetingByGreeting': salesmsgSchemaEntry(
		'voice.updateIvrGreetingByGreeting',
	),
	'voice.updateVoicemailDropsUpdateByVoicemailDrop': salesmsgSchemaEntry(
		'voice.updateVoicemailDropsUpdateByVoicemailDrop',
	),
	'voice.updateVoicemailGreetingUpdateByGreeting': salesmsgSchemaEntry(
		'voice.updateVoicemailGreetingUpdateByGreeting',
	),
	'websiteChat.createChats': salesmsgSchemaEntry('websiteChat.createChats'),
	'websiteChat.createStatus': salesmsgSchemaEntry('websiteChat.createStatus'),
	'websiteChat.getChats': salesmsgSchemaEntry('websiteChat.getChats'),
} satisfies RequiredPluginEndpointSchemas<typeof salesmsgEndpointsNested>;

export const salesmsgEndpointMeta = {
	'analytics.getAnalyticsCalling': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['analytics:read'] Retrieve statistics and charts for inbound and outbound calls within the specified time range.",
	},
	'analytics.queryAnalyticsCreditsUsageDetails': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['analytics:read'].",
	},
	'attachments.createByAttachment': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['attachments:write'] Update an attachment.",
	},
	'attachments.createConvert': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['attachments:write'] Convert attachment file.",
	},
	'attachments.createDownload': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['attachments:write'] Download selected attachments.",
	},
	'attachments.createDownloadLink': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['attachments:write'] Download selected attachments by link.",
	},
	'attachments.createUpload': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['attachments:write'] Upload attachment.",
	},
	'attachments.deleteAttachments': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['attachments:write'] Delete selected attachments.",
	},
	'attachments.getPreview': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['attachments:read'] Get preview file.",
	},
	'attachments.getRecently': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['attachments:read'] Get Recently attachments.",
	},
	'attachments.getUploadInfo': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['attachments:read'] Get attachments size-limits.",
	},
	'attachments.listList': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['attachments:read'] Get all attachments with pagination and filtering options.",
	},
	'attachments.searchSearch': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['attachments:read'] Search attachments.",
	},
	'billing.getAutoRecharge': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['billing:read'] Get auto recharge configuration for the authenticated user.",
	},
	'broadcasts.createBroadcasts': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['broadcasts:write'] Create broadcast.",
	},
	'broadcasts.createFields': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts:write'] Update broadcast fields settings.",
	},
	'broadcasts.createTest': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['broadcasts:write'] Broadcast test.",
	},
	'broadcasts.deleteById': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['broadcasts:write'] Delete broadcast.",
	},
	'broadcasts.getById': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['broadcasts:read'] Get broadcast.",
	},
	'broadcasts.getContactsByBroadcast': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['broadcasts:read'] Get contacts broadcasts.",
	},
	'broadcasts.getContactsByBroadcastExport': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['broadcasts:read'] Export broadcast contacts.",
	},
	'broadcasts.getFailedByBroadcastId': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['broadcasts:read'] Get failed broadcasts.",
	},
	'broadcasts.getSchedule': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['broadcasts:read'] Get broadcast by start and finish date.",
	},
	'broadcasts.listBroadcasts': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['broadcasts:read'] Get all broadcasts.",
	},
	'broadcasts.queryAll': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['broadcasts:write'] Get all broadcasts.",
	},
	'broadcasts.queryCountEstimatedCredits': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['broadcasts:write'].",
	},
	'broadcasts.updateByBroadcastByStatus': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts:write'] Change status of a broadcast.",
	},
	'broadcasts.updateByBroadcastId': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['broadcasts:write'] Update broadcast.",
	},
	'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts-recurring:write'] Delete recurring template.",
	},
	'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts-recurring:write'] Stop all future recurring broadcasts.",
	},
	'broadcastsRecurring.updateRecurringByTemplateBroadcastActive': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts-recurring:write'] Activate recurring template.",
	},
	'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts-recurring:write'] Finish recurring template.",
	},
	'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts-recurring:write'] Inactivate recurring template.",
	},
	'broadcastsRecurring.updateRecurringByTemplateBroadcastRename': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['broadcasts-recurring:write'] Rename recurring template.",
	},
	'callHistory.getCallHistory': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['call-history:read'] Get call history list.",
	},
	'callHistory.getStatistics': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['call-history:read'] Get call history statistics.",
	},
	'contactImport.createImportFinishByContactImport': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contact-imports:write'] Finish a contact import process.",
	},
	'contactImport.createImportList': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contact-imports:write'] Update contacts imports.",
	},
	'contactImport.createImportRequestReviewByContactImport': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contact-imports:write'] Request review for a contact import.",
	},
	'contactImport.createImportStartByContactImport': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contact-imports:write'] Start a contact import process.",
	},
	'contactImport.createImportUpload': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contact-imports:write'] Upload file with contacts. See example and file format here: https://help.salesmessage.com/en/articles/3192286-import-your-contacts.",
	},
	'contactImport.deleteImportByContactImport': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contact-imports:write'] Delete contacts import.",
	},
	'contactImport.getImportProgressByContactImport': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contact-imports:read'] Get contact contacts import progress.",
	},
	'contactImport.getImportStatus': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contact-imports:read'] Get contacts import status.",
	},
	'contactImport.listImport': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contact-imports:read'] Get list of contact imports.",
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['contacts:write'] This endpoint is used to create a new contact. The new contact will be assigned a unique id which can be used to look it up later. Additionally, you can configure integration with a 3rd party application to perform a one-time sync of new contacts from an external system into yours. For instance, you can easily integrate with HubSpot, ActiveCampaign, Pipedrive, etc.",
	},
	'contacts.createBlockByContact': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] The request blocks an existing contact with a given id from the contact list.",
	},
	'contacts.createByContactLink': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['contacts:write', 'integrations:write'].",
	},
	'contacts.createByContactTags': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['contacts:write'] This API request attaches a tag or multiple tags provided by tag ids to contacts with given ids.",
	},
	'contacts.createFields': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] Set the list of contact fields to display on Contacts page for current user.",
	},
	'contacts.createMergeDuplicateResolve': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.createNoteByContactCreate': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['contacts:write'] This request enables you to create a string containing a note for a contact indicated by the contact id. The note will be attached to the corresponding section.",
	},
	'contacts.createOptInRequestByConversation': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] This endpoint enables an opt-in request feature within your application in the settings. As soon as the feature becomes enabled by the user, this will require every contact to confirm their phone number in order to start a conversation with the user. This endpoint will make it possibe to make a similar request from the conversation window through the `Send confirmation` button.",
	},
	'contacts.createTags': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['contacts:write'] Add tags to contact.",
	},
	'contacts.createUnblockByContact': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] The request allows for unblocking a contact by the blocked contact id and adds it back to the contact list.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] This endpoint deletes one or more existing contacts from a user’s contact block. If a contact with the same id interacts with the current user again, the contact will be added back into the user’s interface.",
	},
	'contacts.deleteContacts': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['contacts:write'] Delete contacts.",
	},
	'contacts.deleteNoteByNote': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] This request enables you to permanently remove an existing note indicated by the id of the note.",
	},
	'contacts.deleteTagsRemove': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] This endpoint allows for removing tag array in bulk. Tags with the given tag ids get erased from contacts with given ids.",
	},
	'contacts.filter': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] The Get contact by id endpoint returns all the information and all fields for a contact by its id for a given account. Additionally, the endpoint can be used to get the id of a contact.",
	},
	'contacts.getByContactConversationHistoryMessages': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:read'].",
	},
	'contacts.getByContactConversations': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] Get conversation by contact.",
	},
	'contacts.getCustomFieldsByContact': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] This request fetches properties of all the fields of a particular contact matching the required id, including custom fields. The endpoint offers the mechanism of creating and adding any custom field, such as city, to the system. Each contact has four fields by defaut: First name Last name Email Phone number.",
	},
	'contacts.getExport': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] Exports the account's contacts to a CSV file. Under 1000 contacts the file is built right away and url holds the download link. From 1000 contacts the export is queued: url is null and queued is true. In both cases the link is also emailed to the user.",
	},
	'contacts.getFilters': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] This request returnes a list of filters that belong to the Contacts section by default and are used there for search.",
	},
	'contacts.getFiltersOptInStatuses': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] Get Opt-In statuses for filter.",
	},
	'contacts.getFiltersRegions': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] This request returnes a list of default states that are used for filtering and search in the Contacts section.",
	},
	'contacts.getFiltersTimeZones': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] This request returnes a list of world time zones that are used for filtering and search in the Contacts section.",
	},
	'contacts.getMergeAllCount': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:read'].",
	},
	'contacts.getMergeDuplicatePair': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:read'].",
	},
	'contacts.getTagsByTag': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] Get paginated contacts which have provided tag.",
	},
	'contacts.list': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.listMergeDuplicate': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:read'].",
	},
	'contacts.listMergeUnlinked': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:read'].",
	},
	'contacts.patchByContactFields': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.patchNoteByNote': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] This request enables you to change the value of an existing note’s property with any text provided. The update is applied to the note with a given note id.",
	},
	'contacts.queryBulkCheck': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.queryByIds': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.queryFiltersCount': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:write'] Fetches the exact count of contacts in a filtered contact package.",
	},
	'contacts.queryFiltersSkippedCount': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:write'] Fetches the exact count of contacts in a filtered contact package.",
	},
	'contacts.queryLookupStatistics': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.queryTagCount': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.queryValidateNumber': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.queryValidation': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['contacts:write'].",
	},
	'contacts.searchSearch': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['contacts:read'] Use this request to retrieve the contacts matching a term to search for provided in the query parameters. In addition, you are allowed to specify the maximum number of messages that you want returned from this call.",
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['contacts:write'] This endpoint is used to update an existing contact within the system. It updates the properties specified in the request. In case you've been updating contact records in an external database, the endpoint will help sync those updates to your system. You can use the update contact endpoint to complete the sync and avoid making manual updates.",
	},
	'contacts.updateAttributes': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] Through this API request, you are able to change the values set within the attributes of the contact. Attributes that can be changed include: photo URL, phone number, country, country calling code, national number, and typeted number.",
	},
	'contacts.updateBulk': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['contacts:write'] Bulk to contact.",
	},
	'contacts.updateByContactCustomFields': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] This request allows for updating properties of each custom field separately by contact id and a particular field’s key. As a result, the endpoint returns a contact’s fields already updated. So as we call all the custom fields again, we will see this custom field updated. *Note.* For Custom field of the date type, the format is `YYYY-MM-DD`.",
	},
	'contacts.updateOptInByContact': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] An opt-in contact means a contact being enabled for reaching out. In case a contact is currently opt-out, i.e. disabled, this request makes this contact available for communication. As a result, the current user becomes allowed to send messages to the contact, which is also reflected with a note on the current user’s side bar.",
	},
	'contacts.updateOptOut': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['contacts:write'] Make contact opt-out.",
	},
	'contacts.updateOptOutBulk': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['contacts:write'] Bulk opt-out to contact.",
	},
	'contacts.updateOptOutByContact': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['contacts:write'] An opt-out contact means a contact being disabled for reaching out. In case a contact is currently opt-in, i.e. enabled, this request makes this contact unavailable for communication. As a result, the current user cannot send messages to the contact from the application, which is also reflected with the following note on the current user’s side bar: `This contact has been opted-out and will not receive messages from local and tall-free numbers.` At the same time, the contact themselves can write to the user.",
	},
	'conversations.createByConversationReassign': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] Allows you to assign a conversation to a specific user who is the right person to provide a response. Blank `User ID` field sets a conversation to `Unassigned`.",
	},
	'conversations.createByConversationSwitch': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversations:write'] Switch conversation.",
	},
	'conversations.createFavorite': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversations:write'].",
	},
	'conversations.deleteBatchClose': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] Close all failed conversations.",
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['conversations:read'] Returns detailed information about a particular existing conversation by a given conversation id. Information box includes: Information about contact Information about owner (conversation creator) The user the conversation is assigned to Latest message details, including content Conversation status Last seen date Conversation creation date Latest message date Team name.",
	},
	'conversations.getByConversationExport': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['conversations:read'].",
	},
	'conversations.getDowngradeStatistic': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['conversations:read'].",
	},
	'conversations.getFindByContacts': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['conversations:read'].",
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['conversations:read'] Retrieves the list of all the conversations of a specific contact id. List can be limited. Returned conversations can be initially ordered: By filter By time of the last event By query Excluding conversation by id Every conversation in the list returns with a specific contact id, owner, and recent message.",
	},
	'conversations.listFiltersList': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['conversations:read'].",
	},
	'conversations.listOrdersList': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['conversations:read'].",
	},
	'conversations.patchByConversationMessagesMarkRead': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversations:write'].",
	},
	'conversations.queryTeamsNumber': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['conversations:write'] Get By Contact Conversation Related Number.",
	},
	'conversations.searchSearch': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['conversations:read'] Returns active conversations filtered by contacts and teams, with pagination.",
	},
	'conversations.start': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] Starts a conversation with a specific contact. When the first message is sent to or received from a contact, a new conversation is created automatically. In case a contact id is given, the endpoint returns a new conversation with them. In case team id is provided, the endpoint returns a new conversation in a shared inbox.",
	},
	'conversations.updateBatchQueueClose': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] Close conversations for the given team/inbox.",
	},
	'conversations.updateBatchQueueFavorite': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] make favorite conversations for the given team/inbox.",
	},
	'conversations.updateBatchQueueNeedResponse': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] Bulk mark/unmark conversations as Needs Response.",
	},
	'conversations.updateBatchQueueOpen': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] make open conversations for the given team/inbox.",
	},
	'conversations.updateBatchQueueRead': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] read conversations for the given team/inbox.",
	},
	'conversations.updateBatchQueueReassign': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversations:write'].",
	},
	'conversations.updateBatchQueueUnread': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] make unread conversations for the given team/inbox.",
	},
	'conversations.updateByConversation': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversations:write'] Update conversation.",
	},
	'conversations.updateByConversationClose': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] This endpoint closes the conversation for all the participants of the current Team. The conversation with all the messages will still be visible within the Closed Conversations tab. The `closed_at` field becomes set with current time. Together, this endpoint allows for reopening the conversation.Thus, it returns the closed conversation including the contact, owner, and recent message.",
	},
	'conversations.updateByConversationNeedResponse': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] This endpoint changes the status of Needs Response in a given conversation.",
	},
	'conversations.updateByConversationOpen': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversations:write'].",
	},
	'conversations.updateByConversationRead': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘conversations:write’] This endpoint changes the status of incoming messages in a given conversation to read by the current user. If you’ve read a message, the endpoint sets the `last_read_at` field with current time and the message becomes grouped with all the other read messages.',
	},
	'conversations.updateByConversationUnread': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['conversations:write'] If you read a message, but want to take some time before addressing it, the message can be marked as unread. This endpoint changes the status of messages in a given conversation to unread by the current user. Marking a message as unread displays the bold dot mark on the conversation in the conversation sidebar. The message becomes grouped with all the other unread messages as the last_read_at field is set as empty.",
	},
	'conversions.createConversions': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['conversions:write'] Create conversion.",
	},
	'conversions.listConversions': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['conversions:read'] Get list conversions.",
	},
	'customFields.createField': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['custom-fields:write'] In addition to the 4 fields available by default (First name, Last name, Phone Number, Email address), this API endpoint allows for creating and adding a new custom field to the ones that already exist. As a result, each user in the system can now narrow down the search among their contacts and individualize messages. To create a new custom field for your contacts, you have two things to select: Field Name which is a recognizable title for your custom property (i.e `Birthday`) and Field Type. The values that are allowed for Field Types include: Text URL Date Number As a result, inside the conversation window, on the user contact card, there’s new data available for view. You can choose whethe to show custom information on the user contact card or not.",
	},
	'customFields.deleteFieldByCustomField': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['custom-fields:write'] Through this API endpoint, any custom field subresource can easily be removed from all the contacts to which it was applied. The request deletes a custom field by id with the corresponding values. Deleting a custom field will also delete all of the values across all contact cards that have been set for that custom field.",
	},
	'customFields.getByCustomField': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['custom-fields:read'] This API request retrieves information for a single specific custom field. Getting one specific custom field will require you to input unique id of the custom field. As a result, you view the name of the field and all its unique properties.",
	},
	'customFields.getFields': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['custom-fields:read'] This API request returns the entire collection of custom fields that are available for use in a user`s account. The response will contain the names and values of all the custom fields. Choose the number of results per page that you wish to view. I addition, the endpoint allows for setting a search filter by field name.",
	},
	'customFields.getTypes': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['custom-fields:read'] Get available custom field types.",
	},
	'customFields.updateFieldByCustomField': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['custom-fields:write'] This API request allows for modifying data for a specific custom field by id specified in path. Properties that you can update are the name of a specific custom field and value type of a specific custom field (text, URL, date, number). Additionally, you can update the feature that shows or does not show specific custom fields in сonversations.",
	},
	'followUp.createFollowup': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['follow-ups:write'] Update foolow up text.",
	},
	'groups.createCreateIntegrationGroup': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['groups:write'] Creates a new integration group and attaches all users of the organization to it.",
	},
	'groups.createGroups': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['groups:write'] Creates a new group with specified details and member associations.",
	},
	'groups.deleteByGroupId': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['groups:write'] Delete a specific group.",
	},
	'groups.deleteClientMappingByOrganization': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['groups:write'] Remove client team mapping.",
	},
	'groups.getImportIntegrationTeams': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['groups:read'] Imports integration teams from HubSpot.",
	},
	'groups.getIntegrationTeams': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['groups:read'] Get groups integrations teams.",
	},
	'groups.getRefreshIntegrationTeamContactsByGroup': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['groups:read'] Refresh integration team contacts.",
	},
	'groups.listGroups': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['groups:read'] Retrieve a list of groups based on query parameters.",
	},
	'groups.updateMapClientByOrganization': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['groups:write'] Map client to teams.",
	},
	'groups.updateUpdate': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['groups:write'] Update details of a specific group.",
	},
	'keywords.createKeywords': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['keywords:write'] Create keyword.",
	},
	'keywords.deleteByKeyword': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['keywords:write'] Delete keyword.",
	},
	'keywords.deleteKeywords': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['keywords:write'] Delete bulk keywords.",
	},
	'keywords.getByKeyword': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['keywords:read'] Get keyword by ID.",
	},
	'keywords.getByKeywordContacts': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['keywords:read'] Get keyword contacts.",
	},
	'keywords.getByKeywordStats': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['keywords:read'] Get keyword stats.",
	},
	'keywords.getMandated': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['keywords:read'] Get mandated keywords.",
	},
	'keywords.searchKeywords': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['keywords:read'] Search keywords.",
	},
	'keywords.updateByKeyword': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['keywords:write'] Update keyword.",
	},
	'keywords.updateSubscribeToggleByKeywordByContact': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['keywords:write'] Delete bulk keywords.",
	},
	'keywords.updateToggleByKeyword': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['keywords:write'] Toggle keyword.",
	},
	'messages.createByMessageMediaRetry': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'] Retry to send media.",
	},
	'messages.createByMessageMentionsByTaggingUserActivate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'] Activate mentioned users.",
	},
	'messages.createByMessageMentionsByTaggingUserCancel': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'] Mentioned user got it.",
	},
	'messages.createByMessageMentionsByTaggingUserGotIt': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['messages:write'] Deactivate mentioned users.",
	},
	'messages.createByMessageRetry': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['messages:write'] Retry to send the message.",
	},
	'messages.createByMessageTranscriptManual': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'].",
	},
	'messages.createByMessageTranscriptRetry': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'].",
	},
	'messages.createCheck': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.createFilesUpload': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘messages:write’] This endpoint allows for uploading files by public API for the contact. The types of messages available for the contacts include texts, images, url links, files, vcards, .pdf and more. Additionally, there’s an ability to include up to five image files, attachments, hyperlinks to book appointments, send gifs, and emojis just like regular texting. Any uploaded file turners into a short hyperlink which leads to the original file to view the attachment.',
	},
	'messages.createForward': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'].",
	},
	'messages.createMessages': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘messages:write’] Using the given endpoint, you can send async SMS message via API by phone number. As a result, instead of team’s id and conversation’s id, it is allowed to indicate the user’s phone number in order to send them a message.',
	},
	'messages.createMessagesByConversation': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['messages:write'] Send async SMS message via API. This API endpoint allows for sending an SMS by conversation that belongs to an authenticated account. Messages are sent on behalf of a user, may include attachments. Actual links included in text messages will be sent as clickable hyperlinks.",
	},
	'messages.createShortUrls': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['messages:write'] Creates a new short link for one URL on the organization's short domain, to put into a message. Every call creates a new link, also for a URL shortened before.",
	},
	'messages.deleteByMessage': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['messages:write'] Delete scheduled message by id.",
	},
	'messages.deleteDraft': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'].",
	},
	'messages.getByConversationScheduledCount': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['messages:read'] Count Scheduled Message By Conversation.",
	},
	'messages.getByMessageMediaDownload': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'] Download message media.",
	},
	'messages.getByMessageTranscript': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.getContacts': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['messages:read'] Returns an array of messages found by Contact ID and Inbox ID. If multiple Contact IDs are provided, this endpoint will search for group conversations with these IDs.",
	},
	'messages.getContactsByContactTeamsByTeam': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.getConversation': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['messages:read'] This API endpoint returns a paginated list of current user conversations including the latest messages. Will return most recent messages first. The request is used to fetch thread message information by `conversation_id`.",
	},
	'messages.getDraftByConversationId': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.getLastOutbound': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.getScheduled': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['messages:read'] Get scheduled message by id.",
	},
	'messages.listByConversation': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.listDraft': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['messages:read'].",
	},
	'messages.sendByConversation': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['messages:write'] Send SMS message via API. This API endpoint allows for sending an SMS by conversation that belongs to an authenticated account. Messages are sent on behalf of a user, may include attachments. Actual links included in text messages will be sent as clickable hyperlinks.",
	},
	'messages.sendByNumber': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘messages:write’] Using the given endpoint, you can send an SMS message via API by phone number. As a result, instead of team’s id and conversation’s id, it is allowed to indicate the user’s phone number in order to send them a message.',
	},
	'messages.updateByMessage': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['messages:write'].",
	},
	'numbers.createAssignInboxByTeam': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['numbers:write'] Assign numbers to the inbox.",
	},
	'numbers.createByNumberAssignInboxByTeam': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['numbers:write'] Assign the number to the inbox.",
	},
	'numbers.createByNumberCallForwarding': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers:write'] Set call forwarding.",
	},
	'numbers.createByNumberUnassignFromInbox': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['numbers:write'] Unassign the number from the inbox.",
	},
	'numbers.createNumbers': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers:write'] Create number.",
	},
	'numbers.createPft': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers:write'] Save PFT number.",
	},
	'numbers.createUnassignedCreate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers:write'] Create unassigned numbers.",
	},
	'numbers.deleteByNumberRelease': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers:write'] Release the number.",
	},
	'numbers.getLookup': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['numbers:read'] Lookup a phone number using the lookup tool.",
	},
	'numbers.getShortcodes': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['numbers:read'] Get shortcodes.",
	},
	'numbers.getVendors': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['numbers:read'] Get numbers vendors.",
	},
	'numbers.listVendorsIntegration': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['numbers:read'] List number vendors.",
	},
	'numbers.querySearch': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['numbers:write'] Search numbers.",
	},
	'numbers.searchGetFromPool': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['numbers:read'] Search for unused numbers in the number pool.",
	},
	'numbersLandline.createLandlineCreate': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['numbers-landline:write'] Create landline number.",
	},
	'numbersLandline.createLandlineDocumentCreate': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['numbers-landline:write'] Create landline document.",
	},
	'numbersLandline.createLandlineInboxUpdate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers-landline:write'] Update inbox.",
	},
	'numbersLandline.createLandlineTeamCreate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers-landline:write'] Create inbox.",
	},
	'numbersLandline.createLandlineVerifyRequest': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['numbers-landline:write'] Request landline verification.",
	},
	'numbersLandline.deleteLandlineDelete': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['numbers-landline:write'] Delete landline.",
	},
	'numbersLandline.getLandlineFetch': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['numbers-landline:read'] Get landline numbers.",
	},
	'offHours.createBusinessHours': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['off-hours:write'] Update business hours.",
	},
	'optInDataFiles.queryOptInDataOptInDataFilesValidate': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['opt-in-data-files:write'] Validate Opt-In Data File.",
	},
	'organizations.createAutoCloseDays': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Updates organization's auto close days.",
	},
	'organizations.createAutoCloseSetting': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Updates organization's auto close setting.",
	},
	'organizations.createAutoCloseUnsubscribe': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Updates organization's auto close unsubscribe setting.",
	},
	'organizations.createCallSettingsByTitle': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['organizations:write'] Save call settings.",
	},
	'organizations.createCallStatus': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Updates organization's calling status.",
	},
	'organizations.createConversationHistorySettings': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Update conversation history settings for the organization.",
	},
	'organizations.createMembersLogout': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Logout organization members.",
	},
	'organizations.createPhoneCheckerDisable': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Disable phone checker.",
	},
	'organizations.createPhoneCheckerEnable': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Enable phone checker.",
	},
	'organizations.createProfile': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Update organization profile.",
	},
	'organizations.createSegmentsCreate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['organizations:write'] Create filter.",
	},
	'organizations.createSetFallbackInboxByTeam': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Update organization's fallback inbox.",
	},
	'organizations.createUpdateMessagingCanadaOnly': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Update messaging Canada-only setting for the organization.",
	},
	'organizations.deleteFallbackInbox': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Delete fallback inbox.",
	},
	'organizations.deleteMembersByMember': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['organizations:write'] Delete the member.",
	},
	'organizations.deleteSegmentsByOrganizationFilterDelete': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['organizations:write'] Delete the filter.",
	},
	'organizations.getAnalytics': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get organization analytics.",
	},
	'organizations.getCallSettings': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['organizations:read'] Get call settings.",
	},
	'organizations.getCurrent': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get Current Organization.",
	},
	'organizations.getMembers': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['organizations:read'] Get members.",
	},
	'organizations.getNumber': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['organizations:read'] Get Number.",
	},
	'organizations.getOrganizationAnalytics': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get organization analytics.",
	},
	'organizations.getSettings': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get organization's settings.",
	},
	'organizations.getSubscription': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['organizations:read'] Get Subscription.",
	},
	'organizations.listCallQueueParticipantsByTeam': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get list of call queue participants.",
	},
	'organizations.listCallQueueParticipantsByTeamAcrossTeams': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get list of call queue participants Lists participants across available teams.",
	},
	'organizations.listMultiorganizationsList': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations:read'] Get list of organizations for a profile.",
	},
	'organizations.patchSettings': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Update organization's settings.",
	},
	'organizations.searchSegmentsSearch': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['organizations:read'] Search segments.",
	},
	'organizations.updateDoubleOptIn': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations:write'] Updates an organization's double opt in setting.",
	},
	'organizations.updateMembersByMember': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['organizations:write'] Update the member.",
	},
	'organizations.updateSegmentsByOrganizationFilterUpdate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['organizations:write'] Update the filter.",
	},
	'organizationsInvitations.createInvites': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations-invitations:write'] Create organization's invite.",
	},
	'organizationsInvitations.createInvitesByInvitation': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations-invitations:write'] Update the invitation.",
	},
	'organizationsInvitations.createInvitesByInvitationResend': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations-invitations:write'] Resend the invitation.",
	},
	'organizationsInvitations.deleteInvitesByInvitation': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['organizations-invitations:write'] Delete the invitation.",
	},
	'organizationsInvitations.getInvites': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations-invitations:read'] Get organization's invites.",
	},
	'organizationsInvitations.getInvitesByInvitation': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['organizations-invitations:read'] Get details of a specific invitation.",
	},
	'savedReplies.create': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['saved-replies:write'] You can use this API endpoint to create a saved reply. The properties that you need to put into your request include: Contact id with which the new saved reply should be mapped The content URL for media for the saved reply if needed. Set public key to either true or false (if the key is set to false, the saved reply is private and only visible to the user who created it. If the key is set to true, the saved reply will be visible to all users across the system) Title string for the saved reply.",
	},
	'savedReplies.delete': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['saved-replies:write'] You can use this API endpoint to delete a saved reply by its id. As a result, through the request, any identified saved reply with its corresponding properties will automatically be removed.",
	},
	'savedReplies.get': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['saved-replies:read'] You can use this API endpoint to get a single saved reply by the saved reply id. As a result of this API request, a saved reply is obtained from the list of all available saved replies.",
	},
	'savedReplies.list': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['saved-replies:read'] You can use this API endpoint to get the list of the available saved replies. The request returnes a JSON array of saved replies. In addition, it is allowed to: Specify the number of saved replies to fetch per page Specify the page number Set the limit of saved replies to be fetched per page (if the limit is not set, the default limit will be considered) Filter by title and text of saved replies.",
	},
	'savedReplies.patchByCannedMessageFavorite': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['saved-replies:write'] You can use this API endpoint to toggle favorite for reply.",
	},
	'savedReplies.searchSearch': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['saved-replies:read'] This API endpoint enables you to search for saved replies matching a query. The search is based on the сontact id. In order to easily find the saved reply you need, it is allowed to specify the number of results per page and filter saved replies by title. The request returns a list of saved replies containing a specific search term.",
	},
	'savedReplies.update': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['saved-replies:write'] Through this API request you are allowed to update a saved reply. The endpoint updates the specified saved reply by setting the values of the properties. Properties that can be modified for saved replies include: Contact id with which the saved reply is mapped Content URLs for media Public key switcher (to choose whether to make the saved reply private or visible to all the users) Any parameters not provided will be left unchanged.",
	},
	'tags.createContactByContactCreate': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['tags:write'] Create tag for contact.",
	},
	'tags.createTags': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['tags:write'] Through this API endpoint, you can create and add a new tag label in the repository to the ones that already exist. As a result, each user in the system can now narrow down the search among their contacts and individualize messages. On creating, up to 15 characters are allowed for each tag label.",
	},
	'tags.deleteByTag': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['tags:write'] This API endpoint deletes a tag of a repository. As a result, through this API endpoint, any identified tag will automatically be removed from all the contacts who had it applied to them. The request deletes a tag by id with the corresponding values.",
	},
	'tags.deleteContactByContactByTag': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['tags:write'] Remove tag from contact.",
	},
	'tags.deleteTags': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['tags:write'] Bulk delete tags.",
	},
	'tags.getByTag': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['tags:read'] Get tag.",
	},
	'tags.getTags': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['tags:read'] This API endpoint returns all tags that are currently used within the system. Tags can be sorted by name, label, etc. Additionally, you are allowed to choose a sorting order and the number of results per page, up to 100.",
	},
	'tags.listPaginated': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['tags:read'] This API endpoint returns all tags that are currently used within the system. Tags can be sorted by name, label, etc. Additionally, you are allowed to choose a sorting order and the number of results per page, up to 100.",
	},
	'tags.searchSearch': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['tags:read'] Search tags.",
	},
	'tags.updateByTag': {
		riskLevel: 'write',
		description:
			"REQUIRED SCOPES ['tags:write'] This API request allows for modifying data for a specific tag by tag id. You can update tag label with any text up to 15 characters. The endpoint updates a tag based on the data properties provided in the request body.",
	},
	'tags.updateContactByContactByTag': {
		riskLevel: 'write',
		description: "REQUIRED SCOPES ['tags:write'] Add tag for contact.",
	},
	'teams.createByTeam': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Update team.",
	},
	'teams.createByTeamAssigmentSettings': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Update assignment settings for a team.",
	},
	'teams.createByTeamCallSettingsAudio': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Create a new call setting audio.",
	},
	'teams.createByTeamCallSettingsByTitle': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Save call settings.",
	},
	'teams.createByTeamConversationHistorySettings': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Update conversation history settings for a team.",
	},
	'teams.createByTeamMakeDefault': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Make default for current user.",
	},
	'teams.createByTeamMakeDefaultForByMember': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Make default for member.",
	},
	'teams.createByTeamMembers': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] This request adds a user object as a team member to a particular team by user id. Additionally, the API is used to define team member roles in the team.",
	},
	'teams.createByTeamMute': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Mute or unmute a team for the authenticated user.",
	},
	'teams.createByTeamNumbers': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Add a new number to a team.",
	},
	'teams.createByTeamRoundRobinUsers': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Update round robin users for a team.",
	},
	'teams.createFavorite': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Mark or unmark an inbox as favorite.",
	},
	'teams.createGroupsByTeamsGroupAddTeams': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Add teams to team group.",
	},
	'teams.createGroupsCreate': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Create team group.",
	},
	'teams.createGroupsMoveTeam': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Move team.",
	},
	'teams.createSort': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Update user's team sort preferences.",
	},
	'teams.createTeams': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Create team.",
	},
	'teams.createUnassigned': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Create team (unassigned).",
	},
	'teams.deleteByTeam': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Delete team.",
	},
	'teams.deleteByTeamMembersByMember': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘teams:write’] This request removes information about a particular team member, specified by a member’s id, from the team, specified by team id. The result is – the user no more can see the team they were a part of.',
	},
	'teams.deleteGroupsByTeamsGroup': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Delete team group.",
	},
	'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Remove team from team group.",
	},
	'teams.getByTeam': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get team.",
	},
	'teams.getByTeamAssigmentSettings': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] Get assignment settings for a team.",
	},
	'teams.getByTeamAssigmentSettingsHubspotFields': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] Get HubSpot contact fields for assignment.",
	},
	'teams.getByTeamCallSettings': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get call settings.",
	},
	'teams.getByTeamDefaultAssignee': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Show default assignee.",
	},
	'teams.getByTeamMembers': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] Returnes a list of all the members within a particular team. This API endpoint also allows for filtering team members before fetching by user's first name or last name.",
	},
	'teams.getByTeamNumbers': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get team numbers.",
	},
	'teams.getByTeamQueueByCallSid': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:read'] Get a call queue participant and initiate a call.",
	},
	'teams.getByTeamRoundRobinUsers': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] Get round robin users and status for a team.",
	},
	'teams.getGroupsByTeamsGroup': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get teams groups.",
	},
	'teams.getGroupsList': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get team groups.",
	},
	'teams.getGroupsPersonal': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get personal team groups.",
	},
	'teams.getPersonal': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get personal teams (inboxes).",
	},
	'teams.getSort': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] Get user's team sort preferences.",
	},
	'teams.getSorted': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get sorted teams (inboxes).",
	},
	'teams.getTeams': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] Allows for obtaining information about teams. The API endpoint returns a list of all the teams with their properties and metadata, such as Team id, Organization, Owner, User names, Team initiation date, and the others. Find them below.",
	},
	'teams.listAll': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Get all teams (inboxes).",
	},
	'teams.searchByTeamMembersSearch': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['teams:read'] This API endpoint allows for searching team members (excluding current user) by First name Last name Their email Their number This request fetches and returns a specific list for members that match the specified query terms.",
	},
	'teams.searchSearch': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['teams:read'] Search teams.",
	},
	'teams.updateByTeamCallSettings': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Toggle call-settings.",
	},
	'teams.updateByTeamChangeOwner': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Change owner.",
	},
	'teams.updateByTeamColorCoding': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Toggle color-coding.",
	},
	'teams.updateByTeamDefaultAssignee': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Update default assignee.",
	},
	'teams.updateByTeamGeoMatch': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Toggle geo-match.",
	},
	'teams.updateByTeamHubspot': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Toggle hubspot.",
	},
	'teams.updateByTeamRoundRobin': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Toggle team round robin.",
	},
	'teams.updateGroupsByTeamsGroup': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['teams:write'] Update team group.",
	},
	'teams.updateUpdateEmailsToSms': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['teams:write'] Update email to SMS settings for multiple teams.",
	},
	'triggers.createTest': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['triggers:write'] Send Test Trigger.",
	},
	'triggers.createTriggers': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['triggers:write'] Create trigger.",
	},
	'triggers.deleteByTrigger': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['triggers:write'] Delete trigger.",
	},
	'triggers.deleteTriggers': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['triggers:write'] Bulk delete triggers.",
	},
	'triggers.getByTrigger': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['triggers:read'] Get trigger.",
	},
	'triggers.getContactsByTrigger': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['triggers:read'] Get trigger contacts.",
	},
	'triggers.getContactsByTriggerExport': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['triggers:read'] Export trigger contacts.",
	},
	'triggers.listTriggers': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['triggers:read'] Get all triggers.",
	},
	'triggers.searchSearch': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['triggers:read'] Search trigger.",
	},
	'triggers.updateByTrigger': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['triggers:write'] Updatetrigger.",
	},
	'triggers.updateToggleByTrigger': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['triggers:write'] Toggle trigger.",
	},
	'users.createAssignInboxRequest': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['users:write'] Update user assign inbox request.",
	},
	'users.createAwayStatus': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['users:write'] Update user's away status.",
	},
	'users.createFeedback': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['users:write'] Submit user feedback.",
	},
	'users.createMessageSignature': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['users:write'] Create or update a message signature.",
	},
	'users.createProfile': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘users:write’] This API endpoint enables you to update the current user’s specific personal information in the system. Each contact (user) has 4 fields which can be updated by default: First name Last name Email Phone number These fields of a user’s profile document with JSON objects are replaced by data that’s included in the request. New keys and their values are added to the profile document.',
	},
	'users.createToggleRecordAutomatically': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['users:write'] Update users toggle record automatically.",
	},
	'users.createUiSettingsSync': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['users:write'] Sync User's UI Settings: Create OR Update.",
	},
	'users.getAccessRequests': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get user access requests.",
	},
	'users.getAssignInboxRequest': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['users:read'] Get users assign inbox request.",
	},
	'users.getBusinessHours': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get business hours.",
	},
	'users.getByUser': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get user by ID.",
	},
	'users.getConfig': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'].",
	},
	'users.getIntegration': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get integration.",
	},
	'users.getMe': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['users:read'] Returns information about the user who is currently authenticated in the system and wants to view the data about their account. In the case of a client-side authenticated OAuth application, this will be the user who authorized the application. After sending the request, the current user can view thier: First name Last name Email Business hour Configs Number, etc.",
	},
	'users.getMessageSignature': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get user's message signature.",
	},
	'users.getPermissions': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get permissions.",
	},
	'users.getProfile': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get profile details.",
	},
	'users.getSettings': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get settings.",
	},
	'users.getUiSettingsByType': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['users:read'] Get user's UI settings for the provided type.",
	},
	'users.getUser': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get current user.",
	},
	'users.getUsers': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['users:read'] Get users.",
	},
	'users.listRoles': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['users:read'] List roles with permissions for the user's organization.",
	},
	'users.listUiSettings': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['users:read'] Get list of user's UI settings.",
	},
	'users.patchSettings': {
		riskLevel: 'destructive',
		description:
			'REQUIRED SCOPES [‘users:write’] Each user in the system has personal feature settings related to choosing a convenient UI for the interaction within a conversation. This API endpoint allows for setting a flag for a specific feature setting, such as send a message by a click of the ‘Send’ button or the ‘Enter’ button on the keyboard. Through this API request, the user can save such personal settings and preferences.',
	},
	'users.patchSettingsMultiple': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['users:write'] Update multiple user settings.",
	},
	'users.searchSearch': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['users:read'] Search members in current organization.",
	},
	'users.updateTeam': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['users:write'] The API endpoint helps to update team id and choose another message inbox which will be used for the conversations by default. This becomes needed in case the user wants to switch between teams (inboxes) that they wish to receive messages and notifications from. If the users skip updating their team, messages will be sent and received within the currently active team.",
	},
	'voice.createIvrGreetingByTeam': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['voice:write'] Create a new IVR greeting for a specific team.",
	},
	'voice.createIvrSettingsByTeam': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['voice:write'] Update or create IVR (Interactive Voice Response) settings for a specific team.",
	},
	'voice.createVoicemailDropsUpload': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['voice:write'] Upload voicemail drop file.",
	},
	'voice.createVoicemailGreetingUploadByTeam': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['voice:write'] Upload a voicemail greeting.",
	},
	'voice.createVoicemailSettingsByTeam': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['voice:write'] Listen to voice recording.",
	},
	'voice.deleteIvrGreetingByGreeting': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['voice:write'] Delete an existing IVR greeting for a specific team.",
	},
	'voice.deleteVoicemailDropsDeleteByVoicemailDrop': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['voice:write'] Delete voicemail drop audiofile.",
	},
	'voice.deleteVoicemailGreetingDeleteByGreeting': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['voice:write'] Delete a voicemail greeting.",
	},
	'voice.getIvrGreetingSynthesize': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['voice:read'] Synthesize a greeting message to speech.",
	},
	'voice.getVoicemailGreetingSynthesize': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['voice:read'] Synthesize a greeting message to speech.",
	},
	'voice.listVoicemailDrops': {
		riskLevel: 'read',
		description:
			"REQUIRED SCOPES ['voice:read'] Get list of voicemail drop audiofiles.",
	},
	'voice.updateIvrGreetingByGreeting': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['voice:write'] Update an existing IVR greeting for a specific team.",
	},
	'voice.updateVoicemailDropsUpdateByVoicemailDrop': {
		riskLevel: 'destructive',
		description: "REQUIRED SCOPES ['voice:write'] Update voicemail drop name.",
	},
	'voice.updateVoicemailGreetingUpdateByGreeting': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['voice:write'] Update voicemail greeting name.",
	},
	'websiteChat.createChats': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['website-chat:write'] Create or update website chat.",
	},
	'websiteChat.createStatus': {
		riskLevel: 'destructive',
		description:
			"REQUIRED SCOPES ['website-chat:write'] Update website chat status.",
	},
	'websiteChat.getChats': {
		riskLevel: 'read',
		description: "REQUIRED SCOPES ['website-chat:read'] Get website chat.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof salesmsgEndpointsNested>;
