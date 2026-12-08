// Generated from HeyReach's OpenAPI spec (https://docs.heyreach.io/openapi.json,
// fetched 2026-12-08); heyreach-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type HeyReachJsonValue =
	| null
	| boolean
	| number
	| string
	| HeyReachJsonValue[]
	| { [key: string]: HeyReachJsonValue | undefined };

export const HEYREACH_OPERATION_IDS = [
	'account.checkKey',
	'analytics.getByCampaign',
	'analytics.getOverall',
	'blockedCompanies.addMany',
	'blockedCompanies.list',
	'blockedCompanies.removeMany',
	'blockedLeads.addMany',
	'blockedLeads.list',
	'blockedLeads.removeMany',
	'campaignLeads.addMany',
	'campaignLeads.addProfiles',
	'campaignLeads.list',
	'campaignLeads.stop',
	'campaignLeads.updateCustomFields',
	'campaigns.addSenders',
	'campaigns.create',
	'campaigns.createFromTemplate',
	'campaigns.get',
	'campaigns.getSequence',
	'campaigns.list',
	'campaigns.listForLead',
	'campaigns.pause',
	'campaigns.removeSenders',
	'campaigns.resume',
	'campaigns.start',
	'campaigns.updateAccounts',
	'campaigns.updateSchedule',
	'campaigns.updateSequence',
	'campaigns.updateSettings',
	'connections.check',
	'connections.listForSender',
	'conversations.get',
	'conversations.list',
	'conversations.setSeen',
	'elevenLabsVoices.list',
	'elevenLabsVoices.refresh',
	'enrichment.getEmailJob',
	'enrichment.startEmailJob',
	'leadTags.createMany',
	'leadTags.listForLead',
	'leads.addTags',
	'leads.get',
	'leads.replaceTags',
	'listCompanies.list',
	'listLeadProfiles.deleteMany',
	'listLeads.addMany',
	'listLeads.addProfiles',
	'listLeads.deleteMany',
	'listLeads.list',
	'listLeads.updateCustomFields',
	'lists.create',
	'lists.get',
	'lists.list',
	'lists.listForLead',
	'messages.send',
	'organizationSenders.delete',
	'organizationSenders.list',
	'organizationSenders.moveToWorkspace',
	'organizationUsers.get',
	'organizationUsers.inviteAdmins',
	'organizationUsers.inviteManagers',
	'organizationUsers.inviteMembers',
	'organizationUsers.list',
	'senderVoices.get',
	'senderVoices.remove',
	'senderVoices.set',
	'senders.connect',
	'senders.delete',
	'senders.get',
	'senders.getProxy',
	'senders.getProxyCountries',
	'senders.getStatus',
	'senders.list',
	'senders.reconnect',
	'senders.reloginRecruiter',
	'senders.reloginSalesNavigator',
	'senders.resync',
	'senders.submitPin',
	'senders.updateInboxConfiguration',
	'senders.updateProxy',
	'voice.bulkCommit',
	'voice.getElevenLabsConnection',
	'voiceClips.get',
	'voiceClips.list',
	'voiceClips.upload',
	'voiceMessages.download',
	'voices.create',
	'voices.delete',
	'voices.getUsage',
	'voices.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workspaceKeys.createMany',
	'workspaceKeys.list',
	'workspaceUsers.list',
	'workspaces.create',
	'workspaces.list',
	'workspaces.update',
] as const;

export type HeyReachOperationId = (typeof HEYREACH_OPERATION_IDS)[number];

/** The payload of a `MESSAGE` node on the v2 endpoints. */
export type HeyReachPublicMessagePayloadV2Input = {
	/** One entry per version of the step; one version is picked at random for each lead. At least one is required. On write the list replaces what is stored: versions you leave out are deleted. */
	messageVersions: Array<HeyReachPublicMessageVersionInput>;
	/** Plain text sent instead of a version whose text uses a variable the lead has no value for, and instead of a voice version whose voice note cannot be produced. Required when any version is VOICE. May use only `{FIRST_NAME}`, `{LAST_NAME}`, `{MY_FIRST_NAME}` and `{MY_LAST_NAME}`. Max 8000 characters. */
	fallbackMessage?: string | null;
};

/** One version of a `MESSAGE` step: a text message, an AI voice note (VOICE + DYNAMIC) or an uploaded recording (VOICE + STATIC). */
export type HeyReachPublicMessageVersionInput = {
	/** TEXT: the message text, max 8000 characters. DYNAMIC: the spoken script, max 800 characters and at least 3 spoken words. STATIC: must be empty. */
	message?: string | null;
	type?: HeyReachPublicMessageVersionTypeInput;
	/** Used only when `type` is `VOICE`. */
	voiceMode?: HeyReachPublicMessageVersionVoiceModeInput;
	/** The version's id. Send back the id GetCampaignSequenceV2 returned when you edit a sequence; leave it out only for a new version. Unique within a step; `FALLBACK`, `MANUAL` and `unknown` are reserved. */
	messageId?: string | null;
	/** STATIC only, and required there: the `clipId` returned by **UploadStaticClip**. Refused on TEXT and DYNAMIC versions. */
	staticClipId?: number | null;
	/** Length of the version's recording in milliseconds. Ignored on write. */
	durationMs?: number | null;
	/** Transcript of the version's recording. Null is normal and never blocks sending. Ignored on write. */
	transcript?: string | null;
	/** Read-only on a STATIC version: always the recording's own transcript, and a value you send is ignored. Must be empty on TEXT and DYNAMIC versions. */
	staticClipTranscript?: string | null;
	/** Read-only on a STATIC version: the script a shared step arrived with, shown only while it has no recording, and ignored on write. Must be empty on TEXT and DYNAMIC versions. */
	importedTranscript?: string | null;
	/** True on a STATIC version that has no recording. Give such a version a `staticClipId` before you send it back, or the write is rejected with 400. The value you send is ignored. */
	needsRecording?: boolean;
};

export type HeyReachPublicMessageVersionTypeInput = 'TEXT' | 'VOICE';

/** Used only when `type` is `VOICE`. */
export type HeyReachPublicMessageVersionVoiceModeInput = 'DYNAMIC' | 'STATIC';

/** One node of a campaign sequence on the v2 endpoints (**GetCampaignSequenceV2**, **UpdateSequenceV2**, **CreateV2**). Nodes form a tree through `conditionalNode` and `unconditionalNode`. The START node is implicit - the root is your first action node - and every path ends with an `END` node. */
export type HeyReachPublicSequenceNodeDtoV2Input = {
	/** The action or check this node performs. Required on every node. */
	nodeType: HeyReachPublicSequenceNodeDtoV2NodeTypeInput;
	/** The wait before this node runs, in `actionDelayUnit`. A node after an action step needs at least 3 hours - see **UpdateSequenceV2**. */
	actionDelay?: number;
	/** Unit of `actionDelay`. */
	actionDelayUnit?: HeyReachPublicSequenceNodeDtoV2ActionDelayUnitInput;
	/** Node-specific configuration. A `MESSAGE` node uses the v2 message payload; every other node type uses its v1 payload (see **UpdateSequence**). `VIEW_PROFILE`, `FOLLOW`, `FIND_EMAIL`, `CHECK_IS_CONNECTION`, `CHECK_IS_OPEN_PROFILE` and `END` have no payload. */
	payload?: HeyReachPublicSequenceNodeDtoV2PayloadInput;
	/** The next node when the branching condition is `true`. On `MESSAGE` and `INMAIL`, the `END` node taken when the lead replies. */
	conditionalNode?: HeyReachPublicSequenceNodeDtoV2Input;
	/** The next node to follow unconditionally, or when a branching condition is `false`. Required for every node except `END`. */
	unconditionalNode?: HeyReachPublicSequenceNodeDtoV2Input;
	/** Your own tracking ID for this step. Left out of responses when not set. */
	externalReference?: string | null;
};

/** Unit of `actionDelay`. */
export type HeyReachPublicSequenceNodeDtoV2ActionDelayUnitInput =
	| 'HOUR'
	| 'DAY';

/** The action or check this node performs. Required on every node. */
export type HeyReachPublicSequenceNodeDtoV2NodeTypeInput =
	| 'CONNECTION_REQUEST'
	| 'MESSAGE'
	| 'INMAIL'
	| 'VIEW_PROFILE'
	| 'FOLLOW'
	| 'LIKE_POST'
	| 'END'
	| 'CHECK_IS_CONNECTION'
	| 'CHECK_IS_OPEN_PROFILE'
	| 'SEND_LEAD_TO_INSTANTLY'
	| 'FIND_EMAIL'
	| 'SEND_LEAD_TO_SMARTLEAD'
	| 'SEND_LEAD_TO_BISON';

/** Node-specific configuration. A `MESSAGE` node uses the v2 message payload; every other node type uses its v1 payload (see **UpdateSequence**). `VIEW_PROFILE`, `FOLLOW`, `FIND_EMAIL`, `CHECK_IS_CONNECTION`, `CHECK_IS_OPEN_PROFILE` and `END` have no payload. */
export type HeyReachPublicSequenceNodeDtoV2PayloadInput =
	| HeyReachPublicMessagePayloadV2Input
	| { [key: string]: HeyReachJsonValue };

export type HeyReachBlacklistAddCompaniesBlacklistRequestCompaniesItemInput = {
	url: string;
};

export type HeyReachBlacklistAddLeadsBlacklistRequestLeadsItemInput = {
	profileUrl: string;
};

export type HeyReachCampaignsAddLeadsToCampaignCampaignsRequestAccountLeadPairsItemInput =
	{
		linkedInAccountId: number;
		lead: HeyReachCampaignsAddLeadsToCampaignCampaignsRequestAccountLeadPairsItemLeadInput;
	};

export type HeyReachCampaignsAddLeadsToCampaignCampaignsRequestAccountLeadPairsItemLeadInput =
	{
		firstName: string;
		lastName: string;
		location: string;
		summary: string;
		companyName: string;
		position: string;
		about: string;
		emailAddress: string;
		customUserFields: Array<HeyReachCampaignsAddLeadsToCampaignCampaignsRequestAccountLeadPairsItemLeadCustomUserFieldsItemInput>;
		profileUrl: string;
	};

export type HeyReachCampaignsAddLeadsToCampaignCampaignsRequestAccountLeadPairsItemLeadCustomUserFieldsItemInput =
	{
		name: string;
		value: string;
	};

export type HeyReachCampaignsAddLeadsToCampaignV2CampaignsRequestAccountLeadPairsItemInput =
	{
		linkedInAccountId: number;
		lead: HeyReachCampaignsAddLeadsToCampaignV2CampaignsRequestAccountLeadPairsItemLeadInput;
	};

export type HeyReachCampaignsAddLeadsToCampaignV2CampaignsRequestAccountLeadPairsItemLeadInput =
	{
		firstName: string;
		lastName: string;
		location: string;
		summary: string;
		companyName: string;
		position: string;
		about: string;
		emailAddress: string;
		customUserFields: Array<HeyReachCampaignsAddLeadsToCampaignV2CampaignsRequestAccountLeadPairsItemLeadCustomUserFieldsItemInput>;
		profileUrl: string;
	};

export type HeyReachCampaignsAddLeadsToCampaignV2CampaignsRequestAccountLeadPairsItemLeadCustomUserFieldsItemInput =
	{
		name: string;
		value: string;
	};

export type HeyReachCampaignsUpdateScheduleCampaignsRequestScheduleInput = {
	dailyStartTime: string;
	dailyEndTime: string;
	timeZoneId: string;
	enabledMonday: boolean;
	enabledTuesday: boolean;
	enabledWednesday: boolean;
	enabledThursday: boolean;
	enabledFriday: boolean;
	enabledSaturday: boolean;
	enabledSunday: boolean;
	startDate?: HeyReachJsonValue | null;
	endDate?: HeyReachJsonValue | null;
};

export type HeyReachInboxGetConversationsV3InboxRequestFiltersInput = {
	linkedInAccountIds: Array<HeyReachJsonValue>;
	campaignIds: Array<HeyReachJsonValue>;
	searchString: string;
	leadLinkedInId?: HeyReachJsonValue | null;
	leadProfileUrl?: HeyReachJsonValue | null;
	tags: Array<HeyReachJsonValue>;
	latestAutoTagNames: Array<HeyReachJsonValue>;
	seen?: HeyReachJsonValue | null;
};

export type HeyReachLeadTagsCreateTagsLeadTagsRequestTagsItemInput = {
	displayName: string;
	color: string;
};

export type HeyReachLinkedInAccountsConnectLinkedInAccountsRequestCustomProxyInput =
	{
		host: string;
		port: number;
		username: string;
		password: string;
	};

export type HeyReachLinkedInAccountsUpdateProxyLinkedInAccountsRequestCustomProxyInput =
	{
		host: string;
		port: number;
		username: string;
		password: string;
	};

export type HeyReachListsAddLeadsToListListsRequestLeadsItemInput = {
	firstName: string;
	lastName: string;
	location: string;
	summary: string;
	companyName: string;
	position: string;
	about: string;
	emailAddress: string;
	customUserFields: Array<HeyReachListsAddLeadsToListListsRequestLeadsItemCustomUserFieldsItemInput>;
	profileUrl: string;
};

export type HeyReachListsAddLeadsToListListsRequestLeadsItemCustomUserFieldsItemInput =
	{
		name: string;
		value: string;
	};

export type HeyReachListsAddLeadsToListV2ListsRequestLeadsItemInput = {
	firstName: string;
	lastName: string;
	location: string;
	summary: string;
	companyName: string;
	position: string;
	about: string;
	emailAddress: string;
	customUserFields: Array<HeyReachListsAddLeadsToListV2ListsRequestLeadsItemCustomUserFieldsItemInput>;
	profileUrl: string;
};

export type HeyReachListsAddLeadsToListV2ListsRequestLeadsItemCustomUserFieldsItemInput =
	{
		name: string;
		value: string;
	};

export type HeyReachOrganizationWorkspaceUsersInviteMembersWorkspaceUsersRequestPermissionsInput =
	{
		viewLinkedInSenders: boolean;
		manageLinkedInSendersSettings: boolean;
		viewLeadLists: boolean;
		importEditManageLeadLists: boolean;
		viewMyNetwork: boolean;
		viewCampaigns: boolean;
		editManageCampaigns: boolean;
		viewLinkedInSenderInboxes: boolean;
		replyFromLinkedInSenderInboxes: boolean;
		viewIntegrations: boolean;
		manageIntegrations: boolean;
		exportDataToCRMs: boolean;
		viewNotifications: boolean;
		manageNotifications: boolean;
	};

export type HeyReachOrganizationWorkspacesUpdateWorkspaceWorkspacesRequestSeatsLimitInput =
	{
		value: number;
	};

export type HeyReachVoiceBulkCommitVoiceRequestAssignmentsItemInput = {
	accountId: number;
	predefinedVoiceId?: number | null;
	customVoiceId?: number | null;
	elevenLabsVoiceId?: string | null;
	/** Optional. Sets the sender's gender, as if chosen by a user. */
	genderOverride?: HeyReachVoiceBulkCommitVoiceRequestAssignmentsItemGenderOverrideInput | null;
};

/** Optional. Sets the sender's gender, as if chosen by a user. */
export type HeyReachVoiceBulkCommitVoiceRequestAssignmentsItemGenderOverrideInput =
	| 'UNKNOWN'
	| 'MALE'
	| 'FEMALE';

/** Defaults to MALE. */
export type HeyReachVoiceCreateCustomVoiceVoiceRequestGenderInput =
	| 'MALE'
	| 'FEMALE';

/** Defaults to RECORDED. */
export type HeyReachVoiceCreateCustomVoiceVoiceRequestSourceInput =
	| 'RECORDED'
	| 'UPLOADED';

export type HeyReachVoiceGetVoiceUsageVoiceRequestKindInput =
	| 'PREDEFINED'
	| 'CUSTOM';

export type HeyReachVoiceGetVoicesVoiceRequestGenderInput = 'MALE' | 'FEMALE';

/** The payload of a `MESSAGE` node on the v2 endpoints. */
export type HeyReachPublicMessagePayloadV2 = {
	/** One entry per version of the step; one version is picked at random for each lead. At least one is required. On write the list replaces what is stored: versions you leave out are deleted. */
	messageVersions?: Array<HeyReachPublicMessageVersion> | null;
	/** Plain text sent instead of a version whose text uses a variable the lead has no value for, and instead of a voice version whose voice note cannot be produced. Required when any version is VOICE. May use only `{FIRST_NAME}`, `{LAST_NAME}`, `{MY_FIRST_NAME}` and `{MY_LAST_NAME}`. Max 8000 characters. */
	fallbackMessage?: string | null;
};

/** One version of a `MESSAGE` step: a text message, an AI voice note (VOICE + DYNAMIC) or an uploaded recording (VOICE + STATIC). */
export type HeyReachPublicMessageVersion = {
	/** TEXT: the message text, max 8000 characters. DYNAMIC: the spoken script, max 800 characters and at least 3 spoken words. STATIC: must be empty. */
	message?: string | null;
	type?: HeyReachPublicMessageVersionType | null;
	/** Used only when `type` is `VOICE`. */
	voiceMode?: HeyReachPublicMessageVersionVoiceMode | null;
	/** The version's id. Send back the id GetCampaignSequenceV2 returned when you edit a sequence; leave it out only for a new version. Unique within a step; `FALLBACK`, `MANUAL` and `unknown` are reserved. */
	messageId?: string | null;
	/** STATIC only, and required there: the `clipId` returned by **UploadStaticClip**. Refused on TEXT and DYNAMIC versions. */
	staticClipId?: number | null;
	/** Length of the version's recording in milliseconds. Ignored on write. */
	durationMs?: number | null;
	/** Transcript of the version's recording. Null is normal and never blocks sending. Ignored on write. */
	transcript?: string | null;
	/** Read-only on a STATIC version: always the recording's own transcript, and a value you send is ignored. Must be empty on TEXT and DYNAMIC versions. */
	staticClipTranscript?: string | null;
	/** Read-only on a STATIC version: the script a shared step arrived with, shown only while it has no recording, and ignored on write. Must be empty on TEXT and DYNAMIC versions. */
	importedTranscript?: string | null;
	/** True on a STATIC version that has no recording. Give such a version a `staticClipId` before you send it back, or the write is rejected with 400. The value you send is ignored. */
	needsRecording?: boolean | null;
};

export type HeyReachPublicMessageVersionType = string;

/** Used only when `type` is `VOICE`. */
export type HeyReachPublicMessageVersionVoiceMode = string;

/** One node of a campaign sequence on the v2 endpoints (**GetCampaignSequenceV2**, **UpdateSequenceV2**, **CreateV2**). Nodes form a tree through `conditionalNode` and `unconditionalNode`. The START node is implicit - the root is your first action node - and every path ends with an `END` node. */
export type HeyReachPublicSequenceNodeDtoV2 = {
	/** The action or check this node performs. Required on every node. */
	nodeType?: HeyReachPublicSequenceNodeDtoV2NodeType | null;
	/** The wait before this node runs, in `actionDelayUnit`. A node after an action step needs at least 3 hours - see **UpdateSequenceV2**. */
	actionDelay?: number | null;
	/** Unit of `actionDelay`. */
	actionDelayUnit?: HeyReachPublicSequenceNodeDtoV2ActionDelayUnit | null;
	/** Node-specific configuration. A `MESSAGE` node uses the v2 message payload; every other node type uses its v1 payload (see **UpdateSequence**). `VIEW_PROFILE`, `FOLLOW`, `FIND_EMAIL`, `CHECK_IS_CONNECTION`, `CHECK_IS_OPEN_PROFILE` and `END` have no payload. */
	payload?: HeyReachPublicSequenceNodeDtoV2Payload | null;
	/** The next node when the branching condition is `true`. On `MESSAGE` and `INMAIL`, the `END` node taken when the lead replies. */
	conditionalNode?: HeyReachPublicSequenceNodeDtoV2 | null;
	/** The next node to follow unconditionally, or when a branching condition is `false`. Required for every node except `END`. */
	unconditionalNode?: HeyReachPublicSequenceNodeDtoV2 | null;
	/** Your own tracking ID for this step. Left out of responses when not set. */
	externalReference?: string | null;
};

/** Unit of `actionDelay`. */
export type HeyReachPublicSequenceNodeDtoV2ActionDelayUnit = string;

/** The action or check this node performs. Required on every node. */
export type HeyReachPublicSequenceNodeDtoV2NodeType = string;

/** Node-specific configuration. A `MESSAGE` node uses the v2 message payload; every other node type uses its v1 payload (see **UpdateSequence**). `VIEW_PROFILE`, `FOLLOW`, `FIND_EMAIL`, `CHECK_IS_CONNECTION`, `CHECK_IS_OPEN_PROFILE` and `END` have no payload. */
export type HeyReachPublicSequenceNodeDtoV2Payload =
	| HeyReachPublicMessagePayloadV2
	| { [key: string]: HeyReachJsonValue };

export type HeyReachAnalyticsGetOverallStatsAnalyticsResponse = {
	byDayStats?: HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats | null;
	overallStats?: HeyReachAnalyticsGetOverallStatsAnalyticsResponseOverallStats | null;
};

export type HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats = {
	'2024-12-17T00:00:00Z'?: HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats20241217T000000Z | null;
	'2024-12-18T00:00:00Z'?: HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats20241218T000000Z | null;
	'2024-12-19T00:00:00Z'?: HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats20241219T000000Z | null;
};

export type HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats20241217T000000Z =
	{
		profileViews?: number | null;
		postLikes?: number | null;
		follows?: number | null;
		messagesSent?: number | null;
		totalMessageStarted?: number | null;
		totalMessageReplies?: number | null;
		inmailMessagesSent?: number | null;
		totalInmailStarted?: number | null;
		totalInmailReplies?: number | null;
		connectionsSent?: number | null;
		connectionsAccepted?: number | null;
		messageReplyRate?: number | null;
		inMailReplyRate?: number | null;
		connectionAcceptanceRate?: number | null;
	};

export type HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats20241218T000000Z =
	{
		profileViews?: number | null;
		postLikes?: number | null;
		follows?: number | null;
		messagesSent?: number | null;
		totalMessageStarted?: number | null;
		totalMessageReplies?: number | null;
		inmailMessagesSent?: number | null;
		totalInmailStarted?: number | null;
		totalInmailReplies?: number | null;
		connectionsSent?: number | null;
		connectionsAccepted?: number | null;
		messageReplyRate?: number | null;
		inMailReplyRate?: number | null;
		connectionAcceptanceRate?: number | null;
	};

export type HeyReachAnalyticsGetOverallStatsAnalyticsResponseByDayStats20241219T000000Z =
	{
		profileViews?: number | null;
		postLikes?: number | null;
		follows?: number | null;
		messagesSent?: number | null;
		totalMessageStarted?: number | null;
		totalMessageReplies?: number | null;
		inmailMessagesSent?: number | null;
		totalInmailStarted?: number | null;
		totalInmailReplies?: number | null;
		connectionsSent?: number | null;
		connectionsAccepted?: number | null;
		messageReplyRate?: number | null;
		inMailReplyRate?: number | null;
		connectionAcceptanceRate?: number | null;
	};

export type HeyReachAnalyticsGetOverallStatsAnalyticsResponseOverallStats = {
	profileViews?: number | null;
	postLikes?: number | null;
	follows?: number | null;
	messagesSent?: number | null;
	totalMessageStarted?: number | null;
	totalMessageReplies?: number | null;
	inmailMessagesSent?: number | null;
	totalInmailStarted?: number | null;
	totalInmailReplies?: number | null;
	connectionsSent?: number | null;
	connectionsAccepted?: number | null;
	messageReplyRate?: number | null;
	inMailReplyRate?: number | null;
	connectionAcceptanceRate?: number | null;
};

export type HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponse = {
	byDayStats?: HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponseByDayStats | null;
	overallStats?: Array<HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponseOverallStatsItem> | null;
};

export type HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponseByDayStats =
	{
		'2024-12-17T00:00:00Z'?: Array<HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponseByDayStats20241217T000000ZItem> | null;
	};

export type HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponseByDayStats20241217T000000ZItem =
	{
		campaignId?: number | null;
		campaignName?: string | null;
		isCampaignDeleted?: boolean | null;
		profileViews?: number | null;
		postLikes?: number | null;
		follows?: number | null;
		messagesSent?: number | null;
		totalMessageStarted?: number | null;
		totalMessageReplies?: number | null;
		inmailMessagesSent?: number | null;
		totalInmailStarted?: number | null;
		totalInmailReplies?: number | null;
		connectionsSent?: number | null;
		connectionsAccepted?: number | null;
		messageReplyRate?: number | null;
		inMailReplyRate?: number | null;
		connectionAcceptanceRate?: number | null;
	};

export type HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponseOverallStatsItem =
	{
		campaignId?: number | null;
		campaignName?: string | null;
		isCampaignDeleted?: boolean | null;
		profileViews?: number | null;
		postLikes?: number | null;
		follows?: number | null;
		messagesSent?: number | null;
		totalMessageStarted?: number | null;
		totalMessageReplies?: number | null;
		inmailMessagesSent?: number | null;
		totalInmailStarted?: number | null;
		totalInmailReplies?: number | null;
		connectionsSent?: number | null;
		connectionsAccepted?: number | null;
		messageReplyRate?: number | null;
		inMailReplyRate?: number | null;
		connectionAcceptanceRate?: number | null;
	};

export type HeyReachBlacklistAddCompaniesBlacklistResponse = {
	added?: number | null;
	duplicates?: Array<string> | null;
	validationErrors?: Array<HeyReachJsonValue> | null;
	entries?: Array<HeyReachBlacklistAddCompaniesBlacklistResponseEntriesItem> | null;
};

export type HeyReachBlacklistAddCompaniesBlacklistResponseEntriesItem = {
	inputIndex?: number | null;
	id?: number | null;
	created?: boolean | null;
};

export type HeyReachBlacklistAddLeadsBlacklistResponse = {
	added?: number | null;
	duplicates?: Array<string> | null;
	validationErrors?: Array<string> | null;
	entries?: Array<HeyReachBlacklistAddLeadsBlacklistResponseEntriesItem> | null;
};

export type HeyReachBlacklistAddLeadsBlacklistResponseEntriesItem = {
	inputIndex?: number | null;
	id?: number | null;
	created?: boolean | null;
};

export type HeyReachBlacklistGetCompaniesBlacklistResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachBlacklistGetCompaniesBlacklistResponseItemsItem> | null;
};

export type HeyReachBlacklistGetCompaniesBlacklistResponseItemsItem = {
	id?: string | null;
	companyName?: string | null;
	linkedInUrl?: string | null;
	imageUrl?: string | null;
	industry?: string | null;
	matchingStatus?: string | null;
	creationTime?: string | null;
};

export type HeyReachBlacklistGetLeadsBlacklistResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachBlacklistGetLeadsBlacklistResponseItemsItem> | null;
};

export type HeyReachBlacklistGetLeadsBlacklistResponseItemsItem = {
	id?: string | null;
	profileUrl?: string | null;
	email?: string | null;
	fullName?: string | null;
	imageUrl?: string | null;
	companyName?: string | null;
	position?: string | null;
	linkedInProfileId?: string | null;
	matchingStatus?: string | null;
	resolutionStage?: string | null;
	resolutionError?: HeyReachJsonValue | null;
	creationTime?: string | null;
};

export type HeyReachCampaignsAddLeadsToCampaignV2CampaignsResponse = {
	addedLeadsCount?: number | null;
	updatedLeadsCount?: number | null;
	failedLeadsCount?: number | null;
};

export type HeyReachCampaignsAddLinkedInAccountsToCampaignCampaignsResponse = {
	linkedInAccountAdditionResults?: Array<HeyReachCampaignsAddLinkedInAccountsToCampaignCampaignsResponseLinkedInAccountAdditionResultsItem> | null;
};

export type HeyReachCampaignsAddLinkedInAccountsToCampaignCampaignsResponseLinkedInAccountAdditionResultsItem =
	{
		id?: number | null;
		success?: boolean | null;
		errorStatus?: HeyReachJsonValue | null;
	};

export type HeyReachCampaignsCreateCampaignFromTemplateCampaignsResponse = {
	campaignId?: number | null;
};

export type HeyReachCampaignsCreateV2CampaignsResponse = {
	campaignId?: number | null;
};

export type HeyReachCampaignsGetAllCampaignsResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachCampaignsGetAllCampaignsResponseItemsItem> | null;
};

export type HeyReachCampaignsGetAllCampaignsResponseItemsItem = {
	id?: string | null;
	name?: string | null;
	creationTime?: string | null;
	linkedInUserListName?: string | null;
	linkedInUserListId?: string | null;
	campaignAccountIds?: Array<string> | null;
	status?: HeyReachJsonValue | null;
	progressStats?: HeyReachCampaignsGetAllCampaignsResponseItemsItemProgressStats | null;
	excludeAlreadyMessagedGlobal?: string | null;
	excludeAlreadyMessagedCampaignAccounts?: string | null;
	excludeFirstConnectionCampaignAccounts?: string | null;
	excludeFirstConnectionGlobal?: string | null;
	excludeNoProfilePicture?: string | null;
	excludeListId?: string | null;
};

export type HeyReachCampaignsGetAllCampaignsResponseItemsItemProgressStats = {
	totalUsers?: string | null;
	totalUsersInProgress?: string | null;
	totalUsersPending?: string | null;
	totalUsersFinished?: string | null;
	totalUsersFailed?: string | null;
};

export type HeyReachCampaignsGetByIdCampaignsResponse = {
	id?: number | null;
	name?: string | null;
	creationTime?: string | null;
	linkedInUserListName?: string | null;
	linkedInUserListId?: number | null;
	campaignAccountIds?: Array<number> | null;
	status?: string | null;
	progressStats?: HeyReachCampaignsGetByIdCampaignsResponseProgressStats | null;
	excludeInOtherCampaigns?: boolean | null;
	excludeHasOtherAccConversations?: boolean | null;
	excludeContactedFromSenderInOtherCampaign?: boolean | null;
	excludeListId?: HeyReachJsonValue | null;
	organizationUnitId?: number | null;
};

export type HeyReachCampaignsGetByIdCampaignsResponseProgressStats = {
	totalUsers?: number | null;
	totalUsersInProgress?: number | null;
	totalUsersPending?: number | null;
	totalUsersFinished?: number | null;
	totalUsersFailed?: number | null;
	totalUsersManuallyStopped?: number | null;
	totalUsersExcluded?: number | null;
};

export type HeyReachCampaignsGetCampaignsForLeadCampaignsResponse = {
	leadFullName?: string | null;
	totalCount?: number | null;
	items?: Array<HeyReachCampaignsGetCampaignsForLeadCampaignsResponseItemsItem> | null;
};

export type HeyReachCampaignsGetCampaignsForLeadCampaignsResponseItemsItem = {
	campaignId?: number | null;
	campaignName?: string | null;
	campaignStatus?: string | null;
	creationTime?: string | null;
	leadStatus?: string | null;
};

export type HeyReachCampaignsGetLeadsFromCampaignCampaignsResponse = {
	totalCount?: number | null;
	items?: Array<HeyReachCampaignsGetLeadsFromCampaignCampaignsResponseItemsItem> | null;
};

export type HeyReachCampaignsGetLeadsFromCampaignCampaignsResponseItemsItem = {
	id?: number | null;
	linkedInUserProfileId?: string | null;
	linkedInUserProfile?: HeyReachCampaignsGetLeadsFromCampaignCampaignsResponseItemsItemLinkedInUserProfile | null;
	lastActionTime?: string | null;
	failedTime?: HeyReachJsonValue | null;
	creationTime?: string | null;
	leadCampaignStatus?: string | null;
	leadConnectionStatus?: string | null;
	leadMessageStatus?: string | null;
	errorCode?: HeyReachJsonValue | null;
	leadCampaignStatusMessage?: HeyReachJsonValue | null;
	linkedInSenderId?: number | null;
	linkedInSenderFullName?: string | null;
};

export type HeyReachCampaignsGetLeadsFromCampaignCampaignsResponseItemsItemLinkedInUserProfile =
	{
		linkedin_id?: string | null;
		profileUrl?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		headline?: string | null;
		imageUrl?: string | null;
		location?: string | null;
		companyName?: string | null;
		companyUrl?: HeyReachJsonValue | null;
		position?: string | null;
		about?: HeyReachJsonValue | null;
		connections?: number | null;
		followers?: number | null;
		emailAddress?: HeyReachJsonValue | null;
	};

export type HeyReachCampaignsPauseCampaignsResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachCampaignsPauseCampaignsResponseItemsItem> | null;
};

export type HeyReachCampaignsPauseCampaignsResponseItemsItem = {
	id?: string | null;
	name?: string | null;
	creationTime?: string | null;
	linkedInUserListName?: string | null;
	linkedInUserListId?: string | null;
	campaignAccountIds?: Array<string> | null;
	status?: HeyReachJsonValue | null;
	progressStats?: HeyReachCampaignsPauseCampaignsResponseItemsItemProgressStats | null;
	excludeAlreadyMessagedGlobal?: string | null;
	excludeAlreadyMessagedCampaignAccounts?: string | null;
	excludeFirstConnectionCampaignAccounts?: string | null;
	excludeFirstConnectionGlobal?: string | null;
	excludeNoProfilePicture?: string | null;
	excludeListId?: string | null;
};

export type HeyReachCampaignsPauseCampaignsResponseItemsItemProgressStats = {
	totalUsers?: string | null;
	totalUsersInProgress?: string | null;
	totalUsersPending?: string | null;
	totalUsersFinished?: string | null;
	totalUsersFailed?: string | null;
};

export type HeyReachCampaignsRemoveLinkedInAccountsFromCampaignCampaignsResponse =
	{
		linkedInAccountRemovalResults?: Array<HeyReachCampaignsRemoveLinkedInAccountsFromCampaignCampaignsResponseLinkedInAccountRemovalResultsItem> | null;
	};

export type HeyReachCampaignsRemoveLinkedInAccountsFromCampaignCampaignsResponseLinkedInAccountRemovalResultsItem =
	{
		id?: number | null;
		status?: string | null;
	};

export type HeyReachCampaignsUpdateLeadCustomFieldsCampaignsResponse = {
	leadId?: string | null;
	listId?: number | null;
	customFields?: Array<HeyReachCampaignsUpdateLeadCustomFieldsCampaignsResponseCustomFieldsItem> | null;
};

export type HeyReachCampaignsUpdateLeadCustomFieldsCampaignsResponseCustomFieldsItem =
	{
		name?: string | null;
		value?: string | null;
	};

export type HeyReachEnrichmentCheckEnrichEmailJobEnrichmentResponse = {
	jobId?: number | null;
	status?: string | null;
	data?: HeyReachEnrichmentCheckEnrichEmailJobEnrichmentResponseData | null;
};

export type HeyReachEnrichmentCheckEnrichEmailJobEnrichmentResponseData = {
	memberId?: string | null;
	profileUrl?: string | null;
	status?: string | null;
	message?: string | null;
	emailAddress?: string | null;
};

export type HeyReachEnrichmentEnrichEmailEnrichmentResponse = {
	jobId?: number | null;
};

export type HeyReachInboxGetChatroomInboxResponse = {
	id?: string | null;
	read?: string | null;
	groupChat?: string | null;
	blockedByMe?: string | null;
	blockedByParticipant?: string | null;
	lastMessageAt?: string | null;
	lastMessageText?: string | null;
	lastMessageSender?: HeyReachJsonValue | null;
	totalMessages?: string | null;
	linkedInAccountId?: string | null;
	correspondentProfile?: HeyReachInboxGetChatroomInboxResponseCorrespondentProfile | null;
	linkedInAccount?: HeyReachInboxGetChatroomInboxResponseLinkedInAccount | null;
	messages?: Array<HeyReachInboxGetChatroomInboxResponseMessagesItem> | null;
};

export type HeyReachInboxGetChatroomInboxResponseCorrespondentProfile = {
	profileUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	headline?: string | null;
	imageUrl?: string | null;
	location?: string | null;
	companyName?: string | null;
	companyUrl?: string | null;
	position?: string | null;
	about?: string | null;
	connections?: string | null;
	followers?: string | null;
	tags?: Array<string> | null;
	emailAddress?: string | null;
	customFields?: Array<HeyReachInboxGetChatroomInboxResponseCorrespondentProfileCustomFieldsItem> | null;
};

export type HeyReachInboxGetChatroomInboxResponseCorrespondentProfileCustomFieldsItem =
	{
		name?: string | null;
		value?: string | null;
	};

export type HeyReachInboxGetChatroomInboxResponseLinkedInAccount = {
	id?: string | null;
	emailAddress?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	authIsValid?: string | null;
	isValidNavigator?: string | null;
	isValidRecruiter?: string | null;
	profileUrl?: string | null;
};

export type HeyReachInboxGetChatroomInboxResponseMessagesItem = {
	createdAt?: string | null;
	body?: string | null;
	subject?: string | null;
	postLink?: string | null;
	isInMail?: string | null;
	sender?: HeyReachJsonValue | null;
};

export type HeyReachInboxGetConversationsV3InboxResponse = {
	items?: Array<HeyReachInboxGetConversationsV3InboxResponseItemsItem> | null;
	totalCount?: number | null;
	nextCursor?: string | null;
	hasNextPage?: boolean | null;
};

export type HeyReachInboxGetConversationsV3InboxResponseItemsItem = {
	id?: string | null;
	read?: boolean | null;
	groupChat?: boolean | null;
	blockedByMe?: boolean | null;
	blockedByParticipant?: boolean | null;
	lastMessageAt?: string | null;
	lastMessageText?: string | null;
	lastMessageType?: string | null;
	lastMessageSender?: string | null;
	totalMessages?: number | null;
	campaignId?: number | null;
	linkedInAccountId?: number | null;
	correspondentProfile?: HeyReachInboxGetConversationsV3InboxResponseItemsItemCorrespondentProfile | null;
	linkedInAccount?: HeyReachInboxGetConversationsV3InboxResponseItemsItemLinkedInAccount | null;
	messages?: Array<HeyReachInboxGetConversationsV3InboxResponseItemsItemMessagesItem> | null;
};

export type HeyReachInboxGetConversationsV3InboxResponseItemsItemCorrespondentProfile =
	{
		id?: string | null;
		linkedin_id?: string | null;
		profileUrl?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		headline?: string | null;
		imageUrl?: string | null;
		location?: string | null;
		companyName?: string | null;
		companyUrl?: string | null;
		position?: string | null;
		about?: string | null;
		connections?: number | null;
		followers?: number | null;
		tags?: Array<string> | null;
		autoTags?: Array<HeyReachInboxGetConversationsV3InboxResponseItemsItemCorrespondentProfileAutoTagsItem> | null;
	};

export type HeyReachInboxGetConversationsV3InboxResponseItemsItemCorrespondentProfileAutoTagsItem =
	{
		name?: string | null;
		campaignId?: number | null;
		campaignName?: string | null;
		linkedInAccountId?: string | null;
		linkedInAccountFullName?: string | null;
		creationTime?: string | null;
	};

export type HeyReachInboxGetConversationsV3InboxResponseItemsItemLinkedInAccount =
	{
		id?: number | null;
		emailAddress?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		authIsValid?: boolean | null;
		isValidNavigator?: boolean | null;
		isValidRecruiter?: boolean | null;
		profileUrl?: string | null;
	};

export type HeyReachInboxGetConversationsV3InboxResponseItemsItemMessagesItem =
	{
		createdAt?: string | null;
		body?: string | null;
		subject?: string | null;
		postLink?: string | null;
		isInMail?: boolean | null;
		sender?: string | null;
	};

export type HeyReachLeadTagsCreateTagsLeadTagsResponseItem = {
	displayName?: string | null;
	color?: string | null;
};

export type HeyReachLeadsAddTagsLeadsResponse = {
	newAssignedTags?: Array<string> | null;
};

export type HeyReachLeadsGetLeadLeadsResponse = {
	linkedin_id?: string | null;
	imageUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	fullName?: string | null;
	location?: string | null;
	summary?: string | null;
	companyName?: string | null;
	companyUrl?: string | null;
	position?: string | null;
	industry?: HeyReachJsonValue | null;
	about?: HeyReachJsonValue | null;
	username?: string | null;
	emailAddress?: HeyReachJsonValue | null;
	connections?: number | null;
	followers?: number | null;
	experiences?: string | null;
	education?: string | null;
	profileUrl?: string | null;
	enrichedEmailAddress?: string | null;
	headline?: HeyReachJsonValue | null;
	emailEnrichments?: Array<string> | null;
};

export type HeyReachLeadsReplaceTagsLeadsResponse = {
	newAssignedTags?: Array<string> | null;
};

export type HeyReachLinkedInAccountsConnectLinkedInAccountsResponse = {
	linkedInAccountId?: string | null;
};

export type HeyReachLinkedInAccountsGetAccountProxyLinkedInAccountsResponse = {
	isCustomProxy?: boolean | null;
	countryCode?: string | null;
	host?: string | null;
	port?: string | null;
	username?: string | null;
	password?: string | null;
};

export type HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponse = {
	accountId?: string | null;
	status?: string | null;
	failureReason?: string | null;
	profile?: HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponseProfile | null;
	salesNavigator?: HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponseSalesNavigator | null;
	recruiter?: HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponseRecruiter | null;
};

export type HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponseProfile =
	{
		fullName?: string | null;
		email?: string | null;
		profileUrl?: string | null;
	};

export type HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponseRecruiter =
	{
		authenticated?: boolean | null;
	};

export type HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponseSalesNavigator =
	{
		authenticated?: boolean | null;
	};

export type HeyReachLinkedInAccountsGetAllLinkedInAccountsResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachLinkedInAccountsGetAllLinkedInAccountsResponseItemsItem> | null;
};

export type HeyReachLinkedInAccountsGetAllLinkedInAccountsResponseItemsItem = {
	id?: string | null;
	emailAddress?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	isActive?: string | null;
	activeCampaigns?: string | null;
	authIsValid?: string | null;
	isValidNavigator?: string | null;
	isValidRecruiter?: string | null;
	profileUrl?: string | null;
	searchCooldown?: string | null;
	connectionRequestCooldown?: string | null;
	connectionNoteCooldown?: string | null;
	inMailCooldown?: string | null;
	accountLimits?: HeyReachLinkedInAccountsGetAllLinkedInAccountsResponseItemsItemAccountLimits | null;
};

export type HeyReachLinkedInAccountsGetAllLinkedInAccountsResponseItemsItemAccountLimits =
	{
		followLimit?: string | null;
		followLimitMax?: string | null;
		messageLimit?: string | null;
		messageLimitMax?: string | null;
		inMailLimit?: string | null;
		inMailLimitMax?: string | null;
		profileViewLimit?: string | null;
		profileViewLimitMax?: string | null;
		postLikeLimit?: string | null;
		postLikeLimitMax?: string | null;
		connectioRequestLimit?: string | null;
		connectioRequestMax?: string | null;
	};

export type HeyReachLinkedInAccountsGetByIdLinkedInAccountsResponse = {
	id?: string | null;
	emailAddress?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	isActive?: string | null;
	activeCampaigns?: string | null;
	authIsValid?: string | null;
	isValidNavigator?: string | null;
	isValidRecruiter?: string | null;
	profileUrl?: string | null;
	searchCooldown?: string | null;
	connectionRequestCooldown?: string | null;
	connectionNoteCooldown?: string | null;
	inMailCooldown?: string | null;
	accountLimits?: HeyReachLinkedInAccountsGetByIdLinkedInAccountsResponseAccountLimits | null;
};

export type HeyReachLinkedInAccountsGetByIdLinkedInAccountsResponseAccountLimits =
	{
		followLimit?: string | null;
		followLimitMax?: string | null;
		messageLimit?: string | null;
		messageLimitMax?: string | null;
		inMailLimit?: string | null;
		inMailLimitMax?: string | null;
		profileViewLimit?: string | null;
		profileViewLimitMax?: string | null;
		postLikeLimit?: string | null;
		postLikeLimitMax?: string | null;
		connectioRequestLimit?: string | null;
		connectioRequestMax?: string | null;
	};

export type HeyReachListsAddLeadsToListV2ListsResponse = {
	addedLeadsCount?: number | null;
	updatedLeadsCount?: number | null;
	failedLeadsCount?: number | null;
};

export type HeyReachListsCreateEmptyListListsResponse = {
	id?: number | null;
	name?: string | null;
	count?: number | null;
	listType?: string | null;
	creationTime?: string | null;
	isDeleted?: boolean | null;
	campaigns?: HeyReachJsonValue | null;
	search?: HeyReachJsonValue | null;
	status?: string | null;
};

export type HeyReachListsDeleteLeadsFromListByProfileUrlListsResponse = {
	notFoundInList?: Array<string> | null;
};

export type HeyReachListsGetAllListsResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachListsGetAllListsResponseItemsItem> | null;
};

export type HeyReachListsGetAllListsResponseItemsItem = {
	id?: string | null;
	name?: string | null;
	totalItemsCount?: string | null;
	listType?: HeyReachJsonValue | null;
	creationTime?: string | null;
	campaignIds?: Array<string> | null;
};

export type HeyReachListsGetByIdListsResponse = {
	id?: string | null;
	name?: string | null;
	totalItemsCount?: string | null;
	listType?: HeyReachJsonValue | null;
	creationTime?: string | null;
	campaignIds?: Array<string> | null;
};

export type HeyReachListsGetCompaniesFromListListsResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachListsGetCompaniesFromListListsResponseItemsItem> | null;
};

export type HeyReachListsGetCompaniesFromListListsResponseItemsItem = {
	name?: string | null;
	description?: string | null;
	industry?: string | null;
	imageUrl?: string | null;
	companySize?: string | null;
	employeesOnLinkedIn?: string | null;
	location?: string | null;
	specialities?: string | null;
	website?: string | null;
};

export type HeyReachListsGetLeadsFromListListsResponse = {
	totalCount?: string | null;
	items?: Array<HeyReachListsGetLeadsFromListListsResponseItemsItem> | null;
};

export type HeyReachListsGetLeadsFromListListsResponseItemsItem = {
	profileUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	headline?: string | null;
	imageUrl?: string | null;
	location?: string | null;
	companyName?: string | null;
	companyUrl?: string | null;
	position?: string | null;
	about?: string | null;
	connections?: string | null;
	followers?: string | null;
	tags?: Array<string> | null;
	emailAddress?: string | null;
	customFields?: Array<HeyReachListsGetLeadsFromListListsResponseItemsItemCustomFieldsItem> | null;
};

export type HeyReachListsGetLeadsFromListListsResponseItemsItemCustomFieldsItem =
	{
		name?: string | null;
		value?: string | null;
	};

export type HeyReachListsGetListsForLeadListsResponse = {
	totalCount?: number | null;
	items?: Array<HeyReachListsGetListsForLeadListsResponseItemsItem> | null;
};

export type HeyReachListsGetListsForLeadListsResponseItemsItem = {
	listId?: number | null;
	listName?: string | null;
};

export type HeyReachListsUpdateLeadCustomFieldsListsResponse = {
	leadId?: string | null;
	listId?: number | null;
	customFields?: Array<HeyReachListsUpdateLeadCustomFieldsListsResponseCustomFieldsItem> | null;
};

export type HeyReachListsUpdateLeadCustomFieldsListsResponseCustomFieldsItem = {
	name?: string | null;
	value?: string | null;
};

export type HeyReachMyNetworkGetMyNetworkForSenderMyNetworkResponse = {
	totalCount?: number | null;
	items?: Array<HeyReachMyNetworkGetMyNetworkForSenderMyNetworkResponseItemsItem> | null;
};

export type HeyReachMyNetworkGetMyNetworkForSenderMyNetworkResponseItemsItem = {
	linkedin_id?: string | null;
	profileUrl?: string | null;
	firstName?: string | null;
	lastName?: string | null;
	headline?: HeyReachJsonValue | null;
	imageUrl?: string | null;
	location?: string | null;
	companyName?: string | null;
	companyUrl?: HeyReachJsonValue | null;
	position?: string | null;
	about?: HeyReachJsonValue | null;
	connections?: number | null;
	followers?: number | null;
	emailAddress?: HeyReachJsonValue | null;
	enrichedEmailAddress?: HeyReachJsonValue | null;
	customEmailAddress?: HeyReachJsonValue | null;
};

export type HeyReachMyNetworkIsConnectionMyNetworkResponse = {
	isConnection?: boolean | null;
};

export type HeyReachOrganizationLinkedInAccountsGetLinkedInAccountsLinkedInAccountsResponse =
	{
		totalCount?: number | null;
		items?: Array<HeyReachOrganizationLinkedInAccountsGetLinkedInAccountsLinkedInAccountsResponseItemsItem> | null;
	};

export type HeyReachOrganizationLinkedInAccountsGetLinkedInAccountsLinkedInAccountsResponseItemsItem =
	{
		id?: number | null;
		emailAddress?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		isActive?: boolean | null;
		activeCampaigns?: number | null;
		authIsValid?: boolean | null;
		isValidNavigator?: boolean | null;
		isValidRecruiter?: boolean | null;
		profileUrl?: string | null;
		workspaceId?: number | null;
		workspaceName?: string | null;
	};

export type HeyReachOrganizationWorkspaceApiKeysCreateWorkspaceApiKeysWorkspaceApiKeysResponse =
	{
		key?: string | null;
		previousKeyStatus?: string | null;
	};

export type HeyReachOrganizationWorkspaceApiKeysGetWorkspaceApiKeysWorkspaceApiKeysResponse =
	{
		apiKeys?: HeyReachOrganizationWorkspaceApiKeysGetWorkspaceApiKeysWorkspaceApiKeysResponseApiKeys | null;
	};

export type HeyReachOrganizationWorkspaceApiKeysGetWorkspaceApiKeysWorkspaceApiKeysResponseApiKeys =
	{
		publicApi?: string | null;
		n8N?: string | null;
		make?: string | null;
		zapier?: string | null;
		mcp?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponse =
	{
		totalCount?: number | null;
		items?: Array<HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItem> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItem =
	{
		userDetails?: HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemUserDetails | null;
		userInvitation?: HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemUserInvitation | null;
		organizationPermissions?: HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemOrganizationPermissions | null;
		workspacesPermissions?: Array<HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemWorkspacesPermissionsItem> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemOrganizationPermissions =
	{
		userDeactivate?: boolean | null;
		manageWorkspace?: boolean | null;
		manageWorkspaceMembers?: boolean | null;
		viewBilling?: boolean | null;
		manageBlling?: boolean | null;
		manageBillingDetails?: boolean | null;
		accessBillingInvoiceHistoy?: boolean | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemUserDetails =
	{
		userId?: number | null;
		name?: string | null;
		surname?: string | null;
		email?: string | null;
		roles?: Array<string> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemUserInvitation =
	{
		invitationId?: number | null;
		invitationStatus?: string | null;
		invitationUrl?: string | null;
		expirationTime?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemWorkspacesPermissionsItem =
	{
		workspaceName?: string | null;
		workspaceId?: number | null;
		permissions?: HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemWorkspacesPermissionsItemPermissions | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponseItemsItemWorkspacesPermissionsItemPermissions =
	{
		viewLinkedInSenders?: boolean | null;
		manageLinkedInSendersSettings?: boolean | null;
		viewLeadLists?: boolean | null;
		importEditManageLeadLists?: boolean | null;
		viewMyNetwork?: boolean | null;
		viewCampaigns?: boolean | null;
		editManageCampaigns?: boolean | null;
		viewLinkedInSenderInboxes?: boolean | null;
		replyFromLinkedInSenderInboxes?: boolean | null;
		viewIntegrations?: boolean | null;
		manageIntegrations?: boolean | null;
		exportDataToCRMs?: boolean | null;
		viewNotifications?: boolean | null;
		manageNotifications?: boolean | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponse =
	{
		userDetails?: HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseUserDetails | null;
		organizationPermissions?: HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseOrganizationPermissions | null;
		workspacesPermissions?: Array<HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseWorkspacesPermissionsItem> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseOrganizationPermissions =
	{
		userDeactivate?: boolean | null;
		manageWorkspace?: boolean | null;
		manageWorkspaceMembers?: boolean | null;
		viewBilling?: boolean | null;
		manageBlling?: boolean | null;
		manageBillingDetails?: boolean | null;
		accessBillingInvoiceHistoy?: boolean | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseUserDetails =
	{
		userId?: number | null;
		name?: string | null;
		surname?: string | null;
		email?: string | null;
		roles?: Array<string> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseWorkspacesPermissionsItem =
	{
		workspaceName?: string | null;
		workspaceId?: number | null;
		permissions?: HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseWorkspacesPermissionsItemPermissions | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponseWorkspacesPermissionsItemPermissions =
	{
		viewLinkedInSenders?: boolean | null;
		manageLinkedInSendersSettings?: boolean | null;
		viewLeadLists?: boolean | null;
		importEditManageLeadLists?: boolean | null;
		viewMyNetwork?: boolean | null;
		viewCampaigns?: boolean | null;
		editManageCampaigns?: boolean | null;
		viewLinkedInSenderInboxes?: boolean | null;
		replyFromLinkedInSenderInboxes?: boolean | null;
		viewIntegrations?: boolean | null;
		manageIntegrations?: boolean | null;
		exportDataToCRMs?: boolean | null;
		viewNotifications?: boolean | null;
		manageNotifications?: boolean | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponse =
	{
		totalCount?: number | null;
		items?: Array<HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItem> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItem =
	{
		workspaceId?: number | null;
		organizationPermissions?: HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemOrganizationPermissions | null;
		workspacePermissions?: HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemWorkspacePermissions | null;
		userDetails?: HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemUserDetails | null;
		userInvitation?: HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemUserInvitation | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemOrganizationPermissions =
	{
		userDeactivate?: boolean | null;
		manageWorkspace?: boolean | null;
		manageWorkspaceMembers?: boolean | null;
		viewBilling?: boolean | null;
		manageBlling?: boolean | null;
		manageBillingDetails?: boolean | null;
		accessBillingInvoiceHistoy?: boolean | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemUserDetails =
	{
		userId?: number | null;
		name?: string | null;
		surname?: string | null;
		email?: string | null;
		roles?: Array<string> | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemUserInvitation =
	{
		invitationId?: number | null;
		invitationStatus?: string | null;
		invitationUrl?: string | null;
		expirationTime?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponseItemsItemWorkspacePermissions =
	{
		viewLinkedInSenders?: boolean | null;
		manageLinkedInSendersSettings?: boolean | null;
		viewLeadLists?: boolean | null;
		importEditManageLeadLists?: boolean | null;
		viewMyNetwork?: boolean | null;
		viewCampaigns?: boolean | null;
		editManageCampaigns?: boolean | null;
		viewLinkedInSenderInboxes?: boolean | null;
		replyFromLinkedInSenderInboxes?: boolean | null;
		viewIntegrations?: boolean | null;
		manageIntegrations?: boolean | null;
		exportDataToCRMs?: boolean | null;
		viewNotifications?: boolean | null;
		manageNotifications?: boolean | null;
	};

export type HeyReachOrganizationWorkspaceUsersInviteAdminsWorkspaceUsersResponseItem =
	{
		success?: boolean | null;
		errorCode?: string | null;
		errorMessage?: string | null;
		invitationId?: number | null;
		invitationStatus?: string | null;
		invitationUrl?: string | null;
		invitationExpirationTime?: string | null;
		emailAddress?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersInviteManagersWorkspaceUsersResponseItem =
	{
		workspaces?: Array<HeyReachOrganizationWorkspaceUsersInviteManagersWorkspaceUsersResponseItemWorkspacesItem> | null;
		invitationId?: number | null;
		invitationStatus?: string | null;
		invitationUrl?: string | null;
		invitationExpirationTime?: string | null;
		emailAddress?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersInviteManagersWorkspaceUsersResponseItemWorkspacesItem =
	{
		workspaceId?: number | null;
		success?: boolean | null;
		errorCode?: string | null;
		errorMessage?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersInviteMembersWorkspaceUsersResponseItem =
	{
		workspaces?: Array<HeyReachOrganizationWorkspaceUsersInviteMembersWorkspaceUsersResponseItemWorkspacesItem> | null;
		invitationId?: number | null;
		invitationStatus?: string | null;
		invitationUrl?: string | null;
		invitationExpirationTime?: string | null;
		emailAddress?: string | null;
	};

export type HeyReachOrganizationWorkspaceUsersInviteMembersWorkspaceUsersResponseItemWorkspacesItem =
	{
		workspaceId?: number | null;
		success?: boolean | null;
		errorCode?: string | null;
		errorMessage?: string | null;
	};

export type HeyReachOrganizationWorkspacesCreateWorkspaceWorkspacesResponse = {
	workspaceId?: number | null;
	workspaceName?: string | null;
	seatsLimit?: number | null;
};

export type HeyReachOrganizationWorkspacesGetAllWorkspacesWorkspacesResponse = {
	totalCount?: number | null;
	items?: Array<HeyReachOrganizationWorkspacesGetAllWorkspacesWorkspacesResponseItemsItem> | null;
};

export type HeyReachOrganizationWorkspacesGetAllWorkspacesWorkspacesResponseItemsItem =
	{
		workspaceId?: number | null;
		workspaceName?: string | null;
		seatsLimit?: number | null;
		usedSeats?: number | null;
	};

export type HeyReachOrganizationWorkspacesUpdateWorkspaceWorkspacesResponse = {
	workspaceId?: number | null;
	workspaceName?: string | null;
	seatsLimit?: number | null;
	usedSeats?: number | null;
};

export type HeyReachVoiceCreateCustomVoiceVoiceResponse = {
	/** The cloned voice, in the shape of a **GetVoices** item. Null when the sample raised soft warnings and `ignoreSoftWarnings` was not set. */
	voice?: { [key: string]: HeyReachJsonValue } | null;
	/** Soft findings on the sample: `SCRIPT_MISMATCH` or `LOW_QUALITY`. */
	warnings?: Array<HeyReachVoiceCreateCustomVoiceVoiceResponseWarningsItem> | null;
};

export type HeyReachVoiceCreateCustomVoiceVoiceResponseWarningsItem = {
	code?: string | null;
	message?: string | null;
};

export type HeyReachVoiceGetElevenLabsConnectionVoiceResponse = {
	isConnected?: boolean | null;
	/** Null while not connected. */
	status?: HeyReachVoiceGetElevenLabsConnectionVoiceResponseStatus | null;
	keyLast4?: string | null;
	statusReasonCode?: string | null;
	statusChangedAt?: string | null;
	lastValidatedAt?: string | null;
	ttsVerifiedAt?: string | null;
	lastSyncedAt?: string | null;
	/** Imported voices offered for assignment; 0 while not connected. */
	voiceCount?: number | null;
	libraryTruncated?: boolean | null;
	/** Senders of the workspace assigned an ElevenLabs voice; reported also while disconnected. */
	sendersUsingElevenLabsVoices?: number | null;
	accountTier?: string | null;
	isFreeTier?: boolean | null;
	characterLimit?: number | null;
	characterCount?: number | null;
	/** Null while not connected. */
	concurrencyLimit?: number | null;
};

/** Null while not connected. */
export type HeyReachVoiceGetElevenLabsConnectionVoiceResponseStatus = string;

export type HeyReachVoiceGetElevenLabsVoicesVoiceResponse = {
	isConnected?: boolean | null;
	/** Null while not connected. */
	connectionStatus?: HeyReachVoiceGetElevenLabsVoicesVoiceResponseConnectionStatus | null;
	lastSyncedAt?: string | null;
	libraryTruncated?: boolean | null;
	totalCount?: number | null;
	voices?: Array<HeyReachVoiceGetElevenLabsVoicesVoiceResponseVoicesItem> | null;
};

/** Null while not connected. */
export type HeyReachVoiceGetElevenLabsVoicesVoiceResponseConnectionStatus =
	string;

export type HeyReachVoiceGetElevenLabsVoicesVoiceResponseVoicesItem = {
	/** The id to assign with SetSenderVoice as `customVoiceId`. */
	voiceId?: number | null;
	/** The ElevenLabs voice id; also accepted by SetSenderVoice as `elevenLabsVoiceId`. */
	elevenLabsVoiceId?: string | null;
	name?: string | null;
	category?: string | null;
	gender?: HeyReachVoiceGetElevenLabsVoicesVoiceResponseVoicesItemGender | null;
	/** False when ElevenLabs had no gender label for the voice; `gender` is then a placeholder. */
	genderKnown?: boolean | null;
	accent?: string | null;
	language?: string | null;
	description?: string | null;
	descriptors?: string | null;
	hasPreview?: boolean | null;
	/** Voice-level reasons only; the connection's health is `connectionStatus`. */
	unavailableReason?: HeyReachVoiceGetElevenLabsVoicesVoiceResponseVoicesItemUnavailableReason | null;
	/** UTC. Set only for an ElevenLabs Voice Library voice whose owner removed it from the ElevenLabs Voice Library: the date ElevenLabs stops serving it. The voice works, and can be assigned, until then. Null otherwise. As of the last library sync. When `unavailableReason` is also set, the voice is… */
	availableUntil?: string | null;
	assignedAccountIds?: Array<number> | null;
};

export type HeyReachVoiceGetElevenLabsVoicesVoiceResponseVoicesItemGender =
	string;

/** Voice-level reasons only; the connection's health is `connectionStatus`. */
export type HeyReachVoiceGetElevenLabsVoicesVoiceResponseVoicesItemUnavailableReason =
	string;

export type HeyReachVoiceGetSenderVoiceVoiceResponse = {
	accountId?: number | null;
	voiceId?: number | null;
	kind?: HeyReachVoiceGetSenderVoiceVoiceResponseKind | null;
	name?: string | null;
	status?: HeyReachVoiceGetSenderVoiceVoiceResponseStatus | null;
	usedInActiveCampaigns?: boolean | null;
	provider?: HeyReachVoiceGetSenderVoiceVoiceResponseProvider | null;
	/** Non-null for an ElevenLabs voice that cannot be used right now (same values as the GetVoices `unavailableReason`); this sender's voice steps then send the fallback text. */
	unavailableReason?: string | null;
	/** UTC. Set only for an ElevenLabs Voice Library voice whose owner removed it from the ElevenLabs Voice Library: the date ElevenLabs stops serving it. The voice keeps working until then; assign another voice before that date. Null for every other voice. As of the last library sync: about once a day… */
	availableUntil?: string | null;
};

export type HeyReachVoiceGetSenderVoiceVoiceResponseKind = string;

export type HeyReachVoiceGetSenderVoiceVoiceResponseProvider = string;

export type HeyReachVoiceGetSenderVoiceVoiceResponseStatus = string;

export type HeyReachVoiceGetStaticClipVoiceResponse = {
	clipId?: number | null;
	durationMs?: number | null;
	/** Best-effort transcript. Null is normal and never means the clip is unusable. */
	transcript?: string | null;
	transcriptStatus?: HeyReachVoiceGetStaticClipVoiceResponseTranscriptStatus | null;
	/** Set only when `transcriptStatus` is FAILED. */
	transcriptFailureReason?: string | null;
	contentType?: string | null;
	creationTime?: string | null;
};

export type HeyReachVoiceGetStaticClipVoiceResponseTranscriptStatus = string;

export type HeyReachVoiceGetStaticClipsVoiceResponse = {
	totalCount?: number | null;
	items?: Array<HeyReachVoiceGetStaticClipsVoiceResponseItemsItem> | null;
};

export type HeyReachVoiceGetStaticClipsVoiceResponseItemsItem = {
	clipId?: number | null;
	durationMs?: number | null;
	transcript?: string | null;
	transcriptStatus?: HeyReachVoiceGetStaticClipsVoiceResponseItemsItemTranscriptStatus | null;
	transcriptFailureReason?: string | null;
	contentType?: string | null;
	creationTime?: string | null;
};

export type HeyReachVoiceGetStaticClipsVoiceResponseItemsItemTranscriptStatus =
	string;

export type HeyReachVoiceGetVoiceUsageVoiceResponse = {
	assignedAccountIds?: Array<number> | null;
	usedInActiveCampaigns?: boolean | null;
};

export type HeyReachVoiceGetVoicesVoiceResponseItem = {
	id?: number | null;
	kind?: HeyReachVoiceGetVoicesVoiceResponseItemKind | null;
	name?: string | null;
	gender?: HeyReachVoiceGetVoicesVoiceResponseItemGender | null;
	accent?: string | null;
	/** ISO 639-1 language of the voice. Set only for predefined voices; null for custom voices. */
	language?: string | null;
	description?: string | null;
	/** Set only for custom voices; null for predefined voices. */
	source?: HeyReachVoiceGetVoicesVoiceResponseItemSource | null;
	/** Predefined voices are always READY. */
	status?: HeyReachVoiceGetVoicesVoiceResponseItemStatus | null;
	sampleDurationMs?: number | null;
	/** Why a FAILED custom voice failed. Null for every other status and for predefined voices. */
	cloneFailureReason?: string | null;
	/** Who cloned the voice. Null for predefined voices and for voices cloned through the API. */
	createdByUserId?: number | null;
	createdByFirstName?: string | null;
	createdByLastName?: string | null;
	hasPreviewAudio?: boolean | null;
	assignedAccountIds?: Array<number> | null;
	provider?: HeyReachVoiceGetVoicesVoiceResponseItemProvider | null;
	/** The ElevenLabs voice id; null for built-in voices. */
	providerVoiceId?: string | null;
	/** ElevenLabs voices only: language · accent · category from the last library sync. Null for built-in voices. */
	providerVoiceLabel?: string | null;
	/** False when ElevenLabs had no gender label for the voice; `gender` is then a placeholder. */
	genderKnown?: boolean | null;
	/** Why an ElevenLabs voice cannot be used right now; null while the voice is usable. */
	unavailableReason?: HeyReachVoiceGetVoicesVoiceResponseItemUnavailableReason | null;
	/** UTC. Set only for an ElevenLabs Voice Library voice whose owner removed it from the ElevenLabs Voice Library: the date ElevenLabs stops serving it. The voice keeps working until then. Null for every other voice. As of the last library sync: about once a day automatically while a sender in the… */
	availableUntil?: string | null;
};

export type HeyReachVoiceGetVoicesVoiceResponseItemGender = string;

export type HeyReachVoiceGetVoicesVoiceResponseItemKind = string;

export type HeyReachVoiceGetVoicesVoiceResponseItemProvider = string;

/** Set only for custom voices; null for predefined voices. */
export type HeyReachVoiceGetVoicesVoiceResponseItemSource = string;

/** Predefined voices are always READY. */
export type HeyReachVoiceGetVoicesVoiceResponseItemStatus = string;

/** Why an ElevenLabs voice cannot be used right now; null while the voice is usable. */
export type HeyReachVoiceGetVoicesVoiceResponseItemUnavailableReason = string;

export type HeyReachVoiceRefreshElevenLabsLibraryVoiceResponse = {
	/** The connection after the sync, in the shape GetElevenLabsConnection returns. */
	connection?: { [key: string]: HeyReachJsonValue } | null;
	sync?: HeyReachVoiceRefreshElevenLabsLibraryVoiceResponseSync | null;
};

export type HeyReachVoiceRefreshElevenLabsLibraryVoiceResponseSync = {
	importedCount?: number | null;
	addedCount?: number | null;
	updatedCount?: number | null;
	/** Voices gone from ElevenLabs that a sender still uses (kept, marked unavailable). */
	unavailableCount?: number | null;
	/** Voices gone from ElevenLabs that no sender used (removed). */
	removedCount?: number | null;
	restoredCount?: number | null;
	truncated?: boolean | null;
};

export type HeyReachVoiceUploadStaticClipVoiceResponse = {
	/** The stored clip's id, for `staticClipId` in a sequence step. Null on a warning response. */
	clipId?: number | null;
	/** Storage key. Null on a warning response; never needed by API callers. */
	s3Key?: string | null;
	durationMs?: number | null;
	transcript?: string | null;
	/** DONE, NO_SPEECH or FAILED for a stored clip; NONE on a warning response. */
	transcriptStatus?: HeyReachVoiceUploadStaticClipVoiceResponseTranscriptStatus | null;
	/** Set only when `transcriptStatus` is FAILED: `PROVIDER_ERROR`, `NOT_CONFIGURED`, `OUT_OF_CREDITS`, `TEMPORARILY_UNAVAILABLE` or `AUDIO_REJECTED`. */
	transcriptFailureReason?: string | null;
	/** Soft findings: `NO_SPEECH` or `LOW_QUALITY`. */
	warnings?: Array<HeyReachVoiceUploadStaticClipVoiceResponseWarningsItem> | null;
};

/** DONE, NO_SPEECH or FAILED for a stored clip; NONE on a warning response. */
export type HeyReachVoiceUploadStaticClipVoiceResponseTranscriptStatus = string;

export type HeyReachVoiceUploadStaticClipVoiceResponseWarningsItem = {
	code?: string | null;
	message?: string | null;
};

export type HeyReachWebhooksGetAllWebhooksWebhooksResponse = {
	totalCount?: number | null;
	items?: Array<HeyReachWebhooksGetAllWebhooksWebhooksResponseItemsItem> | null;
};

export type HeyReachWebhooksGetAllWebhooksWebhooksResponseItemsItem = {
	id?: number | null;
	webhookName?: string | null;
	webhookUrl?: string | null;
	eventType?: string | null;
	campaignIds?: Array<number> | null;
	isActive?: boolean | null;
	customHeaders?: Array<HeyReachWebhooksGetAllWebhooksWebhooksResponseItemsItemCustomHeadersItem> | null;
};

export type HeyReachWebhooksGetAllWebhooksWebhooksResponseItemsItemCustomHeadersItem =
	{
		name?: string | null;
		value?: string | null;
	};

export type HeyReachWebhooksGetWebhookByIdWebhooksResponse = {
	id?: number | null;
	webhookName?: string | null;
	webhookUrl?: string | null;
	eventType?: string | null;
	campaignIds?: Array<number> | null;
	isActive?: boolean | null;
	customHeaders?: Array<HeyReachWebhooksGetWebhookByIdWebhooksResponseCustomHeadersItem> | null;
};

export type HeyReachWebhooksGetWebhookByIdWebhooksResponseCustomHeadersItem = {
	name?: string | null;
	value?: string | null;
};

type ChooseProxy<
	Fields,
	Keys extends keyof Fields = Extract<
		keyof Fields,
		'proxyCountryCode' | 'customProxy'
	>,
> = Omit<Fields, Keys> &
	{
		[Key in Keys]: Required<Pick<Fields, Key>> &
			Partial<Record<Exclude<Keys, Key>, never>>;
	}[Keys];

export type HeyReachOperationInputs = {
	'account.checkKey': Record<string, never>;
	'analytics.getByCampaign': {
		accountIds: Array<number>;
		campaignIds: Array<HeyReachJsonValue>;
		startDate: string;
		endDate: string;
	};
	'analytics.getOverall': {
		accountIds: Array<number>;
		campaignIds: Array<HeyReachJsonValue>;
		startDate: string;
		endDate: string;
	};
	'blockedCompanies.addMany': {
		companies: Array<HeyReachBlacklistAddCompaniesBlacklistRequestCompaniesItemInput>;
	};
	'blockedCompanies.list': {
		offset: number;
		limit: number;
		search: string;
		matchingStatus: string;
	};
	'blockedCompanies.removeMany': {
		ids: Array<number>;
	};
	'blockedLeads.addMany': {
		leads: Array<HeyReachBlacklistAddLeadsBlacklistRequestLeadsItemInput>;
	};
	'blockedLeads.list': {
		offset: number;
		limit: number;
		search: string;
		matchingStatus: string;
	};
	'blockedLeads.removeMany': {
		ids: Array<number>;
	};
	'campaignLeads.addMany': {
		campaignId: number;
		accountLeadPairs: Array<HeyReachCampaignsAddLeadsToCampaignV2CampaignsRequestAccountLeadPairsItemInput>;
		resumeFinishedCampaign: boolean;
		resumePausedCampaign: boolean;
	};
	'campaignLeads.addProfiles': {
		campaignId: number;
		accountLeadPairs: Array<HeyReachCampaignsAddLeadsToCampaignCampaignsRequestAccountLeadPairsItemInput>;
		resumeFinishedCampaign: boolean;
		resumePausedCampaign: boolean;
	};
	'campaignLeads.list': {
		campaignId: number;
		offset: number;
		limit: number;
		timeFrom?: string;
		timeTo?: string;
		timeFilter?:
			| 'CreationTime'
			| 'Everywhere'
			| 'LastActionTakenTime'
			| 'FailedTime'
			| 'LastActionTakenOrFailedTime';
		statusFilter?: number;
	};
	'campaignLeads.stop': {
		campaignId: number;
		leadMemberId: string;
		leadUrl: string;
	};
	'campaignLeads.updateCustomFields': {
		campaignId: string | number;
		leadMemberIdOrUrl: string;
		/** Map of custom field names to values. Null or an empty string deletes a field. */
		customFields: { [key: string]: string | null };
	};
	'campaigns.addSenders': {
		campaignId: number;
		linkedInAccountIds: Array<number>;
	};
	'campaigns.create': {
		/** The campaign name. */
		name: string;
		/** ID of the lead list. Must exist and be of type USER_LIST. */
		linkedInUserListId: number;
		/** Sender LinkedIn account IDs. All accounts must exist and be connected. */
		linkedInAccountIds: Array<number>;
		excludeContactedFromOtherCampaigns?: boolean;
		excludeHasOtherAccConversations?: boolean;
		excludeContactedFromSenderInOtherCampaign?: boolean;
		/** A separate list of leads to always exclude. Must not equal `linkedInUserListId`. */
		excludeListId?: number | null;
		excludeFromLeadBlacklist?: boolean;
		excludeFromCompanyBlacklist?: boolean;
		/** When the campaign runs. See **UpdateSchedule** for every field. If omitted, defaults to Mon-Fri 09:00-17:00 UTC. */
		schedule?: { [key: string]: HeyReachJsonValue };
		sequence?: HeyReachPublicSequenceNodeDtoV2Input;
	};
	'campaigns.createFromTemplate': {
		campaignIdForTemplate: number;
		name: string;
		linkedInUserListId: number;
		excludeContactedFromOtherCampaigns: boolean;
		excludeHasOtherAccConversations: boolean;
		excludeContactedFromSenderInOtherCampaign: boolean;
		linkedInAcccountIdsForCampaign: Array<number>;
		excludeListId?: HeyReachJsonValue | null;
	};
	'campaigns.get': {
		/** (Required) */
		campaignId: number;
	};
	'campaigns.getSequence': {
		/** The campaign whose sequence to retrieve. */
		campaignId: number;
	};
	'campaigns.list': {
		offset: number;
		keyword: string;
		statuses: Array<string>;
		accountIds: Array<number>;
		limit: number;
	};
	'campaigns.listForLead': {
		email: string;
		linkedinId: string;
		profileUrl: string;
		offset: number;
		limit: number;
	};
	'campaigns.pause': {
		campaignId: number;
	};
	'campaigns.removeSenders': {
		campaignId: number;
		linkedInAccountIds: Array<number>;
	};
	'campaigns.resume': {
		/** (Required) The id of the campaign to be resumed */
		campaignId: number;
	};
	'campaigns.start': {
		/** (Required) The id of the campaign to activate. */
		campaignId: number;
	};
	'campaigns.updateAccounts': {
		campaignId: number;
		linkedInAccountIds: Array<number>;
	};
	'campaigns.updateSchedule': {
		campaignId: number;
		schedule: HeyReachCampaignsUpdateScheduleCampaignsRequestScheduleInput;
	};
	'campaigns.updateSequence': {
		/** The campaign to update. */
		campaignId: number;
		sequence: HeyReachPublicSequenceNodeDtoV2Input;
	};
	'campaigns.updateSettings': {
		campaignId: number;
		name: string;
		linkedInUserListId: number;
		excludeContactedFromOtherCampaigns: boolean;
		excludeHasOtherAccConversations: boolean;
		excludeContactedFromSenderInOtherCampaign: boolean;
		excludeListId?: HeyReachJsonValue | null;
	};
	'connections.check': {
		senderAccountId: number;
		leadProfileUrl: string;
		leadLinkedInId: string;
	};
	'connections.listForSender': {
		pageNumber: number;
		pageSize: number;
		senderId: number;
	};
	'conversations.get': {
		/** (Required) */
		accountId: string | number;
		/** (Required) */
		conversationId: string | number;
	};
	'conversations.list': {
		limit: number;
		cursor?: HeyReachJsonValue | null;
		from: string;
		to: string;
		filters: HeyReachInboxGetConversationsV3InboxRequestFiltersInput;
	};
	'conversations.setSeen': {
		conversationId: string;
		linkedInAccountId: number;
		seen: boolean;
	};
	'elevenLabsVoices.list': {
		/** Case-insensitive match on the voice name. */
		search?: string;
		/** How many voices to skip. 0 or more; defaults to 0. */
		offset?: number;
		/** How many voices to return, 1 to 500; defaults to 100. */
		limit?: number;
	};
	'elevenLabsVoices.refresh': Record<string, never>;
	'enrichment.getEmailJob': {
		/** (Required) */
		jobId: string | number;
	};
	'enrichment.startEmailJob': {
		profileUrl: string;
		leadMemberId?: HeyReachJsonValue | null;
	};
	'leadTags.createMany': {
		tags: Array<HeyReachLeadTagsCreateTagsLeadTagsRequestTagsItemInput>;
	};
	'leadTags.listForLead': {
		profileUrl: string;
	};
	'leads.addTags': {
		leadProfileUrl: string;
		leadLinkedInId: string;
		tags: Array<string>;
		createTagIfNotExisting: boolean;
	};
	'leads.get': {
		profileUrl: string;
	};
	'leads.replaceTags': {
		leadProfileUrl: string;
		leadLinkedInId: string;
		tags: Array<string>;
		createTagIfNotExisting: boolean;
	};
	'listCompanies.list': {
		listId: number;
		offset: number;
		keyword: string;
		limit: number;
	};
	'listLeadProfiles.deleteMany': {
		listId: number;
		profileUrls: Array<string>;
	};
	'listLeads.addMany': {
		leads: Array<HeyReachListsAddLeadsToListV2ListsRequestLeadsItemInput>;
		listId: number;
	};
	'listLeads.addProfiles': {
		leads: Array<HeyReachListsAddLeadsToListListsRequestLeadsItemInput>;
		listId: number;
	};
	'listLeads.deleteMany': {
		listId: number;
		leadMemberIds: Array<string>;
	};
	'listLeads.list': {
		listId: number;
		offset: number;
		keyword: string;
		leadProfileUrl: string;
		leadLinkedInId: string;
		limit: number;
		createdFrom: string;
		createdTo: string;
	};
	'listLeads.updateCustomFields': {
		listId: string | number;
		leadMemberIdOrUrl: string;
		/** Map of custom field names to values. Null or an empty string deletes a field. */
		customFields: { [key: string]: string | null };
	};
	'lists.create': {
		name: string;
		type: 'COMPANY_LIST' | 'USER_LIST';
	};
	'lists.get': {
		/** (Required) The Id of the list to be retrieved */
		listId: number;
	};
	'lists.list': {
		offset: number;
		keyword: string;
		listType: string;
		campaignIds: Array<number>;
		limit: number;
	};
	'lists.listForLead': {
		email: string;
		linkedinId: string;
		profileUrl: string;
		offset: number;
		limit: number;
	};
	'messages.send': {
		message: string;
		subject?: string;
		conversationId: string;
		linkedInAccountId: number;
	};
	'organizationSenders.delete': {
		linkedInAccountId: string | number;
		/** false: deletion fails if the account belongs to an active campaign. true: the account is removed from active campaigns and then deleted. */
		forceDelete?: boolean;
	};
	'organizationSenders.list': {
		keyword: string;
		workspaceIds: Array<number>;
		offset: number;
		limit: number;
	};
	'organizationSenders.moveToWorkspace': {
		linkedInAccountId: number;
		workspaceId: number;
	};
	'organizationUsers.get': {
		userId: string | number;
	};
	'organizationUsers.inviteAdmins': {
		inviterEmail: string;
		emails: Array<string>;
	};
	'organizationUsers.inviteManagers': {
		inviterEmail: string;
		emails: Array<string>;
		workspaceIds: Array<number>;
	};
	'organizationUsers.inviteMembers': {
		inviterEmail: string;
		workspaceIds: Array<number>;
		permissions: HeyReachOrganizationWorkspaceUsersInviteMembersWorkspaceUsersRequestPermissionsInput;
		emails: Array<string>;
	};
	'organizationUsers.list': {
		offset: number;
		role: string;
		invitationStatus: Array<string>;
		limit: number;
	};
	'senderVoices.get': {
		accountId: number;
	};
	'senderVoices.remove': {
		accountId: number;
	};
	'senderVoices.set': {
		accountId: number;
		predefinedVoiceId?: number | null;
		/** A cloned voice, or an imported ElevenLabs voice (`voiceId` from GetElevenLabsVoices). */
		customVoiceId?: number | null;
		/** An ElevenLabs voice id that is in the workspace's imported library. */
		elevenLabsVoiceId?: string | null;
	};
	'senders.connect': ChooseProxy<{
		username: string;
		password: string;
		twoFactorAuthKey: string;
		inboxScrapeMode: string;
		proxyCountryCode?: string;
		customProxy?: HeyReachLinkedInAccountsConnectLinkedInAccountsRequestCustomProxyInput;
	}>;
	'senders.delete': {
		/** LinkedIn account id */
		accountId: string | number;
		/** If true, remove the account from all active campaigns before deleting. */
		force?: boolean;
	};
	'senders.get': {
		/** (Required) Id of the account to be returned */
		accountId: number;
	};
	'senders.getProxy': {
		/** LinkedIn account id */
		accountId: string | number;
	};
	'senders.getProxyCountries': Record<string, never>;
	'senders.getStatus': {
		accountId: string | number;
	};
	'senders.list': {
		offset: number;
		keyword: string;
		limit: number;
	};
	'senders.reconnect': {
		accountId: number;
	};
	'senders.reloginRecruiter': {
		accountId: number;
	};
	'senders.reloginSalesNavigator': {
		accountId: number;
	};
	'senders.resync': {
		accountId: number;
	};
	'senders.submitPin': {
		accountId: number;
		pin: string;
	};
	'senders.updateInboxConfiguration': {
		accountId: number;
		inboxScrapeMode: string;
	};
	'senders.updateProxy': ChooseProxy<{
		accountId: number;
		proxyCountryCode?: string;
		customProxy?: HeyReachLinkedInAccountsUpdateProxyLinkedInAccountsRequestCustomProxyInput;
	}>;
	'voice.bulkCommit': {
		assignments: Array<HeyReachVoiceBulkCommitVoiceRequestAssignmentsItemInput>;
	};
	'voice.getElevenLabsConnection': Record<string, never>;
	'voiceClips.get': {
		clipId: number;
	};
	'voiceClips.list': {
		/** How many clips to skip, newest first. 0 or more; defaults to 0. */
		offset?: number;
		/** How many clips to return, 1 to 100; defaults to 50. */
		limit?: number;
	};
	'voiceClips.upload': {
		/** Set to true to store the clip despite the warnings a previous call returned for the same audio. Defaults to false. */
		ignoreSoftWarnings?: boolean;
		/** The clip, at most 50 seconds and 25 MiB. The part's own `Content-Type` must be the audio's MIME type. */
		file: FileInput;
		/** Not stored yet. */
		name?: string;
	};
	'voiceMessages.download': {
		/** The LinkedIn account (sender) the conversation belongs to. */
		accountId: number;
		/** The conversation id. */
		conversationId: string | number;
		/** The `messageId` of the voice message. */
		messageId: string | number;
	};
	'voices.create': {
		/** The audio sample, 15–30 seconds, at most 25 MiB. The part's own `Content-Type` must be the audio's MIME type. */
		file: FileInput;
		name?: string;
		/** Defaults to MALE. */
		gender?: HeyReachVoiceCreateCustomVoiceVoiceRequestGenderInput;
		/** Defaults to RECORDED. */
		source?: HeyReachVoiceCreateCustomVoiceVoiceRequestSourceInput;
		/** Set to true to clone despite the soft warnings a previous call returned for the same audio. */
		ignoreSoftWarnings?: boolean;
		/** One GUID per recording, reused for the re-submit and for any retry. */
		clientRequestId?: string;
		/** Optional; not required through the API. */
		consentConfirmed?: boolean;
	};
	'voices.delete': {
		id: number;
	};
	'voices.getUsage': {
		id: number;
		/** The voice's kind; defaults to CUSTOM. */
		kind?: HeyReachVoiceGetVoiceUsageVoiceRequestKindInput;
	};
	'voices.list': {
		/** Optional gender filter. */
		gender?: HeyReachVoiceGetVoicesVoiceRequestGenderInput;
	};
	'webhooks.create': {
		webhookName: string;
		webhookUrl: string;
		eventType:
			| 'CONNECTION_REQUEST_SENT'
			| 'CONNECTION_REQUEST_ACCEPTED'
			| 'MESSAGE_SENT'
			| 'MESSAGE_REPLY_RECEIVED'
			| 'INMAIL_SENT'
			| 'INMAIL_REPLY_RECEIVED'
			| 'FOLLOW_SENT'
			| 'LIKED_POST'
			| 'VIEWED_PROFILE'
			| 'CAMPAIGN_COMPLETED'
			| 'LEAD_TAG_UPDATED'
			| 'EVERY_MESSAGE_REPLY_RECEIVED'
			| 'VOICE_NOTE_RECEIVED';
		campaignIds: Array<number>;
	};
	'webhooks.delete': {
		webhookId: number;
	};
	'webhooks.get': {
		webhookId: number;
		includeCustomHeaders?: boolean;
	};
	'webhooks.list': {
		offset: number;
		limit: number;
		includeCustomHeaders: boolean;
	};
	'webhooks.update': {
		webhookId: number;
		webhookName?: string | null;
		webhookUrl?: string | null;
		eventType?:
			| 'CONNECTION_REQUEST_SENT'
			| 'CONNECTION_REQUEST_ACCEPTED'
			| 'MESSAGE_SENT'
			| 'MESSAGE_REPLY_RECEIVED'
			| 'INMAIL_SENT'
			| 'INMAIL_REPLY_RECEIVED'
			| 'FOLLOW_SENT'
			| 'LIKED_POST'
			| 'VIEWED_PROFILE'
			| 'CAMPAIGN_COMPLETED'
			| 'LEAD_TAG_UPDATED'
			| 'EVERY_MESSAGE_REPLY_RECEIVED'
			| 'VOICE_NOTE_RECEIVED'
			| null;
		campaignIds?: Array<number> | null;
		isActive?: boolean | null;
	};
	'workspaceKeys.createMany': {
		workspaceId: string | number;
		apiKeyType: string;
	};
	'workspaceKeys.list': {
		workspaceId: string | number;
	};
	'workspaceUsers.list': {
		workspaceId: string | number;
		offset: number;
		role: string;
		invitationStatus: Array<string>;
		limit: number;
	};
	'workspaces.create': {
		workspaceName: string;
		seatsLimit?: HeyReachJsonValue | null;
	};
	'workspaces.list': {
		Offset?: number;
		Limit?: number;
	};
	'workspaces.update': {
		workspaceId: string | number;
		workspaceName: string;
		seatsLimit: HeyReachOrganizationWorkspacesUpdateWorkspaceWorkspacesRequestSeatsLimitInput;
	};
};

export type HeyReachOperationOutputs = {
	'account.checkKey': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'analytics.getByCampaign': HeyReachAnalyticsGetOverallStatsByCampaignAnalyticsResponse;
	'analytics.getOverall': HeyReachAnalyticsGetOverallStatsAnalyticsResponse;
	'blockedCompanies.addMany': HeyReachBlacklistAddCompaniesBlacklistResponse;
	'blockedCompanies.list': HeyReachBlacklistGetCompaniesBlacklistResponse;
	'blockedCompanies.removeMany': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'blockedLeads.addMany': HeyReachBlacklistAddLeadsBlacklistResponse;
	'blockedLeads.list': HeyReachBlacklistGetLeadsBlacklistResponse;
	'blockedLeads.removeMany': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaignLeads.addMany': HeyReachCampaignsAddLeadsToCampaignV2CampaignsResponse;
	'campaignLeads.addProfiles': number;
	'campaignLeads.list': HeyReachCampaignsGetLeadsFromCampaignCampaignsResponse;
	'campaignLeads.stop': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaignLeads.updateCustomFields': HeyReachCampaignsUpdateLeadCustomFieldsCampaignsResponse;
	'campaigns.addSenders': HeyReachCampaignsAddLinkedInAccountsToCampaignCampaignsResponse;
	'campaigns.create': HeyReachCampaignsCreateV2CampaignsResponse;
	'campaigns.createFromTemplate': HeyReachCampaignsCreateCampaignFromTemplateCampaignsResponse;
	'campaigns.get': HeyReachCampaignsGetByIdCampaignsResponse;
	'campaigns.getSequence': HeyReachPublicSequenceNodeDtoV2;
	'campaigns.list': HeyReachCampaignsGetAllCampaignsResponse;
	'campaigns.listForLead': HeyReachCampaignsGetCampaignsForLeadCampaignsResponse;
	'campaigns.pause': HeyReachCampaignsPauseCampaignsResponse;
	'campaigns.removeSenders': HeyReachCampaignsRemoveLinkedInAccountsFromCampaignCampaignsResponse;
	'campaigns.resume': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.start': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.updateAccounts': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.updateSchedule': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.updateSequence': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.updateSettings': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'connections.check': HeyReachMyNetworkIsConnectionMyNetworkResponse;
	'connections.listForSender': HeyReachMyNetworkGetMyNetworkForSenderMyNetworkResponse;
	'conversations.get': HeyReachInboxGetChatroomInboxResponse;
	'conversations.list': HeyReachInboxGetConversationsV3InboxResponse;
	'conversations.setSeen': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'elevenLabsVoices.list': HeyReachVoiceGetElevenLabsVoicesVoiceResponse;
	'elevenLabsVoices.refresh': HeyReachVoiceRefreshElevenLabsLibraryVoiceResponse;
	'enrichment.getEmailJob': HeyReachEnrichmentCheckEnrichEmailJobEnrichmentResponse;
	'enrichment.startEmailJob': HeyReachEnrichmentEnrichEmailEnrichmentResponse;
	'leadTags.createMany': Array<HeyReachLeadTagsCreateTagsLeadTagsResponseItem>;
	'leadTags.listForLead': Record<string, HeyReachJsonValue>;
	'leads.addTags': HeyReachLeadsAddTagsLeadsResponse;
	'leads.get': HeyReachLeadsGetLeadLeadsResponse;
	'leads.replaceTags': HeyReachLeadsReplaceTagsLeadsResponse;
	'listCompanies.list': HeyReachListsGetCompaniesFromListListsResponse;
	'listLeadProfiles.deleteMany': HeyReachListsDeleteLeadsFromListByProfileUrlListsResponse;
	'listLeads.addMany': HeyReachListsAddLeadsToListV2ListsResponse;
	'listLeads.addProfiles': number;
	'listLeads.deleteMany': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'listLeads.list': HeyReachListsGetLeadsFromListListsResponse;
	'listLeads.updateCustomFields': HeyReachListsUpdateLeadCustomFieldsListsResponse;
	'lists.create': HeyReachListsCreateEmptyListListsResponse;
	'lists.get': HeyReachListsGetByIdListsResponse;
	'lists.list': HeyReachListsGetAllListsResponse;
	'lists.listForLead': HeyReachListsGetListsForLeadListsResponse;
	'messages.send': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'organizationSenders.delete': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'organizationSenders.list': HeyReachOrganizationLinkedInAccountsGetLinkedInAccountsLinkedInAccountsResponse;
	'organizationSenders.moveToWorkspace': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'organizationUsers.get': HeyReachOrganizationWorkspaceUsersGetUserByIdWorkspaceUsersResponse;
	'organizationUsers.inviteAdmins': Array<HeyReachOrganizationWorkspaceUsersInviteAdminsWorkspaceUsersResponseItem>;
	'organizationUsers.inviteManagers': Array<HeyReachOrganizationWorkspaceUsersInviteManagersWorkspaceUsersResponseItem>;
	'organizationUsers.inviteMembers': Array<HeyReachOrganizationWorkspaceUsersInviteMembersWorkspaceUsersResponseItem>;
	'organizationUsers.list': HeyReachOrganizationWorkspaceUsersGetAllUsersWorkspaceUsersResponse;
	'senderVoices.get': HeyReachVoiceGetSenderVoiceVoiceResponse;
	'senderVoices.remove': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senderVoices.set': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.connect': HeyReachLinkedInAccountsConnectLinkedInAccountsResponse;
	'senders.delete': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.get': HeyReachLinkedInAccountsGetByIdLinkedInAccountsResponse;
	'senders.getProxy': HeyReachLinkedInAccountsGetAccountProxyLinkedInAccountsResponse;
	'senders.getProxyCountries': Record<string, HeyReachJsonValue>;
	'senders.getStatus': HeyReachLinkedInAccountsGetAccountStatusLinkedInAccountsResponse;
	'senders.list': HeyReachLinkedInAccountsGetAllLinkedInAccountsResponse;
	'senders.reconnect': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.reloginRecruiter': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.reloginSalesNavigator': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.resync': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.submitPin': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.updateInboxConfiguration': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'senders.updateProxy': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'voice.bulkCommit': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'voice.getElevenLabsConnection': HeyReachVoiceGetElevenLabsConnectionVoiceResponse;
	'voiceClips.get': HeyReachVoiceGetStaticClipVoiceResponse;
	'voiceClips.list': HeyReachVoiceGetStaticClipsVoiceResponse;
	'voiceClips.upload': HeyReachVoiceUploadStaticClipVoiceResponse;
	'voiceMessages.download': FileOutput;
	'voices.create': HeyReachVoiceCreateCustomVoiceVoiceResponse;
	'voices.delete': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'voices.getUsage': HeyReachVoiceGetVoiceUsageVoiceResponse;
	'voices.list': Array<HeyReachVoiceGetVoicesVoiceResponseItem>;
	'webhooks.create': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.delete': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': HeyReachWebhooksGetWebhookByIdWebhooksResponse;
	'webhooks.list': HeyReachWebhooksGetAllWebhooksWebhooksResponse;
	'webhooks.update': {
		/** HeyReach accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceKeys.createMany': HeyReachOrganizationWorkspaceApiKeysCreateWorkspaceApiKeysWorkspaceApiKeysResponse;
	'workspaceKeys.list': HeyReachOrganizationWorkspaceApiKeysGetWorkspaceApiKeysWorkspaceApiKeysResponse;
	'workspaceUsers.list': HeyReachOrganizationWorkspaceUsersGetWorkspaceUsersWorkspaceUsersResponse;
	'workspaces.create': HeyReachOrganizationWorkspacesCreateWorkspaceWorkspacesResponse;
	'workspaces.list': HeyReachOrganizationWorkspacesGetAllWorkspacesWorkspacesResponse;
	'workspaces.update': HeyReachOrganizationWorkspacesUpdateWorkspaceWorkspacesResponse;
};
