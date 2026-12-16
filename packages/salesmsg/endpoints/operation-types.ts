// Generated from Salesmsg's OpenAPI spec (https://app.salesmessage.com/api/docs/salesmessage-public-api-v2.3.json,
// fetched 2026-12-11); salesmsg-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type SalesmsgJsonValue =
	| null
	| boolean
	| number
	| string
	| SalesmsgJsonValue[]
	| { [key: string]: SalesmsgJsonValue | undefined };

export const SALESMSG_OPERATION_IDS = [
	'analytics.getAnalyticsCalling',
	'analytics.queryAnalyticsCreditsUsageDetails',
	'attachments.createByAttachment',
	'attachments.createConvert',
	'attachments.createDownload',
	'attachments.createDownloadLink',
	'attachments.createUpload',
	'attachments.deleteAttachments',
	'attachments.getPreview',
	'attachments.getRecently',
	'attachments.getUploadInfo',
	'attachments.listList',
	'attachments.searchSearch',
	'billing.getAutoRecharge',
	'broadcasts.createBroadcasts',
	'broadcasts.createFields',
	'broadcasts.createTest',
	'broadcasts.deleteById',
	'broadcasts.getById',
	'broadcasts.getContactsByBroadcast',
	'broadcasts.getContactsByBroadcastExport',
	'broadcasts.getFailedByBroadcastId',
	'broadcasts.getSchedule',
	'broadcasts.listBroadcasts',
	'broadcasts.queryAll',
	'broadcasts.queryCountEstimatedCredits',
	'broadcasts.updateByBroadcastByStatus',
	'broadcasts.updateByBroadcastId',
	'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete',
	'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture',
	'broadcastsRecurring.updateRecurringByTemplateBroadcastActive',
	'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish',
	'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive',
	'broadcastsRecurring.updateRecurringByTemplateBroadcastRename',
	'callHistory.getCallHistory',
	'callHistory.getStatistics',
	'contactImport.createImportFinishByContactImport',
	'contactImport.createImportList',
	'contactImport.createImportRequestReviewByContactImport',
	'contactImport.createImportStartByContactImport',
	'contactImport.createImportUpload',
	'contactImport.deleteImportByContactImport',
	'contactImport.getImportProgressByContactImport',
	'contactImport.getImportStatus',
	'contactImport.listImport',
	'contacts.create',
	'contacts.createBlockByContact',
	'contacts.createByContactLink',
	'contacts.createByContactTags',
	'contacts.createFields',
	'contacts.createMergeDuplicateResolve',
	'contacts.createNoteByContactCreate',
	'contacts.createOptInRequestByConversation',
	'contacts.createTags',
	'contacts.createUnblockByContact',
	'contacts.delete',
	'contacts.deleteContacts',
	'contacts.deleteNoteByNote',
	'contacts.deleteTagsRemove',
	'contacts.filter',
	'contacts.get',
	'contacts.getByContactConversationHistoryMessages',
	'contacts.getByContactConversations',
	'contacts.getCustomFieldsByContact',
	'contacts.getExport',
	'contacts.getFilters',
	'contacts.getFiltersOptInStatuses',
	'contacts.getFiltersRegions',
	'contacts.getFiltersTimeZones',
	'contacts.getMergeAllCount',
	'contacts.getMergeDuplicatePair',
	'contacts.getTagsByTag',
	'contacts.list',
	'contacts.listMergeDuplicate',
	'contacts.listMergeUnlinked',
	'contacts.patchByContactFields',
	'contacts.patchNoteByNote',
	'contacts.queryBulkCheck',
	'contacts.queryByIds',
	'contacts.queryFiltersCount',
	'contacts.queryFiltersSkippedCount',
	'contacts.queryLookupStatistics',
	'contacts.queryTagCount',
	'contacts.queryValidateNumber',
	'contacts.queryValidation',
	'contacts.searchSearch',
	'contacts.update',
	'contacts.updateAttributes',
	'contacts.updateBulk',
	'contacts.updateByContactCustomFields',
	'contacts.updateOptInByContact',
	'contacts.updateOptOut',
	'contacts.updateOptOutBulk',
	'contacts.updateOptOutByContact',
	'conversations.createByConversationReassign',
	'conversations.createByConversationSwitch',
	'conversations.createFavorite',
	'conversations.deleteBatchClose',
	'conversations.get',
	'conversations.getByConversationExport',
	'conversations.getDowngradeStatistic',
	'conversations.getFindByContacts',
	'conversations.list',
	'conversations.listFiltersList',
	'conversations.listOrdersList',
	'conversations.patchByConversationMessagesMarkRead',
	'conversations.queryTeamsNumber',
	'conversations.searchSearch',
	'conversations.start',
	'conversations.updateBatchQueueClose',
	'conversations.updateBatchQueueFavorite',
	'conversations.updateBatchQueueNeedResponse',
	'conversations.updateBatchQueueOpen',
	'conversations.updateBatchQueueRead',
	'conversations.updateBatchQueueReassign',
	'conversations.updateBatchQueueUnread',
	'conversations.updateByConversation',
	'conversations.updateByConversationClose',
	'conversations.updateByConversationNeedResponse',
	'conversations.updateByConversationOpen',
	'conversations.updateByConversationRead',
	'conversations.updateByConversationUnread',
	'conversions.createConversions',
	'conversions.listConversions',
	'customFields.createField',
	'customFields.deleteFieldByCustomField',
	'customFields.getByCustomField',
	'customFields.getFields',
	'customFields.getTypes',
	'customFields.updateFieldByCustomField',
	'followUp.createFollowup',
	'groups.createCreateIntegrationGroup',
	'groups.createGroups',
	'groups.deleteByGroupId',
	'groups.deleteClientMappingByOrganization',
	'groups.getImportIntegrationTeams',
	'groups.getIntegrationTeams',
	'groups.getRefreshIntegrationTeamContactsByGroup',
	'groups.listGroups',
	'groups.updateMapClientByOrganization',
	'groups.updateUpdate',
	'keywords.createKeywords',
	'keywords.deleteByKeyword',
	'keywords.deleteKeywords',
	'keywords.getByKeyword',
	'keywords.getByKeywordContacts',
	'keywords.getByKeywordStats',
	'keywords.getMandated',
	'keywords.searchKeywords',
	'keywords.updateByKeyword',
	'keywords.updateSubscribeToggleByKeywordByContact',
	'keywords.updateToggleByKeyword',
	'messages.createByMessageMediaRetry',
	'messages.createByMessageMentionsByTaggingUserActivate',
	'messages.createByMessageMentionsByTaggingUserCancel',
	'messages.createByMessageMentionsByTaggingUserGotIt',
	'messages.createByMessageRetry',
	'messages.createByMessageTranscriptManual',
	'messages.createByMessageTranscriptRetry',
	'messages.createCheck',
	'messages.createFilesUpload',
	'messages.createForward',
	'messages.createMessages',
	'messages.createMessagesByConversation',
	'messages.createShortUrls',
	'messages.deleteByMessage',
	'messages.deleteDraft',
	'messages.getByConversationScheduledCount',
	'messages.getByMessageMediaDownload',
	'messages.getByMessageTranscript',
	'messages.getContacts',
	'messages.getContactsByContactTeamsByTeam',
	'messages.getConversation',
	'messages.getDraftByConversationId',
	'messages.getLastOutbound',
	'messages.getScheduled',
	'messages.listByConversation',
	'messages.listDraft',
	'messages.sendByConversation',
	'messages.sendByNumber',
	'messages.updateByMessage',
	'numbers.createAssignInboxByTeam',
	'numbers.createByNumberAssignInboxByTeam',
	'numbers.createByNumberCallForwarding',
	'numbers.createByNumberUnassignFromInbox',
	'numbers.createNumbers',
	'numbers.createPft',
	'numbers.createUnassignedCreate',
	'numbers.deleteByNumberRelease',
	'numbers.getLookup',
	'numbers.getShortcodes',
	'numbers.getVendors',
	'numbers.listVendorsIntegration',
	'numbers.querySearch',
	'numbers.searchGetFromPool',
	'numbersLandline.createLandlineCreate',
	'numbersLandline.createLandlineDocumentCreate',
	'numbersLandline.createLandlineInboxUpdate',
	'numbersLandline.createLandlineTeamCreate',
	'numbersLandline.createLandlineVerifyRequest',
	'numbersLandline.deleteLandlineDelete',
	'numbersLandline.getLandlineFetch',
	'offHours.createBusinessHours',
	'optInDataFiles.queryOptInDataOptInDataFilesValidate',
	'organizations.createAutoCloseDays',
	'organizations.createAutoCloseSetting',
	'organizations.createAutoCloseUnsubscribe',
	'organizations.createCallSettingsByTitle',
	'organizations.createCallStatus',
	'organizations.createConversationHistorySettings',
	'organizations.createMembersLogout',
	'organizations.createPhoneCheckerDisable',
	'organizations.createPhoneCheckerEnable',
	'organizations.createProfile',
	'organizations.createSegmentsCreate',
	'organizations.createSetFallbackInboxByTeam',
	'organizations.createUpdateMessagingCanadaOnly',
	'organizations.deleteFallbackInbox',
	'organizations.deleteMembersByMember',
	'organizations.deleteSegmentsByOrganizationFilterDelete',
	'organizations.getAnalytics',
	'organizations.getCallSettings',
	'organizations.getCurrent',
	'organizations.getMembers',
	'organizations.getNumber',
	'organizations.getOrganizationAnalytics',
	'organizations.getSettings',
	'organizations.getSubscription',
	'organizations.listCallQueueParticipantsByTeam',
	'organizations.listCallQueueParticipantsByTeamAcrossTeams',
	'organizations.listMultiorganizationsList',
	'organizations.patchSettings',
	'organizations.searchSegmentsSearch',
	'organizations.updateDoubleOptIn',
	'organizations.updateMembersByMember',
	'organizations.updateSegmentsByOrganizationFilterUpdate',
	'organizationsInvitations.createInvites',
	'organizationsInvitations.createInvitesByInvitation',
	'organizationsInvitations.createInvitesByInvitationResend',
	'organizationsInvitations.deleteInvitesByInvitation',
	'organizationsInvitations.getInvites',
	'organizationsInvitations.getInvitesByInvitation',
	'savedReplies.create',
	'savedReplies.delete',
	'savedReplies.get',
	'savedReplies.list',
	'savedReplies.patchByCannedMessageFavorite',
	'savedReplies.searchSearch',
	'savedReplies.update',
	'tags.createContactByContactCreate',
	'tags.createTags',
	'tags.deleteByTag',
	'tags.deleteContactByContactByTag',
	'tags.deleteTags',
	'tags.getByTag',
	'tags.getTags',
	'tags.listPaginated',
	'tags.searchSearch',
	'tags.updateByTag',
	'tags.updateContactByContactByTag',
	'teams.createByTeam',
	'teams.createByTeamAssigmentSettings',
	'teams.createByTeamCallSettingsAudio',
	'teams.createByTeamCallSettingsByTitle',
	'teams.createByTeamConversationHistorySettings',
	'teams.createByTeamMakeDefault',
	'teams.createByTeamMakeDefaultForByMember',
	'teams.createByTeamMembers',
	'teams.createByTeamMute',
	'teams.createByTeamNumbers',
	'teams.createByTeamRoundRobinUsers',
	'teams.createFavorite',
	'teams.createGroupsByTeamsGroupAddTeams',
	'teams.createGroupsCreate',
	'teams.createGroupsMoveTeam',
	'teams.createSort',
	'teams.createTeams',
	'teams.createUnassigned',
	'teams.deleteByTeam',
	'teams.deleteByTeamMembersByMember',
	'teams.deleteGroupsByTeamsGroup',
	'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam',
	'teams.getByTeam',
	'teams.getByTeamAssigmentSettings',
	'teams.getByTeamAssigmentSettingsHubspotFields',
	'teams.getByTeamCallSettings',
	'teams.getByTeamDefaultAssignee',
	'teams.getByTeamMembers',
	'teams.getByTeamNumbers',
	'teams.getByTeamQueueByCallSid',
	'teams.getByTeamRoundRobinUsers',
	'teams.getGroupsByTeamsGroup',
	'teams.getGroupsList',
	'teams.getGroupsPersonal',
	'teams.getPersonal',
	'teams.getSort',
	'teams.getSorted',
	'teams.getTeams',
	'teams.listAll',
	'teams.searchByTeamMembersSearch',
	'teams.searchSearch',
	'teams.updateByTeamCallSettings',
	'teams.updateByTeamChangeOwner',
	'teams.updateByTeamColorCoding',
	'teams.updateByTeamDefaultAssignee',
	'teams.updateByTeamGeoMatch',
	'teams.updateByTeamHubspot',
	'teams.updateByTeamRoundRobin',
	'teams.updateGroupsByTeamsGroup',
	'teams.updateUpdateEmailsToSms',
	'triggers.createTest',
	'triggers.createTriggers',
	'triggers.deleteByTrigger',
	'triggers.deleteTriggers',
	'triggers.getByTrigger',
	'triggers.getContactsByTrigger',
	'triggers.getContactsByTriggerExport',
	'triggers.listTriggers',
	'triggers.searchSearch',
	'triggers.updateByTrigger',
	'triggers.updateToggleByTrigger',
	'users.createAssignInboxRequest',
	'users.createAwayStatus',
	'users.createFeedback',
	'users.createMessageSignature',
	'users.createProfile',
	'users.createToggleRecordAutomatically',
	'users.createUiSettingsSync',
	'users.getAccessRequests',
	'users.getAssignInboxRequest',
	'users.getBusinessHours',
	'users.getByUser',
	'users.getConfig',
	'users.getIntegration',
	'users.getMe',
	'users.getMessageSignature',
	'users.getPermissions',
	'users.getProfile',
	'users.getSettings',
	'users.getUiSettingsByType',
	'users.getUser',
	'users.getUsers',
	'users.listRoles',
	'users.listUiSettings',
	'users.patchSettings',
	'users.patchSettingsMultiple',
	'users.searchSearch',
	'users.updateTeam',
	'voice.createIvrGreetingByTeam',
	'voice.createIvrSettingsByTeam',
	'voice.createVoicemailDropsUpload',
	'voice.createVoicemailGreetingUploadByTeam',
	'voice.createVoicemailSettingsByTeam',
	'voice.deleteIvrGreetingByGreeting',
	'voice.deleteVoicemailDropsDeleteByVoicemailDrop',
	'voice.deleteVoicemailGreetingDeleteByGreeting',
	'voice.getIvrGreetingSynthesize',
	'voice.getVoicemailGreetingSynthesize',
	'voice.listVoicemailDrops',
	'voice.updateIvrGreetingByGreeting',
	'voice.updateVoicemailDropsUpdateByVoicemailDrop',
	'voice.updateVoicemailGreetingUpdateByGreeting',
	'websiteChat.createChats',
	'websiteChat.createStatus',
	'websiteChat.getChats',
] as const;

export type SalesmsgOperationId = (typeof SALESMSG_OPERATION_IDS)[number];

export type SalesmsgAllBroadcast = SalesmsgJsonValue;

export type SalesmsgAppContactNoteResource = {
	/** Note ID */
	id?: number | null;
	/** Note text */
	text?: string | null;
	/** Contact ID */
	contact_id?: number | null;
	created_by?: {
		/** User ID */
		id?: number | null;
		/** First name */
		first_name?: string | null;
		/** Last name */
		last_name?: string | null;
		/** Photo URL */
		photo_url?: string | null;
	} | null;
	updated_by?: {
		/** User ID */
		id?: number | null;
		/** First name */
		first_name?: string | null;
		/** Last name */
		last_name?: string | null;
		/** Photo URL */
		photo_url?: string | null;
	} | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Last update timestamp */
	updated_at?: string | null;
	/** Indicates if the note is automated */
	isAutomated?: boolean | null;
	/** Source title if automated */
	source_title?: string | null;
};

export type SalesmsgAttachmentResource = {
	/** Transform the resource into an array. */
	source?: string | null;
	source_short?: string | null;
	content_type?: string | null;
};

/** Class Broadcast */
export type SalesmsgBroadcast = {
	/** Transform the resource into an array. */
	id?: number | null;
	organization_id?: number | null;
	owner_id?: string | null;
	number_id?: string | null;
	team_id?: string | null;
	is_send_now?: string | null;
	name?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	sent_at?: string | null;
	send_at?: string | null;
	contacts?: Array<SalesmsgContactResource> | null;
};

/** Resource representing call settings */
export type SalesmsgCallSettingsResource = {
	/** The unique identifier of the call setting */
	id?: number | null;
	/** The title of the call setting */
	title?: string | null;
	/** The ID of the organization associated with this call setting */
	organization_id?: number | null;
	/** Whether the call setting is active or not */
	is_active?: boolean | null;
	/** The actual settings for this call setting */
	settings?: Record<string, SalesmsgJsonValue> | null;
};

/** Chart data entry for calling analytics */
export type SalesmsgCallingChartData = {
	/** Date of the data point */
	date?: string | null;
	/** Label for the chart data point */
	label?: string | null;
	outbound_calls?: number | null;
	inbound_calls?: number | null;
	avg_duration_outbound?: number | null;
	answered_outbound?: number | null;
	unanswered_outbound?: number | null;
	busy_outbound?: number | null;
	failed_outbound?: number | null;
	avg_duration_inbound?: number | null;
	answered_inbound?: number | null;
	answered_inbound_human?: number | null;
	answered_inbound_ai?: number | null;
	missed_inbound?: number | null;
	busy_inbound?: number | null;
	failed_inbound?: number | null;
	forwarded?: number | null;
	avg_duration_forwarded?: number | null;
};

/** Statistic entry for calling analytics */
export type SalesmsgCallingStatistic = {
	/** Statistic key */
	key?: string | null;
	/** Human-readable label */
	label?: string | null;
	/** Current value of the statistic */
	value?: number | null;
	/** Previous period value */
	prevValue?: number | null;
	/** Parent statistic key */
	parent?: string | null;
};

/** Class CannedMessageResource */
export type SalesmsgCannedMessageResource = {
	id?: number | null;
	owner_id?: number | null;
	organization_id?: number | null;
	integration_id?: number | null;
	public?: boolean | null;
	title?: string | null;
	message?: string | null;
	shortcut?: string | null;
	media_url?: Array<{
		url?: string | null;
		content_type?: string | null;
	}> | null;
};

/** Class ContactCustomFieldResource */
export type SalesmsgContactCustomFieldResource = {
	id?: number | null;
	custom_field_id?: number | null;
	contact_id?: number | null;
	field_key?: string | null;
	organization_id?: number | null;
	text?: string | null;
	number?: number | null;
	date?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	value?: Array<{
		type?: string | null;
		value?: string | null;
	}> | null;
};

export type SalesmsgContactImportResource = {
	id?: number | null;
	user_id?: number | null;
	organization_id?: number | null;
	contacts?: number | null;
	added?: number | null;
	skipped?: number | null;
	current?: number | null;
	approved_at?: string | null;
	approved_by?: number | null;
	created_at?: string | null;
	duplicate_count?: number | null;
	duplicate_reasons?: Record<string, SalesmsgJsonValue> | null;
	failed_at?: string | null;
	failed_reason?: string | null;
	finished_at?: string | null;
	list?: null;
	mapping?: Record<string, SalesmsgJsonValue> | null;
	path?: string | null;
	skipped_count?: number | null;
	skipped_reasons?: Record<string, SalesmsgJsonValue> | null;
	started_at?: string | null;
	status?: string | null;
	updated_at?: string | null;
	user?: SalesmsgUserResource | null;
};

/** Class ContactResource */
export type SalesmsgContactResource = {
	/** Returns the contact in array format. */
	id?: number | null;
	owner_id?: number | null;
	color?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	full_name?: string | null;
	email?: string | null;
	photo_url?: string | null;
	number?: string | null;
	country?: string | null;
	country_calling_code?: string | null;
	national_number?: string | null;
	typeted_number?: string | null;
	is_blocked?: boolean | null;
	opt_out?: boolean | null;
	opt_out_at?: string | null;
	opt_in_request_at?: string | null;
	opt_in_requests?: Array<{
		number_id?: number | null;
	}> | null;
	opt_in_at?: string | null;
	shortcode_opt_outs?: Array<{
		id?: number | null;
		number_id?: number | null;
		name?: string | null;
		disabled?: boolean | null;
		timestamp?: string | null;
		value?: boolean | null;
	}> | null;
	created_at?: string | null;
	updated_at?: string | null;
	integration_vendor_id?: number | null;
	prevent_autolink?: boolean | null;
	integration?: Array<{
		id?: number | null;
		key?: string | null;
		name?: string | null;
		photo_url?: string | null;
	}> | null;
	custom_fields?: Array<SalesmsgContactCustomFieldResource> | null;
	tags?: Array<SalesmsgContactTagResource> | null;
	notes?: Array<{
		id?: number | null;
		text?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}> | null;
};

/** Class ContactTagResource */
export type SalesmsgContactTagResource = {
	id?: number | null;
	name?: string | null;
	label?: string | null;
	created_at?: string | null;
};

/** Class ConversationResource */
export type SalesmsgConversationResource = {
	id?: number | null;
	inbox_id?: number | null;
	contact_id?: number | null;
	user_id?: number | null;
	last_message_at?: string | null;
	last_manual_message_at?: string | null;
	last_read_at?: string | null;
	has_tagging?: boolean | null;
	tagging_last_message_at?: string | null;
	tagging_last_read_at?: string | null;
	started_at?: string | null;
	closed_at?: string | null;
	owner?: SalesmsgUserResource | null;
	number_id?: number | null;
	number?: SalesmsgNumberResource | null;
	allow_call?: boolean | null;
	name?: string | null;
	group_name?: string | null;
	is_group?: boolean | null;
	participants?: Array<SalesmsgContactResource> | null;
	reassign_logs?: Array<SalesmsgReassignLogResource> | null;
};

export type SalesmsgConversionResource = {
	/** Transform the resource into an array. */
	id?: number | null;
	name?: string | null;
	currency?: string | null;
	verified_at?: string | null;
	default_value?: string | null;
	conversion_url?: string | null;
	conversion_attribution?: string | null;
	analytics?: Record<string, SalesmsgJsonValue> | null;
};

/** Class CustomFieldResource */
export type SalesmsgCustomFieldResource = {
	id?: number | null;
	organization_id?: number | null;
	key?: string | null;
	name?: string | null;
	type?: string | null;
	visible?: number | null;
};

/** Class FailedMessages */
export type SalesmsgFailedMessages = {
	/** Transform the resource collection into an array. */
	id?: number | null;
};

/** Group resource with detailed information */
export type SalesmsgGroupResource = {
	/** The unique identifier of the group */
	id?: number | null;
	/** The name of the group */
	name?: string | null;
	/** The description of the group */
	description?: string | null;
	/** List of group members (lightweight user info) */
	members?: Array<{
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		photo_url?: string | null;
		email?: string | null;
	}> | null;
	/** Indicates whether the group is an integration team */
	is_integration_team?: boolean | null;
	/** Nested object if this group is linked to an integration team */
	integration_team?: {
		/** The unique identifier of the integration team */
		id?: number | null;
		/** The name of the integration team */
		name?: string | null;
	} | null;
};

export type SalesmsgIvrSettingsResource = {
	/** The unique identifier of the IVR setting */
	id?: number | null;
	/** The ID of the organization this IVR setting belongs to */
	organization_id?: number | null;
	/** The ID of the team this IVR setting belongs to */
	team_id?: number | null;
	/** The ID of the organization's IVR greeting */
	organization_ivr_greeting_id?: number | null;
	/** Whether the IVR setting is active */
	is_active?: boolean | null;
	/** Whether to use after hours settings */
	use_after_hours?: boolean | null;
	/** The default action for the IVR */
	default_action?: string | null;
	/** The menu options for the IVR */
	menu_options?: Array<{
		keys?: Array<{
			key?: number | null;
			destination?: string | null;
			value?: string | null;
		}> | null;
	}> | null;
};

export type SalesmsgKeywordResource = {
	id?: number | null;
	owner_id?: number | null;
	organization_id?: number | null;
	is_active?: boolean | null;
	name?: string | null;
	message?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	disabled_at?: string | null;
};

/** Class Me */
export type SalesmsgMe = {
	unread?: number | null;
};

/** Class MessageMediaResource */
export type SalesmsgMessageMediaResource = {
	id?: number | null;
	content_type?: string | null;
	source?: string | null;
	source_short?: string | null;
	created_at?: string | null;
};

/** Class MessageResource */
export type SalesmsgMessageResource = {
	id?: number | null;
	conversation_id?: number | null;
	automated?: boolean | null;
	status?: string | null;
	type?: string | null;
	mms_status?: string | null;
	body?: string | null;
	body_raw?: string | null;
	has_tagging?: boolean | null;
	icon?: string | null;
	received_at?: string | null;
	send_at?: string | null;
	queued_at?: string | null;
	sent_at?: string | null;
	delivered_at?: string | null;
	failed_at?: string | null;
	failed_reason?: string | null;
	created_at?: string | null;
	stop_on_response?: boolean | null;
	is_hipaa?: boolean | null;
	/** False when transcript_locked. */
	manuallyTranscribeAvailable?: boolean | null;
	/** Call made while HIPAA was enabled, HIPAA is off now: no transcript. */
	transcript_locked?: boolean | null;
	record?: {
		id?: number | null;
		message_id?: number | null;
		sid?: string | null;
		record_id?: string | null;
		duration?: number | null;
		status?: string | null;
		url?: string | null;
		is_voicemail?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	user_id?: number | null;
	source_id?: string | null;
	source?: string | null;
	contact?: SalesmsgContactResource | null;
	user?: SalesmsgUserResource | null;
	pending_mentions?: Array<SalesmsgUserResource> | null;
	media?: Array<SalesmsgMessageMediaResource> | null;
};

/** Class NumberResource */
export type SalesmsgNumberResource = {
	id?: number | null;
	organization_id?: number | null;
	country?: string | null;
	state?: string | null;
	city?: string | null;
	number?: string | null;
	number_vendor_id?: number | null;
	country_calling_code?: string | null;
	national_number?: string | null;
	formattedNumber?: string | null;
	formatted_number?: string | null;
	short_code?: number | null;
	is_landline?: number | null;
	is_toll_free?: boolean | null;
	is_mobile?: boolean | null;
	is_aircall?: boolean | null;
	voice?: boolean | null;
	use_organization_call_settings?: boolean | null;
	voice_outbound?: boolean | null;
	mms?: boolean | null;
	disabled?: boolean | null;
	has_profile?: boolean | null;
	verified_status?: string | null;
	area_code?: {
		id?: number | null;
		area_code?: string | null;
		state_code?: string | null;
		state_name?: string | null;
		country_code?: string | null;
		time_zone?: string | null;
		group_id?: number | null;
	} | null;
	landline?: {
		id?: number | null;
		number_id?: number | null;
		address_sid?: string | null;
		sid?: string | null;
		document_sid?: string | null;
		status?: string | null;
		verification_attempts?: number | null;
		last_verify_attempt_at?: string | null;
		landline_name?: string | null;
		street_address?: string | null;
		city?: string | null;
		state?: string | null;
		zip_code?: string | null;
		completed?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	number_vendor?: {
		id?: number | null;
		is_active?: boolean | null;
		key?: string | null;
		name?: string | null;
		credentials_prefix?: string | null;
		twilio_sid?: string | null;
		twilio_auth_token?: string | null;
		is_billable?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	number_caller_id?: {
		caller_id_sid?: string | null;
		verified?: boolean | null;
		failed_reason?: string | null;
	} | null;
	call_forwarding?: {
		id?: number | null;
		number_id?: number | null;
		is_active?: boolean | null;
		is_screening?: boolean | null;
		is_call_whisper?: boolean | null;
		call_whisper?: string | null;
		country?: string | null;
		number?: string | null;
		country_calling_code?: string | null;
		national_number?: string | null;
		formatted_number?: string | null;
		extension?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	numberable_id?: number | null;
	numberable_type?: string | null;
	numberable?:
		| (
				| {
						id?: number | null;
						organization_id?: number | null;
						owner_id?: number | null;
						team_id?: number | null;
						name?: string | null;
						created_at?: string | null;
						updated_at?: string | null;
				  }
				| {
						id?: number | null;
						organization_id?: number | null;
						owner_id?: number | null;
						name?: string | null;
						inbox_identifier?: string | null;
						last_assigned_user_id?: number | null;
						default_assigned_user_id?: number | null;
				  }
		  )
		| null;
};

export type SalesmsgNumberVendor = {
	id?: number | null;
	name?: string | null;
	text?: string | null;
	Key?: string | null;
};

/** App\Organizations\OrganizationFilter */
export type SalesmsgOrganizationFilter = SalesmsgJsonValue;

/** Class OrganizationResource */
export type SalesmsgOrganizationResource = {
	id?: number | null;
	owner_id?: number | null;
	number_vendor_id?: number | null;
	name?: string | null;
	photo_url?: string | null;
};

/** Profile resource representation */
export type SalesmsgProfileResource = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	full_name?: string | null;
	photo_url?: string | null;
	formatted_number?: string | null;
	number?: string | null;
	country?: string | null;
	country_calling_code?: string | null;
	email?: string | null;
	timezone?: string | null;
};

/** Class ReassignLogResource */
export type SalesmsgReassignLogResource = {
	id?: number | null;
	conversation_id?: number | null;
	organization_id?: number | null;
	changer_user?: Array<{
		user_id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
	}> | null;
	current_user?: Array<{
		user_id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
	}> | null;
	created_at?: string | null;
};

/** Class TagResource */
export type SalesmsgTagResource = {
	id?: number | null;
	owner_id?: number | null;
	organization_id?: number | null;
	label?: string | null;
	name?: string | null;
	type?: string | null;
	classname?: string | null;
};

/** Class TeamResource */
export type SalesmsgTeamResource = {
	id?: number | null;
	organization_id?: number | null;
	owner_id?: number | null;
	default_assigned_user_id?: number | null;
	is_smart?: boolean | null;
	is_round_robin?: boolean | null;
	color_coding_enabled?: boolean | null;
	use_global_conversation_history?: boolean | null;
	use_conversation_history?: boolean | null;
	round_robin_users?: Array<number> | null;
	deprioritized_numbers?: Array<number> | null;
	is_geomatch?: boolean | null;
	is_hubspot_assignment?: boolean | null;
	name?: string | null;
	inbox_identifier?: string | null;
	email_to_sms?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	disabled?: boolean | null;
	users_count?: number | null;
	member_ids?: Array<number> | null;
	business_hours?: Record<string, SalesmsgJsonValue> | null;
	unread?: number | null;
	unread_calls?: number | null;
	unread_messages_count?: number | null;
	unread_mentions_count?: number | null;
	number?: SalesmsgNumberResource | null;
	call_via_aircall?: boolean | null;
	numbers?: Array<SalesmsgNumberResource> | null;
	numbers_count?: number | null;
	voicemail?: Record<string, SalesmsgJsonValue> | null;
	ivr?: Record<string, SalesmsgJsonValue> | null;
	owner?: Record<string, SalesmsgJsonValue> | null;
	is_favorite?: boolean | null;
	type?: string | null;
	followup?: Record<string, SalesmsgJsonValue> | null;
};

export type SalesmsgTeamsGroupResource = {
	id?: number | null;
	organization_id?: number | null;
	name?: string | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** Trigger resource */
export type SalesmsgTrigger = {
	/** ID of the trigger */
	id?: number | null;
	/** ID of the organization */
	organization_id?: number | null;
	/** ID of the integration */
	integration_id?: string | null;
	/** ID of the owner */
	owner_id?: number | null;
	/** ID of the organization number */
	organization_number_id?: number | null;
	/** ID of the number */
	number_id?: number | null;
	/** ID of the team */
	team_id?: number | null;
	/** Indicates if the trigger is active */
	is_active?: boolean | null;
	/** Name of the trigger */
	name?: string | null;
	/** Type of the trigger */
	type?: string | null;
	/** Service property of the trigger */
	service_property?: string | null;
	/** Owner property of the trigger */
	owner_property?: string | null;
	/** Message of the trigger */
	message?: string | null;
	/** Media URL of the trigger */
	media_url?: Array<string> | null;
	/** Last received date of the trigger */
	last_received_date?: string | null;
	/** Disabled date of the trigger */
	disabled_at?: string | null;
	/** Creation date of the trigger */
	created_at?: string | null;
	/** Last update date of the trigger */
	updated_at?: string | null;
	/** Name of the integration */
	integration_name?: string | null;
	/** IDs of the tags */
	tag_ids?: Array<number> | null;
	/** Integration details */
	integration?: Record<string, SalesmsgJsonValue> | null;
	/** Webhook details */
	webhook?: Record<string, SalesmsgJsonValue> | null;
	/** Number details */
	number?: Record<string, SalesmsgJsonValue> | null;
	/** Team details */
	team?: Record<string, SalesmsgJsonValue> | null;
	/** Tags details */
	tags?: Array<Record<string, SalesmsgJsonValue>> | null;
	/** Statistics details */
	statistics?: Array<Record<string, SalesmsgJsonValue>> | null;
	/** Short URLs details */
	short_urls?: Array<Record<string, SalesmsgJsonValue>> | null;
	/** Owner details */
	owner?: Record<string, SalesmsgJsonValue> | null;
	/** Analytics details */
	analytics?: Record<string, SalesmsgJsonValue> | null;
	/** Indicates if the trigger tracks conversion */
	is_track_conversion?: boolean | null;
	/** ID of the conversion */
	conversion_id?: number | null;
	/** Indicates if the trigger is RVM */
	is_rvm?: boolean | null;
	/** Send frim information */
	send_form?: Array<number> | null;
	/** Statistics */
	all_statistics?: Array<number> | null;
};

export type SalesmsgUISettingsResource = {
	id?: number | null;
	user_id?: number | null;
	organization_id?: number | null;
	items?: (Array<SalesmsgJsonValue> | Record<string, SalesmsgJsonValue>) | null;
};

/** Class UserResource */
export type SalesmsgUserResource = {
	id?: number | null;
	email?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	full_name?: string | null;
	role?: string | null;
	inbox_id?: number | null;
	organization_id?: number | null;
	photo_url?: string | null;
	unread?: number | null;
	number?: string | null;
	formatted_number?: string | null;
	isRingEverywhere?: boolean | null;
	organizationNumber?: Array<{
		id?: number | null;
		country?: string | null;
		number?: string | null;
		formatted_number?: string | null;
		mms?: string | null;
	}> | null;
	userPermissions?: Array<string> | null;
};

/** Class VoicemailDropResource */
export type SalesmsgVoicemailDropResource = {
	id?: number | null;
	user_id?: number | null;
	name?: string | null;
	content_type?: string | null;
	url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	duration?: number | null;
};

/** Class VoicemailSettingResource */
export type SalesmsgVoicemailSettingResource = {
	id?: number | null;
	owner_id?: number | null;
	organization_id?: number | null;
	team_id?: string | null;
	is_active?: boolean | null;
	is_send_via_email?: boolean | null;
	open_hours_greeting_id?: number | null;
	after_hours_greeting_id?: number | null;
};

export type SalesmsgWebsiteChatResource = {
	id?: number | null;
	button?: string | null;
	color?: string | null;
	position?: string | null;
	header?: string | null;
	organization_name?: string | null;
	status?: string | null;
	team_number?: string | null;
	uuid?: string | null;
	domains?: Array<{
		website_chat_id?: number | null;
		domain?: string | null;
	}> | null;
	tags?: Array<{
		id?: number | null;
		name?: string | null;
	}> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type SalesmsgOperationInputs = {
	'analytics.getAnalyticsCalling': {
		/** Start date for the statistics range (YYYY-MM-DD) */
		from: string;
		/** End date for the statistics range (YYYY-MM-DD) */
		to: string;
		/** Interval for grouping the statistics */
		interval: 'day' | 'week' | 'month' | 'year';
		/** Timezone in which the statistics should be calculated */
		timezone: string;
		/** Filter by members (comma-separated or array) */
		filterMembers?: Array<number>;
		/** Filter by inboxes (comma-separated or array) */
		filterInboxes?: Array<number>;
		/** Filter by numbers (comma-separated or array) */
		filterNumbers?: Array<number>;
		/** Filter by tags (comma-separated or array) */
		filterTags?: Array<number>;
	};
	'analytics.queryAnalyticsCreditsUsageDetails': Record<string, never>;
	'attachments.createByAttachment': {
		/** ID of the attachment to update */
		attachment: number;
		/** New name for the attachment */
		name?: string;
	};
	'attachments.createConvert': {
		file: FileInput;
	};
	'attachments.createDownload': {
		/** The IDs of the Attachments */
		attachmentIds: Array<number>;
	};
	'attachments.createDownloadLink': {
		/** The IDs of the Attachments */
		attachmentIds: Array<number>;
	};
	'attachments.createUpload': {
		files: Array<FileInput>;
	};
	'attachments.deleteAttachments': {
		/** The IDs of the Attachments */
		attachmentIds: Array<number>;
	};
	'attachments.getPreview': {
		/** Short Urls */
		urls: Array<string>;
	};
	'attachments.getRecently': Record<string, never>;
	'attachments.getUploadInfo': Record<string, never>;
	'attachments.listList': {
		/** Search term to filter attachments */
		term?: string;
		/** Number of attachments per page */
		per_page?: number;
		/** Page number */
		page?: number;
		/** Filter attachments by type */
		type?: string;
	};
	'attachments.searchSearch': {
		/** Number of attachments to return */
		limit?: number;
		/** Filter for Aircall attachments */
		is_aircall?: boolean;
		/** Search term */
		term?: string;
	};
	'billing.getAutoRecharge': Record<string, never>;
	'broadcasts.createBroadcasts': {
		/** Name */
		name: string;
		/** The ID of the Number */
		number_id: number;
		/** Message */
		message?: string;
		/** The url of the media */
		media_url?: Array<string>;
		/** Date of send (For Scheduled Broadcasts). UTC */
		send_at?: string;
		/** Count of package */
		package_count: number;
		/** This is draft? */
		is_draft?: boolean;
		/** Indicates if we need to check contacts number and which type of check is needed */
		numbers_check_type?: number | null;
		/** Is broadcast should be send now? */
		send_now?: boolean;
		/** Timezone Name */
		timezone?: string;
		/** Days for the broadcast to run */
		schedule?: {
			days?: Array<string>;
			time?: string;
		};
		/** Restrict Sending Hours */
		restrict_hours?: {
			start?: string;
			stop?: string;
			action?: string;
		};
		/** Assignee */
		assignee?: {
			type?: string;
			member_id?: number | null;
		};
		filters?: {
			filtersListGroups?: {
				tags?: Array<number>;
				contacts?: Array<number>;
				segments?: Array<number>;
				advanced?: Array<number>;
			};
		};
		/** Chatbot configuration for handling replies */
		chatbot?: {
			/** Chatbot ID */
			id?: number;
		};
		/** Is enable quiet hours сheck */
		enable_quiet_hours?: boolean;
	};
	'broadcasts.createFields': {
		broadcast_fields: Array<string>;
		type: string;
	};
	'broadcasts.createTest': {
		/** Number */
		number: string;
		/** The ID of the Number */
		number_id: number;
		/** Message */
		message?: string;
		/** The url of the media */
		mediaUrl?: Array<string>;
	};
	'broadcasts.deleteById': {
		/** The ID of the Broadcast */
		id: number;
	};
	'broadcasts.getById': {
		/** The ID of the Broadcast */
		id: number;
	};
	'broadcasts.getContactsByBroadcast': {
		/** The ID of the Broadcast */
		broadcast: number;
		/** Filter */
		filter?: string;
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		length?: number;
	};
	'broadcasts.getContactsByBroadcastExport': {
		/** The ID of the Broadcast */
		broadcast: number;
		/** Filter */
		filter?: string;
	};
	'broadcasts.getFailedByBroadcastId': {
		/** The ID of the Broadcast */
		broadcastId: number;
	};
	'broadcasts.getSchedule': {
		/** Packages */
		packages: number;
		/** Start date */
		start_date?: SalesmsgJsonValue;
		/** Days for the broadcast to run */
		schedule?: SalesmsgJsonValue;
		/** Count of package */
		package_count: number;
	};
	'broadcasts.listBroadcasts': {
		/** Sort by */
		sortBy?: string;
		/** Sort order */
		sortOrder?: string;
		/** The page of a collection to return. */
		page?: number;
		/** The string to search for.. */
		search?: string;
		/** The number of items to return per page. */
		length?: number;
	};
	'broadcasts.queryAll': {
		/** Sort by */
		sortBy?: string;
		/** Sort order */
		sortOrder?: string;
		/** The page of a collection to return. */
		page?: number;
		/** The string to search for.. */
		search?: string;
		/** The number of items to return per page. */
		length?: number;
	};
	'broadcasts.queryCountEstimatedCredits': {
		segments_count?: number;
		type?: string;
		filtersList?: Array<{
			'0'?: Array<{
				filters?: Array<{
					'0'?: Array<{
						key?: string;
						operator?: string;
						value?: string;
					}>;
				}>;
			}>;
		}>;
	};
	'broadcasts.updateByBroadcastByStatus': {
		/** ID of the broadcast */
		broadcast: number;
		/** New status for the broadcast */
		status: string;
	};
	'broadcasts.updateByBroadcastId': {
		/** The ID of the Broadcast */
		broadcastId: number;
		/** The ID of the Broadcast */
		id: number;
		/** Name */
		name?: string;
		/** The ID of the Number */
		number_id: number;
		/** Message */
		message?: string;
		/** The url of the media */
		media_url?: Array<string>;
		/** Date of send (For Scheduled Broadcasts). UTC */
		send_at?: string;
		/** Count of package */
		package_count: number;
		/** This is cloned? */
		is_cloned?: boolean;
		/** This is draft? */
		is_draft?: boolean;
		/** This is Ringless Voicemail? */
		is_rvm?: boolean;
		/** Indicates if we need to check contacts number and which type of check is needed */
		numbers_check_type?: number | null;
		/** Is broadcast should be send now? */
		send_now?: boolean;
		/** Timezone Name */
		timezone?: string;
		/** Days for the broadcast to run */
		schedule?: {
			days?: Array<string>;
			time?: string;
		};
		/** Restrict Sending Hours */
		restrict_hours?: {
			start?: string;
			stop?: string;
			action?: string;
		};
		/** Assignee */
		assignee?: {
			type?: string;
			member_id?: number | null;
		};
		filters?: {
			filtersListGroups?: {
				tags?: Array<number>;
				contacts?: Array<number>;
				segments?: Array<number>;
				advanced?: Array<number>;
			};
		};
		/** Chatbot configuration for handling replies */
		chatbot?: {
			/** Chatbot ID */
			id?: number;
		};
		/** Is enable quiet hours сheck */
		enable_quiet_hours?: boolean;
	};
	'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete': {
		/** The ID of the Recurring Template Broadcast */
		templateBroadcast: number;
	};
	'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture': {
		/** ID of the broadcast */
		broadcast: number;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastActive': {
		/** The ID of the Recurring Template Broadcast */
		templateBroadcast: number;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish': {
		/** The ID of the Recurring Template Broadcast */
		templateBroadcast: number;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive': {
		/** The ID of the Recurring Template Broadcast */
		templateBroadcast: number;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastRename': {
		/** The ID of the Recurring Template Broadcast */
		templateBroadcast: number;
		/** Name */
		name?: string;
	};
	'callHistory.getCallHistory': {
		/** Group */
		group?: string;
		/** Team ID */
		team_id?: number;
		/** Team type */
		team_type?: string;
		/** List of filters to apply */
		filtersList?: Array<{
			filters?: Array<{
				key?: string;
				operator?: string;
				value?: string;
			}>;
		}>;
		/** Search value */
		search?: string;
		/** Page number */
		page?: number;
		/** Number of items per page */
		limit?: number;
		/** Sorting criteria */
		sorting?: Array<{
			field?: string;
			order?: string;
		}>;
	};
	'callHistory.getStatistics': {
		/** Group */
		group?: string;
		/** Team ID */
		team_id?: number;
		/** Team type */
		team_type?: string;
		/** List of filters to apply */
		filtersList?: Array<{
			filters?: Array<{
				key?: string;
				operator?: string;
				value?: string;
			}>;
		}>;
	};
	'contactImport.createImportFinishByContactImport': {
		/** ID of the contact import */
		contactImport: number;
	};
	'contactImport.createImportList': {
		/** Contact list */
		list: string;
	};
	'contactImport.createImportRequestReviewByContactImport': {
		/** ID of the contact import */
		contactImport: number;
		/** Field mapping for the import */
		mapping?: Array<string>;
	};
	'contactImport.createImportStartByContactImport': {
		/** ID of the contact import */
		contactImport: number;
		/** Field mapping for the import */
		mapping?: Array<string>;
		/** Tags to apply to imported contacts */
		tags?: Array<string>;
	};
	'contactImport.createImportUpload': {
		file: FileInput;
	};
	'contactImport.deleteImportByContactImport': {
		/** The ID of the Contact Import */
		contactImport: number;
	};
	'contactImport.getImportProgressByContactImport': {
		/** The ID of the Contact Import */
		contactImport: number;
	};
	'contactImport.getImportStatus': Record<string, never>;
	'contactImport.listImport': {
		/** Page number */
		page?: number;
		/** Number of items per page */
		limit?: number;
	};
	'contacts.create': {
		/** Number */
		number: string;
		/** Integration id */
		integration_id?: number;
		/** First name */
		first_name?: string;
		/** Last name */
		last_name?: string;
		/** Email */
		email?: string;
		/** Color index */
		color_index?: number;
		/** Contact integration id */
		contact_integration_id?: string;
		/** Phone type (phone, etc) */
		phone_type?: string;
		/** Owner id */
		owner_id?: number;
		/** Source */
		source?: string;
	};
	'contacts.createBlockByContact': {
		/** The ID of the Contact */
		contact: number;
	};
	'contacts.createByContactLink': {
		/** ID of the contact */
		contact: number;
		integration_id: number;
		contact_integration_id: string;
		phone_type?: string;
		update_contact?: boolean;
		first_name?: string;
		last_name?: string;
		email?: string;
		number?: string;
	};
	'contacts.createByContactTags': {
		/** Contact id */
		contact: number;
		tags?: Array<{
			id?: string;
		}>;
	};
	'contacts.createFields': {
		/** The List of contact fields */
		contactFields: Array<string>;
	};
	'contacts.createMergeDuplicateResolve': {
		/** ID of the primary contact to keep */
		main_contact_id: number;
		/** ID of the secondary contact to merge */
		secondary_contact_id: number;
	};
	'contacts.createNoteByContactCreate': {
		/** The ID of the Contact */
		contact: number;
		/** Package Count */
		text: string;
	};
	'contacts.createOptInRequestByConversation': {
		/** Conversation id */
		conversation: number;
	};
	'contacts.createTags': {
		/** The IDs of the Contacts */
		contact_ids?: Array<number>;
		/** Bulk All */
		bulk_all?: boolean;
		/** Team id */
		team_id?: number;
		/** The IDs of the Tags */
		tags?: Array<{
			id?: number;
		}>;
	};
	'contacts.createUnblockByContact': {
		/** The ID of the Contact */
		contact: number;
	};
	'contacts.delete': {
		/** Contact id */
		contact: string;
	};
	'contacts.deleteContacts': {
		/** The IDs of the Contacts */
		ids?: Array<number>;
		/** Bulk All */
		bulk_all?: number;
	};
	'contacts.deleteNoteByNote': {
		/** The ID of the Note */
		note: string;
	};
	'contacts.deleteTagsRemove': {
		/** The IDs of the Contacts */
		contact_ids?: Array<number>;
		/** The IDs of the Tags */
		tags: Array<number>;
		/** Remove All */
		remove_all?: boolean;
		/** Remove All */
		conversation_filter?: string;
		/** Team id */
		team_id?: number;
	};
	'contacts.filter': {
		data?: Record<string, SalesmsgJsonValue>;
	};
	'contacts.get': {
		/** ID of contact */
		contact: number;
	};
	'contacts.getByContactConversationHistoryMessages': {
		/** ID of the contact */
		contact: number;
		with_activity_logs?: boolean;
		limit?: number;
		page?: number;
	};
	'contacts.getByContactConversations': {
		/** The ID of the Contact */
		contact: number;
	};
	'contacts.getCustomFieldsByContact': {
		/** ID of contact */
		contact: number;
	};
	'contacts.getExport': {
		/** Columns to export, in file order: contact fields (e.g. `first_name`, `number`, `email`, `tags`, `created_at`) or `custom. ` for custom fields. Default: `first_name`, `last_name`, `number`, `email`, `created_at`. */
		contactColumns?: Array<string>;
		/** Contact column to sort by. Default: newest contacts first. */
		sortBy?: string;
		/** Sort direction. */
		sortOrder?: 'asc' | 'desc';
		/** Search term, as in the Contacts list. */
		search?: string;
		/** Export only these contacts. */
		contactIds?: Array<number>;
	};
	'contacts.getFilters': {
		/** Show values for contact filters */
		withValues?: boolean;
		/** Do not display values for passed filters keys. Works only when query param withValues equals true */
		skipValues?: Array<string>;
		/** Show custom fields filter */
		withCustomFields?: boolean;
		/** Workflow Source */
		workflowSource?: string;
		/** Show workflow list filter */
		withWorkflowFields?: boolean;
		/** Show integration list filter */
		withIntegrationList?: boolean;
		/** Show HubSpot list filter */
		withFullHubSpotList?: boolean;
	};
	'contacts.getFiltersOptInStatuses': Record<string, never>;
	'contacts.getFiltersRegions': Record<string, never>;
	'contacts.getFiltersTimeZones': Record<string, never>;
	'contacts.getMergeAllCount': Record<string, never>;
	'contacts.getMergeDuplicatePair': {
		/** Phone number to check for duplicates */
		number: string;
		/** Offset for pagination */
		offset?: number;
	};
	'contacts.getTagsByTag': {
		/** The ID of the Tag */
		tag: number;
		/** The page of a collection to return. */
		page?: number;
		/** The string to search for.. */
		search?: string;
		/** The number of items to return per page. */
		limit?: number;
	};
	'contacts.list': {
		useShortResponse?: boolean;
		page?: number;
		length?: number;
		sortBy?: string;
		sortOrder?: 'asc' | 'desc';
		search?: string;
	};
	'contacts.listMergeDuplicate': {
		/** Page number */
		page?: number;
		/** Number of items per page */
		length?: number;
		/** Use Short Response */
		useShortResponse?: boolean;
		/** Search String */
		search?: string;
		/** Sort by field (name, label, etc) */
		sortBy?: string;
		/** Sorting order */
		sortOrder?: 'asc' | 'desc';
	};
	'contacts.listMergeUnlinked': {
		/** Page number */
		page?: number;
		/** Number of items per page */
		length?: number;
		/** Use Short Response */
		useShortResponse?: boolean;
		/** Search String */
		search?: string;
		/** Sort by field (name, label, etc) */
		sortBy?: string;
		/** Sorting order */
		sortOrder?: 'asc' | 'desc';
	};
	'contacts.patchByContactFields': {
		/** ID of the contact */
		contact: number;
		number?: string;
		first_name?: string;
		last_name?: string;
		email?: string;
		owner_id?: number;
		custom_fields?: Record<string, SalesmsgJsonValue>;
	};
	'contacts.patchNoteByNote': {
		/** The ID of the Note */
		note: string;
		/** Package Count */
		text: string;
	};
	'contacts.queryBulkCheck': {
		contact_ids?: Array<number>;
	};
	'contacts.queryByIds': {
		/** Contact IDs */
		ids?: Array<SalesmsgJsonValue>;
		/** Team ID */
		team_id?: number;
	};
	'contacts.queryFiltersCount': {
		/** Package Count */
		package_count: number;
		/** Number id */
		number_id?: number;
		filtersList?: Array<{
			'0'?: Array<{
				filters?: Array<{
					'0'?: Array<{
						key?: string;
						operator?: string;
						value?: string;
					}>;
				}>;
			}>;
		}>;
	};
	'contacts.queryFiltersSkippedCount': {
		/** Package Count */
		package_count: number;
		/** Number id */
		number_id?: number;
		filtersList?: Array<{
			'0'?: Array<{
				filters?: Array<{
					'0'?: Array<{
						key?: string;
						operator?: string;
						value?: string;
					}>;
				}>;
			}>;
		}>;
	};
	'contacts.queryLookupStatistics': {
		bulk_all?: boolean;
		contact_ids?: string;
		query?: string;
	};
	'contacts.queryTagCount': {
		/** Comma-separated list of tag IDs */
		tags: string;
		/** Exclude opt-out contacts */
		exclude_opt_outs?: boolean;
	};
	'contacts.queryValidateNumber': {
		number: string;
	};
	'contacts.queryValidation': {
		email?: string;
	};
	'contacts.searchSearch': {
		/** The maximum number of messages that you want returned from this call. */
		limit?: number;
		/** The string to search for. */
		term: string;
	};
	'contacts.update': {
		/** Contact id */
		contact: number;
		/** Number */
		number?: string;
		/** Integration id */
		integration_id?: number;
		/** First name */
		first_name?: string;
		/** Last name */
		last_name?: string;
		/** Email */
		email?: string;
		/** Contact integration id */
		contact_integration_id?: string;
		/** Custom fields */
		customFields?: Record<
			string,
			Array<{
				type?: string;
			}>
		>;
	};
	'contacts.updateAttributes': {
		/** The ID of the Contact */
		contact: number;
		/** Attribute */
		attribute: string;
		/** Value */
		value?: string;
	};
	'contacts.updateBulk': {
		/** The IDs of the Contacts */
		contacts?: Array<number>;
		/** Bulk All */
		bulk_all?: boolean;
		/** Team id */
		team_id?: number;
	};
	'contacts.updateByContactCustomFields': {
		/** ID of contact */
		contact: number;
		/** Custom Field Key */
		custom_field_key: string;
		/** Value */
		value: string;
	};
	'contacts.updateOptInByContact': {
		/** Contact id */
		contact: number;
	};
	'contacts.updateOptOut': {
		/** The IDs of the Contacts */
		contacts?: Array<number>;
		opt_outs?: {
			toll_free?: boolean;
		};
	};
	'contacts.updateOptOutBulk': {
		/** The IDs of the Contacts */
		contacts?: Array<number>;
		/** Bulk All */
		bulk_all?: boolean;
		/** Team id */
		team_id?: number;
	};
	'contacts.updateOptOutByContact': {
		/** Contact id */
		contact: number;
	};
	'conversations.createByConversationReassign': {
		/** Conversation id */
		conversation: number;
		/** User ID */
		user_id?: number | null;
	};
	'conversations.createByConversationSwitch': {
		/** The ID of the Conversation */
		conversation: string;
	};
	'conversations.createFavorite': {
		/** ID of the conversation */
		conversation_id: number;
		/** True to mark as favorite, false to unmark */
		favorite: boolean;
	};
	'conversations.deleteBatchClose': {
		/** The ID of the Team */
		team_id?: number;
		/** The type of the Team */
		team_type?: number;
	};
	'conversations.get': {
		/** ID of conversation */
		conversation: number;
	};
	'conversations.getByConversationExport': {
		/** ID of the conversation to export */
		conversation: number;
		/** Export format */
		format: 'csv' | 'pdf';
		/** Whether to include notes in the export */
		include_notes?: boolean;
	};
	'conversations.getDowngradeStatistic': Record<string, never>;
	'conversations.getFindByContacts': {
		contacts: Array<number>;
		team_id?: number;
	};
	'conversations.list': {
		/** Filter (assigned,unassigned only if current user is on team) */
		filter:
			| 'open'
			| 'closed'
			| 'unread'
			| 'assigned'
			| 'unassigned'
			| 'outbound'
			| 'optout'
			| 'nocalls';
		/** Limit */
		limit: number;
		/** Offset */
		offset?: number;
		/** Last message before */
		before?: string;
		/** Last message after */
		after?: string;
		/** Exclude conversation by id */
		exclude?: number;
		/** Contact first_name, last_name, email, number */
		query?: string;
		/** Is return grouped response */
		grouped_response?: boolean;
	};
	'conversations.listFiltersList': Record<string, never>;
	'conversations.listOrdersList': Record<string, never>;
	'conversations.patchByConversationMessagesMarkRead': {
		/** ID of the conversation */
		conversation: number;
		/** Array of message IDs to mark as read */
		ids: Array<number>;
	};
	'conversations.queryTeamsNumber': {
		team_id?: number;
		team_type?: number;
		contacts?: Array<SalesmsgJsonValue>;
	};
	'conversations.searchSearch': {
		/** Contact IDs */
		contacts?: Array<number>;
		/** Team IDs */
		teams?: Array<number>;
		/** Results per page */
		per_page?: number;
		/** Page */
		page?: string;
	};
	'conversations.start': {
		/** Contact ID */
		contact_id: number;
		/** Team ID */
		team_id?: number;
		/** Number ID */
		number_id?: number;
		/** 'scaler' or 'local_presence' */
		smart_option?: string;
	};
	'conversations.updateBatchQueueClose': {
		/** The ID of the Team */
		team_id: number;
		/** Type of conversation filter */
		conversation_filter?: string;
		/** The IDs of Conversations */
		ids?: Array<number>;
		/** Delete all flag */
		delete_all?: boolean;
	};
	'conversations.updateBatchQueueFavorite': {
		/** The ID of the Team */
		team_id: number;
		/** The IDs of Conversations */
		ids?: Array<number>;
		all?: boolean;
		favorite?: boolean;
		conversation_filter?: string;
	};
	'conversations.updateBatchQueueNeedResponse': {
		/** The IDs of Conversations */
		ids?: Array<number>;
		/** Needs Response flag */
		need_response?: boolean;
	};
	'conversations.updateBatchQueueOpen': {
		/** The ID of the Team */
		team_id: number;
		/** The IDs of Conversations */
		ids?: Array<number>;
		/** Type of conversation filter */
		conversation_filter?: string;
		open_all?: boolean;
	};
	'conversations.updateBatchQueueRead': {
		/** The ID of the Team */
		team_id: number;
		/** The IDs of Conversations */
		ids?: Array<number>;
		/** Read all flag */
		read_all?: boolean;
		conversation_filter?: string;
	};
	'conversations.updateBatchQueueReassign': {
		/** The ID of the Team */
		team_id: number;
		/** The IDs of Conversations */
		conversations_ids?: Array<number>;
		/** The IDs of Members */
		members_ids?: Array<number>;
		/** Reassign all flag */
		reassign_all?: boolean;
		conversation_filter?: string;
	};
	'conversations.updateBatchQueueUnread': {
		/** The ID of the Team */
		team_id: number;
		/** The IDs of Conversations */
		ids?: Array<number>;
		unread_all?: boolean;
		conversation_filter?: string;
	};
	'conversations.updateByConversation': {
		/** The ID of the Conversation */
		conversation: string;
		/** Conversation name */
		name?: string;
	};
	'conversations.updateByConversationClose': {
		/** Conversation id */
		conversation: number;
	};
	'conversations.updateByConversationNeedResponse': {
		/** ID of conversation */
		conversation: number;
		/** Needs Response flag */
		need_response?: boolean;
	};
	'conversations.updateByConversationOpen': {
		/** Conversation id */
		conversation: number;
	};
	'conversations.updateByConversationRead': {
		/** ID of conversation */
		conversation: number;
	};
	'conversations.updateByConversationUnread': {
		/** Conversation id */
		conversation: number;
	};
	'conversions.createConversions': {
		/** Conversion name */
		name: string;
		/** Conversion url */
		conversion_url: string;
		/** Currency */
		currency: string;
		/** Conversion attribution */
		conversion_attribution: number;
		/** Conversion default value */
		default_value?: number;
	};
	'conversions.listConversions': {
		/** Sorting order */
		sortOrder?: 'asc' | 'desc';
		/** Sort by field... */
		sortBy?: string;
		/** Page */
		page?: number;
		/** Results per page */
		length?: number;
		/** Filter by... */
		search?: string;
	};
	'customFields.createField': {
		/** Field name */
		name: string;
		/** Type */
		type: 'text' | 'url' | 'date' | 'number' | 'datetime';
		/** Show in сonversations */
		visible: boolean;
	};
	'customFields.deleteFieldByCustomField': {
		/** Custom field id */
		customField: number;
	};
	'customFields.getByCustomField': {
		/** Custom field id */
		customField: number;
	};
	'customFields.getFields': {
		/** Filter by name */
		search?: string;
		/** Results per page */
		length?: string;
		/** Page */
		page?: string;
	};
	'customFields.getTypes': Record<string, never>;
	'customFields.updateFieldByCustomField': {
		/** Custom field id */
		customField: number;
		/** Field name */
		name: string;
		/** Type */
		type: 'text' | 'url' | 'date' | 'number';
		/** Show in сonversations */
		visible: boolean;
	};
	'followUp.createFollowup': {
		/** Team ID */
		team_id?: number;
		/** Message */
		message?: string;
		/** Activate */
		is_active?: boolean;
		/** Media */
		media_url?: string;
	};
	'groups.createCreateIntegrationGroup': {
		/** The ID of the integration team */
		integration_team_id: number;
	};
	'groups.createGroups': {
		name: string;
		description?: string | null;
		members: Array<number>;
	};
	'groups.deleteByGroupId': {
		/** ID of the group to delete */
		group_id: number;
	};
	'groups.deleteClientMappingByOrganization': {
		/** The ID of the Organization */
		organization: number;
	};
	'groups.getImportIntegrationTeams': Record<string, never>;
	'groups.getIntegrationTeams': {
		/** The ID of the Organization */
		organization: number;
	};
	'groups.getRefreshIntegrationTeamContactsByGroup': {
		/** Group ID */
		group: number;
	};
	'groups.listGroups': {
		/** Search term to filter groups by name or description */
		search?: string;
		/** Number of groups to return per page */
		length?: number;
		/** Page number to retrieve */
		page?: number;
	};
	'groups.updateMapClientByOrganization': {
		/** The ID of the Organization */
		organization: number;
		/** The IDs of the Teams */
		integrationTeamIds: number;
	};
	'groups.updateUpdate': {
		group_id?: number;
		name?: string;
		description?: string;
		members?: Array<number>;
	};
	'keywords.createKeywords': {
		/** Name */
		name?: string;
		/** Activate */
		is_active?: boolean;
		/** Message */
		message?: string;
		/** Days */
		numbers?: Array<number>;
		/** Title */
		title?: string;
	};
	'keywords.deleteByKeyword': {
		/** The ID of the keyword */
		keyword: string;
	};
	'keywords.deleteKeywords': {
		/** Ids */
		ids?: Array<number>;
		/** Bulk All */
		bulk_all?: boolean;
	};
	'keywords.getByKeyword': {
		/** The ID of the keyword */
		keyword: string;
	};
	'keywords.getByKeywordContacts': {
		/** The ID of the keyword */
		keyword: string;
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		limit?: number;
		/** Search term */
		term?: string;
		/** Filter */
		filter?: 'subscribed' | 'opted_out';
		/** Start date for the statistics range (YYYY-MM-DD) */
		from: string;
		/** Start date for the statistics range (YYYY-MM-DD) */
		to: string;
	};
	'keywords.getByKeywordStats': {
		/** The ID of the keyword */
		keyword: string;
	};
	'keywords.getMandated': Record<string, never>;
	'keywords.searchKeywords': {
		/** The number of items to return per page. */
		limit?: number;
	};
	'keywords.updateByKeyword': {
		/** The ID of the keyword */
		keyword: string;
		/** Name */
		name?: string;
		/** Activate */
		is_active?: boolean;
		/** Message */
		message?: string;
		/** Days */
		numbers?: Array<number>;
		/** Title */
		title?: string;
	};
	'keywords.updateSubscribeToggleByKeywordByContact': {
		/** The ID of the keyword */
		keyword: string;
		/** The ID of the contact */
		contact: string;
	};
	'keywords.updateToggleByKeyword': {
		/** The ID of the keyword */
		keyword: string;
	};
	'messages.createByMessageMediaRetry': {
		/** The ID of the Message */
		message: string;
	};
	'messages.createByMessageMentionsByTaggingUserActivate': {
		/** The ID of the Message */
		message: string;
		/** The ID of the taggingUser */
		taggingUser: string;
	};
	'messages.createByMessageMentionsByTaggingUserCancel': {
		/** The ID of the Message */
		message: string;
		/** The ID of the taggingUser */
		taggingUser: string;
	};
	'messages.createByMessageMentionsByTaggingUserGotIt': {
		/** The ID of the Message */
		message: string;
		/** The ID of the taggingUser */
		taggingUser: string;
	};
	'messages.createByMessageRetry': {
		/** The ID of the Message */
		message: string;
	};
	'messages.createByMessageTranscriptManual': {
		/** ID of the message */
		message: number;
	};
	'messages.createByMessageTranscriptRetry': {
		/** ID of the message */
		message: number;
	};
	'messages.createCheck': {
		/** The message to check */
		message: string;
		/** Types of blacklist to check against */
		types: Array<string>;
	};
	'messages.createFilesUpload': {
		files: Array<FileInput>;
	};
	'messages.createForward': {
		/** ID of the inbox (team) */
		inbox_id?: number;
		/** ID of the message to forward */
		message_id?: number;
		/** Array of contact IDs to forward the message to */
		list_of_contacts?: Array<number>;
	};
	'messages.createMessages': {
		/** Number */
		number: string;
		/** Team ID */
		team_id: number;
		/** Message */
		message: string;
		sending_options?: {
			/** 'scaler' or 'local_presence' */
			smart_option?: string;
			/** Explicit number to send from (non-smart routing) */
			number_id?: number;
			/** Use 'sending_options_rcs' to send from RCS inbox */
			send_from?: 'sending_options_rcs';
			/** RCS team/inbox id when send_from is sending_options_rcs */
			team_id?: number;
		};
		/** Send At */
		send_at?: string;
		/** Url for media */
		media_url?: Array<string>;
		/** Conversation mute period (In hours) */
		mute_period?: number;
		/** Conversation lock period (In hours) */
		lock_period?: number;
		/** Is enable quiet hours сheck */
		enable_quiet_hours?: boolean;
		/** Emit realtime (WebSocket) updates for this message, so the Salesmsg inbox conversation list refreshes immediately instead of on the next reply or manual open. Disabled by default: for high-volume sending every message produces an extra realtime event, so enable it only when live inbox updates… */
		enable_realtime_updates?: boolean;
	};
	'messages.createMessagesByConversation': {
		/** Conversation id */
		conversation: number;
		/** Message */
		message: string;
		/** Send At */
		send_at?: string;
		/** Url for media */
		media_url?: Array<string>;
		/** Conversation mute period (In hours) */
		mute_period?: number;
		/** Conversation lock period (In hours) */
		lock_period?: number;
		/** Is enable quiet hours сheck */
		enable_quiet_hours?: boolean;
		/** Emit realtime (WebSocket) updates for this message, so the Salesmsg inbox conversation list refreshes immediately instead of on the next reply or manual open. Disabled by default: for high-volume sending every message produces an extra realtime event, so enable it only when live inbox updates… */
		enable_realtime_updates?: boolean;
	};
	'messages.createShortUrls': {
		url: string;
	};
	'messages.deleteByMessage': {
		/** The ID of the Message */
		message: string;
	};
	'messages.deleteDraft': {
		/** ID of the conversation */
		conversation_id: string;
		/** ID of the inbox */
		inbox_id: number;
		/** Type of the inbox */
		inbox_type: number;
	};
	'messages.getByConversationScheduledCount': {
		conversation: number;
	};
	'messages.getByMessageMediaDownload': {
		message: number;
	};
	'messages.getByMessageTranscript': {
		/** ID of the message */
		message: number;
	};
	'messages.getContacts': {
		/** Contacts */
		contacts: Array<number>;
		/** Team ID */
		team_id?: number;
		/** The number of items to return per page. */
		limit?: number;
		/** Before */
		before?: number;
	};
	'messages.getContactsByContactTeamsByTeam': {
		/** ID of the contact */
		contact: number;
		/** ID of the team */
		team: number;
		/** Number of messages to return */
		limit?: number;
		/** Return messages before this message ID */
		before?: number;
		/** Return messages after this message ID */
		after?: number;
		/** Return messages before or equal this message ID */
		beforeOrEqual?: number;
		/** Return messages after or equal this message ID */
		afterOrEqual?: number;
		/** Set messages offset */
		offsetAfter?: number;
		/** Whether to return a grouped response */
		grouped_response?: boolean;
	};
	'messages.getConversation': {
		/** ID of conversation */
		conversation: number;
		/** Limit */
		limit: number;
		/** Where message id is less than */
		before?: number;
		/** Is return grouped response */
		grouped_response?: boolean;
	};
	'messages.getDraftByConversationId': {
		/** ID of the conversation */
		conversationId: string;
		/** Type of the inbox */
		inbox_type: number;
		/** ID of the inbox */
		inbox_id: number;
	};
	'messages.getLastOutbound': Record<string, never>;
	'messages.getScheduled': {
		/** Page number */
		page?: number;
		/** Search text */
		term?: string;
	};
	'messages.listByConversation': {
		/** ID of the conversation */
		conversation: number;
		/** Number of messages per page */
		per_page: number;
		/** Page number */
		page: number;
		/** Include activity logs */
		with_activity_logs?: boolean;
		/** Only return scheduled messages */
		only_scheduled?: boolean;
		/** Message ID */
		message_id?: number;
	};
	'messages.listDraft': {
		/** Page number */
		page?: number;
		/** Number of items per page */
		per_page?: number;
		/** Inbox Type */
		inbox_type: number;
		/** ID of Inbox */
		inbox_id: number;
	};
	'messages.sendByConversation': {
		/** Conversation id */
		conversation: number;
		message: string;
		send_at?: string;
		media_url?: Array<{
			url: string;
		}>;
		enable_quiet_hours?: boolean;
	};
	'messages.sendByNumber': {
		number: string;
		team_id: number;
		message: string;
		send_at?: string;
		media_url?: Array<{
			url: string;
		}>;
	};
	'messages.updateByMessage': {
		/** ID of the message to update */
		message: number;
		/** New body of the message */
		body?: string;
		/** Media URL for MMS */
		media_url?: string;
		/** New scheduled time for the message */
		send_at?: string;
		stop_on_response?: boolean;
		is_contact_timezone?: boolean;
	};
	'numbers.createAssignInboxByTeam': {
		/** The ID of the Team */
		team: string;
		/** The IDs of the Numbers */
		numberIds: Array<number>;
	};
	'numbers.createByNumberAssignInboxByTeam': {
		/** The ID of the Number */
		number: string;
		/** The ID of the Team */
		team: string;
	};
	'numbers.createByNumberCallForwarding': {
		/** The ID of the Number */
		number: string;
		/** Is active */
		is_active: boolean;
		/** Extension */
		extension?: number | null;
		/** Play short message before the call */
		is_call_whisper?: boolean;
		/** A short message that plays before the call */
		call_whisper?: string | null;
		/** When enabled, you will be prompted to accept the call when answering the forwarded call */
		is_screening?: boolean;
	};
	'numbers.createByNumberUnassignFromInbox': {
		/** The ID of the Number */
		number: string;
		/** This parameter is preferred and is used in priority. The ID of reassignable number. Required if property 'reassign' is 'null' or not provided. */
		reassign_number_id?: number;
		/** Source type and source id to take number for reassigning, format: '{sourcePath}:{sourceId}'. Possibile values: App\\\Teams\\\Team:{your ID}. Required if 'reassign_number_id' is not provided */
		reassign?: string;
	};
	'numbers.createNumbers': {
		/** Number */
		number: string;
	};
	'numbers.createPft': {
		pft_number?: string;
	};
	'numbers.createUnassignedCreate': {
		/** Number */
		number: string;
		/** Number vendor id. If it`s not provided, then Organization's number vendor id will be used */
		number_vendor_id?: number;
		/** Vendor id */
		vendor_id?: string;
	};
	'numbers.deleteByNumberRelease': {
		/** The ID of the Number */
		number: string;
	};
	'numbers.getLookup': {
		/** Number */
		number: string;
	};
	'numbers.getShortcodes': Record<string, never>;
	'numbers.getVendors': Record<string, never>;
	'numbers.listVendorsIntegration': Record<string, never>;
	'numbers.querySearch': {
		/** Country code (Alpha-2 code) */
		country: string;
		/** The string to search for.. */
		search: string;
		/** Toll free. */
		toll_free?: boolean;
		/** Results limit */
		limit?: number;
	};
	'numbers.searchGetFromPool': {
		/** State code to search for numbers */
		state?: string;
		/** Limit the number of results */
		limit?: number;
	};
	'numbersLandline.createLandlineCreate': {
		/** Phone */
		phone?: string;
		/** Friendly name */
		friendly_name?: string;
		/** Street */
		street?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Activate */
		zip?: string;
	};
	'numbersLandline.createLandlineDocumentCreate': {
		/** Phone */
		phone: string;
	};
	'numbersLandline.createLandlineInboxUpdate': {
		/** Phone */
		landline_phone?: string;
		/** Phone to replace */
		phone_to_replace?: string;
	};
	'numbersLandline.createLandlineTeamCreate': {
		/** Phone */
		phone: string;
		/** Inbox Name */
		name: string;
		members?: Array<number>;
	};
	'numbersLandline.createLandlineVerifyRequest': {
		/** Phone */
		phone?: string;
	};
	'numbersLandline.deleteLandlineDelete': {
		/** Phone */
		phone: string;
	};
	'numbersLandline.getLandlineFetch': {
		/** Phone */
		phone: string;
	};
	'offHours.createBusinessHours': {
		/** Team ID */
		hourable_id?: string;
		/** Type */
		hourable_type?: string;
		/** Timezone */
		timezone?: string;
		/** Days */
		days?: Array<string>;
		/** Message */
		message?: string;
		/** Activate */
		is_active?: boolean;
	};
	'optInDataFiles.queryOptInDataOptInDataFilesValidate': {
		/** Opt-In Data File */
		file: FileInput;
	};
	'organizations.createAutoCloseDays': {
		auto_close_days?: number;
	};
	'organizations.createAutoCloseSetting': {
		auto_close_setting?: boolean;
	};
	'organizations.createAutoCloseUnsubscribe': {
		auto_close_setting?: boolean;
	};
	'organizations.createCallSettingsByTitle': {
		/** The title of the settings */
		title: string;
		is_active: boolean;
		/** Level of settings (e.g., 'organization', 'team', 'user') */
		level: string;
		/** ID of the level entity */
		level_id: number;
		/** ID of the organization */
		organization_id: number;
		/** Call settings to save */
		settings?: Record<string, SalesmsgJsonValue>;
	};
	'organizations.createCallStatus': {
		/** Is active */
		is_active?: boolean;
		/** Is active inbound */
		is_active_inbound?: boolean;
	};
	'organizations.createConversationHistorySettings': {
		/** Whether to use global conversation history */
		use_global_conversation_history: boolean;
	};
	'organizations.createMembersLogout': {
		/** IDs of users to logout */
		ids?: Array<number>;
		/** Whether to logout all members */
		all: boolean;
	};
	'organizations.createPhoneCheckerDisable': Record<string, never>;
	'organizations.createPhoneCheckerEnable': Record<string, never>;
	'organizations.createProfile': {
		/** Organization name to update */
		name: string;
	};
	'organizations.createSegmentsCreate': {
		name?: string;
		is_favorite?: boolean;
		filters?: {
			filtersList?: Array<{
				filters?: Array<{
					key?: string;
					operator?: string;
					value?: string;
				}>;
			}>;
		};
	};
	'organizations.createSetFallbackInboxByTeam': {
		/** The ID of the Team */
		team: string;
	};
	'organizations.createUpdateMessagingCanadaOnly': {
		/** Whether messaging should be restricted to Canada only */
		is_canada_only: boolean;
	};
	'organizations.deleteFallbackInbox': Record<string, never>;
	'organizations.deleteMembersByMember': {
		/** The ID of the member */
		member: string;
		/** Condirm delete action */
		confirm?: boolean;
		/** Contact id to reassign contacts */
		reassign_contacts_user_id?: number;
		/** Contact id to reassign teams/automations (workflows/textbots/campaigns) */
		reassign_teams_user_id?: number;
	};
	'organizations.deleteSegmentsByOrganizationFilterDelete': {
		/** The ID of the Organization filter */
		organizationFilter: string;
	};
	'organizations.getAnalytics': {
		/** Start date for analytics (format: Y-m-d) */
		from: string;
		/** End date for analytics (format: Y-m-d) */
		to: string;
		/** Timezone for the dates */
		timezone: string;
		/** Page number for inbox pagination */
		page?: number;
		/** Field to sort by */
		sort?: string;
		/** Sort order (asc or desc) */
		order?: 'asc' | 'desc';
	};
	'organizations.getCallSettings': {
		/** Level of settings (e.g., 'organization', 'team', 'user') */
		level: string;
		/** ID of the level entity */
		level_id: number;
		/** ID of the organization */
		organization_id: number;
	};
	'organizations.getCurrent': Record<string, never>;
	'organizations.getMembers': Record<string, never>;
	'organizations.getNumber': Record<string, never>;
	'organizations.getOrganizationAnalytics': {
		/** Start date for analytics (format: Y-m-d) */
		from: string;
		/** End date for analytics (format: Y-m-d) */
		to: string;
		/** Timezone for the dates */
		timezone: string;
		/** Page number for inbox pagination */
		page?: number;
		/** Field to sort by */
		sort?: string;
		/** Sort order (asc or desc) */
		order?: 'asc' | 'desc';
	};
	'organizations.getSettings': Record<string, never>;
	'organizations.getSubscription': Record<string, never>;
	'organizations.listCallQueueParticipantsByTeam': {
		/** ID of the team (optional) */
		team: number;
	};
	'organizations.listCallQueueParticipantsByTeamAcrossTeams': Record<
		string,
		never
	>;
	'organizations.listMultiorganizationsList': {
		search?: string;
		sortOrder?: string;
	};
	'organizations.patchSettings': {
		/** Featured Key */
		featureKey: string;
		/** Settings Key */
		settingsKey: string;
		/** Value */
		value: string;
		/** User ID */
		user: number;
	};
	'organizations.searchSegmentsSearch': {
		/** Page number */
		page?: number;
		/** Results per page */
		per_page?: number;
		/** Array of IDs */
		ids?: Array<number>;
		/** Indicates if soft deleted should be included */
		include_deleted?: boolean;
	};
	'organizations.updateDoubleOptIn': {
		/** Is active */
		is_active?: boolean;
	};
	'organizations.updateMembersByMember': {
		/** The ID of the member */
		member: string;
		/** The ID of the Member to Reassign */
		member_id?: number;
		/** Is Remove Seat */
		remove_seat?: number;
		/** New Member's role */
		role?: string;
		/** Indicates Use Organization Settings or Not */
		use_organization_settings?: boolean;
	};
	'organizations.updateSegmentsByOrganizationFilterUpdate': {
		/** The ID of the Organization filter */
		organizationFilter: string;
		name?: string;
		is_favorite?: boolean;
		filters?: {
			filtersList?: Array<{
				filters?: Array<{
					key?: string;
					operator?: string;
					value?: string;
				}>;
			}>;
		};
	};
	'organizationsInvitations.createInvites': {
		body: Array<{
			email?: string;
			role?: string;
			team_id?: number;
			team_ids?: Array<number>;
			/** Indicates Use Organization Settings or Not */
			use_organization_settings?: boolean;
		}>;
	};
	'organizationsInvitations.createInvitesByInvitation': {
		/** The ID of the invitation */
		invitation: string;
		/** Email */
		email?: string;
	};
	'organizationsInvitations.createInvitesByInvitationResend': {
		/** The ID of the invitation */
		invitation: string;
	};
	'organizationsInvitations.deleteInvitesByInvitation': {
		/** The ID of the invitation */
		invitation: string;
	};
	'organizationsInvitations.getInvites': Record<string, never>;
	'organizationsInvitations.getInvitesByInvitation': {
		/** ID of the invitation */
		invitation: number;
	};
	'savedReplies.create': {
		/** Title */
		title: string;
		/** Message */
		message?: string;
		/** Public */
		public: boolean;
		/** Interation id */
		integration_id?: number;
		/** Url for media */
		media_url?: string;
		/** Contact id */
		contact_id?: number;
	};
	'savedReplies.delete': {
		/** Canned message id */
		cannedMessage: string;
	};
	'savedReplies.get': {
		/** Canned message id */
		cannedMessage: string;
	};
	'savedReplies.list': {
		/** Integration id */
		integration_id?: string;
		/** Filter by title, message */
		search?: string;
		/** Results per page */
		length?: string;
		/** Page */
		page?: string;
		/** Contact id */
		contact_id?: string;
	};
	'savedReplies.patchByCannedMessageFavorite': {
		/** Canned Message ID */
		cannedMessage: number;
		favorite: boolean;
	};
	'savedReplies.searchSearch': {
		/** Integration id */
		integration_id?: string;
		/** Filter by title, message */
		search?: string;
		/** Results per page */
		length?: string;
		/** Page */
		page?: string;
		/** Contact id */
		contact_id?: string;
	};
	'savedReplies.update': {
		/** Canned message id */
		cannedMessage: string;
		/** Title */
		title: string;
		/** Message */
		message?: string;
		/** Public */
		public: boolean;
		/** Integration id */
		integration_id?: number;
		/** Media url */
		media_url?: string;
		/** Contact id */
		contact_id?: number;
	};
	'tags.createContactByContactCreate': {
		/** The ID of the Contact */
		contact: number;
		/** Tag label */
		label: string;
	};
	'tags.createTags': {
		/** Tag label */
		label: string;
	};
	'tags.deleteByTag': {
		/** Tag id */
		tag: number;
	};
	'tags.deleteContactByContactByTag': {
		/** The ID of the Contact */
		contact: string;
		/** The ID of the Tag */
		tag: string;
	};
	'tags.deleteTags': {
		/** The IDs of the Tags */
		ids?: Array<number>;
		/** Delete All */
		delete_all?: boolean;
	};
	'tags.getByTag': {
		/** The ID of the Tag */
		tag: string;
	};
	'tags.getTags': {
		/** Sort by field (name, label, etc) */
		sortBy?: string;
		/** Sorting order */
		sortOrder?: 'asc' | 'desc';
		/** Page number */
		page?: number;
		/** Tag label */
		search?: string;
		/** The IDs of the Tags to exclude from searching */
		exclude?: Array<number>;
		/** The IDs of the Tags to include */
		ids?: Array<number>;
		/** Results per page */
		length?: number;
	};
	'tags.listPaginated': {
		/** Sort by field (name, label, etc) */
		sortBy?: string;
		/** Sorting order */
		sortOrder?: 'asc' | 'desc';
		/** Page number */
		page?: number;
		/** Tag label */
		search?: string;
		/** The IDs of the Tags to exclude from searching */
		exclude?: Array<number>;
		/** The IDs of the Tags to include */
		ids?: Array<number>;
		/** Results per page */
		length?: number;
	};
	'tags.searchSearch': {
		/** Term */
		term: string;
		/** Per Page */
		per_page: number;
		/** Page */
		page: number;
		/** The IDs of the Tags */
		exclude?: Array<number>;
	};
	'tags.updateByTag': {
		/** Tag id */
		tag: number;
		/** Tag label */
		label: string;
	};
	'tags.updateContactByContactByTag': {
		/** The ID of the Contact */
		contact: string;
		/** The ID of the Tag */
		tag: string;
	};
	'teams.createByTeam': {
		/** Team ID */
		team: number;
		/** Name */
		name: string;
	};
	'teams.createByTeamAssigmentSettings': {
		/** ID of the team */
		team: number;
		manual?: {
			default_user_id?: number;
			enabled?: boolean;
			smart_assignment_enabled?: boolean;
			smart_assignment_positive?: number;
			smart_assignment_neutral?: number;
			smart_assignment_negative?: number;
		};
		round_robin?: {
			enabled?: boolean;
			users?: Array<number>;
		};
		hubspot_assignment?: {
			enabled?: boolean;
			integration_assignment_field?: string;
		};
	};
	'teams.createByTeamCallSettingsAudio': {
		team: number;
		/** Audio file */
		file: FileInput;
		call_setting_name?: string;
		name?: string;
		is_make_active?: boolean;
	};
	'teams.createByTeamCallSettingsByTitle': {
		/** ID of the team */
		team: number;
		/** The title of the settings */
		title: string;
		is_active: boolean;
		/** Level of settings (e.g., 'organization', 'team', 'user') */
		level: string;
		/** ID of the level entity */
		level_id: number;
		/** ID of the organization */
		organization_id: number;
		/** Call settings to save */
		settings?: Record<string, SalesmsgJsonValue>;
	};
	'teams.createByTeamConversationHistorySettings': {
		/** ID of the team */
		team: number;
		use_global_conversation_history?: boolean;
		use_conversation_history?: boolean;
	};
	'teams.createByTeamMakeDefault': {
		/** Team ID */
		team: number;
	};
	'teams.createByTeamMakeDefaultForByMember': {
		/** Team ID */
		team: number;
		/** Member ID */
		member: number;
	};
	'teams.createByTeamMembers': {
		/** Team id */
		team: number;
		/** The IDs of the Members */
		members?: Array<{
			id?: number;
		}>;
	};
	'teams.createByTeamMute': {
		/** ID of the team */
		team: number;
		/** True to mute, false to unmute */
		is_muted?: boolean;
	};
	'teams.createByTeamNumbers': {
		/** ID of the team */
		team: number;
		/** The phone number to add */
		number?: string;
		/** The vendor ID of the number */
		number_vendor_id?: string;
		/** The vendor ID */
		vendor_id?: string;
		/** Whether this is a mobile number (required for GB mobile numbers) */
		is_mobile?: boolean;
	};
	'teams.createByTeamRoundRobinUsers': {
		/** ID of the team */
		team: number;
		/** Array of user IDs to be included in round robin */
		users: Array<number>;
	};
	'teams.createFavorite': {
		/** Type of the inbox */
		inbox_type: string;
		/** ID of the inbox */
		inbox_id: number;
		/** Whether to mark as favorite or not */
		favorite: boolean;
	};
	'teams.createGroupsByTeamsGroupAddTeams': {
		/** Teams Group ID */
		teamsGroup: number;
		/** Team IDs */
		teamIds: Array<number>;
	};
	'teams.createGroupsCreate': {
		/** Name */
		name: string;
		/** Description */
		description: string;
		/** Team IDs */
		teamIds: Array<number>;
	};
	'teams.createGroupsMoveTeam': {
		team_id?: number;
		from_group_id?: number;
		to_group_id?: number;
	};
	'teams.createSort': {
		/** Array of team IDs in the desired order */
		sort: Array<{
			/** Team ID */
			id?: number;
			/** Sort order */
			type?: string;
		}>;
	};
	'teams.createTeams': {
		/** Number */
		number: string;
		/** Name */
		name: string;
		/** Number Vendor ID */
		number_vendor_id: number;
		/** Member IDs */
		members: Array<number>;
		/** Vendor ID */
		vendor_id?: string;
	};
	'teams.createUnassigned': {
		/** Name */
		name: string;
		/** Number IDs */
		numberIds: Array<number>;
		/** Vendor ID */
		vendor_id?: string;
		/** Member IDs */
		members?: Array<number>;
	};
	'teams.deleteByTeam': {
		/** Team ID */
		team: number;
		/** Re-Assign Team ID */
		reassign: string;
	};
	'teams.deleteByTeamMembersByMember': {
		/** Team */
		team: number;
		/** Member */
		member: number;
	};
	'teams.deleteGroupsByTeamsGroup': {
		/** Teams Group ID */
		teamsGroup: number;
	};
	'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam': {
		/** Teams Group ID */
		teamsGroup: number;
		/** Team ID */
		team: number;
	};
	'teams.getByTeam': {
		/** Team ID */
		team: number;
		/** Indicates if we need to calculate and include sending options */
		include_sending_options?: boolean;
	};
	'teams.getByTeamAssigmentSettings': {
		/** ID of the team */
		team: number;
	};
	'teams.getByTeamAssigmentSettingsHubspotFields': {
		/** Whether to ignore cache */
		cash_ignore?: boolean;
		team: number;
	};
	'teams.getByTeamCallSettings': {
		/** ID of the team */
		team: number;
		/** Level of settings (e.g., 'organization', 'team', 'user') */
		level: string;
		/** ID of the level entity */
		level_id: number;
		/** ID of the organization */
		organization_id: number;
	};
	'teams.getByTeamDefaultAssignee': {
		/** Team ID */
		team: number;
	};
	'teams.getByTeamMembers': {
		/** Team */
		team: number;
		/** Filter by user's first_name or last_name */
		query?: string;
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
	};
	'teams.getByTeamNumbers': {
		/** Team ID */
		team: number;
	};
	'teams.getByTeamQueueByCallSid': {
		/** ID of the team */
		team: number;
		/** Twilio Call SID */
		callSid: string;
	};
	'teams.getByTeamRoundRobinUsers': {
		/** ID of the team */
		team: number;
	};
	'teams.getGroupsByTeamsGroup': {
		/** Teams Group ID */
		teamsGroup: number;
	};
	'teams.getGroupsList': Record<string, never>;
	'teams.getGroupsPersonal': Record<string, never>;
	'teams.getPersonal': {
		/** With Unified */
		withUnified?: string;
	};
	'teams.getSort': Record<string, never>;
	'teams.getSorted': Record<string, never>;
	'teams.getTeams': {
		/** Results limit */
		limit?: number;
		/** Show only those teams where current user is added as member */
		has_membership?: boolean;
		/** Exclude unverified toll-free numbers: unverified, declined, blocked */
		exclude_unverified?: boolean;
		/** Exclude deprioritized numbers for Smart Inboxes */
		exclude_deprioritized?: boolean;
	};
	'teams.listAll': {
		/** Results limit */
		limit?: number;
		/** Show only those teams where current user is added as member */
		has_membership?: boolean;
		/** Exclude unverified toll-free numbers: unverified, declined, blocked */
		exclude_unverified?: boolean;
		/** Exclude deprioritized numbers for Smart Inboxes */
		exclude_deprioritized?: boolean;
	};
	'teams.searchByTeamMembersSearch': {
		/** Team */
		team: number;
		/** Search user by first_name, last_name, email, number) */
		term: string;
		/** Member's user id is not equal */
		assigned: number;
		/** Limit */
		limit?: number;
		/** Offset */
		offset?: number;
	};
	'teams.searchSearch': {
		/** The maximum number of teams that you want returned from this call. */
		per_page?: number;
		/** Page */
		page?: number;
		/** The string to search for. */
		term: string;
	};
	'teams.updateByTeamCallSettings': {
		/** Team ID */
		team: number;
		/** Voice Toggle */
		voice?: boolean;
		/** Outbound Voice Toggle */
		voice_outbound?: boolean;
		/** Use Organization Settings Toggle */
		use_organization_call_settings?: boolean;
	};
	'teams.updateByTeamChangeOwner': {
		/** Team */
		team: number;
		/** Member ID */
		owner_id: number;
	};
	'teams.updateByTeamColorCoding': {
		team: number;
		enabled?: SalesmsgJsonValue;
	};
	'teams.updateByTeamDefaultAssignee': {
		/** Team ID */
		team: number;
		/** Member ID */
		user_id: number;
	};
	'teams.updateByTeamGeoMatch': {
		/** Team ID */
		team: number;
	};
	'teams.updateByTeamHubspot': {
		/** Team ID */
		team: number;
	};
	'teams.updateByTeamRoundRobin': {
		/** Team ID */
		team: number;
	};
	'teams.updateGroupsByTeamsGroup': {
		/** Teams Group ID */
		teamsGroup: number;
		/** Name */
		name: string;
		/** Description */
		description: string;
		/** Team IDs */
		teamIds: Array<number>;
	};
	'teams.updateUpdateEmailsToSms': {
		/** Items to update */
		items?: Array<{
			/** Email */
			email?: string;
			/** IDs of teams */
			team_ids?: Array<number>;
		}>;
	};
	'triggers.createTest': {
		/** The ID of Integration */
		integration_id?: number;
		/** Number */
		number: string;
		/** The ID of the Number */
		number_id: number;
		/** Send from RCS inbox (team) */
		team_id?: number;
		/** Message */
		message?: string;
		/** The url of the media */
		mediaUrl?: Array<string>;
		/** The list of Tags */
		tags?: Array<number>;
	};
	'triggers.createTriggers': {
		/** Name */
		name?: string;
		/** Message */
		message?: string;
		/** Keep track of conversions? */
		is_track_conversion?: boolean;
		/** The ID of the Conversation */
		conversion_id?: number;
		/** Number ID */
		number_id?: number;
		/** Send from configuration */
		send_from?: {
			type?: string;
			options?: {
				/** Team ID (required for RCS sender and smart inbox) */
				team_id?: number;
				/** Number ID (required for send_from_number) */
				number_id?: number;
				/** Smart inbox option (required for smart inbox) */
				smart_option?: string;
			};
		};
	};
	'triggers.deleteByTrigger': {
		/** The ID of the Trigger */
		trigger: number;
	};
	'triggers.deleteTriggers': {
		/** Trigger IDs */
		ids: Array<number>;
		/** Bulk all */
		bulk_all?: boolean;
	};
	'triggers.getByTrigger': {
		/** The ID of the Trigger */
		trigger: number;
	};
	'triggers.getContactsByTrigger': {
		/** The ID of the Trigger */
		trigger: number;
		/** Filter */
		filter?: string;
		/** The page of a collection to return. */
		page?: number;
		/** The number of items to return per page. */
		length?: number;
	};
	'triggers.getContactsByTriggerExport': {
		/** The ID of the Trigger */
		trigger: number;
		/** Filter */
		filter?: string;
	};
	'triggers.listTriggers': Record<string, never>;
	'triggers.searchSearch': {
		/** The maximum number of messages that you want returned from this call. */
		limit?: number;
		/** The string to search for. */
		term: string;
	};
	'triggers.updateByTrigger': {
		/** The ID of the Trigger */
		trigger: number;
		/** Name */
		name?: string;
		/** Message */
		message?: string;
		/** Number ID */
		number_id?: number;
	};
	'triggers.updateToggleByTrigger': {
		/** The ID of the Trigger */
		trigger: number;
	};
	'users.createAssignInboxRequest': Record<string, never>;
	'users.createAwayStatus': {
		/** True if user is away, false otherwise */
		away_status?: boolean;
	};
	'users.createFeedback': {
		/** User's feedback message */
		feedback?: string;
		/** Path where the feedback was submitted from */
		path?: string;
	};
	'users.createMessageSignature': {
		/** The message signature text */
		signature?: string;
		/** Whether the signature is active */
		is_active?: boolean;
	};
	'users.createProfile': {
		/** First name */
		first_name: string;
		/** Last name */
		last_name: string;
		/** Email */
		email?: string;
		/** Number */
		number?: string;
	};
	'users.createToggleRecordAutomatically': {
		/** Record Automatically flag. */
		isRecordAutomatically?: boolean;
	};
	'users.createUiSettingsSync': {
		/** Source Type */
		source_type: string;
		/** Settings Items: array or object */
		items: Array<SalesmsgJsonValue> | Record<string, SalesmsgJsonValue>;
	};
	'users.getAccessRequests': Record<string, never>;
	'users.getAssignInboxRequest': Record<string, never>;
	'users.getBusinessHours': Record<string, never>;
	'users.getByUser': {
		/** The ID of the User */
		user: number;
	};
	'users.getConfig': Record<string, never>;
	'users.getIntegration': Record<string, never>;
	'users.getMe': Record<string, never>;
	'users.getMessageSignature': Record<string, never>;
	'users.getPermissions': Record<string, never>;
	'users.getProfile': Record<string, never>;
	'users.getSettings': Record<string, never>;
	'users.getUiSettingsByType': {
		/** UI Settings Type */
		type: string;
	};
	'users.getUser': Record<string, never>;
	'users.getUsers': Record<string, never>;
	'users.listRoles': Record<string, never>;
	'users.listUiSettings': Record<string, never>;
	'users.patchSettings': {
		/** Key of the feature */
		featureKey: string;
		/** Settings key */
		settingsKey: string;
		/** Settings value */
		value?: string;
	};
	'users.patchSettingsMultiple': {
		body: Array<{
			featureKey?: string;
			settingsKey?: string;
			value?: string;
		}>;
	};
	'users.searchSearch': {
		/** Term */
		term: string;
		/** Per Page */
		per_page: number;
		/** Page */
		page: number;
		/** The IDs of the Contacts */
		exclude?: Array<number>;
	};
	'users.updateTeam': {
		/** Team ID */
		id?: number;
	};
	'voice.createIvrGreetingByTeam': {
		/** The ID of the team */
		team: number;
		/** The audio file for the IVR greeting */
		file: FileInput;
		/** The name of the IVR greeting */
		name?: string;
		is_make_active?: boolean;
	};
	'voice.createIvrSettingsByTeam': {
		/** The ID of the team */
		team: number;
		/** Whether the IVR setting is active */
		is_active: boolean;
		/** Whether to use after hours settings */
		use_after_hours?: boolean | null;
		menu_options: Array<{
			keys?: Array<{
				key: number;
				destination: 'ENUM_VALUES_HERE';
				/** For send_sms destination: object with message, media_url, images_url, etc. */
				value: SalesmsgJsonValue;
			}>;
		}>;
		/** The default action for the IVR */
		default_action: 'ENUM_VALUES_HERE';
	};
	'voice.createVoicemailDropsUpload': {
		/** Audio File */
		file: FileInput;
		name?: string;
	};
	'voice.createVoicemailGreetingUploadByTeam': {
		/** The ID of the Team */
		team: number;
		/** The voicemail greeting audio file */
		file: FileInput;
		/** The name of the voicemail greeting */
		name?: string;
		/** The type of the voicemail greeting */
		type?: string;
		/** Make voicemail greeting active if true */
		is_make_active?: boolean;
	};
	'voice.createVoicemailSettingsByTeam': {
		/** The ID of the Team. */
		team: number;
		/** Enable/disable settings */
		is_active?: boolean;
		/** The ID of the greeting for regular business hours */
		open_hours_greeting_id?: number;
		/** The ID of the greeting for regular after hours */
		after_hours_greeting_id?: number;
		/** Send recording of voicemails by email */
		is_send_via_email?: boolean;
		/** Send incoming calls straight to voicemail */
		is_directly_voicemail?: boolean;
		/** The amount of time in seconds before sending call to voicemail */
		ring_duration?: number;
	};
	'voice.deleteIvrGreetingByGreeting': {
		/** The ID of the IVR greeting to delete */
		greeting: number;
	};
	'voice.deleteVoicemailDropsDeleteByVoicemailDrop': {
		/** The ID of the Voicemail Drop Audiofile. */
		voicemailDrop: number;
	};
	'voice.deleteVoicemailGreetingDeleteByGreeting': {
		/** The ID of the Voicemail Greeting to delete */
		greeting: number;
	};
	'voice.getIvrGreetingSynthesize': {
		/** The text message to synthesize */
		message: string;
	};
	'voice.getVoicemailGreetingSynthesize': {
		/** The text message to synthesize */
		message: string;
	};
	'voice.listVoicemailDrops': Record<string, never>;
	'voice.updateIvrGreetingByGreeting': {
		/** The ID of the IVR greeting */
		greeting: number;
		/** The new name for the ivr greeting */
		name?: string;
	};
	'voice.updateVoicemailDropsUpdateByVoicemailDrop': {
		/** The ID of the Voicemail Drop Audiofile. */
		voicemailDrop: number;
		name?: string;
	};
	'voice.updateVoicemailGreetingUpdateByGreeting': {
		/** The ID of the Voicemail Greeting */
		greeting: number;
		/** The new name for the voicemail greeting */
		name?: string;
	};
	'websiteChat.createChats': {
		/** Header */
		header?: string;
		/** Phone */
		phone?: string;
		/** Team ID */
		team_id?: string;
		/** Button */
		button?: string;
		/** Color */
		color?: string;
		/** Message */
		message?: string;
		/** Activate */
		status?: boolean;
		/** Domains */
		domains?: Array<string>;
		/** Array of Tag IDs */
		tags?: Array<number>;
	};
	'websiteChat.createStatus': {
		/** Enable */
		status?: boolean;
	};
	'websiteChat.getChats': Record<string, never>;
};

export type SalesmsgOperationOutputs = {
	'analytics.getAnalyticsCalling': {
		statistic?: Array<SalesmsgCallingStatistic> | null;
		charts?: Array<SalesmsgCallingChartData> | null;
	};
	'analytics.queryAnalyticsCreditsUsageDetails': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.createByAttachment': SalesmsgAttachmentResource;
	'attachments.createConvert': SalesmsgAttachmentResource;
	'attachments.createDownload': FileOutput;
	'attachments.createDownloadLink': {
		link?: string | null;
	};
	'attachments.createUpload': SalesmsgAttachmentResource;
	'attachments.deleteAttachments': {
		status?: string | null;
	};
	'attachments.getPreview': SalesmsgAttachmentResource;
	'attachments.getRecently': {
		attachments?: Array<SalesmsgAttachmentResource> | null;
	};
	'attachments.getUploadInfo': {
		size_limit?: Array<{
			default?: number | null;
			video?: number | null;
			vcard?: number | null;
			image?: number | null;
			audio?: number | null;
		}> | null;
	};
	'attachments.listList': {
		/** List of attachments sorted by type */
		attachments?: Array<SalesmsgAttachmentResource> | null;
		/** Total space used by attachments in megabytes */
		space_used?: number | null;
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		per_page?: number | null;
		/** Total number of attachments */
		total?: number | null;
	};
	'attachments.searchSearch': Array<SalesmsgAttachmentResource>;
	'billing.getAutoRecharge': {
		id?: number | null;
		organization_id?: number | null;
		is_active?: boolean | null;
		amount?: number | null;
		amount_in_credits?: number | null;
		threshold?: number | null;
		threshold_in_credits?: number | null;
		source?: string | null;
		backup?: string | null;
		failure?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'broadcasts.createBroadcasts': SalesmsgBroadcast;
	'broadcasts.createFields': {
		broadcastFields?: Record<string, SalesmsgJsonValue> | null;
	};
	'broadcasts.createTest': {
		status?: string | null;
		message?: string | null;
	};
	'broadcasts.deleteById': {
		status?: string | null;
	};
	'broadcasts.getById': SalesmsgBroadcast;
	'broadcasts.getContactsByBroadcast': SalesmsgContactResource;
	'broadcasts.getContactsByBroadcastExport': {
		url?: string | null;
	};
	'broadcasts.getFailedByBroadcastId': Array<SalesmsgFailedMessages>;
	'broadcasts.getSchedule': Array<string>;
	'broadcasts.listBroadcasts': Array<SalesmsgBroadcast>;
	'broadcasts.queryAll': Array<SalesmsgAllBroadcast>;
	'broadcasts.queryCountEstimatedCredits': {
		count?: number | null;
	};
	'broadcasts.updateByBroadcastByStatus': SalesmsgBroadcast;
	'broadcasts.updateByBroadcastId': SalesmsgBroadcast;
	'broadcastsRecurring.deleteRecurringByTemplateBroadcastDelete': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'broadcastsRecurring.updateRecurringByBroadcastStopAllFuture': SalesmsgBroadcast;
	'broadcastsRecurring.updateRecurringByTemplateBroadcastActive': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastFinish': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastInactive': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'broadcastsRecurring.updateRecurringByTemplateBroadcastRename': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'callHistory.getCallHistory': {
		data?: Array<Record<string, SalesmsgJsonValue>> | null;
		meta?: Record<string, SalesmsgJsonValue> | null;
	};
	'callHistory.getStatistics': {
		total_messages?: number | null;
		total_unread_messages?: number | null;
		total_unread_inbound_calls?: number | null;
		total_unread_outbound_calls?: number | null;
		total_unread_outbound_answered?: number | null;
		total_unread_outbound_no_answered?: number | null;
		total_unread_inbound_answered?: number | null;
		total_unread_inbound_missed?: number | null;
		total_unread_inbound_voicemail?: number | null;
	};
	'contactImport.createImportFinishByContactImport': SalesmsgMe;
	'contactImport.createImportList': {
		firstRow?: Array<string> | null;
		previewRows?: Array<string> | null;
		options?: Array<{
			key?: string | null;
			name?: string | null;
		}> | null;
		autoDetectedRowOptions?: Array<{
			email?: string | null;
			number?: string | null;
		}> | null;
	};
	'contactImport.createImportRequestReviewByContactImport': {
		success?: boolean | null;
		message?: string | null;
	};
	'contactImport.createImportStartByContactImport': {
		success?: boolean | null;
		message?: string | null;
		import_id?: number | null;
	};
	'contactImport.createImportUpload': {
		firstRow?: Array<string> | null;
		previewRows?: Array<string> | null;
		options?: Array<{
			key?: string | null;
			name?: string | null;
		}> | null;
		autoDetectedRowOptions?: Array<{
			email?: string | null;
			number?: string | null;
		}> | null;
	};
	'contactImport.deleteImportByContactImport': Array<string>;
	'contactImport.getImportProgressByContactImport': {
		id?: number | null;
	};
	'contactImport.getImportStatus': {
		allowed?: boolean | null;
	};
	'contactImport.listImport': {
		data?: Array<SalesmsgContactImportResource> | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'contacts.create': SalesmsgContactResource;
	'contacts.createBlockByContact': SalesmsgContactResource;
	'contacts.createByContactLink': SalesmsgContactResource;
	'contacts.createByContactTags': SalesmsgContactResource;
	'contacts.createFields': {
		contact_fields?: {
			id?: number | null;
			user_id?: number | null;
			organization_id?: number | null;
			active_fields?: Array<{
				id?: number | null;
				user_id?: number | null;
				organization_id?: number | null;
				active_fields?: string | null;
			}> | null;
		} | null;
	};
	'contacts.createMergeDuplicateResolve': {
		contact?: SalesmsgContactResource | null;
	};
	'contacts.createNoteByContactCreate': SalesmsgAppContactNoteResource;
	'contacts.createOptInRequestByConversation': {
		contact?: SalesmsgContactResource | null;
		message?: SalesmsgMessageResource | null;
	};
	'contacts.createTags': Array<{
		id?: number | null;
		owner_id?: number | null;
		organization_id?: number | null;
		label?: string | null;
		name?: string | null;
		type?: string | null;
		classname?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}>;
	'contacts.createUnblockByContact': SalesmsgContactResource;
	'contacts.delete': Array<string>;
	'contacts.deleteContacts': Array<string>;
	'contacts.deleteNoteByNote': {
		message?: string | null;
	};
	'contacts.deleteTagsRemove': {
		contacts?: Array<number> | null;
		tags?: Array<number> | null;
	};
	'contacts.filter': {
		data?: Record<string, SalesmsgJsonValue> | null;
	};
	'contacts.get': SalesmsgContactResource;
	'contacts.getByContactConversationHistoryMessages': {
		data?: Array<Record<string, SalesmsgJsonValue>> | null;
		meta?: Record<string, SalesmsgJsonValue> | null;
	};
	'contacts.getByContactConversations': SalesmsgConversationResource;
	'contacts.getCustomFieldsByContact': {
		data?: Array<{
			id?: number | null;
			name?: string | null;
			field_key?: string | null;
			visiable?: number | null;
			type?: string | null;
			value?: {
				type?: string | null;
				value?: string | null;
			} | null;
		}> | null;
	};
	'contacts.getExport': {
		/** Download link; null when queued. */
		url?: string | null;
		/** True when the export is queued. */
		queued?: boolean | null;
		/** Number of exported contacts. */
		records_count?: number | null;
	};
	'contacts.getFilters': {
		filters?: Array<Record<string, SalesmsgJsonValue>> | null;
		operators?: Array<string> | null;
	};
	'contacts.getFiltersOptInStatuses': Array<{
		key?: string | null;
		label?: string | null;
	}>;
	'contacts.getFiltersRegions': Array<Record<string, SalesmsgJsonValue>>;
	'contacts.getFiltersTimeZones': Array<{
		key?: string | null;
		label?: string | null;
	}>;
	'contacts.getMergeAllCount': {
		/** Number of duplicate contacts */
		duplicate_count?: number | null;
		/** Number of unlinked contacts */
		unlinked_count?: number | null;
	};
	'contacts.getMergeDuplicatePair': Array<SalesmsgContactResource>;
	'contacts.getTagsByTag': SalesmsgContactResource;
	'contacts.list': {
		data?: Array<SalesmsgContactResource> | null;
		meta?: Record<string, SalesmsgJsonValue> | null;
	};
	'contacts.listMergeDuplicate': {
		data?: Array<SalesmsgContactResource> | null;
		meta?: Record<string, SalesmsgJsonValue> | null;
	};
	'contacts.listMergeUnlinked': {
		data?: Array<SalesmsgContactResource> | null;
		meta?: Record<string, SalesmsgJsonValue> | null;
	};
	'contacts.patchByContactFields': SalesmsgContactResource;
	'contacts.patchNoteByNote': SalesmsgAppContactNoteResource;
	'contacts.queryBulkCheck': {
		status?: string | null;
	};
	'contacts.queryByIds': {
		data?: Record<string, SalesmsgJsonValue> | null;
	};
	'contacts.queryFiltersCount': {
		count?: number | null;
		invalid_count?: number | null;
		invalid_breakdown?: {
			invalid_reason?: number | null;
			blocked?: number | null;
			opted_out?: number | null;
			not_allowed?: number | null;
		} | null;
		packages?: number | null;
		is_valid?: boolean | null;
	};
	'contacts.queryFiltersSkippedCount': {
		count?: number | null;
		invalid_breakdown?: {
			invalid_reason?: number | null;
			blocked?: number | null;
			opted_out?: number | null;
			not_allowed?: number | null;
		} | null;
		packages?: number | null;
		is_valid?: boolean | null;
	};
	'contacts.queryLookupStatistics': {
		all_count?: number | null;
		unchecked_count?: number | null;
		landline_count?: number | null;
		checked_count?: number | null;
		voip_count?: number | null;
		mobile_count?: number | null;
		undefined_count?: number | null;
		invalid_count?: number | null;
		valid_count?: number | null;
	};
	'contacts.queryTagCount': Record<string, SalesmsgJsonValue>;
	'contacts.queryValidateNumber': boolean;
	'contacts.queryValidation': string;
	'contacts.searchSearch': {
		results?: Array<SalesmsgContactResource> | null;
		total?: number | null;
	};
	'contacts.update': SalesmsgContactResource;
	'contacts.updateAttributes': Array<SalesmsgContactResource>;
	'contacts.updateBulk': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.updateByContactCustomFields': SalesmsgContactResource;
	'contacts.updateOptInByContact': SalesmsgContactResource;
	'contacts.updateOptOut': SalesmsgContactResource;
	'contacts.updateOptOutBulk': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.updateOptOutByContact': SalesmsgContactResource;
	'conversations.createByConversationReassign': SalesmsgConversationResource;
	'conversations.createByConversationSwitch': {
		id?: number | null;
		filter?: string | null;
		unread?: number | null;
	};
	'conversations.createFavorite': {
		type?: string | null;
		message?: string | null;
	};
	'conversations.deleteBatchClose': Array<SalesmsgConversationResource>;
	'conversations.get': SalesmsgConversationResource;
	'conversations.getByConversationExport': {
		/** URL to download the exported file */
		url?: string | null;
	};
	'conversations.getDowngradeStatistic': {
		/** Number of closed conversations */
		conversation_closed_count?: number | null;
	};
	'conversations.getFindByContacts':
		| SalesmsgConversationResource
		| {
				/** Salesmsg accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.list': Array<SalesmsgConversationResource>;
	'conversations.listFiltersList': Array<{
		key?: string | null;
		value?: string | null;
	}>;
	'conversations.listOrdersList': Array<{
		key?: string | null;
		label?: string | null;
	}>;
	'conversations.patchByConversationMessagesMarkRead': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.queryTeamsNumber': SalesmsgNumberResource;
	'conversations.searchSearch': {
		results?: Array<SalesmsgConversationResource> | null;
		/** Total count of matching conversations (before pagination) */
		total?: number | null;
		/** Error messages; null on success */
		errors?: Array<string> | null;
	};
	'conversations.start': {
		id?: number | null;
		inbox_id?: number | null;
		contact_id?: number | null;
		user_id?: number | null;
		last_message_at?: string | null;
		last_read_at?: string | null;
		started_at?: string | null;
		closed_at?: string | null;
		contact?: {
			id?: number | null;
			owner_id?: number | null;
			color?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			email?: string | null;
			photo_url?: string | null;
			number?: string | null;
			country?: string | null;
			country_calling_code?: string | null;
			national_number?: string | null;
			formatted_number?: string | null;
			opt_out?: string | null;
			opt_out_at?: string | null;
			opt_in_request_at?: string | null;
			opt_in_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			integration_vendor_id?: string | null;
			prevent_autolink?: boolean | null;
			integration?: {
				id?: number | null;
				key?: string | null;
				name?: string | null;
				photo_url?: string | null;
			} | null;
			tags?: Array<Array<SalesmsgContactTagResource>> | null;
		} | null;
		owner?: {
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			photo_url?: string | null;
			email?: string | null;
		} | null;
		recent_message?: Array<{
			id?: number | null;
			body?: string | null;
			user_id?: number | null;
			type?: string | null;
			sent_at?: string | null;
			status?: string | null;
		}> | null;
	};
	'conversations.updateBatchQueueClose': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateBatchQueueFavorite': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateBatchQueueNeedResponse': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateBatchQueueOpen': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateBatchQueueRead': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateBatchQueueReassign': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateBatchQueueUnread': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.updateByConversation': SalesmsgConversationResource;
	'conversations.updateByConversationClose': SalesmsgConversationResource;
	'conversations.updateByConversationNeedResponse': SalesmsgConversationResource;
	'conversations.updateByConversationOpen': SalesmsgConversationResource;
	'conversations.updateByConversationRead': SalesmsgConversationResource;
	'conversations.updateByConversationUnread': SalesmsgConversationResource;
	'conversions.createConversions': SalesmsgConversionResource;
	'conversions.listConversions': Array<SalesmsgConversionResource>;
	'customFields.createField': {
		status?: string | null;
		data?: SalesmsgCustomFieldResource | null;
	};
	'customFields.deleteFieldByCustomField': {
		status?: string | null;
		data?: SalesmsgCustomFieldResource | null;
	};
	'customFields.getByCustomField': SalesmsgCustomFieldResource;
	'customFields.getFields': {
		data?: Array<SalesmsgCustomFieldResource> | null;
	};
	'customFields.getTypes': {
		data?: {
			/** List of available custom field types */
			types?: Array<string> | null;
		} | null;
	};
	'customFields.updateFieldByCustomField': {
		status?: string | null;
		data?: SalesmsgCustomFieldResource | null;
	};
	'followUp.createFollowup': Record<string, SalesmsgJsonValue>;
	'groups.createCreateIntegrationGroup': SalesmsgGroupResource;
	'groups.createGroups': SalesmsgGroupResource;
	'groups.deleteByGroupId': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'groups.deleteClientMappingByOrganization': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'groups.getImportIntegrationTeams': {
		success?: string | null;
	};
	'groups.getIntegrationTeams': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'groups.getRefreshIntegrationTeamContactsByGroup': {
		success?: string | null;
	};
	'groups.listGroups': Array<SalesmsgGroupResource>;
	'groups.updateMapClientByOrganization': {
		status?: string | null;
		info?: string | null;
	};
	'groups.updateUpdate': SalesmsgGroupResource;
	'keywords.createKeywords': SalesmsgKeywordResource;
	'keywords.deleteByKeyword': Array<string>;
	'keywords.deleteKeywords': {
		action?: string | null;
		ids?: Array<number> | null;
	};
	'keywords.getByKeyword': SalesmsgKeywordResource;
	'keywords.getByKeywordContacts': Array<SalesmsgContactResource>;
	'keywords.getByKeywordStats': Array<Record<string, SalesmsgJsonValue>>;
	'keywords.getMandated': Array<string>;
	'keywords.searchKeywords': Array<SalesmsgKeywordResource>;
	'keywords.updateByKeyword': SalesmsgKeywordResource;
	'keywords.updateSubscribeToggleByKeywordByContact': Record<
		string,
		SalesmsgJsonValue
	>;
	'keywords.updateToggleByKeyword': SalesmsgKeywordResource;
	'messages.createByMessageMediaRetry': {
		message?: string | null;
	};
	'messages.createByMessageMentionsByTaggingUserActivate': SalesmsgMessageResource;
	'messages.createByMessageMentionsByTaggingUserCancel': SalesmsgMessageResource;
	'messages.createByMessageMentionsByTaggingUserGotIt': SalesmsgMessageResource;
	'messages.createByMessageRetry': SalesmsgMessageResource;
	'messages.createByMessageTranscriptManual': SalesmsgMessageResource;
	'messages.createByMessageTranscriptRetry': {
		success?: boolean | null;
	};
	'messages.createCheck': {
		/** Whether the message is blacklisted */
		is_blacklisted?: boolean | null;
	};
	'messages.createFilesUpload': {
		urls?: Array<{
			url?: string | null;
			content_type?: string | null;
		}> | null;
	};
	'messages.createForward': {
		message?: string | null;
	};
	'messages.createMessages': {
		/** Message UUID */
		uuid?: string | null;
		/** Success message */
		message?: string | null;
		/** Code */
		code?: number | null;
	};
	'messages.createMessagesByConversation': {
		/** Message UUID */
		uuid?: string | null;
		/** Success message */
		message?: string | null;
		/** Code */
		code?: number | null;
	};
	'messages.createShortUrls': {
		short_url?: string | null;
	};
	'messages.deleteByMessage': {
		status?: string | null;
	};
	'messages.deleteDraft': {
		status?: string | null;
	};
	'messages.getByConversationScheduledCount': {
		count?: number | null;
		ids?: Array<{
			''?: number | null;
		}> | null;
	};
	'messages.getByMessageMediaDownload': FileOutput;
	'messages.getByMessageTranscript': SalesmsgMessageResource;
	'messages.getContacts': Array<SalesmsgMessageResource>;
	'messages.getContactsByContactTeamsByTeam': {
		data?: Array<SalesmsgMessageResource> | null;
		meta?: {
			conversation_id?: number | null;
			has_more?: boolean | null;
		} | null;
	};
	'messages.getConversation': Array<SalesmsgMessageResource>;
	'messages.getDraftByConversationId':
		| (SalesmsgMessageResource | null)
		| {
				/** Salesmsg accepted the call; it answered with no body. */ success: true;
		  };
	'messages.getLastOutbound': Array<SalesmsgJsonValue>;
	'messages.getScheduled': {
		current_page?: number | null;
		data?: Array<Record<string, SalesmsgJsonValue>> | null;
		first_page_url?: string | null;
		last_page_url?: string | null;
		last_page?: number | null;
		per_page?: number | null;
		total?: number | null;
	};
	'messages.listByConversation': {
		data?: Array<SalesmsgMessageResource> | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'messages.listDraft': {
		data?: Array<SalesmsgMessageResource> | null;
		meta?: {
			current_page?: number | null;
			from?: number | null;
			last_page?: number | null;
			path?: string | null;
			per_page?: number | null;
			to?: number | null;
			total?: number | null;
		} | null;
	};
	'messages.sendByConversation': SalesmsgMessageResource;
	'messages.sendByNumber': SalesmsgMessageResource;
	'messages.updateByMessage': SalesmsgMessageResource;
	'numbers.createAssignInboxByTeam': Array<SalesmsgNumberResource>;
	'numbers.createByNumberAssignInboxByTeam': SalesmsgNumberResource;
	'numbers.createByNumberCallForwarding': SalesmsgNumberResource;
	'numbers.createByNumberUnassignFromInbox': SalesmsgNumberResource;
	'numbers.createNumbers': SalesmsgNumberResource;
	'numbers.createPft': {
		pft_number?: SalesmsgNumberResource | null;
	};
	'numbers.createUnassignedCreate': SalesmsgNumberResource;
	'numbers.deleteByNumberRelease': {
		status?: string | null;
		message?: string | null;
	};
	'numbers.getLookup': {
		number?: string | null;
		formatted_number?: string | null;
		country?: string | null;
		carrier?: string | null;
		type?: string | null;
	};
	'numbers.getShortcodes': SalesmsgNumberResource;
	'numbers.getVendors': Array<SalesmsgNumberVendor>;
	'numbers.listVendorsIntegration': Record<
		string,
		Record<string, SalesmsgJsonValue>
	>;
	'numbers.querySearch': Array<SalesmsgNumberResource>;
	'numbers.searchGetFromPool': Array<{
		number?: string | null;
		formatted?: string | null;
		country?: string | null;
		state?: string | null;
	}>;
	'numbersLandline.createLandlineCreate': SalesmsgNumberResource;
	'numbersLandline.createLandlineDocumentCreate': {
		number?: SalesmsgNumberResource | null;
		document?: string | null;
	};
	'numbersLandline.createLandlineInboxUpdate': SalesmsgNumberResource;
	'numbersLandline.createLandlineTeamCreate': SalesmsgTeamResource;
	'numbersLandline.createLandlineVerifyRequest': {
		number?: SalesmsgNumberResource | null;
		verification_code?: string | null;
	};
	'numbersLandline.deleteLandlineDelete': SalesmsgNumberResource;
	'numbersLandline.getLandlineFetch': {
		type?: string | null;
		message?: string | null;
	};
	'offHours.createBusinessHours': Record<string, SalesmsgJsonValue>;
	'optInDataFiles.queryOptInDataOptInDataFilesValidate': {
		validation_passed?: boolean | null;
	};
	'organizations.createAutoCloseDays': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.createAutoCloseSetting': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.createAutoCloseUnsubscribe': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.createCallSettingsByTitle': SalesmsgCallSettingsResource;
	'organizations.createCallStatus': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.createConversationHistorySettings': {
		/** Updated setting for global conversation history */
		use_global_conversation_history?: boolean | null;
	};
	'organizations.createMembersLogout': {
		success?: boolean | null;
		message?: string | null;
	};
	'organizations.createPhoneCheckerDisable': {
		organization_id?: number | null;
		is_active?: boolean | null;
		enabled_at?: string | null;
	};
	'organizations.createPhoneCheckerEnable': {
		organization_id?: number | null;
		is_active?: boolean | null;
		enabled_at?: string | null;
	};
	'organizations.createProfile': SalesmsgOrganizationResource;
	'organizations.createSegmentsCreate': {
		id?: number | null;
		organization_id?: number | null;
		name?: string | null;
		is_favorite?: boolean | null;
		filters?: Array<SalesmsgOrganizationFilter> | null;
	};
	'organizations.createSetFallbackInboxByTeam': {
		organization_id?: number | null;
		fallback_team_id?: number | null;
	};
	'organizations.createUpdateMessagingCanadaOnly': {
		/** ID of the organization */
		organization_id?: number | null;
		/** Updated Canada-only messaging setting */
		is_messaging_canada_only?: boolean | null;
	};
	'organizations.deleteFallbackInbox': {
		organization_id?: number | null;
		fallback_team_id?: number | null;
	};
	'organizations.deleteMembersByMember': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.deleteSegmentsByOrganizationFilterDelete': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.getAnalytics': {
		totals?: Array<Record<string, SalesmsgJsonValue>> | null;
		inboxes?: Record<string, SalesmsgJsonValue> | null;
		calls?: Array<{
			date?: string | null;
			label?: string | null;
			forwarded?: number | null;
			inbound?: number | null;
			outbound?: number | null;
			total?: number | null;
		}> | null;
	};
	'organizations.getCallSettings': Record<
		string,
		Record<string, SalesmsgJsonValue>
	>;
	'organizations.getCurrent': {
		account_balance?: boolean | null;
		account_credits?: number | null;
		auto_close_days?: number | null;
		auto_close_setting?: boolean | null;
		auto_close_unsubscribe?: boolean | null;
		auto_assign_contact_owner?: boolean | null;
		use_global_conversation_history?: boolean | null;
		extended_international_texting?: boolean | null;
		broadcast_limits?: Array<{
			broadcasts_long_code?: number | null;
			broadcasts_short_code?: number | null;
			broadcasts_toll_free?: number | null;
			broadcasts_mobile?: number | null;
		}> | null;
		clients_plan?: string | null;
		country?: string | null;
		created_at?: string | null;
		custom_fields_list?: Array<{
			'0'?: Array<{
				id?: number | null;
				key?: string | null;
				name?: string | null;
				organization_id?: number | null;
				type?: string | null;
				visible?: number | null;
			}> | null;
		}> | null;
		dlc_status?: string | null;
		double_opt_in?: Array<{
			is_active?: boolean | null;
		}> | null;
		first_promoter_ref_id?: string | null;
		franchise?: boolean | null;
		hasAffiliateLink?: boolean | null;
		hasTwilioNumbers?: boolean | null;
		hash_id?: string | null;
		id?: number | null;
		is_agency?: boolean | null;
		ivr_greetings?: Array<{
			'0'?: Array<{
				content_type?: string | null;
				created_at?: string | null;
				id?: number | null;
				name?: string | null;
				organization_id?: number | null;
				updated_at?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
		name?: string | null;
		settings?: Array<SalesmsgJsonValue> | null;
		trial_credits?: number | null;
		owner_id?: number | null;
		trial_ends_at?: string | null;
		two_fa_enabled?: boolean | null;
		voicemail_greetings?: Array<{
			'0'?: Array<{
				content_type?: string | null;
				created_at?: string | null;
				id?: number | null;
				name?: string | null;
				organization_id?: number | null;
				updated_at?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
		number_vendor?: Array<{
			key?: string | null;
		}> | null;
		organization_call?: Array<{
			is_active?: boolean | null;
			is_active_inbound?: boolean | null;
		}> | null;
	};
	'organizations.getMembers': Array<SalesmsgUserResource>;
	'organizations.getNumber': {
		city?: string | null;
		country?: string | null;
		country_calling_code?: string | null;
		disabled?: boolean | null;
		formattedNumber?: string | null;
		formatted_number?: string | null;
		has_profile?: boolean | null;
		voice?: boolean | null;
		voice_outbound?: boolean | null;
		use_organization_call_settings?: boolean | null;
		id?: number | null;
		is_aircall?: boolean | null;
		is_toll_free?: boolean | null;
		is_transcribe_voice_to_text?: boolean | null;
		is_landline?: number | null;
		is_zipwhip?: number | null;
		landline?: string | null;
		mms?: boolean | null;
		national_number?: string | null;
		number?: string | null;
		number_vendor_id?: number | null;
		organization_id?: number | null;
		short_code?: number | null;
		state?: string | null;
		toll_free_verification_sid?: string | null;
		type?: string | null;
		verified_status?: string | null;
		area_code?: Array<{
			area_code?: string | null;
			country_code?: string | null;
			id?: number | null;
			state_code?: string | null;
			state_name?: string | null;
			time_zone?: string | null;
		}> | null;
		number_vendor?: Array<{
			id?: number | null;
			is_active?: boolean | null;
			key?: string | null;
			name?: string | null;
		}> | null;
	};
	'organizations.getOrganizationAnalytics': {
		totals?: Array<Record<string, SalesmsgJsonValue>> | null;
		inboxes?: Record<string, SalesmsgJsonValue> | null;
		calls?: Array<{
			date?: string | null;
			label?: string | null;
			forwarded?: number | null;
			inbound?: number | null;
			outbound?: number | null;
			total?: number | null;
		}> | null;
	};
	'organizations.getSettings': {
		'0'?: Array<{
			created_at?: string | null;
			description?: string | null;
			key?: string | null;
			updated_at?: string | null;
			name?: string | null;
			id?: number | null;
			default_settings?: Array<{
				active?: boolean | null;
			}> | null;
			settings?: Array<{
				active?: boolean | null;
			}> | null;
		}> | null;
	};
	'organizations.getSubscription': {
		created_at?: string | null;
		id?: number | null;
		numbers?: Array<{
			left?: number | null;
			total?: number | null;
			used?: number | null;
		}> | null;
		period_ends_at?: string | null;
		plan?: Array<{
			active?: boolean | null;
			additional_credit_amount?: number | null;
			custom?: boolean | null;
			id?: number | null;
			interval?: string | null;
			meta?: string | null;
			name?: string | null;
			price?: number | null;
			seats_plan_id?: string | null;
			shared_inboxes_plan_id?: string | null;
			features?: Array<{
				'broadcasts-access'?: boolean | null;
				'broadcasts-long-code'?: number | null;
				'broadcasts-short-code'?: number | null;
				'broadcasts-toll-free'?: number | null;
				'broadcasts-mobile'?: number | null;
				'business-hours-access'?: boolean | null;
				'canned-messages'?: boolean | null;
				'integrations-activecampaign'?: boolean | null;
				'integrations-aircall'?: boolean | null;
				'integrations-google'?: boolean | null;
				'integrations-hubspot'?: boolean | null;
				'integrations-infusionsoft'?: boolean | null;
				'integrations-intercom'?: boolean | null;
				'integrations-marketo'?: boolean | null;
				'integrations-pipedrive'?: boolean | null;
				'integrations-salesforce'?: boolean | null;
				'integrations-slack'?: boolean | null;
				'integrations-zapier'?: boolean | null;
				'message-receive-mms'?: boolean | null;
				'message-send-mms'?: boolean | null;
				'message-send-scheduled'?: boolean | null;
				'shared-inboxes'?: boolean | null;
				'tags-access'?: boolean | null;
				'triggers-access'?: boolean | null;
				'triggers-short-code'?: boolean | null;
			}> | null;
		}> | null;
		dlc_status?: string | null;
		first_promoter_ref_id?: string | null;
		franchise?: boolean | null;
		hasTwilioNumbers?: boolean | null;
		hash_id?: string | null;
		is_agency?: boolean | null;
		ivr_greetings?: Array<{
			'0'?: Array<{
				content_type?: string | null;
				created_at?: string | null;
				id?: number | null;
				name?: string | null;
				organization_id?: number | null;
				updated_at?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
		name?: string | null;
		trial_credits?: number | null;
		owner_id?: number | null;
		trial_ends_at?: string | null;
		two_fa_enabled?: boolean | null;
		voicemail_greetings?: Array<{
			'0'?: Array<{
				content_type?: string | null;
				created_at?: string | null;
				id?: number | null;
				name?: string | null;
				organization_id?: number | null;
				updated_at?: string | null;
				url?: string | null;
			}> | null;
		}> | null;
		number_vendor?: Array<{
			key?: string | null;
		}> | null;
		organization_call?: Array<{
			is_active?: boolean | null;
			is_active_inbound?: boolean | null;
		}> | null;
	};
	'organizations.listCallQueueParticipantsByTeam': Array<{
		/** Participant ID */
		id?: number | null;
		/** Participant name */
		name?: string | null;
		/** Participant email */
		email?: string | null;
		/** Participant role */
		role?: string | null;
	}>;
	'organizations.listCallQueueParticipantsByTeamAcrossTeams': Array<{
		/** Participant ID */
		id?: number | null;
		/** Participant name */
		name?: string | null;
		/** Participant email */
		email?: string | null;
		/** Participant role */
		role?: string | null;
	}>;
	'organizations.listMultiorganizationsList': {
		data?: Array<SalesmsgOrganizationResource> | null;
	};
	'organizations.patchSettings': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.searchSegmentsSearch': {
		results?: Array<SalesmsgOrganizationFilter> | null;
		total?: number | null;
		current_page?: number | null;
		last_page?: number | null;
		per_page?: number | null;
	};
	'organizations.updateDoubleOptIn': {
		id?: number | null;
		organization_id?: number | null;
		is_active?: boolean | null;
	};
	'organizations.updateMembersByMember': SalesmsgUserResource;
	'organizations.updateSegmentsByOrganizationFilterUpdate': {
		id?: number | null;
		organization_id?: number | null;
		name?: string | null;
		is_favorite?: boolean | null;
		filters?: Array<SalesmsgOrganizationFilter> | null;
	};
	'organizationsInvitations.createInvites': Array<{
		id?: string | null;
		organization_id?: number | null;
		owner_id?: number | null;
		user_id?: number | null;
		email?: string | null;
		team_id?: number | null;
		number?: string | null;
		/** Indicates Use Organization Settings or Not */
		use_organization_settings?: boolean | null;
	}>;
	'organizationsInvitations.createInvitesByInvitation': {
		id?: string | null;
		organization_id?: number | null;
		owner_id?: number | null;
		user_id?: number | null;
		email?: string | null;
		team_id?: number | null;
		number?: string | null;
	};
	'organizationsInvitations.createInvitesByInvitationResend': {
		id?: string | null;
		organization_id?: number | null;
		owner_id?: number | null;
		user_id?: number | null;
		email?: string | null;
		team_id?: number | null;
		number?: string | null;
	};
	'organizationsInvitations.deleteInvitesByInvitation': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'organizationsInvitations.getInvites': {
		invitations?: Array<{
			id?: string | null;
			organization_id?: number | null;
			owner_id?: number | null;
			user_id?: number | null;
			email?: string | null;
			team_id?: number | null;
			number?: string | null;
		}> | null;
		invitation_requests?: Array<{
			id?: string | null;
			$integration?: string | null;
			integration_user_id?: number | null;
			organization_id?: number | null;
			owner_id?: number | null;
			email?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			request_date?: string | null;
		}> | null;
	};
	'organizationsInvitations.getInvitesByInvitation': {
		/** Invitation ID */
		id?: number | null;
		/** Invited user's email */
		email?: string | null;
		/** Invitation token */
		token?: string | null;
		/** Invitation URL */
		url?: string | null;
		/** Owner ID */
		owner_id?: number | null;
		/** Organization ID */
		organization_id?: number | null;
		/** User ID if accepted */
		user_id?: number | null;
		/** Team ID if accepted */
		team_id?: number | null;
		/** User Profile ID if accepted */
		profile_id?: number | null;
		/** Creation timestamp */
		created_at?: string | null;
		/** Last update timestamp */
		updated_at?: string | null;
		/** User details if invitation is accepted */
		user?: {
			id?: number | null;
			name?: string | null;
			email?: string | null;
			profile?: {
				id?: number | null;
				first_name?: string | null;
				last_name?: string | null;
			} | null;
		} | null;
		organization?: {
			id?: number | null;
			name?: string | null;
		} | null;
	};
	'savedReplies.create': SalesmsgCannedMessageResource;
	'savedReplies.delete': Array<string>;
	'savedReplies.get': SalesmsgCannedMessageResource;
	'savedReplies.list': Array<SalesmsgCannedMessageResource>;
	'savedReplies.patchByCannedMessageFavorite': SalesmsgCannedMessageResource;
	'savedReplies.searchSearch': {
		data?: SalesmsgCannedMessageResource | null;
	};
	'savedReplies.update': SalesmsgCannedMessageResource;
	'tags.createContactByContactCreate': SalesmsgTagResource;
	'tags.createTags': SalesmsgTagResource;
	'tags.deleteByTag': {
		status?: string | null;
		message?: string | null;
	};
	'tags.deleteContactByContactByTag': {
		type?: string | null;
		message?: string | null;
	};
	'tags.deleteTags': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'tags.getByTag': SalesmsgTagResource;
	'tags.getTags': {
		data?: Array<SalesmsgTagResource> | null;
	};
	'tags.listPaginated': {
		data?: Array<SalesmsgTagResource> | null;
	};
	'tags.searchSearch': {
		results?: Array<SalesmsgTagResource> | null;
		total?: number | null;
		errors?: boolean | null;
	};
	'tags.updateByTag': SalesmsgTagResource;
	'tags.updateContactByContactByTag': {
		type?: string | null;
		message?: string | null;
	};
	'teams.createByTeam': SalesmsgTeamResource;
	'teams.createByTeamAssigmentSettings': {
		manual?: {
			enabled?: boolean | null;
			default_user_id?: number | null;
			smart_assignment_enabled?: boolean | null;
			smart_assignment_positive?: number | null;
			smart_assignment_neutral?: number | null;
			smart_assignment_negative?: number | null;
		} | null;
		round_robin?: {
			enabled?: boolean | null;
			users?: Array<number> | null;
		} | null;
		hubspot_assignment?: {
			enabled?: boolean | null;
			integration?: boolean | null;
			integration_assignment_field?: string | null;
			integration_assignment_field_deleted?: boolean | null;
		} | null;
	};
	'teams.createByTeamCallSettingsAudio': {
		id?: number | null;
		organization_id?: number | null;
		name?: string | null;
		content_type?: string | null;
		url?: string | null;
		call_setting_name?: string | null;
	};
	'teams.createByTeamCallSettingsByTitle': SalesmsgCallSettingsResource;
	'teams.createByTeamConversationHistorySettings': {
		use_global_conversation_history?: boolean | null;
		use_conversation_history?: boolean | null;
	};
	'teams.createByTeamMakeDefault': SalesmsgUserResource;
	'teams.createByTeamMakeDefaultForByMember': SalesmsgMessageResource;
	'teams.createByTeamMembers': Array<SalesmsgUserResource>;
	'teams.createByTeamMute': {
		status?: string | null;
	};
	'teams.createByTeamNumbers': Array<SalesmsgNumberResource>;
	'teams.createByTeamRoundRobinUsers': SalesmsgTeamResource;
	'teams.createFavorite': {
		type?: string | null;
		message?: string | null;
	};
	'teams.createGroupsByTeamsGroupAddTeams': {
		status?: string | null;
	};
	'teams.createGroupsCreate': SalesmsgTeamsGroupResource;
	'teams.createGroupsMoveTeam': {
		status?: string | null;
	};
	'teams.createSort': {
		/** Updated team sort preferences */
		sort?: Array<{
			/** Team ID */
			id?: number | null;
			/** Sort order */
			order?: number | null;
		}> | null;
	};
	'teams.createTeams': SalesmsgTeamResource;
	'teams.createUnassigned': SalesmsgTeamResource;
	'teams.deleteByTeam': SalesmsgMessageResource;
	'teams.deleteByTeamMembersByMember': Array<SalesmsgUserResource>;
	'teams.deleteGroupsByTeamsGroup': {
		status?: string | null;
	};
	'teams.deleteGroupsByTeamsGroupRemoveTeamByTeam': {
		status?: string | null;
	};
	'teams.getByTeam': SalesmsgTeamResource;
	'teams.getByTeamAssigmentSettings': {
		manual?: {
			enabled?: boolean | null;
			default_user_id?: number | null;
			smart_assignment_enabled?: boolean | null;
			smart_assignment_positive?: number | null;
			smart_assignment_neutral?: number | null;
			smart_assignment_negative?: number | null;
		} | null;
		round_robin?: {
			enabled?: boolean | null;
			users?: Array<number> | null;
		} | null;
		hubspot_assignment?: {
			enabled?: boolean | null;
			integration?: boolean | null;
			integration_assignment_field?: string | null;
			integration_assignment_field_deleted?: boolean | null;
		} | null;
	};
	'teams.getByTeamAssigmentSettingsHubspotFields': Array<{
		name?: string | null;
		label?: string | null;
	}>;
	'teams.getByTeamCallSettings': Record<
		string,
		Record<string, SalesmsgJsonValue>
	>;
	'teams.getByTeamDefaultAssignee': SalesmsgUserResource;
	'teams.getByTeamMembers': Array<
		SalesmsgUserResource & {
			team_role?: string | null;
			user_role?: string | null;
			has_inbox_access_request?: boolean | null;
			has_change_role_request?: boolean | null;
			member_teams_count?: number | null;
			calling_enabled?: boolean | null;
			/** Array of inbox IDs where user cannot be removed due to settings conflicts */
			cannot_remove?: Array<number> | null;
		}
	>;
	'teams.getByTeamNumbers': {
		data?: Array<SalesmsgNumberResource> | null;
	};
	'teams.getByTeamQueueByCallSid': {
		success?: boolean | null;
	};
	'teams.getByTeamRoundRobinUsers': {
		/** List of round robin users */
		users?: Array<{
			/** User ID */
			id?: number | null;
			/** User name */
			name?: string | null;
		}> | null;
		/** Whether round robin is enabled for the team */
		status?: boolean | null;
	};
	'teams.getGroupsByTeamsGroup': SalesmsgTeamsGroupResource;
	'teams.getGroupsList': {
		data?: Array<SalesmsgTeamsGroupResource> | null;
	};
	'teams.getGroupsPersonal': {
		data?: Array<SalesmsgTeamsGroupResource> | null;
	};
	'teams.getPersonal': Array<SalesmsgTeamResource>;
	'teams.getSort': {
		/** User's team sort preferences */
		sort?: Array<{
			/** Team ID */
			id?: number | null;
			/** Sort order */
			order?: number | null;
		}> | null;
	};
	'teams.getSorted': {
		data?: Array<SalesmsgTeamResource> | null;
		sort_data?: Array<{
			''?: Array<{
				id?: number | null;
				type?: string | null;
			}> | null;
		}> | null;
	};
	'teams.getTeams': Array<SalesmsgTeamResource>;
	'teams.listAll': Array<SalesmsgTeamResource>;
	'teams.searchByTeamMembersSearch': Array<SalesmsgUserResource>;
	'teams.searchSearch': Array<SalesmsgTeamResource>;
	'teams.updateByTeamCallSettings': SalesmsgMessageResource;
	'teams.updateByTeamChangeOwner': Array<SalesmsgUserResource>;
	'teams.updateByTeamColorCoding': SalesmsgTeamResource;
	'teams.updateByTeamDefaultAssignee': SalesmsgTeamResource;
	'teams.updateByTeamGeoMatch': SalesmsgTeamResource;
	'teams.updateByTeamHubspot': SalesmsgTeamResource;
	'teams.updateByTeamRoundRobin': SalesmsgTeamResource;
	'teams.updateGroupsByTeamsGroup': SalesmsgTeamsGroupResource;
	'teams.updateUpdateEmailsToSms': {
		status?: string | null;
	};
	'triggers.createTest': {
		status?: string | null;
		message?: string | null;
	};
	'triggers.createTriggers': SalesmsgTrigger;
	'triggers.deleteByTrigger': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'triggers.deleteTriggers': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'triggers.getByTrigger': SalesmsgTrigger;
	'triggers.getContactsByTrigger': SalesmsgContactResource;
	'triggers.getContactsByTriggerExport': {
		url?: string | null;
	};
	'triggers.listTriggers': Array<SalesmsgTrigger>;
	'triggers.searchSearch': Array<SalesmsgTrigger>;
	'triggers.updateByTrigger': SalesmsgTrigger;
	'triggers.updateToggleByTrigger': SalesmsgTrigger;
	'users.createAssignInboxRequest': {
		status?: string | null;
		data?: Record<string, SalesmsgJsonValue> | null;
	};
	'users.createAwayStatus': {
		/** Current away status */
		isAway?: boolean | null;
		/** Timestamp of last away status change */
		awayStatusLastDate?: string | null;
	};
	'users.createFeedback': {
		sent?: boolean | null;
	};
	'users.createMessageSignature': {
		id?: number | null;
		user_id?: number | null;
		signature?: string | null;
		is_active?: boolean | null;
	};
	'users.createProfile': SalesmsgUserResource;
	'users.createToggleRecordAutomatically': {
		/** Salesmsg accepted the call; it answered with no body. */
		success: true;
	};
	'users.createUiSettingsSync': {
		data?: SalesmsgUISettingsResource | null;
	};
	'users.getAccessRequests': {
		status?: string | null;
		data?: Record<string, SalesmsgJsonValue> | null;
	};
	'users.getAssignInboxRequest': {
		status?: string | null;
		data?: Record<string, SalesmsgJsonValue> | null;
	};
	'users.getBusinessHours': {
		days?: Array<{
			closed?: boolean | null;
			day?: string | null;
			end?: string | null;
			start?: string | null;
		}> | null;
		is_active?: boolean | null;
		media_url?: string | null;
		message?: string | null;
		timezone?: string | null;
		hourable_type?: string | null;
		hourable_id?: number | null;
	};
	'users.getByUser': {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		photo_url?: string | null;
		email?: string | null;
		timezone?: string | null;
		role?: string | null;
		role_label?: string | null;
		number?: string | null;
		two_fa_enabled?: boolean | null;
		has_change_role_request?: boolean | null;
		has_inbox_access_request?: boolean | null;
		disabled?: boolean | null;
		default_team_id?: number | null;
		member_teams_count?: number | null;
		permissions?: Array<{
			billing?: boolean | null;
			members?: boolean | null;
			dataAndSecurity?: boolean | null;
			inbox?: boolean | null;
			broadcasts?: boolean | null;
			triggers?: boolean | null;
			reportingAndAnalytics?: boolean | null;
		}> | null;
	};
	'users.getConfig': {
		'10dlc_banners_info'?: Array<{
			should_show_banner?: boolean | null;
			grace_period?: Array<{
				days_left?: number | null;
				hours_left?: number | null;
			}> | null;
		}> | null;
		developer?: boolean | null;
		integrationDisconnected?: boolean | null;
		intercom?: string | null;
		welcomeVideoEnabled?: boolean | null;
	};
	'users.getIntegration': {
		activecampaign?: Array<{
			client_id?: string | null;
			connection_error?: number | null;
			organization_id?: number | null;
			created_at?: string | null;
			expires_at?: string | null;
			deleted_at?: string | null;
			id?: number | null;
			user_id?: number | null;
			user_credential_id?: number | null;
			integration_id?: number | null;
			identity?: string | null;
			last_check_at?: string | null;
			provider_user_id?: string | null;
			token?: string | null;
			updated_at?: string | null;
			url?: string | null;
			sync_token?: string | null;
			webhook_id?: string | null;
			webhook_url?: string | null;
			is_active?: boolean | null;
			integration?: Array<{
				created_at?: string | null;
				description?: string | null;
				id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				key?: string | null;
				name?: string | null;
				photo_url?: string | null;
				updated_at?: string | null;
			}> | null;
			user_credential?: Array<{
				avatar?: string | null;
				created_at?: string | null;
				deleted_at?: string | null;
				email?: string | null;
				name?: string | null;
				nickname?: string | null;
				provider?: string | null;
				provider_identifier?: string | null;
				provider_user_id?: string | null;
				third_token?: string | null;
				updated_at?: string | null;
				expires_at?: string | null;
				id?: number | null;
				user_id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				meta?: Array<{
					company?: Array<{
						name?: string | null;
						numbers_count?: number | null;
						users_count?: number | null;
					}> | null;
				}> | null;
			}> | null;
		}> | null;
		aircall?: Array<{
			client_id?: string | null;
			connection_error?: number | null;
			organization_id?: number | null;
			created_at?: string | null;
			expires_at?: string | null;
			deleted_at?: string | null;
			id?: number | null;
			user_id?: number | null;
			user_credential_id?: number | null;
			integration_id?: number | null;
			identity?: string | null;
			last_check_at?: string | null;
			provider_user_id?: string | null;
			token?: string | null;
			updated_at?: string | null;
			url?: string | null;
			sync_token?: string | null;
			webhook_id?: string | null;
			webhook_url?: string | null;
			is_active?: boolean | null;
			integration?: Array<{
				created_at?: string | null;
				description?: string | null;
				id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				key?: string | null;
				name?: string | null;
				photo_url?: string | null;
				updated_at?: string | null;
			}> | null;
			user_credential?: Array<{
				avatar?: string | null;
				created_at?: string | null;
				deleted_at?: string | null;
				email?: string | null;
				name?: string | null;
				nickname?: string | null;
				provider?: string | null;
				provider_identifier?: string | null;
				provider_user_id?: string | null;
				third_token?: string | null;
				updated_at?: string | null;
				expires_at?: string | null;
				id?: number | null;
				user_id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				meta?: Array<{
					company?: Array<{
						name?: string | null;
						numbers_count?: number | null;
						users_count?: number | null;
					}> | null;
				}> | null;
			}> | null;
		}> | null;
		google?: Array<{
			client_id?: string | null;
			connection_error?: number | null;
			organization_id?: number | null;
			created_at?: string | null;
			expires_at?: string | null;
			deleted_at?: string | null;
			id?: number | null;
			user_id?: number | null;
			user_credential_id?: number | null;
			integration_id?: number | null;
			identity?: string | null;
			last_check_at?: string | null;
			provider_user_id?: string | null;
			token?: string | null;
			updated_at?: string | null;
			url?: string | null;
			sync_token?: string | null;
			webhook_id?: string | null;
			webhook_url?: string | null;
			is_active?: boolean | null;
			integration?: Array<{
				created_at?: string | null;
				description?: string | null;
				id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				key?: string | null;
				name?: string | null;
				photo_url?: string | null;
				updated_at?: string | null;
			}> | null;
			user_credential?: Array<{
				avatar?: string | null;
				created_at?: string | null;
				deleted_at?: string | null;
				email?: string | null;
				name?: string | null;
				nickname?: string | null;
				provider?: string | null;
				provider_identifier?: string | null;
				provider_user_id?: string | null;
				third_token?: string | null;
				updated_at?: string | null;
				expires_at?: string | null;
				id?: number | null;
				user_id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				meta?: Array<{
					company?: Array<{
						name?: string | null;
						numbers_count?: number | null;
						users_count?: number | null;
					}> | null;
				}> | null;
			}> | null;
		}> | null;
		infusionsoft?: Array<{
			client_id?: string | null;
			connection_error?: number | null;
			organization_id?: number | null;
			created_at?: string | null;
			expires_at?: string | null;
			deleted_at?: string | null;
			id?: number | null;
			user_id?: number | null;
			user_credential_id?: number | null;
			integration_id?: number | null;
			identity?: string | null;
			last_check_at?: string | null;
			provider_user_id?: string | null;
			token?: string | null;
			updated_at?: string | null;
			url?: string | null;
			sync_token?: string | null;
			webhook_id?: string | null;
			webhook_url?: string | null;
			is_active?: boolean | null;
			integration?: Array<{
				created_at?: string | null;
				description?: string | null;
				id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				key?: string | null;
				name?: string | null;
				photo_url?: string | null;
				updated_at?: string | null;
			}> | null;
			user_credential?: Array<{
				avatar?: string | null;
				created_at?: string | null;
				deleted_at?: string | null;
				email?: string | null;
				name?: string | null;
				nickname?: string | null;
				provider?: string | null;
				provider_identifier?: string | null;
				provider_user_id?: string | null;
				third_token?: string | null;
				updated_at?: string | null;
				expires_at?: string | null;
				id?: number | null;
				user_id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				meta?: Array<{
					company?: Array<{
						name?: string | null;
						numbers_count?: number | null;
						users_count?: number | null;
					}> | null;
				}> | null;
			}> | null;
		}> | null;
		pipedrive?: Array<{
			client_id?: string | null;
			connection_error?: number | null;
			organization_id?: number | null;
			created_at?: string | null;
			expires_at?: string | null;
			deleted_at?: string | null;
			id?: number | null;
			user_id?: number | null;
			user_credential_id?: number | null;
			integration_id?: number | null;
			identity?: string | null;
			last_check_at?: string | null;
			provider_user_id?: string | null;
			token?: string | null;
			updated_at?: string | null;
			url?: string | null;
			sync_token?: string | null;
			webhook_id?: string | null;
			webhook_url?: string | null;
			is_active?: boolean | null;
			integration?: Array<{
				created_at?: string | null;
				description?: string | null;
				id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				key?: string | null;
				name?: string | null;
				photo_url?: string | null;
				updated_at?: string | null;
			}> | null;
			user_credential?: Array<{
				avatar?: string | null;
				created_at?: string | null;
				deleted_at?: string | null;
				email?: string | null;
				name?: string | null;
				nickname?: string | null;
				provider?: string | null;
				provider_identifier?: string | null;
				provider_user_id?: string | null;
				third_token?: string | null;
				updated_at?: string | null;
				expires_at?: string | null;
				id?: number | null;
				user_id?: number | null;
				is_active?: boolean | null;
				oauth?: boolean | null;
				meta?: Array<{
					company?: Array<{
						name?: string | null;
						numbers_count?: number | null;
						users_count?: number | null;
					}> | null;
				}> | null;
			}> | null;
		}> | null;
	};
	'users.getMe': SalesmsgMe;
	'users.getMessageSignature': Array<{
		id?: number | null;
		user_id?: number | null;
		signature?: string | null;
		is_active?: boolean | null;
	}>;
	'users.getPermissions': {
		can_access_inboxes?: boolean | null;
		can_create_additional_inboxes?: boolean | null;
		can_manage_inboxes?: boolean | null;
		can_manage_organization_inboxes?: boolean | null;
		can_manage_billing_settings?: boolean | null;
		can_manage_billing_compliance_settings?: boolean | null;
		can_manage_members?: boolean | null;
		can_manage_organization_settings?: boolean | null;
		can_manage_phone_checker?: boolean | null;
		can_manage_security_settings?: boolean | null;
		can_manage_tags?: boolean | null;
		can_manage_contacts?: boolean | null;
		can_import_contacts?: boolean | null;
		can_export_contacts?: boolean | null;
		can_manage_conversations?: boolean | null;
		can_manage_integrations?: boolean | null;
		can_manage_clients?: boolean | null;
		can_manage_saved_replies?: boolean | null;
		can_reassign_conversations?: boolean | null;
		can_manage_broadcasts?: boolean | null;
		can_manage_organization_broadcasts?: boolean | null;
		can_manage_triggers?: boolean | null;
		can_manage_organization_triggers?: boolean | null;
		can_manage_keywords?: boolean | null;
		can_manage_organization_keywords?: boolean | null;
		can_access_analytics?: boolean | null;
		can_manage_oauth_applications?: boolean | null;
		can_manage_canned_messages?: boolean | null;
		can_manage_shared_canned_messages?: boolean | null;
		can_manage_custom_fields?: boolean | null;
		can_manage_referrals?: boolean | null;
		can_manage_website_chat_widget?: boolean | null;
		can_access_all?: boolean | null;
		can_access_own?: boolean | null;
		can_access_groups?: boolean | null;
		can_manage_text_bots?: boolean | null;
		can_manage_organization_text_bots?: boolean | null;
		can_manage_calling_agents?: boolean | null;
		can_manage_organization_calling_agents?: boolean | null;
	};
	'users.getProfile': SalesmsgProfileResource;
	'users.getSettings': {
		'0'?: Array<{
			created_at?: string | null;
			description?: string | null;
			key?: string | null;
			updated_at?: string | null;
			name?: string | null;
			id?: number | null;
			default_settings?: Array<{
				active?: boolean | null;
			}> | null;
			settings?: Array<{
				active?: boolean | null;
			}> | null;
		}> | null;
	};
	'users.getUiSettingsByType': {
		data?: SalesmsgUISettingsResource | null;
	};
	'users.getUser': {
		awayStatusLastDate?: string | null;
		contact_fields?: Array<{
			organization_id?: number | null;
			user_id?: number | null;
			id?: number | null;
			active_fields?: Array<{
				'0'?: string | null;
			}> | null;
		}> | null;
		createdAt?: string | null;
		inboxesCount?: number | null;
		currentInboxId?: number | null;
		currentInboxType?: number | null;
		currentInboxTypeId?: number | null;
		defaultTeamId?: number | null;
		dlcBannerShouldShowAgain?: boolean | null;
		dlcBannerShowLastDate?: string | null;
		email?: string | null;
		firstName?: string | null;
		fullName?: string | null;
		hasAccessibleOrganizations?: boolean | null;
		id?: number | null;
		isAway?: boolean | null;
		isGroupsFlow?: number | null;
		isRecordAutomatically?: boolean | null;
		isRequireNumber?: number | null;
		lastName?: string | null;
		number?: string | null;
		country?: string | null;
		countryCallingCode?: string | null;
		ownersNumber?: string | null;
		photoUrl?: string | null;
		role?: string | null;
		timezone?: string | null;
		first_promoter_ref_id?: string | null;
		design_version?: string | null;
		can_switch_design?: boolean | null;
	};
	'users.getUsers': {
		''?: Array<{
			id?: number | null;
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			photo_url?: string | null;
			email?: string | null;
			timezone?: string | null;
			role?: string | null;
			role_label?: string | null;
			number?: string | null;
			two_fa_enabled?: boolean | null;
			has_change_role_request?: boolean | null;
			has_inbox_access_request?: boolean | null;
			disabled?: boolean | null;
			default_team_id?: number | null;
			member_teams_count?: number | null;
			permissions?: Array<{
				billing?: boolean | null;
				members?: boolean | null;
				dataAndSecurity?: boolean | null;
				inbox?: boolean | null;
				broadcasts?: boolean | null;
				triggers?: boolean | null;
				reportingAndAnalytics?: boolean | null;
			}> | null;
		}> | null;
	};
	'users.listRoles': Array<{
		key?: string | null;
		label?: string | null;
		available_permissions?: Array<{
			key?: string | null;
			label?: string | null;
			default?: boolean | null;
		}> | null;
		unavailable_permissions?: Array<{
			key?: string | null;
			label?: string | null;
			default?: boolean | null;
		}> | null;
		organization_permissions?: Array<{
			key?: string | null;
			label?: string | null;
			default?: boolean | null;
		}> | null;
		all_permissions?: Array<{
			key?: string | null;
			label?: string | null;
			default?: boolean | null;
		}> | null;
	}>;
	'users.listUiSettings': {
		data?: Array<SalesmsgUISettingsResource> | null;
	};
	'users.patchSettings': {
		value?: string | null;
		settingsKey?: string | null;
		featureKey?: string | null;
	};
	'users.patchSettingsMultiple': Array<{
		featureKey?: string | null;
		settingsKey?: string | null;
		value?: string | null;
	}>;
	'users.searchSearch': {
		results?: Array<Record<string, SalesmsgJsonValue>> | null;
		total?: number | null;
		errors?: boolean | null;
	};
	'users.updateTeam': {
		id?: string | null;
		currentInboxId?: number | null;
		currentInboxTypeId?: number | null;
		currentInboxType?: string | null;
		unread?: number | null;
		unread_calls?: number | null;
		unread_messages_count?: number | null;
		unread_mentions_count?: number | null;
	};
	'voice.createIvrGreetingByTeam': {
		id?: number | null;
		organization_id?: number | null;
		name?: string | null;
		content_type?: string | null;
		url?: string | null;
	};
	'voice.createIvrSettingsByTeam': SalesmsgIvrSettingsResource;
	'voice.createVoicemailDropsUpload': SalesmsgVoicemailDropResource;
	'voice.createVoicemailGreetingUploadByTeam': Record<
		string,
		SalesmsgJsonValue
	>;
	'voice.createVoicemailSettingsByTeam': SalesmsgVoicemailSettingResource;
	'voice.deleteIvrGreetingByGreeting': {
		/** The status of the delete operation */
		status?: string | null;
	};
	'voice.deleteVoicemailDropsDeleteByVoicemailDrop': {
		status?: string | null;
	};
	'voice.deleteVoicemailGreetingDeleteByGreeting': {
		status?: string | null;
	};
	'voice.getIvrGreetingSynthesize': FileOutput;
	'voice.getVoicemailGreetingSynthesize': FileOutput;
	'voice.listVoicemailDrops': Array<SalesmsgVoicemailDropResource>;
	'voice.updateIvrGreetingByGreeting': {
		id?: number | null;
		organization_id?: number | null;
		name?: string | null;
		content_type?: string | null;
		url?: string | null;
	};
	'voice.updateVoicemailDropsUpdateByVoicemailDrop': SalesmsgVoicemailDropResource;
	'voice.updateVoicemailGreetingUpdateByGreeting': Record<
		string,
		SalesmsgJsonValue
	>;
	'websiteChat.createChats': SalesmsgWebsiteChatResource;
	'websiteChat.createStatus': SalesmsgWebsiteChatResource;
	'websiteChat.getChats': SalesmsgWebsiteChatResource;
};
