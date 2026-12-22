// Generated from ChiliPiper's OpenAPI spec (https://fire.chilipiper.com/api/fire-edge/public/org/docs/docs.yaml,
// fetched 2026-12-11); chilipiper-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ChiliPiperJsonValue =
	| null
	| boolean
	| number
	| string
	| ChiliPiperJsonValue[]
	| { [key: string]: ChiliPiperJsonValue | undefined };

export const CHILIPIPER_OPERATION_IDS = [
	'assetChangeHistory.list',
	'assignmentTableDefinitions.create',
	'assignmentTableDefinitions.delete',
	'assignmentTableDefinitions.get',
	'assignmentTableDefinitions.list',
	'assignmentTableDefinitions.replace',
	'assignmentTableDefinitions.updateColumn',
	'assignmentTables.delete',
	'assignmentTables.downloadCsv',
	'assignmentTables.get',
	'assignmentTables.getByIds',
	'assignmentTables.uploadCsv',
	'assignmentTables.upsert',
	'availability.createToggle',
	'availability.getToggle',
	'availability.listCombinedSlots',
	'availability.updateConfigured',
	'chat.listLogs',
	'chat.listTranscript',
	'chatAi.createAvatars',
	'chatAi.createGuidances',
	'chatAi.createIntents',
	'chatAi.deleteGuidances',
	'chatAi.deleteIntents',
	'chatAi.listAvatarRequests',
	'chatAi.listAvatars',
	'chatAi.listGuidances',
	'chatAi.listGuidancesGet',
	'chatAi.listIntents',
	'chatAi.listIntentsGet',
	'chatAi.listPersonality',
	'chatAi.listVoices',
	'chatAi.updateGuidances',
	'chatAi.updateIntents',
	'chatAi.updatePersonality',
	'concierge.createRoutersConcierge',
	'concierge.deleteRoutersConcierge',
	'concierge.getRoutersConcierge',
	'concierge.listCallLogs',
	'concierge.listLogs',
	'concierge.listRoutersConcierge',
	'concierge.route',
	'concierge.routeBySlug',
	'concierge.schedule',
	'concierge.updateRoutersConcierge',
	'conciergeFolders.create',
	'conciergeFolders.delete',
	'conciergeFolders.list',
	'conciergeFolders.moveMove',
	'conciergeFolders.rename',
	'conciergeFolders.updateMoveBulk',
	'crm.cancelCancel',
	'crm.createNoshow',
	'crm.get',
	'crm.getActivity',
	'dataFields.create',
	'dataFields.delete',
	'dataFields.get',
	'dataFields.list',
	'dataFields.update',
	'dataFields.updateSmartParameters',
	'distributionGroup.get',
	'distributionGroup.list',
	'distributionHistory.list',
	'distributions.create',
	'distributions.createAdjust',
	'distributions.createPost',
	'distributions.delete',
	'distributions.getWorkspaceSettings',
	'distributions.list',
	'distributions.updateWorkspaceSettings',
	'distro.activateRoutersActivate',
	'distro.createRouters',
	'distro.deactivateRoutersDeactivate',
	'distro.deleteRouters',
	'distro.getLogs',
	'distro.getRouters',
	'distro.listLogs',
	'distro.listRouters',
	'distro.updateRouters',
	'enrichment.createWaterfall',
	'enrichment.deleteWaterfall',
	'enrichment.listField',
	'enrichment.listWaterfall',
	'enrichment.updateWaterfall',
	'gdpr.createAnonymizeProspects',
	'gdpr.createAnonymizeProspectsByTime',
	'handoff.createRoutersHandoff',
	'handoff.deleteRoutersHandoff',
	'handoff.getLogs',
	'handoff.getRoutersHandoff',
	'handoff.initialize',
	'handoff.listLogs',
	'handoff.listRoutersHandoff',
	'handoff.schedule',
	'handoff.select',
	'handoff.updateRoutersHandoff',
	'health.ping',
	'integrations.getConnection',
	'integrations.getGongUsers',
	'integrations.getHubspotTenant',
	'integrations.getHubspotUsers',
	'integrations.getSalesforceTenant',
	'integrations.getSalesforceUsers',
	'integrations.getSlackUsers',
	'integrations.getTeamsUsers',
	'integrations.listSalesforceDuplicateRules',
	'integrations.listSalesloftCadences',
	'integrations.listSalesloftCadencesSteps',
	'integrations.listSalesloftUsers',
	'integrations.replaceGongUserMappings',
	'integrations.replaceHubspotUserMappings',
	'integrations.replaceSalesforceUserMappings',
	'integrations.replaceSlackUserMappings',
	'integrations.replaceTeamsUserMappings',
	'integrations.searchSalesloftProspect',
	'integrations.searchUsers',
	'integrations.updateSalesloftAddToCadence',
	'knowledgeBase.deleteEntries',
	'knowledgeBase.listEntries',
	'knowledgeBase.listEntriesGet',
	'knowledgeBase.uploadsEntriesFile',
	'matchingConfigs.create',
	'matchingConfigs.delete',
	'matchingConfigs.get',
	'matchingConfigs.getOverrides',
	'matchingConfigs.list',
	'matchingConfigs.update',
	'matchingConfigs.updateOverrides',
	'meetingPrepBriefs.delete',
	'meetingPrepBriefs.get',
	'meetingPrepBriefs.list',
	'meetingPrepBriefs.listMeetingTypeUsages',
	'meetingPrepBriefs.upsert',
	'meetingReminders.create',
	'meetingReminders.delete',
	'meetingReminders.list',
	'meetingReminders.update',
	'meetingTypeFolders.create',
	'meetingTypeFolders.delete',
	'meetingTypeFolders.list',
	'meetingTypeFolders.moveMove',
	'meetingTypeFolders.rename',
	'meetingTypeFolders.updateMoveBulk',
	'meetingTypes.attachReminders',
	'meetingTypes.create',
	'meetingTypes.delete',
	'meetingTypes.detachReminders',
	'meetingTypes.get',
	'meetingTypes.list',
	'meetingTypes.update',
	'meetings.cancel',
	'meetings.create',
	'meetings.export',
	'meetings.get',
	'meetings.getActivity',
	'meetings.getMeetingPrep',
	'meetings.list',
	'meetings.markNoShow',
	'meetings.markShowed',
	'meetings.update',
	'orchestrator.getFlow',
	'orchestrator.getFlowNode',
	'orchestrator.listFlowNodeVariables',
	'personalMeetingTypes.create',
	'personalMeetingTypes.delete',
	'personalMeetingTypes.get',
	'personalMeetingTypes.list',
	'personalMeetingTypes.update',
	'resourceScheduler.createRun',
	'ruleFolders.create',
	'ruleFolders.delete',
	'ruleFolders.list',
	'ruleFolders.moveMove',
	'ruleFolders.rename',
	'ruleFolders.updateMoveBulk',
	'rules.create',
	'rules.delete',
	'rules.get',
	'rules.list',
	'rules.update',
	'salesforceCampaigns.list',
	'salesforceCampaigns.listSearch',
	'schedulingLinks.createAdminOneOnOne',
	'schedulingLinks.createGroup',
	'schedulingLinks.createInitSimple',
	'schedulingLinks.createListAdminOneOnOne',
	'schedulingLinks.createListGroup',
	'schedulingLinks.createListOwnership',
	'schedulingLinks.createListRoundRobin',
	'schedulingLinks.createOwnership',
	'schedulingLinks.createRoundRobin',
	'schedulingLinks.createRoutingForceScheduleSimple',
	'schedulingLinks.createRoutingScheduleSimple',
	'schedulingLinks.deleteAdminOneOnOne',
	'schedulingLinks.deleteGroup',
	'schedulingLinks.deleteOwnership',
	'schedulingLinks.deleteRoundRobin',
	'schedulingLinks.listPersonal',
	'schedulingLinks.updateAdminOneOnOne',
	'schedulingLinks.updateGroup',
	'schedulingLinks.updateOwnership',
	'schedulingLinks.updateRoundRobin',
	'teams.create',
	'teams.createUsersAdd',
	'teams.createUsersRemove',
	'teams.createUsersRemoveFromAll',
	'teams.delete',
	'teams.get',
	'tenant.get',
	'users.createLicenses',
	'users.invitesInvite',
	'users.listFind',
	'users.listFindByFilter',
	'users.listFindById',
	'users.listMe',
	'users.listRead',
	'users.sendsSendInvites',
	'users.update',
	'users.updateRoles',
	'webExperienceSettings.createCustomTriggers',
	'webExperienceSettings.deleteCustomTriggers',
	'webExperienceSettings.listAppearance',
	'webExperienceSettings.listCustomTriggers',
	'webExperienceSettings.listWorkingHours',
	'webExperienceSettings.updateAppearance',
	'webExperienceSettings.updateWorkingHours',
	'webExperiences.create',
	'webExperiences.delete',
	'webExperiences.deleteCompanyLogo',
	'webExperiences.get',
	'webExperiences.list',
	'webExperiences.listCheck',
	'webExperiences.listCompanyLogo',
	'webExperiences.listLogs',
	'webExperiences.publishPublish',
	'webExperiences.update',
	'webExperiences.updateCompanyLogo',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.list',
	'webhooks.update',
	'workspaces.create',
	'workspaces.createUsersAdd',
	'workspaces.createUsersRemove',
	'workspaces.createUsersRemoveFromAll',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.getGet',
	'workspaces.getUsers',
	'workspaces.listBranding',
	'workspaces.update',
	'workspaces.updateBranding',
] as const;

export type ChiliPiperOperationId = (typeof CHILIPIPER_OPERATION_IDS)[number];

export type ChiliPiperAdditionalGuestInput = {
	/** Email address the guest is invited at. */
	email: ChiliPiperEmailInput;
	required?: boolean;
};

export type ChiliPiperAdminSchedulingLinkIdInput = string;

export type ChiliPiperAlwaysInvitedUserInput = {
	/** User added to the invite on every meeting booked through this link. */
	userId: ChiliPiperUserIdInput;
	/** If true the user attends as an optional guest; if false they are a required attendee. */
	optional: boolean;
};

export type ChiliPiperArrayKVColumnKeyAssignmentTableOutInput =
	Array<ChiliPiperKVColumnKeyAssignmentTableOutInput>;

export type ChiliPiperArrayKVColumnKeyJsonInput =
	Array<ChiliPiperKVColumnKeyJsonInput>;

export type ChiliPiperAssigneeInputInput =
	| ChiliPiperAssigneeInputAssignedViaDistributionInput
	| ChiliPiperAssigneeInputAssignedViaTeamInput
	| ChiliPiperAssigneeInputManuallyAssignedInput;

export type ChiliPiperAssigneeInputAssignedViaDistributionInput = {
	userId: ChiliPiperUserIdInput;
	distributionId: ChiliPiperDistributionIdInput;
	type: 'AssignedViaDistribution';
};

export type ChiliPiperAssigneeInputAssignedViaTeamInput = {
	userId: ChiliPiperUserIdInput;
	teamId: ChiliPiperTeamIdInput;
	type: 'AssignedViaTeam';
};

export type ChiliPiperAssigneeInputManuallyAssignedInput = {
	userId: ChiliPiperUserIdInput;
	type: 'ManuallyAssigned';
};

export type ChiliPiperAssigneesMeetingLimitInput =
	| ChiliPiperAssigneesMeetingLimitNoMeetingLimitInput
	| ChiliPiperAssigneesMeetingLimitSetMeetingLimitInput;

export type ChiliPiperAssigneesMeetingLimitNoMeetingLimitInput = {
	type: 'NoMeetingLimit';
};

export type ChiliPiperAssigneesMeetingLimitSetMeetingLimitInput = {
	/** Maximum meetings of this meeting type per assignee within each reset period. */
	numberOfMeetings: number;
	reset: ChiliPiperMeetingLimitResetInput;
	type: 'SetMeetingLimit';
};

export type ChiliPiperAssignmentMeetingLimitInput =
	| ChiliPiperAssignmentMeetingLimitSetInput
	| ChiliPiperAssignmentMeetingLimitUnsetInput;

export type ChiliPiperAssignmentMeetingLimitSetInput = {
	userCaps?: Array<ChiliPiperAssignmentUserLimitInput>;
	resetPeriodicity: ChiliPiperMeetingLimitResetInput;
	type: 'EdgeMeetingLimitSet';
};

export type ChiliPiperAssignmentMeetingLimitUnsetInput = {
	type: 'EdgeMeetingLimitUnset';
};

export type ChiliPiperAssignmentTableInput = {
	rows: Array<ChiliPiperAssignmentTableRowInput>;
};

export type ChiliPiperAssignmentTableIdInput = string;

export type ChiliPiperAssignmentTableNameInput = string;

export type ChiliPiperAssignmentTableOutInput = {
	tableOutType: ChiliPiperTableOutTypeInput;
	value: ChiliPiperTableOutInput;
	humanReadableName?: string;
	context?: ChiliPiperTableOutContextInput;
};

export type ChiliPiperAssignmentTableRowInput = {
	inputs?: ChiliPiperArrayKVColumnKeyJsonInput;
	outputs?: ChiliPiperArrayKVColumnKeyAssignmentTableOutInput;
	name?: string;
};

export type ChiliPiperAssignmentTypeConfigInput =
	| ChiliPiperAssignmentTypeConfigConversationInput
	| ChiliPiperAssignmentTypeConfigMeetingInput
	| ChiliPiperAssignmentTypeConfigRecordInput;

export type ChiliPiperAssignmentTypeConfigConversationInput = {
	userCaps?: Array<ChiliPiperAssignmentUserLimitInput>;
	resetPeriodicity: ChiliPiperDistributedAssignmentLimitResetInput;
	type: 'EdgeConversation';
};

export type ChiliPiperAssignmentTypeConfigMeetingInput = {
	handling?: ChiliPiperMeetingHandlingInput;
	limits: ChiliPiperAssignmentMeetingLimitInput;
	type: 'EdgeMeeting';
};

export type ChiliPiperAssignmentTypeConfigRecordInput = {
	userCaps?: Array<ChiliPiperAssignmentUserLimitInput>;
	resetPeriodicity: ChiliPiperDistributedAssignmentLimitResetInput;
	type: 'EdgeRecord';
};

export type ChiliPiperAssignmentUserLimitInput = {
	userId: ChiliPiperUserIdInput;
	/** Maximum assignments this user may receive per reset period. */
	limit: number;
};

export type ChiliPiperAvailabilityExpectedHostInput =
	| ChiliPiperAvailabilityExpectedHostAssigneeFromDistributionInput
	| ChiliPiperAvailabilityExpectedHostUserInput;

export type ChiliPiperAvailabilityExpectedHostAssigneeFromDistributionInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'AssigneeFromDistribution';
};

export type ChiliPiperAvailabilityExpectedHostUserInput = {
	userId: ChiliPiperUserIdInput;
	type: 'User';
};

/** Per-user reason the availability engine could not compute slots for that user (returned in the `failures` map, keyed by userId). Values: - NoTimezone: the user has no timezone configured. Set the user's timezone and retry. - ExternalCalendarIntegrationFailure: the user's external calendar… */
export type ChiliPiperAvailabilityFailureInput =
	| ChiliPiperAvailabilityFailureExternalCalendarIntegrationFailureInput
	| ChiliPiperAvailabilityFailureNoTimezoneInput
	| ChiliPiperAvailabilityFailureOtherInput;

export type ChiliPiperAvailabilityFailureExternalCalendarIntegrationFailureInput =
	{
		type: 'ExternalCalendarIntegrationFailure';
	};

export type ChiliPiperAvailabilityFailureNoTimezoneInput = {
	type: 'NoTimezone';
};

export type ChiliPiperAvailabilityFailureOtherInput = {
	type: 'Other';
};

export type ChiliPiperAvailabilityToggleInput = 'Available' | 'Away';

export type ChiliPiperBookerInvitationInput =
	| ChiliPiperBookerInvitationDoNotInviteInput
	| ChiliPiperBookerInvitationInviteInput;

export type ChiliPiperBookerInvitationDoNotInviteInput = {
	type: 'DoNotInvite';
};

export type ChiliPiperBookerInvitationInviteInput = {
	autoDeclineOnBookersBehalf: boolean;
	required: boolean;
	type: 'Invite';
};

export type ChiliPiperCalendarBranchInput = {
	assignment: ChiliPiperConciergeRouteAssignmentInput;
	/** First meeting type the visitor can book. */
	meetingTypeId: ChiliPiperMeetingTypeIdInput;
	/** Further meeting types offered after the first, in order. */
	additionalMeetingTypeIds?: Array<string>;
	timeout?: ChiliPiperRouteTimeoutInput;
	/** Ordered post-booking CRM action chain; at most one per type. */
	crmActions?: Array<ChiliPiperConciergeCrmActionInput>;
	redirectAfterBooking?: ChiliPiperRedirectAfterBookingInput;
};

export type ChiliPiperCalendarBranchUpdateInput = {
	assignment?: ChiliPiperConciergeRouteAssignmentInput;
	/** First meeting type; omit to keep the current one. */
	meetingTypeId?: string;
	/** Meeting types after the first, in order; omit together with meetingTypeId to keep the set. */
	additionalMeetingTypeIds?: Array<string>;
	timeout?: ChiliPiperRouteTimeoutUpdateInput;
	/** Ordered post-booking CRM action chain; omit to keep, empty list clears. */
	crmActions?: Array<ChiliPiperConciergeCrmActionInput>;
	redirectAfterBooking?: ChiliPiperRedirectAfterBookingInput;
};

export type ChiliPiperCallMissedInput =
	| ChiliPiperCallMissedRedirectInput
	| ChiliPiperCallMissedShowCalendarInput;

export type ChiliPiperCallMissedRedirectInput = {
	redirect?: ChiliPiperRedirectAfterBookingInput;
	/** Ordered CRM action chain run when the call is missed; at most one per type (no create-event/engagement). */
	crmActions?: Array<ChiliPiperConciergeCrmActionInput>;
	type: 'Redirect';
};

export type ChiliPiperCallMissedShowCalendarInput = {
	calendar: ChiliPiperCalendarBranchInput;
	type: 'ShowCalendar';
};

export type ChiliPiperCallRedirectInput =
	| ChiliPiperCallRedirectOnHangUpInput
	| ChiliPiperCallRedirectOnPickUpInput;

export type ChiliPiperCallRedirectOnHangUpInput = {
	/** URL the visitor is sent to. */
	url: string;
	/** Append the form values to the URL as query parameters (default false). */
	forwardFormDataAsQueryParams?: boolean;
	/** Seconds the page shows before the redirect; 0 redirects at once. */
	delaySeconds?: number;
	type: 'OnHangUp';
};

export type ChiliPiperCallRedirectOnPickUpInput = {
	/** URL the visitor is sent to. */
	url: string;
	/** Append the form values to the URL as query parameters (default false). */
	forwardFormDataAsQueryParams?: boolean;
	/** Seconds the page shows before the redirect; 0 redirects at once. */
	delaySeconds?: number;
	type: 'OnPickUp';
};

export type ChiliPiperCallSuccessInput = {
	redirect?: ChiliPiperCallRedirectInput;
	/** Ordered CRM action chain run after a connected call; at most one per type. */
	crmActions?: Array<ChiliPiperConciergeCrmActionInput>;
};

export type ChiliPiperCampaignIdInput = string;

export type ChiliPiperChatAiAnswerLengthInput = 'Concise' | 'Normal';

export type ChiliPiperChatAiAvatarConfigInput = {
	/** Avatar id from chat-ai-avatar-list; absent means the global default avatar. */
	avatarId?: string;
	/** Voice id from chat-ai-voice-list; absent means the global default voice. */
	voiceId?: string;
};

export type ChiliPiperChatAiAvatarModeInput =
	| 'TextOnly'
	| 'TextAndAudio'
	| 'TextAudioAndVideo';

export type ChiliPiperChatAiIntentDataFieldInput = {
	dataField: ChiliPiperDataFieldRefInput;
	/** Tells Chat AI what to fill in, e.g. "the competitor the visitor uses today". */
	instruction: string;
};

export type ChiliPiperChatAiLogoMediaTypeInput =
	| 'image/png'
	| 'image/jpeg'
	| 'image/gif'
	| 'image/webp';

export type ChiliPiperChatAiLogoTypeInput =
	| 'DefaultLogo'
	| 'BotLogo'
	| 'CustomLogo';

export type ChiliPiperChatAiToneOfVoiceInput =
	| 'Friendly'
	| 'Plainspoken'
	| 'Professional'
	| 'Playful'
	| 'Sophisticated';

export type ChiliPiperColumnKeyInput = string;

export type ChiliPiperColumnNameInput = string;

export type ChiliPiperColumnTypeHintInput =
	| ChiliPiperColumnTypeHintArrayColumnTypeInput
	| ChiliPiperColumnTypeHintBooleanColumnTypeInput
	| ChiliPiperColumnTypeHintNumberColumnTypeInput
	| ChiliPiperColumnTypeHintStringColumnTypeInput;

export type ChiliPiperColumnTypeHintArrayColumnTypeInput = {
	ofType?: ChiliPiperPrimitiveColumnTypeHintInput;
	type: 'ArrayColumnType';
};

export type ChiliPiperColumnTypeHintBooleanColumnTypeInput = {
	type: 'BooleanColumnType';
};

export type ChiliPiperColumnTypeHintNumberColumnTypeInput = {
	type: 'NumberColumnType';
};

export type ChiliPiperColumnTypeHintStringColumnTypeInput = {
	type: 'StringColumnType';
};

export type ChiliPiperCompanyLogoMediaTypeInput = 'image/png' | 'image/jpeg';

export type ChiliPiperConciergeCrmActionInput =
	| ChiliPiperConciergeCrmActionAddToCampaignInput
	| ChiliPiperConciergeCrmActionConvertLeadInput
	| ChiliPiperConciergeCrmActionHubspotCreateEngagementInput
	| ChiliPiperConciergeCrmActionHubspotUpdateFieldsInput
	| ChiliPiperConciergeCrmActionHubspotUpdateOwnershipInput
	| ChiliPiperConciergeCrmActionHubspotUpsertRecordInput
	| ChiliPiperConciergeCrmActionSalesforceCreateEventInput
	| ChiliPiperConciergeCrmActionSalesforceUpdateFieldsInput
	| ChiliPiperConciergeCrmActionSalesforceUpdateOwnershipInput
	| ChiliPiperConciergeCrmActionSalesforceUpsertRecordInput;

export type ChiliPiperConciergeCrmActionAddToCampaignInput = {
	campaignId: ChiliPiperCampaignIdInput;
	memberStatus: string;
	type: 'AddToCampaign';
};

export type ChiliPiperConciergeCrmActionConvertLeadInput = {
	type: 'ConvertLead';
};

export type ChiliPiperConciergeCrmActionHubspotCreateEngagementInput = {
	relatedTo: ChiliPiperEngagementRelatedToInput;
	owner?: ChiliPiperEngagementOwnerInput;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehaviorInput;
	type: 'HubspotCreateEngagement';
};

export type ChiliPiperConciergeCrmActionHubspotUpdateFieldsInput = {
	contact?: Array<ChiliPiperHubspotUpdateContactFieldInput>;
	type: 'HubspotUpdateFields';
};

export type ChiliPiperConciergeCrmActionHubspotUpdateOwnershipInput = {
	contact?: Array<ChiliPiperHubspotContactOwnershipRowInput>;
	type: 'HubspotUpdateOwnership';
};

export type ChiliPiperConciergeCrmActionHubspotUpsertRecordInput = {
	settings: ChiliPiperHubspotUpsertRecordSettingsInput;
	type: 'HubspotUpsertRecord';
};

export type ChiliPiperConciergeCrmActionSalesforceCreateEventInput = {
	relatedTo?: ChiliPiperEventRelatedToInput;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehaviorInput;
	guestsBehavior?: ChiliPiperGuestsBehaviorInput;
	type: 'SalesforceCreateEvent';
};

export type ChiliPiperConciergeCrmActionSalesforceUpdateFieldsInput = {
	contact?: Array<ChiliPiperCrmUpdateContactFieldInput>;
	lead?: Array<ChiliPiperCrmUpdateLeadFieldInput>;
	type: 'SalesforceUpdateFields';
};

export type ChiliPiperConciergeCrmActionSalesforceUpdateOwnershipInput = {
	contact?: Array<ChiliPiperSalesforceContactOwnershipRowInput>;
	lead?: Array<ChiliPiperSalesforceLeadOwnershipRowInput>;
	type: 'SalesforceUpdateOwnership';
};

export type ChiliPiperConciergeCrmActionSalesforceUpsertRecordInput = {
	settings: ChiliPiperLeadOrContactSettingsInput;
	type: 'SalesforceUpsertRecord';
};

export type ChiliPiperConciergeEnrichmentMappingInput = {
	dataField: ChiliPiperDataFieldRefInput;
	/** Enrichment waterfall supplying the value (opaque id, not validated). */
	waterfallId: string;
};

export type ChiliPiperConciergeRouteAssignmentInput =
	| ChiliPiperConciergeRouteAssignmentDistributionInput
	| ChiliPiperConciergeRouteAssignmentOwnerInput
	| ChiliPiperConciergeRouteAssignmentUseAssignmentTableInput
	| ChiliPiperConciergeRouteAssignmentUserInput;

export type ChiliPiperConciergeRouteAssignmentDistributionInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'Distribution';
};

export type ChiliPiperConciergeRouteAssignmentOwnerInput = {
	type: 'Owner';
};

export type ChiliPiperConciergeRouteAssignmentUseAssignmentTableInput = {
	ruleId: ChiliPiperRuleIdInput;
	/** Key of the assignment-table column whose value is used as the assignee. */
	columnKey: string;
	type: 'UseAssignmentTable';
};

export type ChiliPiperConciergeRouteAssignmentUserInput = {
	userId: ChiliPiperUserIdInput;
	type: 'User';
};

export type ChiliPiperConciergeRoutingStepInput =
	| ChiliPiperConciergeRoutingStepEnrichmentInput
	| ChiliPiperConciergeRoutingStepSpamCheckInput
	| ChiliPiperConciergeRoutingStepUnrepresentableInput;

export type ChiliPiperConciergeRoutingStepEnrichmentInput = {
	/** Ordered enrichment waterfall mappings to run before routing; must be non-empty to author an Enrichment step. */
	waterfalls?: Array<ChiliPiperConciergeEnrichmentMappingInput>;
	/** Optional whole-second cap on the enrichment waterfall call; absent means no timeout. */
	timeoutSeconds?: number;
	type: 'Enrichment';
};

export type ChiliPiperConciergeRoutingStepSpamCheckInput = {
	/** When true, writes the computed spam score to the default spam data-field. */
	writeSpamScoreToDataField: boolean;
	onSpam?: ChiliPiperRouteOutcomeInput;
	type: 'SpamCheck';
};

export type ChiliPiperConciergeRoutingStepUnrepresentableInput = {
	/** Short name identifying the unrepresentable backend step type. */
	kind: string;
	type: 'Unrepresentable';
};

export type ChiliPiperConciergeTimeoutActionInput =
	| ChiliPiperConciergeTimeoutActionAddToCampaignInput
	| ChiliPiperConciergeTimeoutActionHubspotUpdateFieldsInput
	| ChiliPiperConciergeTimeoutActionHubspotUpdateOwnershipInput
	| ChiliPiperConciergeTimeoutActionHubspotUpsertRecordInput
	| ChiliPiperConciergeTimeoutActionNotifyInput
	| ChiliPiperConciergeTimeoutActionSalesforceUpdateFieldsInput
	| ChiliPiperConciergeTimeoutActionSalesforceUpdateOwnershipInput
	| ChiliPiperConciergeTimeoutActionSalesforceUpsertRecordInput;

export type ChiliPiperConciergeTimeoutActionAddToCampaignInput = {
	campaignId: ChiliPiperCampaignIdInput;
	memberStatus: string;
	type: 'AddToCampaign';
};

export type ChiliPiperConciergeTimeoutActionHubspotUpdateFieldsInput = {
	contact?: Array<ChiliPiperHubspotUpdateContactFieldInput>;
	type: 'HubspotUpdateFields';
};

export type ChiliPiperConciergeTimeoutActionHubspotUpdateOwnershipInput = {
	contact?: Array<ChiliPiperHubspotContactOwnershipRowInput>;
	type: 'HubspotUpdateOwnership';
};

export type ChiliPiperConciergeTimeoutActionHubspotUpsertRecordInput = {
	settings: ChiliPiperHubspotUpsertRecordSettingsInput;
	type: 'HubspotUpsertRecord';
};

export type ChiliPiperConciergeTimeoutActionNotifyInput = {
	slackChannel?: string;
	type: 'Notify';
};

export type ChiliPiperConciergeTimeoutActionSalesforceUpdateFieldsInput = {
	contact?: Array<ChiliPiperCrmUpdateContactFieldInput>;
	lead?: Array<ChiliPiperCrmUpdateLeadFieldInput>;
	type: 'SalesforceUpdateFields';
};

export type ChiliPiperConciergeTimeoutActionSalesforceUpdateOwnershipInput = {
	contact?: Array<ChiliPiperSalesforceContactOwnershipRowInput>;
	lead?: Array<ChiliPiperSalesforceLeadOwnershipRowInput>;
	type: 'SalesforceUpdateOwnership';
};

export type ChiliPiperConciergeTimeoutActionSalesforceUpsertRecordInput = {
	settings: ChiliPiperLeadOrContactSettingsInput;
	type: 'SalesforceUpsertRecord';
};

export type ChiliPiperConditionGroupIdInput = string;

export type ChiliPiperConditionIdInput = string;

export type ChiliPiperCreateRuleDtoInput =
	| ChiliPiperCreateRuleDtoCreateAssignmentTableRuleRequestInput
	| ChiliPiperCreateRuleDtoCreateOwnershipRuleRequestInput
	| ChiliPiperCreateRuleDtoCreateRuleRequestInput;

export type ChiliPiperCreateRuleDtoCreateAssignmentTableRuleRequestInput = {
	ruleId?: ChiliPiperOptionRuleIdInput;
	workspaceId: ChiliPiperWorkspaceIdInput;
	/** Human-readable name of the rule. */
	name: string;
	assignmentTableId: ChiliPiperAssignmentTableIdInput;
	conditions: ChiliPiperNonOwnershipConditionsRequestInput;
	type: 'CreateAssignmentTableRuleRequest';
};

export type ChiliPiperCreateRuleDtoCreateOwnershipRuleRequestInput = {
	ruleId?: ChiliPiperOptionRuleIdInput;
	workspaceId: ChiliPiperWorkspaceIdInput;
	teamId: ChiliPiperTeamIdInput;
	/** Human-readable name of the rule. */
	name: string;
	conditions: ChiliPiperOwnershipConditionsRequestInput;
	type: 'CreateOwnershipRuleRequest';
};

export type ChiliPiperCreateRuleDtoCreateRuleRequestInput = {
	ruleId?: ChiliPiperOptionRuleIdInput;
	workspaceId: ChiliPiperWorkspaceIdInput;
	/** Human-readable name of the rule. */
	name: string;
	conditions: ChiliPiperNonOwnershipConditionsRequestInput;
	type: 'CreateRuleRequest';
};

export type ChiliPiperCrmExplicitsInput = {
	/** Salesforce Case to relate the handoff to. */
	caseId?: string;
	/** Salesforce Opportunity to relate the handoff to. */
	opportunityId?: string;
	/** HubSpot Ticket to relate the handoff to. */
	ticketId?: string;
	/** HubSpot Deal to relate the handoff to. */
	dealId?: string;
	/** Explicit CRM record id to relate the handoff to. */
	objectId?: string;
};

export type ChiliPiperCrmUpdateContactFieldInput = {
	object: ChiliPiperCrmUpdateContactFieldTargetInput;
	/** Salesforce field to write. */
	field: string;
	value: ChiliPiperUpdateFieldValueInput;
};

export type ChiliPiperCrmUpdateContactFieldTargetInput =
	| 'Contact'
	| 'Account'
	| 'Opportunity'
	| 'Case';

export type ChiliPiperCrmUpdateContactOwnershipTargetInput =
	| 'Contact'
	| 'Account'
	| 'Opportunity'
	| 'Case';

export type ChiliPiperCrmUpdateLeadFieldInput = {
	/** Salesforce lead field to write. */
	field: string;
	value: ChiliPiperUpdateFieldValueInput;
};

/** custom matched object ref - format: $id__$tpe available types:… */
export type ChiliPiperCustomMatchedObjectRefInput = string;

export type ChiliPiperDataFieldInput = string;

export type ChiliPiperDataFieldDataTypeInput =
	| ChiliPiperDataFieldDataTypeCheckboxInput
	| ChiliPiperDataFieldDataTypeDateInput
	| ChiliPiperDataFieldDataTypeDateTimeInput
	| ChiliPiperDataFieldDataTypeEmailInput
	| ChiliPiperDataFieldDataTypeLongTextInput
	| ChiliPiperDataFieldDataTypeNumberInput
	| ChiliPiperDataFieldDataTypePhoneInput
	| ChiliPiperDataFieldDataTypePicklistInput
	| ChiliPiperDataFieldDataTypeRadioButtonInput
	| ChiliPiperDataFieldDataTypeShortTextInput
	| ChiliPiperDataFieldDataTypeTrueFalseInput;

export type ChiliPiperDataFieldDataTypeNameInput =
	| 'Picklist'
	| 'RadioButton'
	| 'Checkbox'
	| 'TrueFalse'
	| 'Phone'
	| 'Number'
	| 'Email'
	| 'ShortText'
	| 'LongText'
	| 'DateTime'
	| 'Date';

export type ChiliPiperDataFieldDataTypeCheckboxInput = {
	values: Array<string>;
	type: 'Checkbox';
};

export type ChiliPiperDataFieldDataTypeDateInput = {
	type: 'Date';
};

export type ChiliPiperDataFieldDataTypeDateTimeInput = {
	type: 'DateTime';
};

export type ChiliPiperDataFieldDataTypeEmailInput = {
	type: 'Email';
};

export type ChiliPiperDataFieldDataTypeLongTextInput = {
	type: 'LongText';
};

export type ChiliPiperDataFieldDataTypeNumberInput = {
	type: 'Number';
};

export type ChiliPiperDataFieldDataTypePhoneInput = {
	type: 'Phone';
};

export type ChiliPiperDataFieldDataTypePicklistInput = {
	values: Array<string>;
	type: 'Picklist';
};

export type ChiliPiperDataFieldDataTypeRadioButtonInput = {
	values: Array<string>;
	type: 'RadioButton';
};

export type ChiliPiperDataFieldDataTypeShortTextInput = {
	type: 'ShortText';
};

export type ChiliPiperDataFieldDataTypeTrueFalseInput = {
	type: 'TrueFalse';
};

export type ChiliPiperDataFieldMappingInput =
	| ChiliPiperDataFieldMappingHubspotInput
	| ChiliPiperDataFieldMappingMarketoInput
	| ChiliPiperDataFieldMappingSalesforceInput;

export type ChiliPiperDataFieldMappingHubspotInput = {
	object: string;
	property: string;
	overwrite: boolean;
	type: 'Hubspot';
};

export type ChiliPiperDataFieldMappingMarketoInput = {
	object: string;
	field: string;
	overwrite: boolean;
	type: 'Marketo';
};

export type ChiliPiperDataFieldMappingSalesforceInput = {
	object: string;
	field: string;
	overwrite: boolean;
	type: 'Salesforce';
};

export type ChiliPiperDataFieldObjectTypeInput =
	| 'Person'
	| 'Company'
	| 'DeanonymizedCompany'
	| 'DeanonymizedPerson';

export type ChiliPiperDataFieldRefInput = string;

export type ChiliPiperDataObjectInput =
	| ChiliPiperCustomMatchedObjectRefInput
	| ChiliPiperMatchedObjectInput
	| ChiliPiperNormalDataObjectInput
	| ChiliPiperRelatedChildObjectRefInput
	| ChiliPiperRelatedDataObjectInput;

export type ChiliPiperDataObjectReferenceInput = {
	source: ChiliPiperDataSourceInput;
	object: ChiliPiperDataObjectInput;
};

export type ChiliPiperDataReferenceInput = {
	source: ChiliPiperDataSourceInput;
	object: ChiliPiperDataObjectInput;
	field: ChiliPiperDataFieldInput;
};

export type ChiliPiperDataSourceInput = 'SF' | 'DF' | 'CP' | 'HS' | 'MK' | 'AT';

export type ChiliPiperDeanonymizedSourceInput = 'company' | 'person';

export type ChiliPiperDistributedAssignmentLimitInput = {
	/** Per-user assignment caps. */
	userCaps?: Array<ChiliPiperUserLimitInput>;
	resetPeriodicity: ChiliPiperDistributedAssignmentLimitResetInput;
};

/** Reset period of a per-user assignment cap (capping). Uses timeZone and, for Weekly, dayOfWeek 1-7. Not the meeting-limit reset (MeetingLimitReset). */
export type ChiliPiperDistributedAssignmentLimitResetInput =
	| ChiliPiperDistributedAssignmentLimitResetDailyInput
	| ChiliPiperDistributedAssignmentLimitResetHourlyRollingInput
	| ChiliPiperDistributedAssignmentLimitResetMonthlyInput
	| ChiliPiperDistributedAssignmentLimitResetWeeklyInput;

export type ChiliPiperDistributedAssignmentLimitResetDailyInput = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Daily';
};

export type ChiliPiperDistributedAssignmentLimitResetHourlyRollingInput = {
	type: 'HourlyRolling';
};

export type ChiliPiperDistributedAssignmentLimitResetMonthlyInput = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Monthly';
};

export type ChiliPiperDistributedAssignmentLimitResetWeeklyInput = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	dayOfWeek: number;
	type: 'Weekly';
};

export type ChiliPiperDistributionAssignmentInputInput = {
	/** Distribution supplying the assignees. */
	distributionId: ChiliPiperDistributionIdInput;
	/** Whether these assignees attend as required or optional. */
	required: boolean;
};

export type ChiliPiperDistributionAssignmentTypeInput =
	| 'Record'
	| 'Meeting'
	| 'Conversation';

export type ChiliPiperDistributionAssignmentTypeConfigInput =
	| ChiliPiperDistributionAssignmentTypeConfigConversationInput
	| ChiliPiperDistributionAssignmentTypeConfigMeetingInput
	| ChiliPiperDistributionAssignmentTypeConfigRecordInput;

export type ChiliPiperDistributionAssignmentTypeConfigConversationInput = {
	type: 'Conversation';
};

export type ChiliPiperDistributionAssignmentTypeConfigMeetingInput = {
	handling: ChiliPiperMeetingHandlingInput;
	limits: ChiliPiperMeetingLimitInput;
	type: 'Meeting';
};

export type ChiliPiperDistributionAssignmentTypeConfigRecordInput = {
	handling: ChiliPiperRecordHandlingInput;
	type: 'Record';
};

export type ChiliPiperDistributionHostInput =
	| ChiliPiperDistributionHostAssigneeFromDistributionInput
	| ChiliPiperDistributionHostBookerIfExistsInput;

export type ChiliPiperDistributionHostAssigneeFromDistributionInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'AssigneeFromDistribution';
};

export type ChiliPiperDistributionHostBookerIfExistsInput = {
	type: 'BookerIfExists';
};

export type ChiliPiperDistributionIdInput = string;

export type ChiliPiperDistributionInvitationInputInput = {
	/** Distributions that supply the meeting's assignees, with per-distribution attendance. */
	assignments: Array<ChiliPiperDistributionAssignmentInputInput>;
	host: ChiliPiperDistributionHostInput;
	bookerInvitation: ChiliPiperBookerInvitationInput;
	/** Users invited to every meeting booked through this link, in addition to the routed assignees. */
	alwaysInvitedUsers?: Array<ChiliPiperAlwaysInvitedUserInput>;
};

export type ChiliPiperDistributionMethodInput =
	| 'FromOwnershipArs'
	| 'RoundRobinEvaluationSuccess'
	| 'EvaluatedFromRoundRobinArs'
	| 'FallbackTeam'
	| 'FallbackUser'
	| 'DuplicateMatchOwner'
	| 'AssignmentTable'
	| 'NoDistribution'
	| 'NoUserAvailable'
	| 'ClientError';

export type ChiliPiperDistroActionInput =
	| ChiliPiperDistroActionReassignRecordInput
	| ChiliPiperDistroActionSendEmailReminderToAssigneeInput
	| ChiliPiperDistroActionSendSlackToAssigneeInput
	| ChiliPiperDistroActionUpdateFieldInput
	| ChiliPiperDistroActionUpdateFieldDynamicInput
	| ChiliPiperDistroActionUpdateOwnershipInput;

export type ChiliPiperDistroActionReassignRecordInput = {
	type: 'ReassignRecord';
};

export type ChiliPiperDistroActionSendEmailReminderToAssigneeInput = {
	type: 'SendEmailReminderToAssignee';
};

export type ChiliPiperDistroActionSendSlackToAssigneeInput = {
	type: 'SendSlackToAssignee';
};

export type ChiliPiperDistroActionUpdateFieldInput = {
	field: string;
	value?: ChiliPiperJsonValue;
	objectType?: ChiliPiperDistroSimpleObjectTypeInput;
	type: 'UpdateField';
};

export type ChiliPiperDistroActionUpdateFieldDynamicInput = {
	field: string;
	value: ChiliPiperDistroDynamicFieldValueInput;
	objectType?: ChiliPiperDistroSimpleObjectTypeInput;
	type: 'UpdateFieldDynamic';
};

export type ChiliPiperDistroActionUpdateOwnershipInput = {
	respectWorkingHours?: boolean;
	sendSlackNotification?: boolean;
	sendEmailNotification?: boolean;
	matchBy?: ChiliPiperDistroOwnershipMatchInput;
	type: 'UpdateOwnership';
};

export type ChiliPiperDistroCampaignAdditionInput = {
	/** Salesforce campaign id to add the record to. */
	campaignId: string;
	/** Campaign-member status to set on the added record. */
	status: string;
};

export type ChiliPiperDistroCatchAllInput = {
	/** Distribution selecting the assignee for unmatched records. */
	distributionId: ChiliPiperDistributionIdInput;
	/** CRM actions performed on the selected assignee. */
	actions?: Array<ChiliPiperDistroActionInput>;
	convertLead?: ChiliPiperDistroLeadToContactConversionInput;
	addToCampaign?: ChiliPiperDistroCampaignAdditionInput;
};

export type ChiliPiperDistroDynamicFieldValueInput =
	| ChiliPiperDistroDynamicFieldValueRelativeDateInput
	| ChiliPiperDistroDynamicFieldValueTemplateTextInput
	| ChiliPiperDistroDynamicFieldValueVariableFieldInput;

export type ChiliPiperDistroDynamicFieldValueRelativeDateInput = {
	unit: ChiliPiperDistroRelativeDateUnitInput;
	offset?: number;
	timeZone?: string;
	type: 'RelativeDate';
};

export type ChiliPiperDistroDynamicFieldValueTemplateTextInput = {
	text: string;
	type: 'TemplateText';
};

export type ChiliPiperDistroDynamicFieldValueVariableFieldInput = {
	variableId: string;
	field: string;
	relation?: Array<ChiliPiperDistroSimpleObjectTypeInput>;
	type: 'VariableField';
};

export type ChiliPiperDistroEnrichmentFieldMappingInput = {
	/** Router variable identifying the target record. */
	variableId: string;
	/** CRM field to write the waterfall result into. */
	field: string;
	/** Enrichment waterfall supplying the value. */
	waterfallId: string;
	/** Whether to overwrite an existing field value. */
	overwriteExisting?: boolean;
	/** Related-object path to traverse before writing. */
	relation?: Array<ChiliPiperDistroSimpleObjectTypeInput>;
};

export type ChiliPiperDistroFieldUpdateExpressionInput =
	| ChiliPiperDistroFieldUpdateExpressionFieldUpdateInput
	| ChiliPiperDistroFieldUpdateExpressionFieldUpdateAndInput
	| ChiliPiperDistroFieldUpdateExpressionFieldUpdateOrInput;

export type ChiliPiperDistroFieldUpdateExpressionFieldUpdateInput = {
	fieldName: string;
	type: 'FieldUpdate';
};

export type ChiliPiperDistroFieldUpdateExpressionFieldUpdateAndInput = {
	expressions: Array<ChiliPiperDistroFieldUpdateExpressionInput>;
	type: 'FieldUpdateAnd';
};

export type ChiliPiperDistroFieldUpdateExpressionFieldUpdateOrInput = {
	expressions: Array<ChiliPiperDistroFieldUpdateExpressionInput>;
	type: 'FieldUpdateOr';
};

export type ChiliPiperDistroLeadConversionAccountInput =
	| ChiliPiperDistroLeadConversionAccountCreateNewAccountInput
	| ChiliPiperDistroLeadConversionAccountMatchAccountInput;

export type ChiliPiperDistroLeadConversionAccountCreateNewAccountInput = {
	type: 'CreateNewAccount';
};

export type ChiliPiperDistroLeadConversionAccountMatchAccountInput = {
	type: 'MatchAccount';
};

export type ChiliPiperDistroLeadConversionOpportunityInput =
	| ChiliPiperDistroLeadConversionOpportunityCreateNewOpportunityInput
	| ChiliPiperDistroLeadConversionOpportunityDoNotCreateOpportunityInput;

export type ChiliPiperDistroLeadConversionOpportunityCreateNewOpportunityInput =
	{
		type: 'CreateNewOpportunity';
	};

export type ChiliPiperDistroLeadConversionOpportunityDoNotCreateOpportunityInput =
	{
		type: 'DoNotCreateOpportunity';
	};

export type ChiliPiperDistroLeadToContactConversionInput = {
	/** Salesforce lead status label to set on conversion. */
	convertedStatus: string;
	accountSettings: ChiliPiperDistroLeadConversionAccountInput;
	opportunitySettings: ChiliPiperDistroLeadConversionOpportunityInput;
};

export type ChiliPiperDistroLogStatusInput =
	| 'NotTriggered'
	| 'NotMatchedEntryRule'
	| 'DelayInProgress'
	| 'WorkingHours'
	| 'SlaInProgress'
	| 'NotRouted'
	| 'NotRoutedDueToCapping'
	| 'SpamBlocked'
	| 'Finished'
	| 'SlaFinished'
	| 'Error';

export type ChiliPiperDistroOwnershipMatchInput =
	| ChiliPiperDistroOwnershipMatchEmailInput
	| ChiliPiperDistroOwnershipMatchIdInput;

export type ChiliPiperDistroOwnershipMatchEmailInput = {
	type: 'Email';
};

export type ChiliPiperDistroOwnershipMatchIdInput = {
	type: 'Id';
};

export type ChiliPiperDistroRelativeDateUnitInput =
	| ChiliPiperDistroRelativeDateUnitDayInput
	| ChiliPiperDistroRelativeDateUnitMonthInput
	| ChiliPiperDistroRelativeDateUnitQuarterInput
	| ChiliPiperDistroRelativeDateUnitWeekInput
	| ChiliPiperDistroRelativeDateUnitYearInput;

export type ChiliPiperDistroRelativeDateUnitDayInput = {
	type: 'Day';
};

export type ChiliPiperDistroRelativeDateUnitMonthInput = {
	type: 'Month';
};

export type ChiliPiperDistroRelativeDateUnitQuarterInput = {
	type: 'Quarter';
};

export type ChiliPiperDistroRelativeDateUnitWeekInput = {
	type: 'Week';
};

export type ChiliPiperDistroRelativeDateUnitYearInput = {
	type: 'Year';
};

export type ChiliPiperDistroRouteAssigneeInput =
	| ChiliPiperDistroRouteAssigneeDistributionInput
	| ChiliPiperDistroRouteAssigneeOwnerInput
	| ChiliPiperDistroRouteAssigneeUseAssignmentTableInput;

export type ChiliPiperDistroRouteAssigneeDistributionInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'Distribution';
};

export type ChiliPiperDistroRouteAssigneeOwnerInput = {
	type: 'Owner';
};

export type ChiliPiperDistroRouteAssigneeUseAssignmentTableInput = {
	type: 'UseAssignmentTable';
};

export type ChiliPiperDistroRouteRowInput = {
	/** Gating rule; the row matches when this rule matches. */
	ruleId?: string;
	/** Shorthand for a `Distribution` assignee; if `assignee` is also sent, both must name the same distribution. */
	distributionId?: string;
	assignee?: ChiliPiperDistroRouteAssigneeInput;
	/** CRM actions performed on the selected assignee. */
	actions?: Array<ChiliPiperDistroActionInput>;
	convertLead?: ChiliPiperDistroLeadToContactConversionInput;
	addToCampaign?: ChiliPiperDistroCampaignAdditionInput;
};

export type ChiliPiperDistroRoutingInput = {
	trigger: ChiliPiperDistroRoutingTriggerInput;
	/** Conditional route rows, evaluated in order. */
	routes?: Array<ChiliPiperDistroRouteRowInput>;
	catchAll: ChiliPiperDistroCatchAllInput;
	/** Ordered pre-distribution steps; replaces existing steps when supplied. */
	routingSteps?: Array<ChiliPiperDistroRoutingStepInput>;
};

export type ChiliPiperDistroRoutingStepInput =
	| ChiliPiperDistroRoutingStepEnrichmentInput
	| ChiliPiperDistroRoutingStepSpamCheckInput
	| ChiliPiperDistroRoutingStepUnrepresentableInput;

export type ChiliPiperDistroRoutingStepEnrichmentInput = {
	id?: string;
	fieldMappings?: Array<ChiliPiperDistroEnrichmentFieldMappingInput>;
	type: 'Enrichment';
};

export type ChiliPiperDistroRoutingStepSpamCheckInput = {
	id?: string;
	salesforceWrite?: ChiliPiperDistroSpamSalesforceWriteInput;
	type: 'SpamCheck';
};

export type ChiliPiperDistroRoutingStepUnrepresentableInput = {
	kind: string;
	type: 'Unrepresentable';
};

export type ChiliPiperDistroRoutingTriggerInput = {
	objectType: ChiliPiperDistroSimpleObjectTypeInput;
	/** CRM events that make a record flow through the router. */
	eventTypes: Array<ChiliPiperDistroTriggerEventTypeInput>;
	/** Optional gating rule; only matching records flow through. */
	evaluation?: string;
	delay?: ChiliPiperDistroTriggerDelayInput;
};

export type ChiliPiperDistroSimpleObjectTypeInput =
	| ChiliPiperDistroSimpleObjectTypeAccountInput
	| ChiliPiperDistroSimpleObjectTypeAccountTeamMemberInput
	| ChiliPiperDistroSimpleObjectTypeCaseInput
	| ChiliPiperDistroSimpleObjectTypeContactInput
	| ChiliPiperDistroSimpleObjectTypeCustomObjectInput
	| ChiliPiperDistroSimpleObjectTypeDuplicateContactInput
	| ChiliPiperDistroSimpleObjectTypeDuplicateLeadInput
	| ChiliPiperDistroSimpleObjectTypeLeadInput
	| ChiliPiperDistroSimpleObjectTypeOpportunityInput
	| ChiliPiperDistroSimpleObjectTypeOpportunityTeamMemberInput
	| ChiliPiperDistroSimpleObjectTypeTaskInput;

export type ChiliPiperDistroSimpleObjectTypeAccountInput = {
	type: 'Account';
};

export type ChiliPiperDistroSimpleObjectTypeAccountTeamMemberInput = {
	type: 'AccountTeamMember';
};

export type ChiliPiperDistroSimpleObjectTypeCaseInput = {
	type: 'Case';
};

export type ChiliPiperDistroSimpleObjectTypeContactInput = {
	type: 'Contact';
};

export type ChiliPiperDistroSimpleObjectTypeCustomObjectInput = {
	value: string;
	type: 'CustomObject';
};

export type ChiliPiperDistroSimpleObjectTypeDuplicateContactInput = {
	type: 'DuplicateContact';
};

export type ChiliPiperDistroSimpleObjectTypeDuplicateLeadInput = {
	type: 'DuplicateLead';
};

export type ChiliPiperDistroSimpleObjectTypeLeadInput = {
	type: 'Lead';
};

export type ChiliPiperDistroSimpleObjectTypeOpportunityInput = {
	type: 'Opportunity';
};

export type ChiliPiperDistroSimpleObjectTypeOpportunityTeamMemberInput = {
	type: 'OpportunityTeamMember';
};

export type ChiliPiperDistroSimpleObjectTypeTaskInput = {
	type: 'Task';
};

export type ChiliPiperDistroSpamFieldUpdateInput = {
	objectType: ChiliPiperDistroSimpleObjectTypeInput;
	/** CRM field to set on the spam path. */
	field: string;
	/** Value to write; omit to clear the field. */
	value?: ChiliPiperJsonValue;
};

export type ChiliPiperDistroSpamSalesforceWriteInput =
	| ChiliPiperDistroSpamSalesforceWriteEnabledInput
	| ChiliPiperDistroSpamSalesforceWriteOffInput;

export type ChiliPiperDistroSpamSalesforceWriteEnabledInput = {
	scoreField?: string;
	otherFields?: Array<ChiliPiperDistroSpamFieldUpdateInput>;
	type: 'Enabled';
};

export type ChiliPiperDistroSpamSalesforceWriteOffInput = {
	type: 'Off';
};

export type ChiliPiperDistroTriggerDelayInput =
	| ChiliPiperDistroTriggerDelayAfterRecordEvalInput
	| ChiliPiperDistroTriggerDelayBeforeRecordEvalInput;

export type ChiliPiperDistroTriggerDelayAfterRecordEvalInput = {
	duration: string;
	type: 'AfterRecordEval';
};

export type ChiliPiperDistroTriggerDelayBeforeRecordEvalInput = {
	duration: string;
	type: 'BeforeRecordEval';
};

export type ChiliPiperDistroTriggerEventTypeInput =
	| ChiliPiperDistroTriggerEventTypeNewRecordInput
	| ChiliPiperDistroTriggerEventTypeNewRecordOrUpdateFieldInput
	| ChiliPiperDistroTriggerEventTypeScheduledInput
	| ChiliPiperDistroTriggerEventTypeSignalInput
	| ChiliPiperDistroTriggerEventTypeUpdateFieldInput;

export type ChiliPiperDistroTriggerEventTypeNewRecordInput = {
	type: 'NewRecord';
};

export type ChiliPiperDistroTriggerEventTypeNewRecordOrUpdateFieldInput = {
	expression: ChiliPiperDistroFieldUpdateExpressionInput;
	type: 'NewRecordOrUpdateField';
};

export type ChiliPiperDistroTriggerEventTypeScheduledInput = {
	schedulerId: ChiliPiperResourceSchedulerIdInput;
	type: 'Scheduled';
};

export type ChiliPiperDistroTriggerEventTypeSignalInput = {
	type: 'Signal';
};

export type ChiliPiperDistroTriggerEventTypeUpdateFieldInput = {
	expression: ChiliPiperDistroFieldUpdateExpressionInput;
	type: 'UpdateField';
};

export type ChiliPiperEmailInput = string;

export type ChiliPiperEngagementOwnerInput =
	| ChiliPiperEngagementOwnerAssigneeInput
	| ChiliPiperEngagementOwnerBookerInput;

export type ChiliPiperEngagementOwnerAssigneeInput = {
	type: 'Assignee';
};

export type ChiliPiperEngagementOwnerBookerInput = {
	type: 'Booker';
};

export type ChiliPiperEngagementRelatedToInput =
	| ChiliPiperEngagementRelatedToCompanyInput
	| ChiliPiperEngagementRelatedToDealInput
	| ChiliPiperEngagementRelatedToTicketInput;

export type ChiliPiperEngagementRelatedToCompanyInput = {
	type: 'Company';
};

export type ChiliPiperEngagementRelatedToDealInput = {
	type: 'Deal';
};

export type ChiliPiperEngagementRelatedToTicketInput = {
	type: 'Ticket';
};

export type ChiliPiperEvaluableInput =
	| ChiliPiperEvaluableRelativeDayInput
	| ChiliPiperEvaluableRelativeMonthInput
	| ChiliPiperEvaluableRelativeQuarterInput
	| ChiliPiperEvaluableRelativeWeekInput
	| ChiliPiperEvaluableRelativeYearInput;

export type ChiliPiperEvaluableRelativeDayInput = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number;
	/** How many consecutive periods the window spans. */
	length?: number;
	timeZone?: ChiliPiperOptionStringInput;
	type: 'RelativeDay';
};

export type ChiliPiperEvaluableRelativeMonthInput = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number;
	/** How many consecutive periods the window spans. */
	length?: number;
	timeZone?: ChiliPiperOptionStringInput;
	type: 'RelativeMonth';
};

export type ChiliPiperEvaluableRelativeQuarterInput = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number;
	/** How many consecutive periods the window spans. */
	length?: number;
	timeZone?: ChiliPiperOptionStringInput;
	type: 'RelativeQuarter';
};

export type ChiliPiperEvaluableRelativeWeekInput = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number;
	/** How many consecutive periods the window spans. */
	length?: number;
	timeZone?: ChiliPiperOptionStringInput;
	type: 'RelativeWeek';
};

export type ChiliPiperEvaluableRelativeYearInput = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number;
	/** How many consecutive periods the window spans. */
	length?: number;
	timeZone?: ChiliPiperOptionStringInput;
	type: 'RelativeYear';
};

export type ChiliPiperEventRelatedToInput =
	| ChiliPiperEventRelatedToAccountInput
	| ChiliPiperEventRelatedToCampaignInput
	| ChiliPiperEventRelatedToCaseInput
	| ChiliPiperEventRelatedToExplicitObjectInput
	| ChiliPiperEventRelatedToNoRelationNeededInput
	| ChiliPiperEventRelatedToOpportunityInput
	| ChiliPiperEventRelatedToRelationDisabledInput;

export type ChiliPiperEventRelatedToAccountInput = {
	type: 'Account';
};

export type ChiliPiperEventRelatedToCampaignInput = {
	campaignId: ChiliPiperCampaignIdInput;
	type: 'Campaign';
};

export type ChiliPiperEventRelatedToCaseInput = {
	type: 'Case';
};

export type ChiliPiperEventRelatedToExplicitObjectInput = {
	id: ChiliPiperGenericSalesforceIdInput;
	type: 'ExplicitObject';
};

export type ChiliPiperEventRelatedToNoRelationNeededInput = {
	type: 'NoRelationNeeded';
};

export type ChiliPiperEventRelatedToOpportunityInput = {
	type: 'Opportunity';
};

export type ChiliPiperEventRelatedToRelationDisabledInput = {
	type: 'RelationDisabled';
};

/** use startTime (session-backed flow); ignored when startTime is provided */
export type ChiliPiperExpectedHostUserInput = {
	id: ChiliPiperUserIdInput;
};

export type ChiliPiperExternalGuestsInCalendarEventInput =
	| 'Invite'
	| 'DoNotInvite';

export type ChiliPiperGenericSalesforceIdInput = string;

export type ChiliPiperGroupSchedulingLinkIdInput = string;

export type ChiliPiperGuestsBehaviorInput =
	| ChiliPiperGuestsBehaviorCreateEventsInput
	| ChiliPiperGuestsBehaviorDoNothingInput;

export type ChiliPiperGuestsBehaviorCreateEventsInput = {
	type: 'CreateEvents';
};

export type ChiliPiperGuestsBehaviorDoNothingInput = {
	type: 'DoNothing';
};

export type ChiliPiperHandoffAdditionalAttendeeInput = {
	id: ChiliPiperHandoffAttendeeIdInput;
	/** Whether this attendee's attendance is required. */
	required: boolean;
};

export type ChiliPiperHandoffAttendeeIdInput =
	| ChiliPiperHandoffAttendeeIdExternalAttendeeIdInput
	| ChiliPiperHandoffAttendeeIdUserAttendeeIdInput;

export type ChiliPiperHandoffAttendeeIdExternalAttendeeIdInput = {
	email: string;
	type: 'ExternalAttendeeId';
};

export type ChiliPiperHandoffAttendeeIdUserAttendeeIdInput = {
	userId: string;
	type: 'UserAttendeeId';
};

export type ChiliPiperHandoffCrmActionInput =
	| ChiliPiperHandoffCrmActionAddToCampaignInput
	| ChiliPiperHandoffCrmActionConvertLeadInput
	| ChiliPiperHandoffCrmActionHubspotCreateEngagementInput
	| ChiliPiperHandoffCrmActionHubspotUpdateFieldsInput
	| ChiliPiperHandoffCrmActionHubspotUpdateOwnershipInput
	| ChiliPiperHandoffCrmActionSalesforceCreateEventInput
	| ChiliPiperHandoffCrmActionSalesforceUpdateFieldsInput
	| ChiliPiperHandoffCrmActionSalesforceUpdateOwnershipInput;

export type ChiliPiperHandoffCrmActionAddToCampaignInput = {
	campaignId: ChiliPiperCampaignIdInput;
	memberStatus: string;
	type: 'AddToCampaign';
};

export type ChiliPiperHandoffCrmActionConvertLeadInput = {
	type: 'ConvertLead';
};

export type ChiliPiperHandoffCrmActionHubspotCreateEngagementInput = {
	relatedTo: ChiliPiperEngagementRelatedToInput;
	owner?: ChiliPiperEngagementOwnerInput;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehaviorInput;
	type: 'HubspotCreateEngagement';
};

export type ChiliPiperHandoffCrmActionHubspotUpdateFieldsInput = {
	contact?: Array<ChiliPiperHubspotUpdateContactFieldInput>;
	type: 'HubspotUpdateFields';
};

export type ChiliPiperHandoffCrmActionHubspotUpdateOwnershipInput = {
	contact?: Array<ChiliPiperHubspotContactOwnershipRowInput>;
	type: 'HubspotUpdateOwnership';
};

export type ChiliPiperHandoffCrmActionSalesforceCreateEventInput = {
	relatedTo?: ChiliPiperEventRelatedToInput;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehaviorInput;
	guestsBehavior?: ChiliPiperGuestsBehaviorInput;
	type: 'SalesforceCreateEvent';
};

export type ChiliPiperHandoffCrmActionSalesforceUpdateFieldsInput = {
	contact?: Array<ChiliPiperCrmUpdateContactFieldInput>;
	lead?: Array<ChiliPiperCrmUpdateLeadFieldInput>;
	type: 'SalesforceUpdateFields';
};

export type ChiliPiperHandoffCrmActionSalesforceUpdateOwnershipInput = {
	contact?: Array<ChiliPiperSalesforceContactOwnershipRowInput>;
	lead?: Array<ChiliPiperSalesforceLeadOwnershipRowInput>;
	type: 'SalesforceUpdateOwnership';
};

export type ChiliPiperHandoffRouteOutcomeInput =
	ChiliPiperHandoffRouteOutcomeScheduleInput;

export type ChiliPiperHandoffRouteOutcomeScheduleInput = {
	assignment: ChiliPiperRouteAssignmentInput;
	meetingTypeId: ChiliPiperMeetingTypeIdInput;
	crmActions?: Array<ChiliPiperHandoffCrmActionInput>;
	type: 'Schedule';
};

export type ChiliPiperHandoffRouteRowInput = {
	/** Rule that gates this row; required for every row (use catchAll for always-match). */
	ruleId?: string;
	outcome: ChiliPiperHandoffRouteOutcomeInput;
};

export type ChiliPiperHandoffRouterRoutingInput = {
	/** Ordered conditional rows; the first whose rule matches wins. */
	routes?: Array<ChiliPiperHandoffRouteRowInput>;
	catchAll?: ChiliPiperHandoffRouteOutcomeInput;
};

export type ChiliPiperHostMeetingLimitInput =
	| ChiliPiperHostMeetingLimitNoMeetingLimitInput
	| ChiliPiperHostMeetingLimitSetMeetingLimitInput;

export type ChiliPiperHostMeetingLimitNoMeetingLimitInput = {
	type: 'NoMeetingLimit';
};

export type ChiliPiperHostMeetingLimitSetMeetingLimitInput = {
	/** Maximum meetings booked through this link per host within each reset period. */
	maximumMeetingsCount: number;
	reset: ChiliPiperMeetingLimitResetInput;
	type: 'SetMeetingLimit';
};

export type ChiliPiperHubspotContactOwnershipRowInput = {
	object: ChiliPiperHubspotUpdateContactOwnershipTargetInput;
	/** HubSpot property that stores the owner. */
	field: string;
};

export type ChiliPiperHubspotNoMatchBehaviourInput =
	| ChiliPiperHubspotNoMatchBehaviourCreateContactInput
	| ChiliPiperHubspotNoMatchBehaviourCreateContactIfCompanyExistsInput
	| ChiliPiperHubspotNoMatchBehaviourDoNothingInput;

export type ChiliPiperHubspotNoMatchBehaviourCreateContactInput = {
	type: 'CreateContact';
};

export type ChiliPiperHubspotNoMatchBehaviourCreateContactIfCompanyExistsInput =
	{
		type: 'CreateContactIfCompanyExists';
	};

export type ChiliPiperHubspotNoMatchBehaviourDoNothingInput = {
	type: 'DoNothing';
};

export type ChiliPiperHubspotObjectOwnerInput = 'Contact' | 'Company';

export type ChiliPiperHubspotUpdateContactFieldInput = {
	object: ChiliPiperHubspotUpdateContactFieldTargetInput;
	/** HubSpot property to write. */
	field: string;
	value: ChiliPiperUpdateFieldValueInput;
};

export type ChiliPiperHubspotUpdateContactFieldTargetInput =
	| 'Contact'
	| 'Company'
	| 'Deal'
	| 'Ticket';

export type ChiliPiperHubspotUpdateContactOwnershipTargetInput =
	| 'Contact'
	| 'Company';

export type ChiliPiperHubspotUpsertRecordSettingsInput = {
	noMatch: ChiliPiperHubspotNoMatchBehaviourInput;
	whenMatch: ChiliPiperHubspotWhenMatchBehaviourInput;
};

export type ChiliPiperHubspotWhenMatchBehaviourInput =
	| ChiliPiperHubspotWhenMatchBehaviourDoNothingInput
	| ChiliPiperHubspotWhenMatchBehaviourUpdateContactInput;

export type ChiliPiperHubspotWhenMatchBehaviourDoNothingInput = {
	type: 'DoNothing';
};

export type ChiliPiperHubspotWhenMatchBehaviourUpdateContactInput = {
	type: 'UpdateContact';
};

export type ChiliPiperInColumnRequestInput = {
	name: ChiliPiperColumnNameInput;
	required: boolean;
	typeHint?: ChiliPiperColumnTypeHintInput;
};

export type ChiliPiperIntegrationConnectionStatusInput =
	| 'Connected'
	| 'InTrouble'
	| 'Disconnected'
	| 'NeverConnected';

export type ChiliPiperIntegrationServiceInput =
	| 'Google'
	| 'Microsoft'
	| 'Salesforce'
	| 'Hubspot'
	| 'Gong'
	| 'GoToMeeting'
	| 'MicrosoftTeams'
	| 'Outreach'
	| 'Salesloft'
	| 'Ringcentral'
	| 'Slack'
	| 'Webex'
	| 'Zoom'
	| 'Aircall'
	| 'GoogleCalendar'
	| 'GoogleMail'
	| 'GoogleSecondaryCalendar'
	| 'Marketo'
	| 'MicrosoftCalendar'
	| 'MicrosoftMail'
	| 'MicrosoftSecondaryCalendar'
	| 'MicrosoftTeamsBot'
	| 'MicrosoftTeamsVideoConference'
	| 'Twilio'
	| 'PhoneVerified';

export type ChiliPiperKVColumnKeyAssignmentTableOutInput = {
	key: ChiliPiperColumnKeyInput;
	value: ChiliPiperAssignmentTableOutInput;
};

export type ChiliPiperKVColumnKeyJsonInput = {
	key: ChiliPiperColumnKeyInput;
	value: ChiliPiperJsonValue;
};

export type ChiliPiperKnowledgeBaseFileMediaTypeInput =
	| 'text/markdown'
	| 'text/plain'
	| 'text/html'
	| 'text/csv';

export type ChiliPiperLeadDomainFilterModeInput =
	| 'chiliDefaultsPlus'
	| 'onlyUserSpecified';

export type ChiliPiperLeadDomainFiltersInput = {
	mode: ChiliPiperLeadDomainFilterModeInput;
	/** Email domains to exclude from matching, e.g. ["example.com"]. */
	domains?: Array<string>;
};

export type ChiliPiperLeadOrContactIdInput =
	| ChiliPiperLeadOrContactIdContactIdInput
	| ChiliPiperLeadOrContactIdLeadIdInput;

export type ChiliPiperLeadOrContactIdContactIdInput = {
	value: string;
	type: 'ContactId';
};

export type ChiliPiperLeadOrContactIdLeadIdInput = {
	value: string;
	type: 'LeadId';
};

export type ChiliPiperLeadOrContactSettingsInput = {
	noMatch: ChiliPiperNoMatchBehaviourInput;
	whenMatch: ChiliPiperWhenMatchBehaviourInput;
};

export type ChiliPiperLicenseInput =
	| 'Chat'
	| 'ChiliCalOrg'
	| 'Concierge'
	| 'ConciergeLive'
	| 'Distro'
	| 'Handoff';

export type ChiliPiperLinkPageConfigInput = {
	/** Custom heading shown on the link's public booking page; falls back to the meeting type name when absent. */
	title?: string;
};

export type ChiliPiperLiveCallInput = {
	assignment: ChiliPiperConciergeRouteAssignmentInput;
	/** First meeting type the call is logged as. */
	meetingTypeId: ChiliPiperMeetingTypeIdInput;
	/** Further meeting types of the call, in order. */
	additionalMeetingTypeIds?: Array<string>;
	/** Seconds the call rings before it counts as missed (default 25). */
	pickUpTimeSeconds?: number;
	/** How many times the call is tried before it is missed (default 1). */
	maximumCallAttempts?: number;
	callSuccess?: ChiliPiperCallSuccessInput;
	callMissed?: ChiliPiperCallMissedInput;
};

export type ChiliPiperLiveCallUpdateInput = {
	assignment?: ChiliPiperConciergeRouteAssignmentInput;
	/** First meeting type of the call; omit to keep the current one. */
	meetingTypeId?: string;
	/** Meeting types after the first, in order; omit together with meetingTypeId to keep the set. */
	additionalMeetingTypeIds?: Array<string>;
	/** Seconds the call rings; omit to keep the current value. */
	pickUpTimeSeconds?: number;
	/** Call attempts; omit to keep the current value. */
	maximumCallAttempts?: number;
	callSuccess?: ChiliPiperCallSuccessInput;
	callMissed?: ChiliPiperCallMissedInput;
};

/** IETF BCP 47 language tag (e.g. en-US, fr-FR, de-DE) */
export type ChiliPiperLocaleInput = string;

export type ChiliPiperLogicalOperatorInput = 'and' | 'or';

/** use startTime (session-backed flow); ignored when startTime is provided */
export type ChiliPiperMainEventTimeIntervalInput = {
	/** Start of the requested meeting window. */
	startsAt: string;
	/** Length of the requested meeting window. */
	duration: string;
};

export type ChiliPiperMapABInput = Record<string, ChiliPiperJsonValue>;

export type ChiliPiperMapBooleanInput = Record<string, boolean>;

export type ChiliPiperMapLocaleMapStringStringInput = Record<
	string,
	ChiliPiperMapStringStringInput
>;

export type ChiliPiperMapRefinedStringRefinementVInput = Record<
	string,
	ChiliPiperAvailabilityFailureInput
>;

export type ChiliPiperMapStringInput = Record<string, string>;

export type ChiliPiperMapStringStringInput = Record<string, string>;

/** Matched/related-object reference from a matching configuration (e.g. MatchedAccount = account matched via Lead-to-Account config). NOT for ordinary Salesforce objects — use NormalDataObject (plain string) for those. */
export type ChiliPiperMatchedObjectInput =
	| 'MatchedAccount'
	| 'MatchedCase'
	| 'MatchedOpportunity'
	| 'RelatedLead'
	| 'DuplicateLead'
	| 'DuplicateContact'
	| 'MatchedLead'
	| 'MatchedContact'
	| 'PrimaryOwner'
	| 'MatchedCompany'
	| 'MatchedDeal'
	| 'MatchedTicket'
	| 'MatchedDeanonymizedAccount'
	| 'MatchedDeanonymizedCompany';

export type ChiliPiperMatchingConditionInput =
	| ChiliPiperMatchingConditionConditionGroupInput
	| ChiliPiperMatchingConditionDeanonymizedFieldConditionInput
	| ChiliPiperMatchingConditionEvaluableConditionInput
	| ChiliPiperMatchingConditionSingleParameterConditionInput
	| ChiliPiperMatchingConditionSourceFieldConditionInput
	| ChiliPiperMatchingConditionStaticValueConditionInput;

export type ChiliPiperMatchingConditionConditionGroupInput = {
	id?: ChiliPiperConditionGroupIdInput;
	name?: string;
	operator: ChiliPiperLogicalOperatorInput;
	conditions: ChiliPiperNonEmptyListMatchingConditionInput;
	type: 'ConditionGroup';
};

export type ChiliPiperMatchingConditionDeanonymizedFieldConditionInput = {
	conditionId?: ChiliPiperConditionIdInput;
	source: ChiliPiperDeanonymizedSourceInput;
	sourceField: ChiliPiperDataFieldInput;
	operator: ChiliPiperOperatorInput;
	dataReference: ChiliPiperDataReferenceInput;
	type: 'DeanonymizedFieldCondition';
};

export type ChiliPiperMatchingConditionEvaluableConditionInput = {
	conditionId?: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	evaluable: ChiliPiperEvaluableInput;
	type: 'EvaluableCondition';
};

export type ChiliPiperMatchingConditionSingleParameterConditionInput = {
	conditionId?: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperSingleOperatorInput;
	type: 'SingleParameterCondition';
};

export type ChiliPiperMatchingConditionSourceFieldConditionInput = {
	conditionId?: ChiliPiperConditionIdInput;
	sourceField: ChiliPiperDataFieldInput;
	operator: ChiliPiperOperatorInput;
	dataReference: ChiliPiperDataReferenceInput;
	type: 'SourceFieldCondition';
};

export type ChiliPiperMatchingConditionStaticValueConditionInput = {
	conditionId?: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	value: ChiliPiperStaticValueInput;
	type: 'StaticValueCondition';
};

export type ChiliPiperMatchingConfigTypeInput =
	| 'leadToAccount'
	| 'deanonToAccount'
	| 'leadToDuplicateLead'
	| 'contactToDuplicateLead'
	| 'contactToDuplicateContact'
	| 'leadToDuplicateContact'
	| 'prospectToLead'
	| 'prospectToContact'
	| 'leadToCase'
	| 'contactToCase'
	| 'leadToOpportunity'
	| 'contactToOpportunity'
	| 'leadToRelatedLead'
	| 'child';

export type ChiliPiperMatchingQueryTemplateInput = {
	queryType: ChiliPiperMatchingQueryTypeInput;
	/** Query text; Pebble placeholders such as {{ InputEmailDomain }} are filled at match time. */
	query: string;
	templatingEngine?: ChiliPiperMatchingTemplatingEngineInput;
};

export type ChiliPiperMatchingQueryTypeInput = 'SOQL' | 'SOSL';

export type ChiliPiperMatchingSmartFieldInput =
	| 'NumberOfContacts'
	| 'NumberOfMatchingContacts'
	| 'NumberOfChildren'
	| 'NumberOfOpportunities'
	| 'MatchedByDefaultAlgorithm'
	| 'MatchedBySalesforceRule'
	| 'MatchedByWebsiteDomain'
	| 'MatchedByContactsDomain'
	| 'MatchedByCustomQuery'
	| 'HighestIndexOfMatchedSalesforceRule'
	| 'LowestIndexOfMatchedSalesforceRule'
	| 'HighestSalesforceRuleMatchingScore';

export type ChiliPiperMatchingTemplatingEngineInput = 'Pebble' | 'Handlebars';

export type ChiliPiperMatchingTiebreakInput =
	| ChiliPiperMatchingTiebreakAdvancedInput
	| ChiliPiperMatchingTiebreakFieldInput;

export type ChiliPiperMatchingTiebreakAdvancedInput = {
	description?: string;
	conditions: ChiliPiperMatchingConditionInput;
	action?: ChiliPiperTiebreakActionInput;
	/** Sort records with an empty value last. Defaults: pickMax = true, pickMin = false. */
	nullsLast?: boolean;
	type: 'Advanced';
};

export type ChiliPiperMatchingTiebreakFieldInput = {
	object: ChiliPiperDataObjectInput;
	field?: ChiliPiperDataFieldInput;
	smartField?: ChiliPiperMatchingSmartFieldInput;
	action: ChiliPiperTiebreakActionInput;
	/** Sort records with an empty value last. Defaults: pickMax = true, pickMin = false. */
	nullsLast?: boolean;
	type: 'Field';
};

export type ChiliPiperMatchingTogglesInput = {
	/** leadToAccount / deanonToAccount: match the email (or de-anonymized company) domain against the account Website. */
	websiteDomainMatchEnabled?: boolean;
	/** leadToAccount / deanonToAccount: match the email (or de-anonymized company) domain against emails of the account's contacts. */
	contactEmailDomainMatchingEnabled?: boolean;
	/** Duplicate lead/contact and prospect types: match on the exact email address. */
	exactEmailMatchEnabled?: boolean;
	/** Use Salesforce duplicate rules to find matches (all types except case/opportunity/child). */
	salesforceDuplicateMatchEnabled?: boolean;
	/** Developer names of the Salesforce duplicate rules to use, in priority order; values come from salesforce-duplicate-rule-list. Omit or empty = all active rules. */
	salesforceDuplicateRules?: Array<string>;
	/** leadToAccount / deanonToAccount: use SOSL search for domain matching. */
	useSosl?: boolean;
	/** leadToAccount / deanonToAccount: match with `queryTemplate`. */
	templatedQueryMatchEnabled?: boolean;
	queryTemplate?: ChiliPiperMatchingQueryTemplateInput;
	/** leadToAccount / deanonToAccount / leadToRelatedLead: emails are stored encrypted in Salesforce. */
	emailEncrypted?: boolean;
	/** leadToRelatedLead: require an exact email-domain match (no subdomain matching). */
	strictDomainMatch?: boolean;
	/** leadToAccount / deanonToAccount, when website and contact-email-domain matching are both on: true = query both at once and let tiebreaks decide; false = query the website only when no account matched by contacts. Omitted on create = true. */
	queryContactsAndWebsiteTogether?: boolean;
};

export type ChiliPiperMeetingBookingLimitInput = {
	limitBy: ChiliPiperMeetingBookingLimitByInput;
	timeframe: ChiliPiperMeetingBookingLimitTimeframeInput;
	/** Maximum bookings a single person (per the limitBy scope) may make within each timeframe window. */
	count: number;
};

export type ChiliPiperMeetingBookingLimitByInput = 'Email' | 'Domain';

export type ChiliPiperMeetingBookingLimitTimeframeInput =
	| 'Hourly'
	| 'Daily'
	| 'Weekly'
	| 'Monthly'
	| 'Yearly';

export type ChiliPiperMeetingBuffersInput = {
	/** Buffer reserved before the meeting to prevent back-to-back bookings. */
	before?: string;
	/** Buffer reserved after the meeting to prevent back-to-back bookings. */
	after?: string;
};

export type ChiliPiperMeetingCancellationBehaviorInput =
	| ChiliPiperMeetingCancellationBehaviorDeleteEventInput
	| ChiliPiperMeetingCancellationBehaviorDoNothingInput;

export type ChiliPiperMeetingCancellationBehaviorDeleteEventInput = {
	type: 'DeleteEvent';
};

export type ChiliPiperMeetingCancellationBehaviorDoNothingInput = {
	type: 'DoNothing';
};

export type ChiliPiperMeetingHandlingInput =
	| ChiliPiperMeetingHandlingFlexibleInput
	| ChiliPiperMeetingHandlingStrictInput;

export type ChiliPiperMeetingHandlingFlexibleInput = {
	reassignmentType: ChiliPiperReassignmentTypeInput;
	allowPickingAssignee: boolean;
	type: 'Flexible';
};

export type ChiliPiperMeetingHandlingStrictInput = {
	hideAssignee: boolean;
	type: 'Strict';
};

/** use startTime (session-backed flow); ignored when startTime is provided */
export type ChiliPiperMeetingInviteInput = {
	/** Overrides the meeting type's calendar-event title. */
	titleOverride?: string;
	/** Overrides the meeting type's calendar-event description. */
	descriptionOverride?: string;
	/** Overrides the meeting type's fixed length for this booking. */
	meetingDurationOverride?: string;
	possibleLocationsOverride?: ChiliPiperMeetingLocationsInput;
	externalGuestsInCalendarEvent?: ChiliPiperExternalGuestsInCalendarEventInput;
};

export type ChiliPiperMeetingLimitInput =
	| ChiliPiperMeetingLimitMeetingLimitSetInput
	| ChiliPiperMeetingLimitMeetingLimitUnsetInput;

/** Reset period of a meeting limit (availability and distribution Meeting limits). Uses every, startsOn, timezone and, for Weekly, resetDayOfWeek MONDAY..SUNDAY. Not the assignment-cap reset (DistributedAssignmentLimitReset). */
export type ChiliPiperMeetingLimitResetInput =
	| ChiliPiperMeetingLimitResetDailyInput
	| ChiliPiperMeetingLimitResetMonthlyInput
	| ChiliPiperMeetingLimitResetWeeklyInput;

export type ChiliPiperMeetingLimitResetDailyInput = {
	every: number;
	startsOn: string;
	resetLocalTime: string;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timezone: string;
	type: 'Daily';
};

export type ChiliPiperMeetingLimitResetMonthlyInput = {
	every: number;
	startsOn: string;
	resetDay: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timezone: string;
	type: 'Monthly';
};

export type ChiliPiperMeetingLimitResetWeeklyInput = {
	every: number;
	startsOn: string;
	resetDayOfWeek:
		| 'MONDAY'
		| 'TUESDAY'
		| 'WEDNESDAY'
		| 'THURSDAY'
		| 'FRIDAY'
		| 'SATURDAY'
		| 'SUNDAY';
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timezone: string;
	type: 'Weekly';
};

export type ChiliPiperMeetingLimitMeetingLimitSetInput = {
	userCaps?: Array<ChiliPiperUserLimitInput>;
	resetPeriodicity: ChiliPiperMeetingLimitResetInput;
	type: 'MeetingLimitSet';
};

export type ChiliPiperMeetingLimitMeetingLimitUnsetInput = {
	type: 'MeetingLimitUnset';
};

export type ChiliPiperMeetingLocationInput =
	| ChiliPiperMeetingLocationAskTheGuestInput
	| ChiliPiperMeetingLocationCalendarPlatformConferenceInput
	| ChiliPiperMeetingLocationDefinedInMeetingTypeInput
	| ChiliPiperMeetingLocationGoToMeetingLinkInput
	| ChiliPiperMeetingLocationGongLinkInput
	| ChiliPiperMeetingLocationHostsDefaultConferenceDetailsInput
	| ChiliPiperMeetingLocationHostsDefaultPhysicalLocationInput
	| ChiliPiperMeetingLocationRingCentralLinkInput
	| ChiliPiperMeetingLocationTeamsMeetingLinkInput
	| ChiliPiperMeetingLocationWebexLinkInput
	| ChiliPiperMeetingLocationZoomOneTimeLinkInput;

export type ChiliPiperMeetingLocationHostInput =
	| 'Host'
	| 'AssigneeIfExists'
	| 'BookerIfExists';

export type ChiliPiperMeetingLocationAskTheGuestInput = {
	index: number;
	type: 'AskTheGuest';
};

export type ChiliPiperMeetingLocationCalendarPlatformConferenceInput = {
	index: number;
	type: 'CalendarPlatformConference';
};

export type ChiliPiperMeetingLocationDefinedInMeetingTypeInput = {
	index: number;
	value?: string;
	type: 'DefinedInMeetingType';
};

export type ChiliPiperMeetingLocationGoToMeetingLinkInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'GoToMeetingLink';
};

export type ChiliPiperMeetingLocationGongLinkInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'GongLink';
};

export type ChiliPiperMeetingLocationHostsDefaultConferenceDetailsInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'HostsDefaultConferenceDetails';
};

export type ChiliPiperMeetingLocationHostsDefaultPhysicalLocationInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'HostsDefaultPhysicalLocation';
};

export type ChiliPiperMeetingLocationRingCentralLinkInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'RingCentralLink';
};

export type ChiliPiperMeetingLocationTeamsMeetingLinkInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'TeamsMeetingLink';
};

export type ChiliPiperMeetingLocationWebexLinkInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'WebexLink';
};

export type ChiliPiperMeetingLocationZoomOneTimeLinkInput = {
	index: number;
	host: ChiliPiperMeetingLocationHostInput;
	type: 'ZoomOneTimeLink';
};

export type ChiliPiperMeetingLocationsInput = {
	default: ChiliPiperMeetingLocationInput;
	/** Additional selectable meeting locations offered alongside the default. */
	others?: Array<ChiliPiperMeetingLocationInput>;
};

/** Controls whether Chili Piper sends its internal 'meeting booked' notifications (email + Slack) to the assigned rep/host and other internal attendees for this booking. Set to DoNotSendNotifications to suppress them (e.g. when booking many occurrences at once). Guest calendar invites are… */
export type ChiliPiperMeetingNotificationsBehaviourInput =
	| 'SendNotifications'
	| 'DoNotSendNotifications';

export type ChiliPiperMeetingPrepClayTableInput = {
	id: string;
	/** What the table contains; the brief agent reads it to decide when to query it. */
	description: string;
};

export type ChiliPiperMeetingPrepCrmInput =
	| ChiliPiperMeetingPrepCrmHubspotInput
	| ChiliPiperMeetingPrepCrmNoCrmInput
	| ChiliPiperMeetingPrepCrmSalesforceInput;

export type ChiliPiperMeetingPrepCrmHubspotInput = {
	contact: boolean;
	company: boolean;
	relatedDeals: boolean;
	relatedTickets?: boolean;
	type: 'Hubspot';
};

export type ChiliPiperMeetingPrepCrmNoCrmInput = {
	type: 'NoCrm';
};

export type ChiliPiperMeetingPrepCrmSalesforceInput = {
	lead: boolean;
	contact: boolean;
	account: boolean;
	relatedOpportunities: boolean;
	relatedCases?: boolean;
	type: 'Salesforce';
};

export type ChiliPiperMeetingPrepDeliveryChannelInput =
	| 'CalendarEvent'
	| 'Slack';

export type ChiliPiperMeetingPrepEnrichmentProviderInput =
	| 'LeadIQ'
	| 'Apollo'
	| 'ZoomInfo'
	| 'Lusha';

export type ChiliPiperMeetingPrepGenerationTimingInput =
	| 'WhenBooked'
	| 'BeforeMeeting';

export type ChiliPiperMeetingPrepGuestDataScopeInput =
	| 'PrimaryOnly'
	| 'AllExternalGuests';

export type ChiliPiperMeetingPrepRecipientsInput =
	| 'AllInternalAttendees'
	| 'AssigneeIfPresentElseHost';

export type ChiliPiperMeetingStatusInput =
	| 'Active'
	| 'Canceled'
	| 'NoShow'
	| 'Completed';

export type ChiliPiperMeetingTypeAvailabilityUpdateInput = {
	/** New minimum scheduling notice, e.g. '24 hours' or 'PT72H'; omit to keep the current value. */
	minimumNotice?: string;
	/** New booking window, e.g. '30 days' or 'P30D'; omit to keep the current value. */
	bookingWindow?: string;
	slotIncrement?: ChiliPiperSlotIncrementInput;
};

export type ChiliPiperMeetingTypeIdInput = string;

export type ChiliPiperMeetingTypeOverridesInput = {
	/** Override the meeting length; duration string like '30 minutes' or ISO 8601 'PT30M'. */
	meetingDurationOverride?: string;
	/** Override the buffer reserved before the meeting. */
	beforeBufferDurationOverride?: string;
	/** Override the buffer reserved after the meeting. */
	afterBufferDurationOverride?: string;
	/** Override the granularity at which candidate start times are generated. */
	availabilityIncrementOverride?: string;
};

export type ChiliPiperMeetingTypeRefInput = {
	/** Referenced meeting-type identifier. */
	id: ChiliPiperMeetingTypeIdInput;
	/** Version token (last-modified instant) of the referenced meeting type. */
	timestamp: string;
};

export type ChiliPiperMeetingTypeScheduleInput =
	| ChiliPiperMeetingTypeScheduleFixedInput
	| ChiliPiperMeetingTypeScheduleHostWorkingHoursInput;

export type ChiliPiperMeetingTypeScheduleFixedInput = {
	workingHours: ChiliPiperWorkingHoursInput;
	/** IANA timezone of the working hours; null means each host's own timezone. */
	timezone?: string;
	/** Show slots to the guest in the schedule timezone; needs a timezone. */
	forceGuestTimezone?: boolean;
	/** First date the schedule applies (inclusive); null means no start limit. */
	activeFrom?: string;
	/** Last date the schedule applies (inclusive); null means no end limit. */
	activeTo?: string;
	type: 'Fixed';
};

export type ChiliPiperMeetingTypeScheduleHostWorkingHoursInput = {
	type: 'HostWorkingHours';
};

export type ChiliPiperMeetingTypeStatusInput = 'Active' | 'Inactive';

export type ChiliPiperNoMatchBehaviourInput =
	| ChiliPiperNoMatchBehaviourAlwaysCreateLeadInput
	| ChiliPiperNoMatchBehaviourCreateContactOrLeadInput
	| ChiliPiperNoMatchBehaviourCreateLeadInput
	| ChiliPiperNoMatchBehaviourDoNothingInput;

export type ChiliPiperNoMatchBehaviourAlwaysCreateLeadInput = {
	type: 'AlwaysCreateLead';
};

export type ChiliPiperNoMatchBehaviourCreateContactOrLeadInput = {
	type: 'CreateContactOrLead';
};

export type ChiliPiperNoMatchBehaviourCreateLeadInput = {
	type: 'CreateLead';
};

export type ChiliPiperNoMatchBehaviourDoNothingInput = {
	type: 'DoNothing';
};

export type ChiliPiperNonEmptyListMatchingConditionInput =
	Array<ChiliPiperMatchingConditionInput>;

export type ChiliPiperNonEmptyListNonOwnershipConditionsRequestInput =
	Array<ChiliPiperNonOwnershipConditionsRequestInput>;

export type ChiliPiperNonEmptyListOwnershipConditionsRequestInput =
	Array<ChiliPiperOwnershipConditionsRequestInput>;

export type ChiliPiperNonOwnershipConditionsRequestInput =
	| ChiliPiperNonOwnershipConditionsRequestConditionGroupInput
	| ChiliPiperNonOwnershipConditionsRequestEvaluableConditionInput
	| ChiliPiperNonOwnershipConditionsRequestObjectExistsConditionInput
	| ChiliPiperNonOwnershipConditionsRequestSingleParameterConditionInput
	| ChiliPiperNonOwnershipConditionsRequestStaticValueConditionInput
	| ChiliPiperNonOwnershipConditionsRequestValueConditionInput;

export type ChiliPiperNonOwnershipConditionsRequestConditionGroupInput = {
	id: ChiliPiperConditionGroupIdInput;
	name?: ChiliPiperOptionStringInput;
	operator: ChiliPiperLogicalOperatorInput;
	conditions: ChiliPiperNonEmptyListNonOwnershipConditionsRequestInput;
	type: 'ConditionGroup';
};

export type ChiliPiperNonOwnershipConditionsRequestEvaluableConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	evaluable: ChiliPiperEvaluableInput;
	type: 'EvaluableCondition';
};

export type ChiliPiperNonOwnershipConditionsRequestObjectExistsConditionInput =
	{
		conditionId: ChiliPiperConditionIdInput;
		reference: ChiliPiperDataObjectReferenceInput;
		/** Whether the condition matches when the referenced object exists (true) or is absent (false). */
		exists?: boolean;
		type: 'ObjectExistsCondition';
	};

export type ChiliPiperNonOwnershipConditionsRequestSingleParameterConditionInput =
	{
		conditionId: ChiliPiperConditionIdInput;
		dataReference: ChiliPiperDataReferenceInput;
		operator: ChiliPiperSingleOperatorInput;
		type: 'SingleParameterCondition';
	};

export type ChiliPiperNonOwnershipConditionsRequestStaticValueConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	value: ChiliPiperStaticValueInput;
	type: 'StaticValueCondition';
};

export type ChiliPiperNonOwnershipConditionsRequestValueConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	lhsReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	rhsReference: ChiliPiperDataReferenceInput;
	type: 'ValueCondition';
};

/** Standard CRM object name, e.g. "Account", "Contact", "Lead", "Opportunity", "Case". Use for direct conditions on any Salesforce/CRM object. Do NOT use MatchedAccount/MatchedContact/etc. here — those are special matching-config references. */
export type ChiliPiperNormalDataObjectInput = string;

export type ChiliPiperOperatorInput =
	| '<'
	| '>'
	| '<='
	| '>='
	| 'startsWithAnyOf'
	| 'endsWithAnyOf'
	| 'isAnyOf'
	| 'isNotAnyOf'
	| 'equal'
	| 'notEqual'
	| 'contains'
	| 'doesNotContain'
	| 'containsAnyOf'
	| 'containsNoneOf'
	| 'startsWith'
	| 'endsWith';

export type ChiliPiperOptionOwnershipReferenceInput =
	ChiliPiperOwnershipReferenceInput;

export type ChiliPiperOptionRuleIdInput = ChiliPiperRuleIdInput;

export type ChiliPiperOptionStringInput = string;

export type ChiliPiperOptionTeamIdInput = ChiliPiperTeamIdInput;

export type ChiliPiperOrderingDirectionInput =
	| ChiliPiperOrderingDirectionAscInput
	| ChiliPiperOrderingDirectionDescInput;

export type ChiliPiperOrderingDirectionAscInput = {
	type: 'Asc';
};

export type ChiliPiperOrderingDirectionDescInput = {
	type: 'Desc';
};

export type ChiliPiperOutColumnRequestInput = {
	name: ChiliPiperColumnNameInput;
	context: ChiliPiperTableOutContextInput;
	required: boolean;
};

export type ChiliPiperOutputModeInput =
	| ChiliPiperOutputModeSingleUseLinkInput
	| ChiliPiperOutputModeStartTimesInput
	| ChiliPiperOutputModeSuggestedTimesInput;

export type ChiliPiperOutputModeSingleUseLinkInput = {
	type: 'SingleUseLink';
};

export type ChiliPiperOutputModeStartTimesInput = {
	type: 'StartTimes';
};

export type ChiliPiperOutputModeSuggestedTimesInput = {
	slotCount?: number;
	slots?: Array<string>;
	type: 'SuggestedTimes';
};

export type ChiliPiperOwnershipConditionsRequestInput =
	| ChiliPiperOwnershipConditionsRequestConditionGroupInput
	| ChiliPiperOwnershipConditionsRequestEvaluableConditionInput
	| ChiliPiperOwnershipConditionsRequestObjectExistsConditionInput
	| ChiliPiperOwnershipConditionsRequestOwnershipConditionInput
	| ChiliPiperOwnershipConditionsRequestSingleParameterConditionInput
	| ChiliPiperOwnershipConditionsRequestStaticValueConditionInput
	| ChiliPiperOwnershipConditionsRequestValueConditionInput;

export type ChiliPiperOwnershipConditionsRequestConditionGroupInput = {
	id: ChiliPiperConditionGroupIdInput;
	name?: ChiliPiperOptionStringInput;
	operator: ChiliPiperLogicalOperatorInput;
	conditions: ChiliPiperNonEmptyListOwnershipConditionsRequestInput;
	type: 'ConditionGroup';
};

export type ChiliPiperOwnershipConditionsRequestEvaluableConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	evaluable: ChiliPiperEvaluableInput;
	type: 'EvaluableCondition';
};

export type ChiliPiperOwnershipConditionsRequestObjectExistsConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	reference: ChiliPiperDataObjectReferenceInput;
	/** Whether the condition matches when the referenced object exists (true) or is absent (false). */
	exists?: boolean;
	type: 'ObjectExistsCondition';
};

export type ChiliPiperOwnershipConditionsRequestOwnershipConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	ownership?: ChiliPiperOptionOwnershipReferenceInput;
	teamId?: ChiliPiperOptionTeamIdInput;
	searchOwnershipBy?: ChiliPiperSearchOwnershipByDTOInput;
	type: 'OwnershipCondition';
};

export type ChiliPiperOwnershipConditionsRequestSingleParameterConditionInput =
	{
		conditionId: ChiliPiperConditionIdInput;
		dataReference: ChiliPiperDataReferenceInput;
		operator: ChiliPiperSingleOperatorInput;
		type: 'SingleParameterCondition';
	};

export type ChiliPiperOwnershipConditionsRequestStaticValueConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	dataReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	value: ChiliPiperStaticValueInput;
	type: 'StaticValueCondition';
};

export type ChiliPiperOwnershipConditionsRequestValueConditionInput = {
	conditionId: ChiliPiperConditionIdInput;
	lhsReference: ChiliPiperDataReferenceInput;
	operator: ChiliPiperOperatorInput;
	rhsReference: ChiliPiperDataReferenceInput;
	type: 'ValueCondition';
};

export type ChiliPiperOwnershipHostInput =
	| ChiliPiperOwnershipHostAssigneeFromDistributionInput
	| ChiliPiperOwnershipHostAssigneeFromOwnershipRuleInput
	| ChiliPiperOwnershipHostAssigneeFromSimpleRuleInput
	| ChiliPiperOwnershipHostBookerIfExistsInput;

export type ChiliPiperOwnershipHostAssigneeFromDistributionInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'AssigneeFromDistribution';
};

export type ChiliPiperOwnershipHostAssigneeFromOwnershipRuleInput = {
	ruleId: ChiliPiperRuleIdInput;
	type: 'AssigneeFromOwnershipRule';
};

export type ChiliPiperOwnershipHostAssigneeFromSimpleRuleInput = {
	type: 'AssigneeFromSimpleRule';
};

export type ChiliPiperOwnershipHostBookerIfExistsInput = {
	type: 'BookerIfExists';
};

export type ChiliPiperOwnershipInvitationInput = {
	ownershipSettings: ChiliPiperOwnershipSettingsInput;
	host: ChiliPiperOwnershipHostInput;
	bookerInvitation: ChiliPiperBookerInvitationInput;
	/** Users invited to every meeting booked through this link, in addition to the routed owner. */
	alwaysInvitedUsers?: Array<ChiliPiperAlwaysInvitedUserInput>;
};

export type ChiliPiperOwnershipReferenceInput = {
	source: ChiliPiperDataSourceInput;
	object: ChiliPiperDataObjectInput;
	field: ChiliPiperDataFieldInput;
};

export type ChiliPiperOwnershipSchedulingLinkIdInput = string;

export type ChiliPiperOwnershipSettingsInput =
	| ChiliPiperOwnershipSettingsWithMixedRoutingInput
	| ChiliPiperOwnershipSettingsWithSimpleRuleInput;

export type ChiliPiperOwnershipSettingsWithMixedRoutingInput = {
	strategies: Array<ChiliPiperRoutingStrategyInput>;
	type: 'WithMixedRouting';
};

export type ChiliPiperOwnershipSettingsWithSimpleRuleInput = {
	rule: ChiliPiperSimpleRuleInput;
	scheduleWithTeamMember: ChiliPiperScheduleWithTeamMemberInput;
	required: boolean;
	type: 'WithSimpleRule';
};

export type ChiliPiperPaginationInput = {
	page?: number;
	pageSize?: number;
};

export type ChiliPiperPickedMeetingLocationInput =
	| ChiliPiperPickedMeetingLocationAskTheGuestInput
	| ChiliPiperPickedMeetingLocationCalendarPlatformConferenceInput
	| ChiliPiperPickedMeetingLocationDefinedInMeetingTypeInput
	| ChiliPiperPickedMeetingLocationGoToMeetingLinkInput
	| ChiliPiperPickedMeetingLocationGongLinkInput
	| ChiliPiperPickedMeetingLocationHostsDefaultConferenceDetailsInput
	| ChiliPiperPickedMeetingLocationHostsDefaultPhysicalLocationInput
	| ChiliPiperPickedMeetingLocationRingCentralLinkInput
	| ChiliPiperPickedMeetingLocationTeamsMeetingLinkInput
	| ChiliPiperPickedMeetingLocationWebexLinkInput
	| ChiliPiperPickedMeetingLocationZoomOneTimeLinkInput;

export type ChiliPiperPickedMeetingLocationAskTheGuestInput = {
	value?: string;
	type: 'AskTheGuest';
};

export type ChiliPiperPickedMeetingLocationCalendarPlatformConferenceInput = {
	type: 'CalendarPlatformConference';
};

export type ChiliPiperPickedMeetingLocationDefinedInMeetingTypeInput = {
	value?: string;
	type: 'DefinedInMeetingType';
};

export type ChiliPiperPickedMeetingLocationGoToMeetingLinkInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'GoToMeetingLink';
};

export type ChiliPiperPickedMeetingLocationGongLinkInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'GongLink';
};

export type ChiliPiperPickedMeetingLocationHostsDefaultConferenceDetailsInput =
	{
		host: ChiliPiperMeetingLocationHostInput;
		type: 'HostsDefaultConferenceDetails';
	};

export type ChiliPiperPickedMeetingLocationHostsDefaultPhysicalLocationInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'HostsDefaultPhysicalLocation';
};

export type ChiliPiperPickedMeetingLocationRingCentralLinkInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'RingCentralLink';
};

export type ChiliPiperPickedMeetingLocationTeamsMeetingLinkInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'TeamsMeetingLink';
};

export type ChiliPiperPickedMeetingLocationWebexLinkInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'WebexLink';
};

export type ChiliPiperPickedMeetingLocationZoomOneTimeLinkInput = {
	host: ChiliPiperMeetingLocationHostInput;
	type: 'ZoomOneTimeLink';
};

export type ChiliPiperPrimaryGuestAttendanceInput =
	| 'Required'
	| 'Optional'
	| 'Removed';

export type ChiliPiperPrimitiveColumnTypeHintInput =
	| ChiliPiperPrimitiveColumnTypeHintBooleanColumnTypeInput
	| ChiliPiperPrimitiveColumnTypeHintNumberColumnTypeInput
	| ChiliPiperPrimitiveColumnTypeHintStringColumnTypeInput;

export type ChiliPiperPrimitiveColumnTypeHintBooleanColumnTypeInput = {
	type: 'BooleanColumnType';
};

export type ChiliPiperPrimitiveColumnTypeHintNumberColumnTypeInput = {
	type: 'NumberColumnType';
};

export type ChiliPiperPrimitiveColumnTypeHintStringColumnTypeInput = {
	type: 'StringColumnType';
};

export type ChiliPiperReassignmentTypeInput = 'SameUser' | 'AnyTeamMember';

export type ChiliPiperRecordHandlingInput =
	| ChiliPiperRecordHandlingStrictInput
	| ChiliPiperRecordHandlingWorkingHoursInput;

export type ChiliPiperRecordHandlingStrictInput = {
	type: 'Strict';
};

export type ChiliPiperRecordHandlingWorkingHoursInput = {
	type: 'WorkingHours';
};

export type ChiliPiperRedirectAfterBookingInput = {
	/** URL the visitor is sent to after booking. */
	url: string;
	/** Append the form values to the URL as query parameters (default false). */
	forwardFormDataAsQueryParams?: boolean;
	/** Seconds the booked page shows before the redirect; 0 redirects at once (default 5). */
	delaySeconds?: number;
};

export type ChiliPiperRelatedChildObjectRefInput = string;

/** Related object path in slash-separated string format: <relation1>/<relation2>/.../topObject. The topObject is the last segment; relations precede it. Example: "Account/Lead" means Lead with Account as a relation. Each segment is a SimpleDataObject (NormalDataObject, MatchedObject,… */
export type ChiliPiperRelatedDataObjectInput = string;

export type ChiliPiperReminderChannelInput = 'Email' | 'Sms';

export type ChiliPiperReminderSendFromInput =
	| 'SendFromHost'
	| 'SendFromBooker'
	| 'SendFromNoReply';

export type ChiliPiperReminderSendToInput =
	| 'SendToAllGuests'
	| 'SendToMainGuestOnly';

export type ChiliPiperReminderSmsSendFromInput =
	| 'AnyNumber'
	| 'LocalAreaNumber';

export type ChiliPiperReminderTriggerInputInput = {
	kind: ChiliPiperReminderTriggerInputKindInput;
	/** Lead time before (or lag after) the meeting, e.g. "1 hour". */
	offset: string;
};

export type ChiliPiperReminderTriggerInputKindInput =
	| 'BeforeMeeting'
	| 'BeforeMeetingNoResponse'
	| 'AfterMeeting';

export type ChiliPiperRequestAttendeeInput =
	| ChiliPiperRequestAttendeeAdditionalAttendeeInput
	| ChiliPiperRequestAttendeeAssignedViaTeamInput
	| ChiliPiperRequestAttendeeDistributionAssigneeInput
	| ChiliPiperRequestAttendeeManuallyAssignedInput;

export type ChiliPiperRequestAttendeeAdditionalAttendeeInput = {
	userId: ChiliPiperUserIdInput;
	required: boolean;
	type: 'AdditionalAttendee';
};

export type ChiliPiperRequestAttendeeAssignedViaTeamInput = {
	userId: ChiliPiperUserIdInput;
	teamId: ChiliPiperTeamIdInput;
	required: boolean;
	type: 'AssignedViaTeam';
};

export type ChiliPiperRequestAttendeeDistributionAssigneeInput = {
	/** Ranked list of eligible user IDs. If omitted, all distribution members are included. */
	userIds?: Array<string>;
	distributionId: ChiliPiperDistributionIdInput;
	required: boolean;
	type: 'DistributionAssignee';
};

export type ChiliPiperRequestAttendeeManuallyAssignedInput = {
	userId: ChiliPiperUserIdInput;
	required: boolean;
	type: 'ManuallyAssigned';
};

export type ChiliPiperResourceSchedulerIdInput = string;

export type ChiliPiperRoleInput =
	| ChiliPiperRoleAdminInput
	| ChiliPiperRoleTeamManagerInput
	| ChiliPiperRoleUserInput
	| ChiliPiperRoleWorkspaceManagerInput;

export type ChiliPiperRoleAdminInput = {
	type: 'Admin';
};

export type ChiliPiperRoleTeamManagerInput = {
	teamId: ChiliPiperTeamIdInput;
	type: 'TeamManager';
};

export type ChiliPiperRoleUserInput = {
	type: 'User';
};

export type ChiliPiperRoleWorkspaceManagerInput = {
	workspaceId: ChiliPiperWorkspaceIdInput;
	type: 'WorkspaceManager';
};

export type ChiliPiperRoundRobinSchedulingLinkIdInput = string;

export type ChiliPiperRouteAssignmentInput =
	| ChiliPiperRouteAssignmentDistributionInput
	| ChiliPiperRouteAssignmentOwnerInput
	| ChiliPiperRouteAssignmentUseAssignmentTableInput
	| ChiliPiperRouteAssignmentUserInput;

export type ChiliPiperRouteAssignmentDistributionInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'Distribution';
};

export type ChiliPiperRouteAssignmentOwnerInput = {
	type: 'Owner';
};

export type ChiliPiperRouteAssignmentUseAssignmentTableInput = {
	ruleId: ChiliPiperRuleIdInput;
	/** Key of the assignment-table column whose value is used as the assignee. */
	columnKey: string;
	type: 'UseAssignmentTable';
};

export type ChiliPiperRouteAssignmentUserInput = {
	userId: ChiliPiperUserIdInput;
	type: 'User';
};

export type ChiliPiperRouteOutcomeInput =
	| ChiliPiperRouteOutcomeCallRepInput
	| ChiliPiperRouteOutcomeContactOptionsInput
	| ChiliPiperRouteOutcomeRedirectInput
	| ChiliPiperRouteOutcomeScheduleInput;

export type ChiliPiperRouteOutcomeUpdateInput =
	| ChiliPiperRouteOutcomeUpdateCallRepInput
	| ChiliPiperRouteOutcomeUpdateContactOptionsInput
	| ChiliPiperRouteOutcomeUpdateRedirectInput
	| ChiliPiperRouteOutcomeUpdateScheduleInput;

export type ChiliPiperRouteOutcomeUpdateCallRepInput = {
	liveCall: ChiliPiperLiveCallUpdateInput;
	type: 'CallRep';
};

export type ChiliPiperRouteOutcomeUpdateContactOptionsInput = {
	/** ContactOptions: minutes the options page waits for the prospect to choose; omit to keep the current value. */
	timeoutMinutes?: number;
	meetingTimeout?: ChiliPiperRouteTimeoutUpdateInput;
	callMissedTimeout?: ChiliPiperRouteTimeoutUpdateInput;
	liveCall?: ChiliPiperLiveCallUpdateInput;
	bookMeeting?: ChiliPiperCalendarBranchUpdateInput;
	type: 'ContactOptions';
};

export type ChiliPiperRouteOutcomeUpdateRedirectInput = {
	url: string;
	type: 'Redirect';
};

export type ChiliPiperRouteOutcomeUpdateScheduleInput = {
	assignment?: ChiliPiperConciergeRouteAssignmentInput;
	/** First meeting type booked on this path; omit to keep the path's current one. */
	meetingTypeId?: string;
	/** Meeting types offered on this path after the first, in order; omit together with meetingTypeId to keep the path's current set. */
	additionalMeetingTypeIds?: Array<string>;
	timeout?: ChiliPiperRouteTimeoutUpdateInput;
	/** Ordered post-booking CRM action chain; omit to keep the path's current chain, empty list clears it. */
	crmActions?: Array<ChiliPiperConciergeCrmActionInput>;
	redirectAfterBooking?: ChiliPiperRedirectAfterBookingInput;
	/** Assignees after the first, in order; omit to keep the path's current ones, empty list leaves only the first. */
	additionalAssignments?: Array<ChiliPiperConciergeRouteAssignmentInput>;
	type: 'Schedule';
};

export type ChiliPiperRouteOutcomeCallRepInput = {
	liveCall: ChiliPiperLiveCallInput;
	type: 'CallRep';
};

export type ChiliPiperRouteOutcomeContactOptionsInput = {
	liveCall: ChiliPiperLiveCallInput;
	bookMeeting?: ChiliPiperCalendarBranchInput;
	/** ContactOptions: minutes the options page waits for the visitor to choose (default 10). */
	timeoutMinutes?: number;
	type: 'ContactOptions';
};

export type ChiliPiperRouteOutcomeRedirectInput = {
	url: string;
	type: 'Redirect';
};

export type ChiliPiperRouteOutcomeScheduleInput = {
	assignment: ChiliPiperConciergeRouteAssignmentInput;
	meetingTypeId: ChiliPiperMeetingTypeIdInput;
	/** Further meeting types to offer on this path beyond `meetingTypeId`, in order; omit to book only `meetingTypeId`. */
	additionalMeetingTypeIds?: Array<string>;
	timeout?: ChiliPiperRouteTimeoutInput;
	crmActions?: Array<ChiliPiperConciergeCrmActionInput>;
	redirectAfterBooking?: ChiliPiperRedirectAfterBookingInput;
	type: 'Schedule';
};

export type ChiliPiperRouteRowInput = {
	/** Rule that gates this row; required for every row (use catchAll for always-match). */
	ruleId?: string;
	outcome: ChiliPiperRouteOutcomeInput;
};

export type ChiliPiperRouteRowUpdateInput = {
	/** Rule that gates this row (matches the existing row to patch); required for every row. */
	ruleId?: string;
	outcome: ChiliPiperRouteOutcomeUpdateInput;
};

export type ChiliPiperRouteTimeoutInput = {
	/** Minutes to wait for a booking before the timeout redirect fires (default 10). */
	minutes: number;
	onTimeout: ChiliPiperTimeoutRedirectInput;
	/** Actions run when the timeout fires, e.g. a CRM field update; default none. */
	crmActions?: Array<ChiliPiperConciergeTimeoutActionInput>;
};

export type ChiliPiperRouteTimeoutUpdateInput = {
	/** Minutes to wait for a booking before the timeout redirect fires; omit to keep the current value. */
	minutes?: number;
	onTimeout?: ChiliPiperTimeoutRedirectInput;
	/** Ordered actions run when the timeout fires; omit to keep, empty list clears. */
	crmActions?: Array<ChiliPiperConciergeTimeoutActionInput>;
};

export type ChiliPiperRouterBrandingInput = {
	/** Cover/header image URL for the routing page. */
	coverImage?: string;
	/** Heading text shown on the routing page. */
	headingText?: string;
	/** Default language of the routing page. */
	language?: string;
};

export type ChiliPiperRouterFormFieldInput = {
	/** CRM data-field the answer maps to (a default field name, an internal name, or a custom-field UUID). */
	dataField: ChiliPiperDataFieldRefInput;
	/** The field's display name shown to the guest. */
	label: string;
	/** Optional helper text shown under the field. */
	description?: string;
	/** Whether the guest must fill the field. */
	required?: boolean;
	/** A prefilled value stored on the field but not shown to the guest; absent for a normal visible field. */
	hidden?: string;
};

export type ChiliPiperRouterIdInput = string;

export type ChiliPiperRouterInAppButtonFieldInput = {
	/** CRM data-field the answer maps to; the mapping as a whole must include the email field (PersonEmail). */
	dataField: ChiliPiperDataFieldRefInput;
};

export type ChiliPiperRouterLinkFieldInput = {
	/** CRM data-field the answer maps to. */
	dataField: ChiliPiperDataFieldRefInput;
	/** The field's display name shown to the guest. */
	label: string;
	/** Whether the guest must fill the field. */
	required?: boolean;
	/** A prefilled value stored on the field but not shown to the guest; absent for a normal visible field. */
	hidden?: string;
};

export type ChiliPiperRouterRoutingInput = {
	/** Ordered conditional rows; the first whose rule matches wins. */
	routes?: Array<ChiliPiperRouteRowInput>;
	catchAll?: ChiliPiperRouteOutcomeInput;
};

export type ChiliPiperRouterRoutingUpdateInput = {
	/** Ordered conditional rows, each matched to the existing row by ruleId. */
	routes?: Array<ChiliPiperRouteRowUpdateInput>;
	catchAll?: ChiliPiperRouteOutcomeUpdateInput;
};

export type ChiliPiperRouterThirdPartyFormFieldInput = {
	/** The external form field's name as submitted (e.g. "0-1/email"). */
	formFieldName: string;
	/** CRM data-field the external field maps to; the mapping as a whole must include the email field (PersonEmail). */
	dataField: ChiliPiperDataFieldRefInput;
	/** Optional display label for when the external field name is too programmatic. */
	label?: string;
};

export type ChiliPiperRoutingOptionsInput = {
	/** Marks the request as coming from the legacy routing flow. */
	fromLegacy?: boolean;
	trigger?: ChiliPiperRoutingTriggerTypeInput;
	/** Slug of the concierge router to route with (used by the slugless routing endpoint). */
	router?: string;
	/** Guest's IANA timezone, used when computing availability and start times. */
	timezone?: string;
	/** URL of the page where routing was initiated. */
	sourceUrl?: string;
	/** Slug of the user initiating routing on the guest's behalf. */
	by?: string;
	/** Caller-supplied external identifier echoed back for correlation. */
	id?: string;
	/** Force-assign the meeting to this user, bypassing distribution. */
	assignee?: string;
	/** Force-assign to the user matching this CRM id. */
	assigneeCrmId?: string;
	/** Salesforce Account to relate the routing/booking to. */
	accountId?: string;
	/** Salesforce Case to relate the routing/booking to. */
	caseId?: string;
	/** Salesforce Opportunity to relate the routing/booking to. */
	opportunityId?: string;
	/** Salesforce Campaign to relate the routing/booking to. */
	campaignId?: string;
	/** Campaign member status to set when adding the guest to a campaign. */
	status?: string;
	/** Explicit Salesforce record id to route against. */
	objectId?: string;
	event?: ChiliPiperMapABInput;
	/** Skip relating the booking to a CRM record. */
	disableRelation?: boolean;
	locale?: ChiliPiperLocaleInput;
	/** Comma-separated additional attendee email addresses. */
	attendees?: string;
	/** Meeting type to offer start times for, when the route offers it (see schedulingData.meetingTypeIds); otherwise the route's first meeting type. Also added to the routing link. */
	meetingTypeId?: string;
	/** Close the routing widget when the guest clicks outside it. */
	closeOnOutside?: boolean;
	/** Redirect URL applied after routing, overriding the router's configured redirect. */
	dynamicRedirectLink?: string;
};

export type ChiliPiperRoutingStrategyInput =
	| ChiliPiperRoutingStrategyDistributionBasedRoutingInput
	| ChiliPiperRoutingStrategyRuleBasedRoutingInput;

export type ChiliPiperRoutingStrategyDistributionBasedRoutingInput = {
	distributionId: ChiliPiperDistributionIdInput;
	required: boolean;
	type: 'DistributionBasedRouting';
};

export type ChiliPiperRoutingStrategyRuleBasedRoutingInput = {
	ruleId: ChiliPiperRuleIdInput;
	scheduleWithTeamMember: ChiliPiperScheduleWithTeamMemberInput;
	required: boolean;
	type: 'RuleBasedRouting';
};

export type ChiliPiperRoutingTriggerTypeInput =
	| 'ChiliForm'
	| 'ThirdPartyForm'
	| 'InAppButton'
	| 'RouterLink';

export type ChiliPiperRuleIdInput = string;

export type ChiliPiperSalesforceContactOwnershipRowInput = {
	object: ChiliPiperCrmUpdateContactOwnershipTargetInput;
	/** Salesforce field that stores the owner. */
	field: string;
};

export type ChiliPiperSalesforceLeadOwnershipRowInput = {
	/** Salesforce lead field that stores the owner. */
	field: string;
};

export type ChiliPiperSalesforceObjectOwnerInput =
	| 'Lead'
	| 'Contact'
	| 'Account';

export type ChiliPiperSalesforceUserIdInput = string;

export type ChiliPiperScheduleWithTeamMemberInput =
	| 'OwnerOnly'
	| 'AllowWithAny';

export type ChiliPiperSchedulingLinkRefInput =
	| ChiliPiperSchedulingLinkRefAdminInput
	| ChiliPiperSchedulingLinkRefGroupInput
	| ChiliPiperSchedulingLinkRefOwnershipInput
	| ChiliPiperSchedulingLinkRefPersonalInput
	| ChiliPiperSchedulingLinkRefRoundRobinInput;

export type ChiliPiperSchedulingLinkRefAdminInput = {
	linkId: ChiliPiperAdminSchedulingLinkIdInput;
	userId: ChiliPiperUserIdInput;
	type: 'Admin';
};

export type ChiliPiperSchedulingLinkRefGroupInput = {
	linkId: ChiliPiperGroupSchedulingLinkIdInput;
	type: 'Group';
};

export type ChiliPiperSchedulingLinkRefOwnershipInput = {
	linkId: ChiliPiperOwnershipSchedulingLinkIdInput;
	type: 'Ownership';
};

export type ChiliPiperSchedulingLinkRefPersonalInput = {
	meetingTypeId: ChiliPiperMeetingTypeIdInput;
	userId: ChiliPiperUserIdInput;
	type: 'Personal';
};

export type ChiliPiperSchedulingLinkRefRoundRobinInput = {
	linkId: ChiliPiperRoundRobinSchedulingLinkIdInput;
	type: 'RoundRobin';
};

export type ChiliPiperSearchOwnershipByDTOInput =
	| 'CrmIdOrEmail'
	| 'SalesforceIdOrEmail'
	| 'TeamMemberFullNames';

export type ChiliPiperSelectOutputModeInput =
	| ChiliPiperSelectOutputModeSingleUseLinkInput
	| ChiliPiperSelectOutputModeSuggestedTimesInput;

export type ChiliPiperSelectOutputModeSingleUseLinkInput = {
	type: 'SingleUseLink';
};

export type ChiliPiperSelectOutputModeSuggestedTimesInput = {
	slotCount?: number;
	slots?: Array<string>;
	type: 'SuggestedTimes';
};

export type ChiliPiperSharedWithInput =
	| ChiliPiperSharedWithTeamsInput
	| ChiliPiperSharedWithWorkspaceInput;

export type ChiliPiperSharedWithTeamsInput = {
	teamIds?: Array<string>;
	type: 'Teams';
};

export type ChiliPiperSharedWithWorkspaceInput = {
	type: 'Workspace';
};

export type ChiliPiperSimpleRuleInput =
	| ChiliPiperSimpleRuleHubspotSimpleRuleInput
	| ChiliPiperSimpleRuleSalesforceSimpleRuleInput;

export type ChiliPiperSimpleRuleHubspotSimpleRuleInput = {
	ownershipObject: Array<ChiliPiperHubspotObjectOwnerInput>;
	teamId: ChiliPiperTeamIdInput;
	type: 'HubspotSimpleRule';
};

export type ChiliPiperSimpleRuleSalesforceSimpleRuleInput = {
	ownershipObject: Array<ChiliPiperSalesforceObjectOwnerInput>;
	teamId: ChiliPiperTeamIdInput;
	type: 'SalesforceSimpleRule';
};

export type ChiliPiperSingleOperatorInput = 'notEmpty' | 'empty';

export type ChiliPiperSlotIncrementInput =
	| ChiliPiperSlotIncrementDynamicInput
	| ChiliPiperSlotIncrementFixedInput;

export type ChiliPiperSlotIncrementDynamicInput = {
	type: 'Dynamic';
};

export type ChiliPiperSlotIncrementFixedInput = {
	every: string;
	type: 'Fixed';
};

export type ChiliPiperStaticValueInput = ChiliPiperJsonValue;

export type ChiliPiperTableOutInput =
	| ChiliPiperTableOutDistributionAssignmentInput
	| ChiliPiperTableOutUserAssignmentInput;

export type ChiliPiperTableOutContextInput =
	| 'Record'
	| 'Meeting'
	| 'Conversation';

export type ChiliPiperTableOutTypeInput = 'User' | 'Distribution';

export type ChiliPiperTableOutDistributionAssignmentInput = {
	distributionId: ChiliPiperDistributionIdInput;
	type: 'DistributionAssignment';
};

export type ChiliPiperTableOutUserAssignmentInput = {
	userId: ChiliPiperUserIdInput;
	type: 'UserAssignment';
};

export type ChiliPiperTeamIdInput = string;

export type ChiliPiperTiebreakActionInput = 'pickMax' | 'pickMin';

export type ChiliPiperTimeIntervalInput = {
	/** Instant the interval begins; slots are computed from this time forward. */
	startsAt: string;
	/** Duration of the time interval. Accepts Scala FiniteDuration format (e.g. '7 days', '1 hour', '30 minutes') or ISO 8601 duration format (e.g. 'P7D', 'PT168H', 'PT1H30M'). */
	duration: string;
};

export type ChiliPiperTimeoutRedirectInput =
	| ChiliPiperTimeoutRedirectLandingInput
	| ChiliPiperTimeoutRedirectUrlInput;

export type ChiliPiperTimeoutRedirectLandingInput = {
	type: 'Landing';
};

export type ChiliPiperTimeoutRedirectUrlInput = {
	url: string;
	/** Seconds the page shows before the redirect; 0 redirects at once. */
	delaySeconds?: number;
	type: 'Url';
};

export type ChiliPiperTriggerTypeInput =
	| 'MeetingCreated'
	| 'MeetingUpdated'
	| 'MeetingDeleted';

export type ChiliPiperUpdateFieldValueInput =
	| ChiliPiperUpdateFieldValueRelativeDayInput
	| ChiliPiperUpdateFieldValueRelativeMonthInput
	| ChiliPiperUpdateFieldValueRelativeQuarterInput
	| ChiliPiperUpdateFieldValueRelativeWeekInput
	| ChiliPiperUpdateFieldValueRelativeYearInput
	| ChiliPiperUpdateFieldValueStaticDateInput
	| ChiliPiperUpdateFieldValueStaticValueInput;

export type ChiliPiperUpdateFieldValueRelativeDayInput = {
	length: number;
	offset: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'RelativeDay';
};

export type ChiliPiperUpdateFieldValueRelativeMonthInput = {
	length: number;
	offset: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'RelativeMonth';
};

export type ChiliPiperUpdateFieldValueRelativeQuarterInput = {
	offset: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'RelativeQuarter';
};

export type ChiliPiperUpdateFieldValueRelativeWeekInput = {
	length: number;
	offset: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'RelativeWeek';
};

export type ChiliPiperUpdateFieldValueRelativeYearInput = {
	length: number;
	offset: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'RelativeYear';
};

export type ChiliPiperUpdateFieldValueStaticDateInput = {
	value: string;
	type: 'StaticDate';
};

export type ChiliPiperUpdateFieldValueStaticValueInput = {
	value: ChiliPiperJsonValue;
	type: 'StaticValue';
};

export type ChiliPiperUpdateRuleDtoInput =
	| ChiliPiperUpdateRuleDtoUpdateAssignmentTableRuleRequestInput
	| ChiliPiperUpdateRuleDtoUpdateOwnershipRuleRequestInput
	| ChiliPiperUpdateRuleDtoUpdateRuleRequestInput;

export type ChiliPiperUpdateRuleDtoUpdateAssignmentTableRuleRequestInput = {
	/** Human-readable name of the rule. */
	name: string;
	assignmentTableId: ChiliPiperAssignmentTableIdInput;
	conditions: ChiliPiperNonOwnershipConditionsRequestInput;
	type: 'UpdateAssignmentTableRuleRequest';
};

export type ChiliPiperUpdateRuleDtoUpdateOwnershipRuleRequestInput = {
	/** Human-readable name of the rule. */
	name: string;
	teamId: ChiliPiperTeamIdInput;
	conditions: ChiliPiperOwnershipConditionsRequestInput;
	type: 'UpdateOwnershipRuleRequest';
};

export type ChiliPiperUpdateRuleDtoUpdateRuleRequestInput = {
	/** Human-readable name of the rule. */
	name: string;
	conditions: ChiliPiperNonOwnershipConditionsRequestInput;
	type: 'UpdateRuleRequest';
};

export type ChiliPiperUserAdjustmentInput = {
	userId: ChiliPiperUserIdInput;
	/** Signed delta applied to the user's current weight or calibration value. */
	adjustment: number;
};

export type ChiliPiperUserCalibrationInput = {
	userId: ChiliPiperUserIdInput;
	/** Manual offset added to this user's computed score to bias their position in the assignment queue (signed). */
	calibration: number;
};

export type ChiliPiperUserIdInput = string;

export type ChiliPiperUserLimitInput = {
	userId: ChiliPiperUserIdInput;
	/** Maximum assignments this user may receive per reset period (non-negative). */
	limit: number;
};

export type ChiliPiperUserOrderingInput = {
	column: ChiliPiperUserOrderingColumnInput;
	direction: ChiliPiperOrderingDirectionInput;
};

export type ChiliPiperUserOrderingColumnInput =
	| ChiliPiperUserOrderingColumnEmailInput
	| ChiliPiperUserOrderingColumnNameInput;

export type ChiliPiperUserOrderingColumnEmailInput = {
	type: 'Email';
};

export type ChiliPiperUserOrderingColumnNameInput = {
	type: 'Name';
};

export type ChiliPiperUserWeightInput = {
	userId: ChiliPiperUserIdInput;
	/** Relative assignment share for the user (0–10000, default 100); higher weight receives proportionally more assignments, 0 disables the user. */
	weight: number;
};

export type ChiliPiperVacationBufferInput = {
	/** Days before a vacation starts to stop assigning to the user. */
	daysBeforeStart: number;
	/** Days before a vacation ends after which the user becomes assignable again. */
	daysBeforeEnd: number;
	/** Whether vacations are recognized at all (calendars are consulted). */
	recognitionEnabled: boolean;
	freshness: ChiliPiperVacationFreshnessInput;
};

/** Whether vacation state is read live (RealTime) or from cache (Cached). */
export type ChiliPiperVacationFreshnessInput = 'Cached' | 'RealTime';

export type ChiliPiperWebExperienceConsentFooterInput = {
	/** Consent text shown under the chat. */
	text: string;
	/** Links shown with the footer text. */
	links?: Array<ChiliPiperWebExperienceConsentLinkInput>;
};

export type ChiliPiperWebExperienceConsentLinkInput = {
	/** Link label. */
	text: string;
	/** Link target, an http(s) URL. */
	url: string;
};

export type ChiliPiperWebExperienceFlowTypeInput =
	| 'Announcement'
	| 'Chat'
	| 'Offer'
	| 'Scheduling';

export type ChiliPiperWebExperienceLauncherPositionInput = 'left' | 'right';

export type ChiliPiperWebExperienceThemeModeInput = 'light' | 'dark';

export type ChiliPiperWebExperienceTimeRangeInput = {
	/** Start time, `HH:mm` (24-hour clock). */
	start: string;
	/** End time, `HH:mm`, later than start; `24:00` is the end of the day. */
	end: string;
};

export type ChiliPiperWebExperienceWidgetStateInput = 'opened' | 'minimized';

export type ChiliPiperWhenMatchBehaviourInput =
	| ChiliPiperWhenMatchBehaviourDoNothingInput
	| ChiliPiperWhenMatchBehaviourUpdateContactOrLeadInput
	| ChiliPiperWhenMatchBehaviourUpdateLeadOnlyInput;

export type ChiliPiperWhenMatchBehaviourDoNothingInput = {
	type: 'DoNothing';
};

export type ChiliPiperWhenMatchBehaviourUpdateContactOrLeadInput = {
	type: 'UpdateContactOrLead';
};

export type ChiliPiperWhenMatchBehaviourUpdateLeadOnlyInput = {
	type: 'UpdateLeadOnly';
};

export type ChiliPiperWidgetTypeInput =
	| 'Chat'
	| 'Scheduling'
	| 'Offer'
	| 'Message';

export type ChiliPiperWithUserInput =
	| ChiliPiperWithUserUserInput
	| ChiliPiperWithUserUserFromDistributionInput;

export type ChiliPiperWithUserUserInput = {
	id: string;
	required?: boolean;
	type: 'User';
};

export type ChiliPiperWithUserUserFromDistributionInput = {
	id: string;
	distributionId: string;
	required?: boolean;
	type: 'UserFromDistribution';
};

export type ChiliPiperWorkIntervalInput = {
	/** Start of the working interval as a local time (HH:mm), in the schedule timezone. */
	start: string;
	/** End of the working interval as a local time (HH:mm); must be after start. 00:00 means midnight at the end of the day. */
	end: string;
};

export type ChiliPiperWorkingHoursInput = {
	/** Working intervals on Monday; empty means unavailable. */
	monday?: Array<ChiliPiperWorkIntervalInput>;
	/** Working intervals on Tuesday; empty means unavailable. */
	tuesday?: Array<ChiliPiperWorkIntervalInput>;
	/** Working intervals on Wednesday; empty means unavailable. */
	wednesday?: Array<ChiliPiperWorkIntervalInput>;
	/** Working intervals on Thursday; empty means unavailable. */
	thursday?: Array<ChiliPiperWorkIntervalInput>;
	/** Working intervals on Friday; empty means unavailable. */
	friday?: Array<ChiliPiperWorkIntervalInput>;
	/** Working intervals on Saturday; empty means unavailable. */
	saturday?: Array<ChiliPiperWorkIntervalInput>;
	/** Working intervals on Sunday; empty means unavailable. */
	sunday?: Array<ChiliPiperWorkIntervalInput>;
};

export type ChiliPiperWorkspaceBrandingPersonalPagesModeInput =
	| 'light'
	| 'dark';

export type ChiliPiperWorkspaceIdInput = string;

export type ChiliPiperWorkspaceResetPeriodicityInput =
	| ChiliPiperWorkspaceResetPeriodicityDailyInput
	| ChiliPiperWorkspaceResetPeriodicityMonthlyInput
	| ChiliPiperWorkspaceResetPeriodicityNeverInput
	| ChiliPiperWorkspaceResetPeriodicityQuarterlyInput
	| ChiliPiperWorkspaceResetPeriodicityWeeklyInput
	| ChiliPiperWorkspaceResetPeriodicityYearlyInput;

/** Counters reset at the start of every day in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityDailyInput = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Daily';
};

/** Counters reset at the start of every month in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityMonthlyInput = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Monthly';
};

/** Counters never reset automatically. */
export type ChiliPiperWorkspaceResetPeriodicityNeverInput = {
	type: 'Never';
};

/** Counters reset every quarter; `firstMonth` (1-3) is the first month of the quarter. */
export type ChiliPiperWorkspaceResetPeriodicityQuarterlyInput = {
	firstMonth: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Quarterly';
};

/** Counters reset every week on `dayOfWeek` (1=Monday .. 7=Sunday) in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityWeeklyInput = {
	dayOfWeek: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Weekly';
};

/** Counters reset once a year in `monthOfYear` (1-12) in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityYearlyInput = {
	monthOfYear: number;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone: string;
	type: 'Yearly';
};

export type ChiliPiperActivityResponse = {
	/** URL of the CRM activity record. */
	url?: string | null;
};

export type ChiliPiperAdditionalAttendee = {
	id?: ChiliPiperAttendeeId | null;
	/** Whether this attendee's attendance is required. */
	required?: boolean | null;
};

export type ChiliPiperAdminSchedulingLinkDetail = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	linkId?: ChiliPiperAdminSchedulingLinkId | null;
	name?: string | null;
	/** URL slug of the link. */
	slug?: string | null;
	/** Meeting types offered on this link. */
	meetingTypeIds?: Array<string> | null;
	/** Public URL a guest uses to book this link with one host. Present only when hostUserId was given on list; null otherwise (use bookingUrlTemplate). */
	bookingUrl?: string | null;
	/** Booking URL with a {userSlug} placeholder. Admin one-on-one links are per host: replace {userSlug} with the slug (from user-read / user-find) of a user in the link's sharedWith scope, or list with hostUserId. */
	bookingUrlTemplate?: string | null;
	hostMeetingLimit?: ChiliPiperHostMeetingLimit | null;
};

export type ChiliPiperAdminSchedulingLinkDetails = {
	/** The admin (one-on-one) scheduling links. */
	links?: Array<ChiliPiperAdminSchedulingLinkDetail> | null;
};

export type ChiliPiperAdminSchedulingLinkId = string;

export type ChiliPiperAlwaysInvitedUser = {
	/** User added to the invite on every meeting booked through this link. */
	userId?: ChiliPiperUserId | null;
	/** If true the user attends as an optional guest; if false they are a required attendee. */
	optional?: boolean | null;
};

export type ChiliPiperAnonymizeProspectsByTimeResponse = {
	/** When Edge forwarded the request; products anonymize asynchronously after it. */
	requestedAt?: string | null;
	/** Window start, inclusive. */
	from?: string | null;
	/** Window end, exclusive. */
	to?: string | null;
};

export type ChiliPiperAnonymizeProspectsResponse = {
	/** When Edge forwarded the request; products anonymize asynchronously after it. */
	requestedAt?: string | null;
	/** Number of distinct emails (ignoring case) sent for anonymization. */
	emailCount?: number | null;
};

export type ChiliPiperAppliedScheduleWithTeamMember =
	| ChiliPiperAppliedScheduleWithTeamMemberNotAllowed
	| ChiliPiperAppliedScheduleWithTeamMemberOtherTeamMembers;

export type ChiliPiperAppliedScheduleWithTeamMemberNotAllowed = {
	type?: string | null;
};

export type ChiliPiperAppliedScheduleWithTeamMemberOtherTeamMembers = {
	members?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperArrayKVColumnKeyAssignmentTableOut =
	Array<ChiliPiperKVColumnKeyAssignmentTableOut>;

export type ChiliPiperArrayKVColumnKeyJson = Array<ChiliPiperKVColumnKeyJson>;

export type ChiliPiperAssetChangeHistoryEntry = {
	/** Stable id of this audit entry. */
	entryId?: number | null;
	/** When the change happened (ISO-8601 instant). */
	entryTime?: string | null;
	/** What changed, e.g. `TeamNameChanged`, `RuleConditionsChanged`, `DistributionWeightChanged`, `DistributionCreated`. */
	eventType?: string | null;
	/** Which asset family the event belongs to: `TeamEvents`, `RuleEvents` or `DistributionEvents`. */
	eventGroup?: string | null;
	/** Who performed the change, as a caller ref: `user/<id>`, `apikey/…`, `job/…` or `guest/…`. */
	actor?: string | null;
	/** Workspace the changed asset belongs to. */
	workspaceId?: string | null;
	/** Team the change concerns (team events). */
	teamId?: string | null;
	/** Rule the change concerns (rule events). */
	ruleId?: string | null;
	/** Distribution the change concerns (distribution events). */
	distributionId?: string | null;
	/** User the change concerns, e.g. the team member added/removed/repositioned. */
	userId?: string | null;
	/** Product the asset belongs to, e.g. `Concierge`, `Distro`, `Handoff`, `ChiliCal`, `Chat`. */
	chiliProduct?: string | null;
	changes?: ChiliPiperMapString | null;
	ruleBefore?: ChiliPiperRuleView | null;
	ruleAfter?: ChiliPiperRuleView | null;
};

export type ChiliPiperAssignTo = {
	target?: ChiliPiperAssignToTarget | null;
};

export type ChiliPiperAssignToTarget =
	| ChiliPiperAssignToTargetAnotherDistributionV2
	| ChiliPiperAssignToTargetAnotherUser
	| ChiliPiperAssignToTargetAssignmentTableColumn
	| ChiliPiperAssignToTargetThisPathRuleUser
	| ChiliPiperAssignToTargetThisPathTeam
	| ChiliPiperAssignToTargetThisPathUser;

export type ChiliPiperAssignToTargetAnotherDistributionV2 = {
	id?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperAssignToTargetAnotherUser = {
	id?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperAssignToTargetAssignmentTableColumn = {
	ruleId?: ChiliPiperRuleId | null;
	/** Key of the assignment-table column whose value is used as the assignee. */
	columnKey?: string | null;
	type?: string | null;
};

export type ChiliPiperAssignToTargetThisPathRuleUser = {
	id?: string | null;
	type?: string | null;
};

export type ChiliPiperAssignToTargetThisPathTeam = {
	id?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperAssignToTargetThisPathUser = {
	id?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluation =
	| ChiliPiperAssigneeEvaluationDistributed
	| ChiliPiperAssigneeEvaluationFixedFromOwnershipRule
	| ChiliPiperAssigneeEvaluationFixedUser
	| ChiliPiperAssigneeEvaluationLive
	| ChiliPiperAssigneeEvaluationOwnerFromOwnershipRuleV2;

export type ChiliPiperAssigneeEvaluationLeaf =
	| ChiliPiperAssigneeEvaluationLeafDistributed
	| ChiliPiperAssigneeEvaluationLeafFixedFromOwnershipRule
	| ChiliPiperAssigneeEvaluationLeafFixedUser
	| ChiliPiperAssigneeEvaluationLeafOwnerFromOwnershipRuleV2;

export type ChiliPiperAssigneeEvaluationLeafDistributed = {
	users?: Array<string> | null;
	distributionId?: string | null;
	assignmentType?: ChiliPiperAssignmentType | null;
	teamRef?: ChiliPiperTeamRef | null;
	vacations?: Array<string> | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationLeafFixedFromOwnershipRule = {
	id?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationLeafFixedUser = {
	id?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationLeafOwnerFromOwnershipRuleV2 = {
	id?: string | null;
	teamRef?: ChiliPiperTeamRef | null;
	ruleId?: string | null;
	scheduleWithTeamMember?: ChiliPiperAppliedScheduleWithTeamMember | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationDistributed = {
	users?: Array<string> | null;
	distributionId?: string | null;
	assignmentType?: ChiliPiperAssignmentType | null;
	teamRef?: ChiliPiperTeamRef | null;
	vacations?: Array<string> | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationFixedFromOwnershipRule = {
	id?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationFixedUser = {
	id?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationLive = {
	evaluation?: ChiliPiperAssigneeEvaluationLeaf | null;
	availability?: ChiliPiperAvailabilitySlotStatus | null;
	type?: string | null;
};

export type ChiliPiperAssigneeEvaluationOwnerFromOwnershipRuleV2 = {
	id?: string | null;
	teamRef?: ChiliPiperTeamRef | null;
	ruleId?: string | null;
	scheduleWithTeamMember?: ChiliPiperAppliedScheduleWithTeamMember | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeSelection =
	| ChiliPiperAssigneeSelectionUnresolvedDistribution
	| ChiliPiperAssigneeSelectionUser
	| ChiliPiperAssigneeSelectionUserFromDistribution;

export type ChiliPiperAssigneeSelectionUnresolvedDistribution = {
	distributionId?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeSelectionUser = {
	id?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneeSelectionUserFromDistribution = {
	id?: string | null;
	distributionId?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssigneesMeetingLimit =
	| ChiliPiperAssigneesMeetingLimitNoMeetingLimit
	| ChiliPiperAssigneesMeetingLimitSetMeetingLimit;

export type ChiliPiperAssigneesMeetingLimitNoMeetingLimit = {
	type?: string | null;
};

export type ChiliPiperAssigneesMeetingLimitSetMeetingLimit = {
	/** Maximum meetings of this meeting type per assignee within each reset period. */
	numberOfMeetings?: number | null;
	reset?: ChiliPiperMeetingLimitReset | null;
	type?: string | null;
};

export type ChiliPiperAssignment =
	| ChiliPiperAssignmentDistributionV3
	| ChiliPiperAssignmentUseAssignmentTable
	| ChiliPiperAssignmentUseRule
	| ChiliPiperAssignmentUser;

export type ChiliPiperAssignmentInfo =
	| ChiliPiperAssignmentInfoDistribution
	| ChiliPiperAssignmentInfoOwner
	| ChiliPiperAssignmentInfoUser;

export type ChiliPiperAssignmentInfoDistribution = {
	distributionId?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperAssignmentInfoOwner = {
	userId?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperAssignmentInfoUser = {
	userId?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperAssignmentTableDefinitionView = {
	id?: string | null;
	name?: ChiliPiperAssignmentTableName | null;
	inputs?: Array<ChiliPiperInputColumnDefinition> | null;
	outputs?: Array<ChiliPiperOutputColumnDefinition> | null;
	allKeys?: ChiliPiperMapColumnKeyOptionColumnName | null;
	metadata?: ChiliPiperSimpleMetadata | null;
};

export type ChiliPiperAssignmentTableId = string;

export type ChiliPiperAssignmentTableName = string;

export type ChiliPiperAssignmentTableOut = {
	tableOutType?: ChiliPiperTableOutType | null;
	value?: ChiliPiperTableOut | null;
	humanReadableName?: string | null;
	context?: ChiliPiperTableOutContext | null;
};

export type ChiliPiperAssignmentTableRow = {
	inputs?: ChiliPiperArrayKVColumnKeyJson | null;
	outputs?: ChiliPiperArrayKVColumnKeyAssignmentTableOut | null;
	name?: string | null;
};

export type ChiliPiperAssignmentTableView = {
	id?: string | null;
	rows?: Array<ChiliPiperAssignmentTableRow> | null;
	metadata?: ChiliPiperSimpleMetadata | null;
};

export type ChiliPiperAssignmentType =
	| ChiliPiperAssignmentTypeFlexible
	| ChiliPiperAssignmentTypeStrict;

export type ChiliPiperAssignmentTypeFlexible = {
	allowPickingAssignee?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssignmentTypeStrict = {
	hideAssignee?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssignmentDistributionV3 = {
	id?: ChiliPiperDistributionId | null;
	/** Whether this assignee's attendance is required (true) or optional (false). */
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssignmentUseAssignmentTable = {
	ruleId?: ChiliPiperRuleId | null;
	/** Key of the assignment-table column whose value is used as the assignee. */
	columnKey?: string | null;
	/** Whether this assignee's attendance is required (true) or optional (false). */
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssignmentUseRule = {
	id?: string | null;
	/** Whether this assignee's attendance is required (true) or optional (false). */
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAssignmentUser = {
	id?: ChiliPiperUserId | null;
	/** Whether this assignee's attendance is required (true) or optional (false). */
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperAttendeeId =
	| ChiliPiperAttendeeIdExternalAttendeeId
	| ChiliPiperAttendeeIdUserAttendeeId;

export type ChiliPiperAttendeeIdExternalAttendeeId = {
	email?: ChiliPiperEmail | null;
	type?: string | null;
};

export type ChiliPiperAttendeeIdUserAttendeeId = {
	userId?: ChiliPiperUserId | null;
	type?: string | null;
};

/** Per-user reason the availability engine could not compute slots for that user (returned in the `failures` map, keyed by userId). Values: - NoTimezone: the user has no timezone configured. Set the user's timezone and retry. - ExternalCalendarIntegrationFailure: the user's external calendar… */
export type ChiliPiperAvailabilityFailure =
	| ChiliPiperAvailabilityFailureExternalCalendarIntegrationFailure
	| ChiliPiperAvailabilityFailureNoTimezone
	| ChiliPiperAvailabilityFailureOther;

export type ChiliPiperAvailabilityFailureExternalCalendarIntegrationFailure = {
	type?: string | null;
};

export type ChiliPiperAvailabilityFailureNoTimezone = {
	type?: string | null;
};

export type ChiliPiperAvailabilityFailureOther = {
	type?: string | null;
};

export type ChiliPiperAvailabilitySlotStatus =
	| ChiliPiperAvailabilitySlotStatusAvailable
	| ChiliPiperAvailabilitySlotStatusBusy;

export type ChiliPiperAvailabilitySlotStatusAvailable = {
	assignees?: ChiliPiperMapRefinedStringRefinementV1 | null;
	type?: string | null;
};

export type ChiliPiperAvailabilitySlotStatusBusy = {
	assigneesUnavailable?: Array<string> | null;
	requiredAttendeesUnavailable?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperAvailabilityToggleStatus = string;

export type ChiliPiperBookerInvitation =
	| ChiliPiperBookerInvitationDoNotInvite
	| ChiliPiperBookerInvitationInvite;

export type ChiliPiperBookerInvitationDoNotInvite = {
	type?: string | null;
};

export type ChiliPiperBookerInvitationInvite = {
	autoDeclineOnBookersBehalf?: boolean | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperBookerInviteSettings = {
	/** Whether to auto-decline the calendar event on the booker's behalf. */
	autoDeclineOnBookersBehalf?: boolean | null;
	/** Whether the booker's attendance is required. */
	required?: boolean | null;
};

export type ChiliPiperCalendarBranch = {
	assignment?: ChiliPiperConciergeRouteAssignment | null;
	/** First meeting type the visitor can book. */
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	/** Further meeting types offered after the first, in order. */
	additionalMeetingTypeIds?: Array<string> | null;
	timeout?: ChiliPiperRouteTimeout | null;
	/** Ordered post-booking CRM action chain; at most one per type. */
	crmActions?: Array<ChiliPiperConciergeCrmAction> | null;
	redirectAfterBooking?: ChiliPiperRedirectAfterBooking | null;
};

export type ChiliPiperCallMissed =
	| ChiliPiperCallMissedRedirect
	| ChiliPiperCallMissedShowCalendar;

export type ChiliPiperCallMissedActions =
	| ChiliPiperCallMissedActionsActions
	| ChiliPiperCallMissedActionsScheduling;

export type ChiliPiperCallMissedActionsActions = {
	redirect?: ChiliPiperRedirect | null;
	actions?: Array<ChiliPiperExecutableAction> | null;
	type?: string | null;
};

export type ChiliPiperCallMissedActionsScheduling = {
	scheduling?: ChiliPiperSchedulingSettings | null;
	type?: string | null;
};

export type ChiliPiperCallMissedRedirect = {
	redirect?: ChiliPiperRedirectAfterBooking | null;
	/** Ordered CRM action chain run when the call is missed; at most one per type (no create-event/engagement). */
	crmActions?: Array<ChiliPiperConciergeCrmAction> | null;
	type?: string | null;
};

export type ChiliPiperCallMissedShowCalendar = {
	calendar?: ChiliPiperCalendarBranch | null;
	type?: string | null;
};

export type ChiliPiperCallRedirect =
	| ChiliPiperCallRedirectOnHangUp
	| ChiliPiperCallRedirectOnPickUp;

export type ChiliPiperCallRedirectOnHangUp = {
	/** URL the visitor is sent to. */
	url?: string | null;
	/** Append the form values to the URL as query parameters (default false). */
	forwardFormDataAsQueryParams?: boolean | null;
	/** Seconds the page shows before the redirect; 0 redirects at once. */
	delaySeconds?: number | null;
	type?: string | null;
};

export type ChiliPiperCallRedirectOnPickUp = {
	/** URL the visitor is sent to. */
	url?: string | null;
	/** Append the form values to the URL as query parameters (default false). */
	forwardFormDataAsQueryParams?: boolean | null;
	/** Seconds the page shows before the redirect; 0 redirects at once. */
	delaySeconds?: number | null;
	type?: string | null;
};

export type ChiliPiperCallRepSettings = {
	meetingTypeIds?: Array<ChiliPiperMeetingTypeId> | null;
	routeCallTo?: ChiliPiperAssignment | null;
	pickUpTime?: string | null;
	maximumCallAttempts?: number | null;
	callSuccess?: ChiliPiperCallSucceededActions | null;
	callMissed?: ChiliPiperCallMissedActions | null;
};

export type ChiliPiperCallSucceededActions = {
	redirect?: ChiliPiperCallSucceededRedirect | null;
	/** CRM/notification actions executed after the call connects. */
	actions?: Array<ChiliPiperExecutableAction> | null;
};

export type ChiliPiperCallSucceededRedirect =
	| ChiliPiperCallSucceededRedirectNoRedirect
	| ChiliPiperCallSucceededRedirectOnHangUp
	| ChiliPiperCallSucceededRedirectOnPickUp;

export type ChiliPiperCallSucceededRedirectNoRedirect = {
	type?: string | null;
};

export type ChiliPiperCallSucceededRedirectOnHangUp = {
	redirect?: ChiliPiperRedirect | null;
	type?: string | null;
};

export type ChiliPiperCallSucceededRedirectOnPickUp = {
	redirect?: ChiliPiperRedirect | null;
	type?: string | null;
};

export type ChiliPiperCallSuccess = {
	redirect?: ChiliPiperCallRedirect | null;
	/** Ordered CRM action chain run after a connected call; at most one per type. */
	crmActions?: Array<ChiliPiperConciergeCrmAction> | null;
};

export type ChiliPiperCaller = ChiliPiperCallerApiKey | ChiliPiperCallerUser;

/** stringified caller reference in format $type/$id */
export type ChiliPiperCallerRef = string;

export type ChiliPiperCallerApiKey = {
	/** Name of the API key that authenticated the call. An API key is not a user. */
	keyName?: string | null;
	type?: string | null;
};

export type ChiliPiperCallerUser = {
	/** The caller's user id. Pass it wherever a tool asks for your own userId. */
	userId?: ChiliPiperUserId | null;
	email?: ChiliPiperEmail | null;
	name?: string | null;
	/** The caller's personal workspace (personal meeting types live there), when they have one. */
	personalWorkspaceId?: string | null;
	type?: string | null;
};

export type ChiliPiperCampaignId = string;

export type ChiliPiperCatchAllRoute = {
	yes?: ChiliPiperYesActions | null;
};

export type ChiliPiperChatAiAnswerLength = string;

export type ChiliPiperChatAiAvatar = {
	/** Avatar id; put it in chat-ai-personality-update's avatarConfig.avatarId. */
	id?: string | null;
	name?: string | null;
	description?: string | null;
	/** Preview image. */
	imageUrl?: string | null;
	/** Preview portrait image. */
	portraitImageUrl?: string | null;
	/** Preview video. Expires after about an hour: preview only, do not store. */
	videoUrl?: string | null;
	/** Preview idle loop; absent for a new custom avatar until it is ready. Expires after about an hour. */
	idleVideoUrl?: string | null;
	/** True: the workspace's own avatar. False: a stock avatar. */
	isCustom?: boolean | null;
};

export type ChiliPiperChatAiAvatarConfig = {
	/** Avatar id from chat-ai-avatar-list; absent means the global default avatar. */
	avatarId?: string | null;
	/** Voice id from chat-ai-voice-list; absent means the global default voice. */
	voiceId?: string | null;
};

export type ChiliPiperChatAiAvatarMode = string;

export type ChiliPiperChatAiAvatarRequest = {
	/** Request id; read its status with chat-ai-avatar-request-get. */
	id?: string | null;
	/** Name of the new avatar. */
	name?: string | null;
	status?: ChiliPiperChatAiAvatarRequestStatus | null;
	/** Id of the new avatar; set once the status is Created. */
	avatarId?: string | null;
	/** Why the request failed; set only when the status is Failed. */
	failureCode?: string | null;
	createdAt?: string | null;
};

export type ChiliPiperChatAiAvatarRequestStatus = string;

export type ChiliPiperChatAiGuidance = {
	/** Guidance id; put it in an AI node's questionAnswering.overrideGuidance. */
	id?: string | null;
	/** Current version; changes on every update. */
	version?: number | null;
	title?: string | null;
	/** The instruction Chat AI follows. */
	instruction?: string | null;
	/** True: applies to every conversation. False: applies only where an AI node links it. */
	isGeneric?: boolean | null;
	/** Emoji shown next to the guidance in the app. */
	emoji?: string | null;
	createdAt?: string | null;
	/** User who created the guidance; absent when created by a system process. */
	createdBy?: string | null;
	updatedAt?: string | null;
	/** User who last updated the guidance; absent when updated by a system process. */
	updatedBy?: string | null;
};

export type ChiliPiperChatAiIntent = {
	/** Intent id; put it in an AI node's intentsWithTools[].intentId. */
	id?: string | null;
	/** Current version; changes on every update. */
	version?: number | null;
	kind?: ChiliPiperChatAiIntentKind | null;
	/** Short name; present for Custom intents. */
	title?: string | null;
	/** When Chat AI should trigger the intent, in plain language; present for Custom intents. */
	description?: string | null;
	/** Color shown for the intent in the app, e.g. #FF8800. */
	color?: string | null;
	/** Data fields Chat AI fills from the conversation when the intent triggers. */
	dataFields?: Array<ChiliPiperChatAiIntentDataField> | null;
	createdAt?: string | null;
	/** User who created the intent; absent when created by a system process. */
	createdBy?: string | null;
	updatedAt?: string | null;
	/** User who last updated the intent; absent when updated by a system process. */
	updatedBy?: string | null;
};

export type ChiliPiperChatAiIntentDataField = {
	dataField?: ChiliPiperDataFieldRef | null;
	/** Tells Chat AI what to fill in, e.g. "the competitor the visitor uses today". */
	instruction?: string | null;
};

export type ChiliPiperChatAiIntentKind = string;

export type ChiliPiperChatAiLogoType = string;

export type ChiliPiperChatAiPersonality = {
	/** Name the bot introduces itself with. */
	botName?: string | null;
	toneOfVoice?: ChiliPiperChatAiToneOfVoice | null;
	answerLength?: ChiliPiperChatAiAnswerLength | null;
	avatarMode?: ChiliPiperChatAiAvatarMode | null;
	logoType?: ChiliPiperChatAiLogoType | null;
	/** URL of the uploaded custom logo; shown only when logoType is CustomLogo. */
	logoUrl?: string | null;
	avatarConfig?: ChiliPiperChatAiAvatarConfig | null;
};

export type ChiliPiperChatAiToneOfVoice = string;

export type ChiliPiperChatAiVoice = {
	/** Voice id; put it in chat-ai-personality-update's avatarConfig.voiceId. */
	id?: string | null;
	name?: string | null;
	description?: string | null;
	provider?: string | null;
	country?: string | null;
	gender?: string | null;
	/** Short audio sample of the voice. */
	sampleUrl?: string | null;
	/** True: the workspace's own voice. False: a stock voice. */
	isCustom?: boolean | null;
};

export type ChiliPiperChatAssignment = {
	/** Assignee (rep) user id. */
	assigneeId?: ChiliPiperUserId | null;
	/** Assignment method that selected this assignee, e.g. FlexibleRoundRobin. */
	method?: string | null;
	/** Whether this assignee took the Conversation (live chat) or the Meeting. */
	assignmentType?: string | null;
};

export type ChiliPiperChatConversationLog = {
	/** Anonymous visitor id for the chat session. */
	guestId?: ChiliPiperGuestId | null;
	/** Numeric chat session identifier. */
	sessionId?: number | null;
	/** Chat playbook that handled the session. */
	playbookId?: string | null;
	/** Guest email, once captured during the conversation. */
	guestEmail?: string | null;
	/** When the conversation began. */
	startedAt?: string | null;
	/** When the conversation ended, if it has. */
	endedAt?: string | null;
	/** Whether the conversation has ended. */
	ended?: boolean | null;
	/** Page URL the visitor was on when chat engaged. */
	targetedUrl?: string | null;
	/** Page URL where the visitor responded, if different. */
	respondedUrl?: string | null;
	routingOutcome?: ChiliPiperChatRoutingOutcome | null;
	/** Id of the rule that produced the routing outcome. */
	ruleId?: string | null;
	/** Name of the rule that produced the routing outcome. */
	ruleName?: string | null;
	/** All rules evaluated during the session, in order. */
	evaluatedRules?: Array<ChiliPiperChatRuleEvaluation> | null;
	/** Primary rep assigned to the conversation, if routed. */
	conversationAssigneeId?: string | null;
	/** Full assignee roster for the session — every conversation and meeting assignee (all candidates in double round robin), not just the primary. */
	assignments?: Array<ChiliPiperChatAssignment> | null;
	/** When the visitor was routed to a rep. */
	routedAt?: string | null;
	/** Whether a rep joined the conversation. */
	repJoined?: boolean | null;
	/** Whether the AI chat assistant handled the session. */
	chatAiStarted?: boolean | null;
	/** Whether a meeting was booked during the session. */
	meetingBooked?: boolean | null;
	/** Meetings booked during the session. */
	meetings?: Array<ChiliPiperChatConversationMeeting> | null;
	/** Conversation messages in chronological order. */
	messages?: Array<ChiliPiperChatConversationMessage> | null;
};

export type ChiliPiperChatConversationMeeting = {
	/** Rep the meeting was booked with. */
	assigneeId?: ChiliPiperUserId | null;
	/** How the meeting was booked (e.g. chat, form). */
	origin?: string | null;
	/** When the meeting is scheduled to start. */
	scheduledAt?: string | null;
};

export type ChiliPiperChatConversationMessage = {
	role?: ChiliPiperChatMessageRole | null;
	/** Message body text. */
	content?: string | null;
	/** When the message was sent. */
	timestamp?: string | null;
};

export type ChiliPiperChatMessageRole = string;

export type ChiliPiperChatRoutingOutcome = string;

export type ChiliPiperChatRuleEvaluation = {
	/** Stable id of the evaluated rule (survives renames). */
	ruleId?: ChiliPiperRuleId | null;
	/** Rule display name at evaluation time. */
	ruleName?: string | null;
	/** Kind of routing rule evaluated. */
	ruleType?: string | null;
	/** Whether the session satisfied this rule. */
	matched?: boolean | null;
	/** When the rule was evaluated. */
	evaluatedAt?: string | null;
};

export type ChiliPiperChatTranscriptCursor = {
	/** Boundary timestamp: the oldest message time of the page this cursor came from. */
	before?: string | null;
	/** Message-archive ids already returned at `before`; echoed back as `beforeSeenId` to skip the overlap. */
	seenIds?: Array<string> | null;
};

export type ChiliPiperChatTranscriptMessage = {
	sender?: ChiliPiperChatTranscriptSender | null;
	/** Message body text; a reply-button selection reads as "<label> [Shortcut]". */
	text?: string | null;
	/** When the message was sent. */
	timestamp?: string | null;
};

export type ChiliPiperChatTranscriptPage = {
	/** Messages in this page, oldest-first (chronological). Pages walk from newest to oldest via nextCursor. */
	messages?: Array<ChiliPiperChatTranscriptMessage> | null;
	nextCursor?: ChiliPiperChatTranscriptCursor | null;
};

export type ChiliPiperChatTranscriptSender = string;

export type ChiliPiperChiliProduct = string;

export type ChiliPiperColumnKey = string;

export type ChiliPiperColumnName = string;

export type ChiliPiperColumnTypeHint =
	| ChiliPiperColumnTypeHintArrayColumnType
	| ChiliPiperColumnTypeHintBooleanColumnType
	| ChiliPiperColumnTypeHintNumberColumnType
	| ChiliPiperColumnTypeHintStringColumnType;

export type ChiliPiperColumnTypeHintArrayColumnType = {
	ofType?: ChiliPiperPrimitiveColumnTypeHint | null;
	type?: string | null;
};

export type ChiliPiperColumnTypeHintBooleanColumnType = {
	type?: string | null;
};

export type ChiliPiperColumnTypeHintNumberColumnType = {
	type?: string | null;
};

export type ChiliPiperColumnTypeHintStringColumnType = {
	type?: string | null;
};

export type ChiliPiperCompanyLogo = {
	/** URL of the workspace's own logo; absent when the workspace has none. */
	logoUrl?: string | null;
	/** URL of the logo the chat header shows: the workspace's logo, else the organization's logo; absent when there is none. */
	appliedLogoUrl?: string | null;
	/** True when the workspace has a logo but the header shows another one, because the organization locks workspace branding. Change the organization branding in the Chili Piper app to show it. */
	overriddenByOrganization?: boolean | null;
};

export type ChiliPiperConciergeCallFlow = {
	flowId?: ChiliPiperFlowId | null;
	/** Concierge routing that triggered the call flow. */
	routingId?: ChiliPiperConciergeRoutingId | null;
	/** Concierge router that handled the routing, if known. */
	routerId?: string | null;
	/** Name of the concierge router at the time of the call. */
	routerName?: string | null;
	/** Total connected talk time across all legs. */
	totalCallDuration?: string | null;
	/** When the call flow started. */
	createdAt?: string | null;
	/** When the call flow was last updated. */
	updatedAt?: string | null;
	/** The individual rep call legs the routing fanned out to. */
	calls?: Array<ChiliPiperConciergeCallLeg> | null;
};

export type ChiliPiperConciergeCallLeg = {
	/** Rep the leg attempted to reach. */
	userId?: ChiliPiperUserId | null;
	status?: ChiliPiperConciergeCallStatus | null;
	/** Twilio call SID for the leg, once dialing starts. */
	twilioCallSid?: string | null;
	/** When the leg was created. */
	createdAt?: string | null;
	/** When the leg's status last changed. */
	updatedAt?: string | null;
};

export type ChiliPiperConciergeCallStatus = string;

export type ChiliPiperConciergeCrmAction =
	| ChiliPiperConciergeCrmActionAddToCampaign
	| ChiliPiperConciergeCrmActionConvertLead
	| ChiliPiperConciergeCrmActionHubspotCreateEngagement
	| ChiliPiperConciergeCrmActionHubspotUpdateFields
	| ChiliPiperConciergeCrmActionHubspotUpdateOwnership
	| ChiliPiperConciergeCrmActionHubspotUpsertRecord
	| ChiliPiperConciergeCrmActionSalesforceCreateEvent
	| ChiliPiperConciergeCrmActionSalesforceUpdateFields
	| ChiliPiperConciergeCrmActionSalesforceUpdateOwnership
	| ChiliPiperConciergeCrmActionSalesforceUpsertRecord;

export type ChiliPiperConciergeCrmActionAddToCampaign = {
	campaignId?: ChiliPiperCampaignId | null;
	memberStatus?: string | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionConvertLead = {
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionHubspotCreateEngagement = {
	relatedTo?: ChiliPiperEngagementRelatedTo | null;
	owner?: ChiliPiperEngagementOwner | null;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehavior | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionHubspotUpdateFields = {
	contact?: Array<ChiliPiperHubspotUpdateContactField> | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionHubspotUpdateOwnership = {
	contact?: Array<ChiliPiperHubspotContactOwnershipRow> | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionHubspotUpsertRecord = {
	settings?: ChiliPiperHubspotUpsertRecordSettings | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionSalesforceCreateEvent = {
	relatedTo?: ChiliPiperEventRelatedTo | null;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehavior | null;
	guestsBehavior?: ChiliPiperGuestsBehavior | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionSalesforceUpdateFields = {
	contact?: Array<ChiliPiperCrmUpdateContactField> | null;
	lead?: Array<ChiliPiperCrmUpdateLeadField> | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionSalesforceUpdateOwnership = {
	contact?: Array<ChiliPiperSalesforceContactOwnershipRow> | null;
	lead?: Array<ChiliPiperSalesforceLeadOwnershipRow> | null;
	type?: string | null;
};

export type ChiliPiperConciergeCrmActionSalesforceUpsertRecord = {
	settings?: ChiliPiperLeadOrContactSettings | null;
	type?: string | null;
};

export type ChiliPiperConciergeEnrichmentMapping = {
	dataField?: ChiliPiperDataFieldRef | null;
	/** Enrichment waterfall supplying the value (opaque id, not validated). */
	waterfallId?: string | null;
};

export type ChiliPiperConciergeFormField = {
	reference?: ChiliPiperDataFieldReference | null;
	/** Display label shown to the guest. */
	label?: string | null;
	requirement?: ChiliPiperFieldRequirement | null;
	fieldType?: ChiliPiperFieldDataType | null;
	/** Optional helper text shown under the field. */
	description?: string | null;
	/** Optional hint text shown inside the empty input. */
	placeholder?: string | null;
	/** Display order in the form (0-based position). */
	order?: number | null;
};

export type ChiliPiperConciergeFormMappingEntry = {
	/** Form field name as submitted by the guest. */
	name?: string | null;
	/** CRM data-field the answer maps to. */
	dataFieldRef?: ChiliPiperDataFieldRef | null;
	/** Display label override for the field. */
	label?: string | null;
	waterfallId?: string | null;
};

export type ChiliPiperConciergeFormMappingProcessed =
	| ChiliPiperConciergeFormMappingProcessedConciergeFormMappingProcessedV1
	| ChiliPiperConciergeFormMappingProcessedProcessedTriggers;

export type ChiliPiperConciergeFormMappingProcessedConciergeFormMappingProcessedV1 =
	{
		fields?: Array<ChiliPiperConciergeFormMappingEntry> | null;
		emailField?: ChiliPiperConciergeFormMappingEntry | null;
		phoneField?: ChiliPiperConciergeFormMappingEntry | null;
		type?: string | null;
	};

export type ChiliPiperConciergeFormMappingProcessedProcessedTriggers = {
	get?: Array<ChiliPiperProcessedRouterTrigger> | null;
	type?: string | null;
};

export type ChiliPiperConciergeNotificationChannel =
	| ChiliPiperConciergeNotificationChannelSendEmail
	| ChiliPiperConciergeNotificationChannelSendSlack;

export type ChiliPiperConciergeNotificationChannelSendEmail = {
	cc?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperConciergeNotificationChannelSendSlack = {
	channel?: string | null;
	type?: string | null;
};

export type ChiliPiperConciergeRouteAssignment =
	| ChiliPiperConciergeRouteAssignmentDistribution
	| ChiliPiperConciergeRouteAssignmentOwner
	| ChiliPiperConciergeRouteAssignmentUseAssignmentTable
	| ChiliPiperConciergeRouteAssignmentUser;

export type ChiliPiperConciergeRouteAssignmentDistribution = {
	distributionId?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperConciergeRouteAssignmentOwner = {
	type?: string | null;
};

export type ChiliPiperConciergeRouteAssignmentUseAssignmentTable = {
	ruleId?: ChiliPiperRuleId | null;
	/** Key of the assignment-table column whose value is used as the assignee. */
	columnKey?: string | null;
	type?: string | null;
};

export type ChiliPiperConciergeRouteAssignmentUser = {
	userId?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperConciergeRouter = {
	id?: ChiliPiperConciergeRouterId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Customer-facing router name; may be absent for legacy routers. */
	name?: string | null;
	/** URL slug derived from the name on publish; used in the routing link path. */
	slug?: string | null;
	/** Per-row summary of the routing matrix (rule to outcome), including outcomes Edge cannot itself represent. */
	routing?: ChiliPiperRouterRoutingSummary | null;
	form?: ChiliPiperRouterForm | null;
	inAppButton?: ChiliPiperRouterInAppButton | null;
	routerLink?: ChiliPiperRouterLink | null;
	/** Cover image, heading and language for the routing page. */
	branding?: ChiliPiperRouterBranding | null;
	/** Per-language string overrides for the routing page. */
	localizations?: ChiliPiperMapLocaleMapStringString | null;
	/** The Chili-webform guest fields with render metadata (type, options, order); empty for a third-party webform. */
	formFields?: Array<ChiliPiperConciergeFormField> | null;
	thirdPartyForm?: ChiliPiperRouterThirdPartyForm | null;
	/** Ordered pre-routing steps (enrichment, spam-check) run before the routes. */
	routingSteps?: Array<ChiliPiperConciergeRoutingStep> | null;
};

export type ChiliPiperConciergeRouterId = string;

export type ChiliPiperConciergeRouterSettings = {
	headerImage?: string | null;
	/** Heading text shown on the routing page. */
	headingText?: string | null;
	/** Default language of the routing page. */
	language?: string | null;
	/** Per-language string overrides for the routing page. */
	localizations?: ChiliPiperMapLocaleMapStringString | null;
};

export type ChiliPiperConciergeRoutersListResponse = {
	/** The tenant's concierge routers, each with its expanded config and CRM data-field mappings. */
	routers?: Array<ChiliPiperExpandedRouterWithDataFields> | null;
};

export type ChiliPiperConciergeRoutingId = string;

export type ChiliPiperConciergeRoutingStep =
	| ChiliPiperConciergeRoutingStepEnrichment
	| ChiliPiperConciergeRoutingStepSpamCheck
	| ChiliPiperConciergeRoutingStepUnrepresentable;

export type ChiliPiperConciergeRoutingStepEnrichment = {
	/** Ordered enrichment waterfall mappings to run before routing; must be non-empty to author an Enrichment step. */
	waterfalls?: Array<ChiliPiperConciergeEnrichmentMapping> | null;
	/** Optional whole-second cap on the enrichment waterfall call; absent means no timeout. */
	timeoutSeconds?: number | null;
	type?: string | null;
};

export type ChiliPiperConciergeRoutingStepSpamCheck = {
	/** When true, writes the computed spam score to the default spam data-field. */
	writeSpamScoreToDataField?: boolean | null;
	onSpam?: ChiliPiperRouteOutcome | null;
	type?: string | null;
};

export type ChiliPiperConciergeRoutingStepUnrepresentable = {
	/** Short name identifying the unrepresentable backend step type. */
	kind?: string | null;
	type?: string | null;
};

export type ChiliPiperConciergeScheduleResponse = {
	/** Identifier of the newly booked meeting. */
	meetingId?: ChiliPiperMeetingId | null;
};

export type ChiliPiperConciergeSchedulingData = {
	/** The meeting type that will be booked. */
	meetingTypeRef?: ChiliPiperMeetingTypeRef | null;
	/** Length of the meeting to be booked. */
	duration?: string | null;
	/** Meeting locations to choose from when scheduling. */
	locations?: ChiliPiperMeetingLocations | null;
	/** Bookable start times computed from assignee availability. */
	startTimes?: Array<ChiliPiperMeetingStartTime> | null;
	/** Per-user reasons availability could not be computed, keyed by userId. */
	failures?: ChiliPiperMapRefinedStringRefinementV | null;
	/** Meeting types the route offers, in order. Route again with one of them as options.meetingTypeId to get its start times. */
	meetingTypeIds?: Array<string> | null;
};

export type ChiliPiperConciergeTimeoutAction =
	| ChiliPiperConciergeTimeoutActionAddToCampaign
	| ChiliPiperConciergeTimeoutActionHubspotUpdateFields
	| ChiliPiperConciergeTimeoutActionHubspotUpdateOwnership
	| ChiliPiperConciergeTimeoutActionHubspotUpsertRecord
	| ChiliPiperConciergeTimeoutActionNotify
	| ChiliPiperConciergeTimeoutActionSalesforceUpdateFields
	| ChiliPiperConciergeTimeoutActionSalesforceUpdateOwnership
	| ChiliPiperConciergeTimeoutActionSalesforceUpsertRecord;

export type ChiliPiperConciergeTimeoutActionAddToCampaign = {
	campaignId?: ChiliPiperCampaignId | null;
	memberStatus?: string | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionHubspotUpdateFields = {
	contact?: Array<ChiliPiperHubspotUpdateContactField> | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionHubspotUpdateOwnership = {
	contact?: Array<ChiliPiperHubspotContactOwnershipRow> | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionHubspotUpsertRecord = {
	settings?: ChiliPiperHubspotUpsertRecordSettings | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionNotify = {
	slackChannel?: string | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionSalesforceUpdateFields = {
	contact?: Array<ChiliPiperCrmUpdateContactField> | null;
	lead?: Array<ChiliPiperCrmUpdateLeadField> | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionSalesforceUpdateOwnership = {
	contact?: Array<ChiliPiperSalesforceContactOwnershipRow> | null;
	lead?: Array<ChiliPiperSalesforceLeadOwnershipRow> | null;
	type?: string | null;
};

export type ChiliPiperConciergeTimeoutActionSalesforceUpsertRecord = {
	settings?: ChiliPiperLeadOrContactSettings | null;
	type?: string | null;
};

export type ChiliPiperConditionGroupId = string;

export type ChiliPiperConditionId = string;

export type ChiliPiperConfigurationDTO = {
	distributionId?: ChiliPiperDistributionId | null;
	/** Workspace the distribution belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	assignmentTypeConfig?: ChiliPiperDistributionAssignmentTypeConfig | null;
	/** Team whose members participate in this distribution. */
	teamRef?: ChiliPiperTeamRef | null;
	/** Per-user relative assignment weights. */
	weights?: Array<ChiliPiperUserWeight> | null;
	/** Human-readable distribution name; absent for unnamed distributions. */
	name?: string | null;
	/** Per-user manual score offsets applied on top of computed levels. */
	manualCalibration?: Array<ChiliPiperUserCalibration> | null;
	/** Per-user assignment cap; absent means uncapped. */
	capping?: ChiliPiperDistributedAssignmentLimit | null;
	/** Creation/update audit metadata. */
	metadata?: ChiliPiperSimpleMetadata | null;
};

export type ChiliPiperConnectionStatusUpdate = string;

export type ChiliPiperContactId = {
	value?: string | null;
};

export type ChiliPiperCreateDistributionResponse = {
	/** Id of the newly created distribution. */
	distributionId?: ChiliPiperDistributionId | null;
};

export type ChiliPiperCreatorInfo = {
	createdAt?: string | null;
	createdBy?: ChiliPiperCallerRef | null;
};

export type ChiliPiperCrmAction =
	| ChiliPiperCrmActionAddToCampaign
	| ChiliPiperCrmActionConvertLead
	| ChiliPiperCrmActionHubspotCreateEngagement
	| ChiliPiperCrmActionHubspotUpdateFields
	| ChiliPiperCrmActionHubspotUpdateOwnership
	| ChiliPiperCrmActionHubspotUpsertRecord
	| ChiliPiperCrmActionNotify
	| ChiliPiperCrmActionOther
	| ChiliPiperCrmActionSalesforceCreateEvent
	| ChiliPiperCrmActionSalesforceUpdateFields
	| ChiliPiperCrmActionSalesforceUpdateOwnership
	| ChiliPiperCrmActionSalesforceUpsertRecord;

export type ChiliPiperCrmActionAddToCampaign = {
	campaignId?: ChiliPiperCampaignId | null;
	memberStatus?: string | null;
	type?: string | null;
};

export type ChiliPiperCrmActionConvertLead = {
	type?: string | null;
};

export type ChiliPiperCrmActionHubspotCreateEngagement = {
	relatedTo?: ChiliPiperEngagementRelatedTo | null;
	owner?: ChiliPiperEngagementOwner | null;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehavior | null;
	type?: string | null;
};

export type ChiliPiperCrmActionHubspotUpdateFields = {
	contact?: Array<ChiliPiperHubspotUpdateContactField> | null;
	type?: string | null;
};

export type ChiliPiperCrmActionHubspotUpdateOwnership = {
	contact?: Array<ChiliPiperHubspotContactOwnershipRow> | null;
	type?: string | null;
};

export type ChiliPiperCrmActionHubspotUpsertRecord = {
	settings?: ChiliPiperHubspotUpsertRecordSettings | null;
	type?: string | null;
};

export type ChiliPiperCrmActionNotify = {
	slackChannel?: string | null;
	type?: string | null;
};

export type ChiliPiperCrmActionOther = {
	kind?: string | null;
	type?: string | null;
};

export type ChiliPiperCrmActionSalesforceCreateEvent = {
	relatedTo?: ChiliPiperEventRelatedTo | null;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehavior | null;
	guestsBehavior?: ChiliPiperGuestsBehavior | null;
	type?: string | null;
};

export type ChiliPiperCrmActionSalesforceUpdateFields = {
	contact?: Array<ChiliPiperCrmUpdateContactField> | null;
	lead?: Array<ChiliPiperCrmUpdateLeadField> | null;
	type?: string | null;
};

export type ChiliPiperCrmActionSalesforceUpdateOwnership = {
	contact?: Array<ChiliPiperSalesforceContactOwnershipRow> | null;
	lead?: Array<ChiliPiperSalesforceLeadOwnershipRow> | null;
	type?: string | null;
};

export type ChiliPiperCrmActionSalesforceUpsertRecord = {
	settings?: ChiliPiperLeadOrContactSettings | null;
	type?: string | null;
};

export type ChiliPiperCrmUpdateContactField = {
	object?: ChiliPiperCrmUpdateContactFieldTarget | null;
	/** Salesforce field to write. */
	field?: string | null;
	value?: ChiliPiperUpdateFieldValue | null;
};

export type ChiliPiperCrmUpdateContactFieldTarget = string;

export type ChiliPiperCrmUpdateContactOwnership = {
	object?: ChiliPiperCrmUpdateContactOwnershipTarget | null;
	/** Salesforce field that stores the owner. */
	field?: string | null;
	assignTo?: ChiliPiperAssignTo | null;
};

export type ChiliPiperCrmUpdateContactOwnershipTarget = string;

export type ChiliPiperCrmUpdateLeadField = {
	/** Salesforce lead field to write. */
	field?: string | null;
	value?: ChiliPiperUpdateFieldValue | null;
};

export type ChiliPiperCrmUpdateLeadOwnership = {
	/** Salesforce lead field that stores the owner. */
	field?: string | null;
	assignTo?: ChiliPiperAssignTo | null;
};

export type ChiliPiperCrmUpsertRecord = {
	settings?: ChiliPiperLeadOrContactSettings | null;
};

export type ChiliPiperCrudMeta = {
	/** User who created the router. */
	createdBy?: ChiliPiperUserId | null;
	/** User who last updated the router. */
	updatedBy?: ChiliPiperUserId | null;
	/** When the router was created. */
	createdOn?: string | null;
	/** When the router was last updated. */
	updatedOn?: string | null;
};

/** custom matched object ref - format: $id__$tpe available types:… */
export type ChiliPiperCustomMatchedObjectRef = string;

export type ChiliPiperDataField = string;

export type ChiliPiperDataFieldDataType =
	| ChiliPiperDataFieldDataTypeCheckbox
	| ChiliPiperDataFieldDataTypeDate
	| ChiliPiperDataFieldDataTypeDateTime
	| ChiliPiperDataFieldDataTypeEmail
	| ChiliPiperDataFieldDataTypeLongText
	| ChiliPiperDataFieldDataTypeNumber
	| ChiliPiperDataFieldDataTypePhone
	| ChiliPiperDataFieldDataTypePicklist
	| ChiliPiperDataFieldDataTypeRadioButton
	| ChiliPiperDataFieldDataTypeShortText
	| ChiliPiperDataFieldDataTypeTrueFalse;

export type ChiliPiperDataFieldDataTypeCheckbox = {
	values?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeDate = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeDateTime = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeEmail = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeLongText = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeNumber = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypePhone = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypePicklist = {
	values?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeRadioButton = {
	values?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeShortText = {
	type?: string | null;
};

export type ChiliPiperDataFieldDataTypeTrueFalse = {
	type?: string | null;
};

export type ChiliPiperDataFieldDetails = {
	reference?: ChiliPiperDataFieldReference | null;
	objectType?: ChiliPiperDataFieldObjectType | null;
	/** Human-readable name of the data field. */
	label?: string | null;
	dataType?: ChiliPiperDataFieldDataType | null;
	/** Per-CRM mappings of the data field to a concrete CRM object/field. */
	mappings?: Array<ChiliPiperDataFieldMapping> | null;
	/** URL-parameter aliases that map into this field: booking/concierge links carrying ?<alias>=<value> pre-fill the field. Lowercase slugs matching [-0-9a-z_]+. Empty if none. */
	smartParameters?: Array<string> | null;
};

export type ChiliPiperDataFieldMapping =
	| ChiliPiperDataFieldMappingHubspot
	| ChiliPiperDataFieldMappingMarketo
	| ChiliPiperDataFieldMappingSalesforce;

export type ChiliPiperDataFieldMappingHubspot = {
	object?: string | null;
	property?: string | null;
	overwrite?: boolean | null;
	type?: string | null;
};

export type ChiliPiperDataFieldMappingMarketo = {
	object?: string | null;
	field?: string | null;
	overwrite?: boolean | null;
	type?: string | null;
};

export type ChiliPiperDataFieldMappingSalesforce = {
	object?: string | null;
	field?: string | null;
	overwrite?: boolean | null;
	type?: string | null;
};

export type ChiliPiperDataFieldMappingsDto = {
	reference?: ChiliPiperDataFieldReference | null;
	/** Per-CRM mappings of the data field to a concrete CRM object/field. */
	mappings?: Array<ChiliPiperDataFieldMapping> | null;
};

export type ChiliPiperDataFieldObjectType = string;

export type ChiliPiperDataFieldRef = string;

export type ChiliPiperDataFieldReference = string;

export type ChiliPiperDataObject =
	| ChiliPiperCustomMatchedObjectRef
	| ChiliPiperMatchedObject
	| ChiliPiperNormalDataObject
	| ChiliPiperRelatedChildObjectRef
	| ChiliPiperRelatedDataObject;

export type ChiliPiperDataObjectReference = {
	source?: ChiliPiperDataSource | null;
	object?: ChiliPiperDataObject | null;
};

export type ChiliPiperDataReference = {
	source?: ChiliPiperDataSource | null;
	object?: ChiliPiperDataObject | null;
	field?: ChiliPiperDataField | null;
};

export type ChiliPiperDataSource = string;

export type ChiliPiperDeanonymizedSource = string;

export type ChiliPiperDistributedAssignmentLimit = {
	/** Per-user assignment caps. */
	userCaps?: Array<ChiliPiperUserLimit> | null;
	resetPeriodicity?: ChiliPiperDistributedAssignmentLimitReset | null;
};

/** Reset period of a per-user assignment cap (capping). Uses timeZone and, for Weekly, dayOfWeek 1-7. Not the meeting-limit reset (MeetingLimitReset). */
export type ChiliPiperDistributedAssignmentLimitReset =
	| ChiliPiperDistributedAssignmentLimitResetDaily
	| ChiliPiperDistributedAssignmentLimitResetHourlyRolling
	| ChiliPiperDistributedAssignmentLimitResetMonthly
	| ChiliPiperDistributedAssignmentLimitResetWeekly;

export type ChiliPiperDistributedAssignmentLimitResetDaily = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperDistributedAssignmentLimitResetHourlyRolling = {
	type?: string | null;
};

export type ChiliPiperDistributedAssignmentLimitResetMonthly = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperDistributedAssignmentLimitResetWeekly = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	dayOfWeek?: number | null;
	type?: string | null;
};

export type ChiliPiperDistribution = {
	id?: ChiliPiperDistributionId | null;
	published?: ChiliPiperConfigurationDTO | null;
	state?: ChiliPiperDistributionState | null;
	prioritization?: ChiliPiperPrioritization | null;
};

export type ChiliPiperDistributionAssignment = {
	/** Distribution whose members are the eligible assignees for this link. */
	distributionId?: ChiliPiperDistributionId | null;
	/** Whether members drawn from this distribution attend as required or optional. */
	required?: boolean | null;
	/** Members of the distribution resolved at read time; output only, ignored on writes. */
	members?: Array<ChiliPiperSchedulingLinkMemberDetail> | null;
};

export type ChiliPiperDistributionAssignmentType = string;

export type ChiliPiperDistributionAssignmentTypeConfig =
	| ChiliPiperDistributionAssignmentTypeConfigConversation
	| ChiliPiperDistributionAssignmentTypeConfigMeeting
	| ChiliPiperDistributionAssignmentTypeConfigRecord;

export type ChiliPiperDistributionAssignmentTypeConfigConversation = {
	type?: string | null;
};

export type ChiliPiperDistributionAssignmentTypeConfigMeeting = {
	handling?: ChiliPiperMeetingHandling | null;
	limits?: ChiliPiperMeetingLimit | null;
	type?: string | null;
};

export type ChiliPiperDistributionAssignmentTypeConfigRecord = {
	handling?: ChiliPiperRecordHandling | null;
	type?: string | null;
};

export type ChiliPiperDistributionGroup = {
	id?: string | null;
	/** Group name; absent for an unnamed group. */
	name?: string | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	assignmentType?: ChiliPiperDistributionAssignmentType | null;
	/** Round-robin (distribution) members, compensated together. */
	roundRobins?: Array<ChiliPiperDistributionGroupRoundRobin> | null;
	/** Ownership-team members: assignments made via these teams count for their reps. */
	teams?: Array<string> | null;
};

export type ChiliPiperDistributionGroupRoundRobin = {
	distributionId?: ChiliPiperDistributionId | null;
	/** Distribution name; absent when the distribution has no published name. */
	name?: string | null;
};

export type ChiliPiperDistributionGroupSummary = {
	id?: string | null;
	/** Group name; absent for an unnamed group. */
	name?: string | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	assignmentType?: ChiliPiperDistributionAssignmentType | null;
	/** Number of round-robin (distribution) members. */
	roundRobinCount?: number | null;
	/** Number of ownership-team members. */
	teamCount?: number | null;
};

export type ChiliPiperDistributionHistoryEntry = {
	/** Stable id of this assignment — the distro log id for records, or the meeting id for meetings. */
	assignmentId?: string | null;
	/** Whether this entry is a booked `Meeting` or a routed CRM `Record`. */
	assignmentType?: string | null;
	/** Product feature that produced the assignment, e.g. `DistroRouting`, `HandoffRouting`, `ConciergeRouting`, `ChatRouting`, `RoundRobinLink`; same values as the `origins` filter. */
	origin?: string | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** When the assignment happened (routedAt for records, updatedAt for meetings). */
	timestamp?: string | null;
	/** Assignment status, e.g. Scheduled/Showed/DidNotShow/Cancelled for meetings, Finished/NotRouted for records. */
	status?: string | null;
	/** Event types for this entry, e.g. Created, Reassigned, Cancelled, NotRouted. */
	eventTypes?: Array<string> | null;
	/** Router that produced this assignment (present for router/distribution routing). */
	routerId?: string | null;
	/** Team the assignment resolved to, when the distribution routed within a team. */
	teamId?: string | null;
	/** Distribution (round-robin) that selected the assignee, when applicable. */
	distributionId?: string | null;
	/** The user the distribution/round-robin selected (the "next up" rep). */
	distributionUserId?: string | null;
	/** The meeting host — who actually got the meeting. */
	hostId?: string | null;
	/** The user who booked the meeting (may differ from the next-up rep on a manual pick). */
	bookerId?: string | null;
	/** Caller who performed this change (a user id, or a system/guest ref). */
	updatedBy?: string | null;
	/** Readable name of the routed CRM record (records only). */
	recordName?: string | null;
	/** Link to the routed CRM record (records only). */
	recordUrl?: string | null;
};

export type ChiliPiperDistributionHost =
	| ChiliPiperDistributionHostAssigneeFromDistribution
	| ChiliPiperDistributionHostBookerIfExists;

export type ChiliPiperDistributionHostAssigneeFromDistribution = {
	distributionId?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperDistributionHostBookerIfExists = {
	type?: string | null;
};

export type ChiliPiperDistributionId = string;

export type ChiliPiperDistributionInvitation = {
	/** Distributions that supply the meeting's assignees, with per-distribution attendance. */
	assignments?: Array<ChiliPiperDistributionAssignment> | null;
	host?: ChiliPiperDistributionHost | null;
	bookerInvitation?: ChiliPiperBookerInvitation | null;
	/** Users invited to every meeting booked through this link, in addition to the routed assignees. */
	alwaysInvitedUsers?: Array<ChiliPiperAlwaysInvitedUser> | null;
};

export type ChiliPiperDistributionMethod = string;

export type ChiliPiperDistributionState = {
	/** Per-user state and statistics for every user in the distribution. */
	userStates?: Array<ChiliPiperDistributionUserState> | null;
	/** When the distribution's counters were last reset; absent if never reset. */
	lastReset?: string | null;
};

export type ChiliPiperDistributionUserState =
	| ChiliPiperDistributionUserStateActive
	| ChiliPiperDistributionUserStateCapped
	| ChiliPiperDistributionUserStateDisabled
	| ChiliPiperDistributionUserStateNoLicense
	| ChiliPiperDistributionUserStateRemoved;

/** User is active in the distribution and eligible for assignments. Carries the user's current level. */
export type ChiliPiperDistributionUserStateActive = {
	userId?: ChiliPiperUserId | null;
	total?: number | null;
	level?: ChiliPiperLevels | null;
	statistics?: ChiliPiperUserStatistics | null;
	type?: string | null;
};

/** User has reached their assignment cap for the current period and is temporarily excluded until the cap resets. */
export type ChiliPiperDistributionUserStateCapped = {
	userId?: ChiliPiperUserId | null;
	total?: number | null;
	statistics?: ChiliPiperUserStatistics | null;
	type?: string | null;
};

/** User has been explicitly disabled in this distribution (weight set to 0). Still on the team but won't receive assignments until re-enabled. */
export type ChiliPiperDistributionUserStateDisabled = {
	userId?: ChiliPiperUserId | null;
	total?: number | null;
	disabledAt?: string | null;
	statistics?: ChiliPiperUserStatistics | null;
	type?: string | null;
};

/** User is still on the team but has lost their license, so they cannot receive assignments. Re-licensing restores them. */
export type ChiliPiperDistributionUserStateNoLicense = {
	userId?: ChiliPiperUserId | null;
	total?: number | null;
	licenseRemovedAt?: string | null;
	statistics?: ChiliPiperUserStatistics | null;
	type?: string | null;
};

/** User was removed from the team entirely — historical record, no assignments will go to this user. */
export type ChiliPiperDistributionUserStateRemoved = {
	userId?: ChiliPiperUserId | null;
	total?: number | null;
	removedAt?: string | null;
	statistics?: ChiliPiperUserStatistics | null;
	type?: string | null;
};

export type ChiliPiperDistroAction =
	| ChiliPiperDistroActionReassignRecord
	| ChiliPiperDistroActionSendEmailReminderToAssignee
	| ChiliPiperDistroActionSendSlackToAssignee
	| ChiliPiperDistroActionUpdateField
	| ChiliPiperDistroActionUpdateFieldDynamic
	| ChiliPiperDistroActionUpdateOwnership;

export type ChiliPiperDistroActionReassignRecord = {
	type?: string | null;
};

export type ChiliPiperDistroActionSendEmailReminderToAssignee = {
	type?: string | null;
};

export type ChiliPiperDistroActionSendSlackToAssignee = {
	type?: string | null;
};

export type ChiliPiperDistroActionUpdateField = {
	field?: string | null;
	value?: ChiliPiperJsonValue | null;
	objectType?: ChiliPiperDistroSimpleObjectType | null;
	type?: string | null;
};

export type ChiliPiperDistroActionUpdateFieldDynamic = {
	field?: string | null;
	value?: ChiliPiperDistroDynamicFieldValue | null;
	objectType?: ChiliPiperDistroSimpleObjectType | null;
	type?: string | null;
};

export type ChiliPiperDistroActionUpdateOwnership = {
	respectWorkingHours?: boolean | null;
	sendSlackNotification?: boolean | null;
	sendEmailNotification?: boolean | null;
	matchBy?: ChiliPiperDistroOwnershipMatch | null;
	type?: string | null;
};

export type ChiliPiperDistroCampaignAddition = {
	/** Salesforce campaign id to add the record to. */
	campaignId?: string | null;
	/** Campaign-member status to set on the added record. */
	status?: string | null;
};

export type ChiliPiperDistroDynamicFieldValue =
	| ChiliPiperDistroDynamicFieldValueRelativeDate
	| ChiliPiperDistroDynamicFieldValueTemplateText
	| ChiliPiperDistroDynamicFieldValueVariableField;

export type ChiliPiperDistroDynamicFieldValueRelativeDate = {
	unit?: ChiliPiperDistroRelativeDateUnit | null;
	offset?: number | null;
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroDynamicFieldValueTemplateText = {
	text?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroDynamicFieldValueVariableField = {
	variableId?: string | null;
	field?: string | null;
	relation?: Array<ChiliPiperDistroSimpleObjectType> | null;
	type?: string | null;
};

export type ChiliPiperDistroEnrichmentFieldMapping = {
	/** Router variable identifying the target record. */
	variableId?: string | null;
	/** CRM field to write the waterfall result into. */
	field?: string | null;
	/** Enrichment waterfall supplying the value. */
	waterfallId?: string | null;
	/** Whether to overwrite an existing field value. */
	overwriteExisting?: boolean | null;
	/** Related-object path to traverse before writing. */
	relation?: Array<ChiliPiperDistroSimpleObjectType> | null;
};

export type ChiliPiperDistroFieldUpdateExpression =
	| ChiliPiperDistroFieldUpdateExpressionFieldUpdate
	| ChiliPiperDistroFieldUpdateExpressionFieldUpdateAnd
	| ChiliPiperDistroFieldUpdateExpressionFieldUpdateOr;

export type ChiliPiperDistroFieldUpdateExpressionFieldUpdate = {
	fieldName?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroFieldUpdateExpressionFieldUpdateAnd = {
	expressions?: Array<ChiliPiperDistroFieldUpdateExpression> | null;
	type?: string | null;
};

export type ChiliPiperDistroFieldUpdateExpressionFieldUpdateOr = {
	expressions?: Array<ChiliPiperDistroFieldUpdateExpression> | null;
	type?: string | null;
};

export type ChiliPiperDistroLeadConversionAccount =
	| ChiliPiperDistroLeadConversionAccountCreateNewAccount
	| ChiliPiperDistroLeadConversionAccountMatchAccount;

export type ChiliPiperDistroLeadConversionAccountCreateNewAccount = {
	type?: string | null;
};

export type ChiliPiperDistroLeadConversionAccountMatchAccount = {
	type?: string | null;
};

export type ChiliPiperDistroLeadConversionOpportunity =
	| ChiliPiperDistroLeadConversionOpportunityCreateNewOpportunity
	| ChiliPiperDistroLeadConversionOpportunityDoNotCreateOpportunity;

export type ChiliPiperDistroLeadConversionOpportunityCreateNewOpportunity = {
	type?: string | null;
};

export type ChiliPiperDistroLeadConversionOpportunityDoNotCreateOpportunity = {
	type?: string | null;
};

export type ChiliPiperDistroLeadToContactConversion = {
	/** Salesforce lead status label to set on conversion. */
	convertedStatus?: string | null;
	accountSettings?: ChiliPiperDistroLeadConversionAccount | null;
	opportunitySettings?: ChiliPiperDistroLeadConversionOpportunity | null;
};

export type ChiliPiperDistroLog = {
	/** Log entry identifier. */
	id?: string | null;
	/** Workspace the routed record belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Router that processed the record. */
	routerId?: ChiliPiperRouterId | null;
	status?: ChiliPiperDistroLogStatus | null;
	/** Users the record was assigned to. */
	assignments?: Array<ChiliPiperDistroLogAssignment> | null;
	trigger?: ChiliPiperDistroLogTrigger | null;
	/** When routing started. */
	createdAt?: string | null;
	/** When the log was last updated. */
	updatedAt?: string | null;
};

export type ChiliPiperDistroLogAssignment = {
	/** User the record was assigned to. */
	userId?: ChiliPiperUserId | null;
	/** Distribution that selected the assignee, if any. */
	distributionId?: string | null;
	method?: ChiliPiperDistributionMethod | null;
};

export type ChiliPiperDistroLogConditionEvaluation = {
	/** Position of the condition within the rule. */
	index?: number | null;
	/** Condition identifier, if the rule assigns one. */
	conditionId?: string | null;
	kind?: ChiliPiperDistroLogConditionKind | null;
	/** CRM field the condition reads. */
	field?: string | null;
	/** Record whose field was evaluated. */
	recordId?: string | null;
	/** Actual value read from the record. */
	resolvedValue?: ChiliPiperJsonValue | null;
	/** Comparison operator applied. */
	operator?: string | null;
	/** Value the condition compared against. */
	expectedValue?: ChiliPiperJsonValue | null;
	/** Other field compared against, for field-to-field checks. */
	expectedField?: string | null;
	/** Whether the condition held. */
	matched?: boolean | null;
	/** Owners resolved by an ownership condition. */
	owners?: Array<ChiliPiperDistroLogEvaluatedOwner> | null;
	/** Error message if the condition failed to evaluate. */
	error?: string | null;
};

export type ChiliPiperDistroLogConditionKind = string;

export type ChiliPiperDistroLogDetail = {
	log?: ChiliPiperDistroLog | null;
	/** Per-stage routing events in order. */
	events?: Array<ChiliPiperDistroLogEventDetail> | null;
};

export type ChiliPiperDistroLogDuplicateMatch = {
	/** Route that produced the duplicate match. */
	routeId?: string | null;
	/** CRM object type of the duplicate. */
	objectType?: string | null;
	/** Id of the duplicate record. */
	objectId?: string | null;
	/** Owner of the duplicate record. */
	ownerId?: ChiliPiperUserId | null;
	/** Email of the duplicate record's owner. */
	ownerEmail?: string | null;
};

export type ChiliPiperDistroLogEnrichmentField = {
	/** CRM field being enriched. */
	field?: string | null;
	/** Enrichment data provider, if any. */
	provider?: string | null;
	/** Value on the record before enrichment. */
	existingValue?: ChiliPiperJsonValue | null;
	/** Value produced by the enrichment provider. */
	enrichedValue?: ChiliPiperJsonValue | null;
	/** Whether overwriting an existing value is allowed. */
	overwriteEnabled?: boolean | null;
	/** Whether the existing value was actually overwritten. */
	overwriteExisting?: boolean | null;
};

export type ChiliPiperDistroLogEnrichmentStep = {
	/** Enrichment step identifier. */
	stepId?: string | null;
	/** Fields processed by this step. */
	fields?: Array<ChiliPiperDistroLogEnrichmentField> | null;
	/** Errors raised during this step. */
	errors?: Array<string> | null;
};

export type ChiliPiperDistroLogEntry = {
	log?: ChiliPiperDistroLog | null;
	router?: ChiliPiperDistroRouterSummary | null;
};

export type ChiliPiperDistroLogError = {
	/** Category of the error. */
	errorType?: string | null;
	/** Human-readable error message. */
	message?: string | null;
	/** Machine-readable error code. */
	errorCode?: string | null;
};

export type ChiliPiperDistroLogEvaluatedOwner = {
	/** CP user resolved as the owner, if matched. */
	userId?: string | null;
	/** Owner email resolved from the CRM record. */
	email?: string | null;
};

export type ChiliPiperDistroLogEventDetail = {
	/** Routing stage this event captures. */
	stage?: string | null;
	status?: ChiliPiperDistroLogStatus | null;
	trigger?: ChiliPiperDistroLogTrigger | null;
	/** Result of validating the trigger, if recorded. */
	triggerValidation?: string | null;
	/** Result of the change/update evaluation, if recorded. */
	changeEvaluation?: string | null;
	entryRule?: ChiliPiperDistroLogRuleEvaluation | null;
	route?: ChiliPiperDistroLogRouteEvaluation | null;
	/** SLA rule evaluations at this stage. */
	slaRules?: Array<ChiliPiperDistroLogRuleEvaluation> | null;
	/** Enrichment steps run at this stage. */
	enrichments?: Array<ChiliPiperDistroLogEnrichmentStep> | null;
	/** Assignments produced at this stage. */
	assignments?: Array<ChiliPiperDistroLogAssignment> | null;
	error?: ChiliPiperDistroLogError | null;
	/** When the event occurred. */
	createdAt?: string | null;
	/** When the event was last updated. */
	updatedAt?: string | null;
};

export type ChiliPiperDistroLogMatcherEvaluation = {
	/** Route this matcher belongs to. */
	routeId?: string | null;
	kind?: ChiliPiperDistroLogMatcherKind | null;
	/** CRM object type the matcher inspected. */
	objectType?: string | null;
	/** Whether a matching record was found. */
	exists?: boolean | null;
	/** Whether the match routes to the account owner. */
	matchToAccountOwner?: boolean | null;
	/** Whether the matcher matched. */
	matched?: boolean | null;
	/** Matched record id, if any. */
	recordId?: string | null;
};

export type ChiliPiperDistroLogMatcherKind = string;

export type ChiliPiperDistroLogRouteEvaluation = {
	/** Route identifier. */
	routeId?: string | null;
	/** Name of the route's gating rule. */
	ruleName?: string | null;
	/** Matcher evaluations for this route. */
	matchers?: Array<ChiliPiperDistroLogMatcherEvaluation> | null;
	/** Rule evaluations for this route. */
	rules?: Array<ChiliPiperDistroLogRuleEvaluation> | null;
	/** Duplicate records found for this route. */
	duplicateMatches?: Array<ChiliPiperDistroLogDuplicateMatch> | null;
};

export type ChiliPiperDistroLogRuleEvaluation = {
	/** Id of the evaluated rule, if it has one. */
	ruleId?: string | null;
	/** Rule display name. */
	ruleName?: string | null;
	/** Whether the rule matched the record. */
	matched?: boolean | null;
	/** Boolean logic combining the conditions (e.g. "1 AND 2"). */
	logic?: string | null;
	/** Per-condition evaluation results. */
	conditions?: Array<ChiliPiperDistroLogConditionEvaluation> | null;
};

export type ChiliPiperDistroLogStatus = string;

export type ChiliPiperDistroLogTrigger = {
	/** CRM record id that triggered the routing. */
	entityId?: string | null;
	/** CRM object type of the triggering record. */
	entityType?: string | null;
	eventType?: ChiliPiperDistroLogTriggerEventType | null;
};

export type ChiliPiperDistroLogTriggerEventType = string;

export type ChiliPiperDistroOwnershipMatch =
	| ChiliPiperDistroOwnershipMatchEmail
	| ChiliPiperDistroOwnershipMatchId;

export type ChiliPiperDistroOwnershipMatchEmail = {
	type?: string | null;
};

export type ChiliPiperDistroOwnershipMatchId = {
	type?: string | null;
};

export type ChiliPiperDistroRelativeDateUnit =
	| ChiliPiperDistroRelativeDateUnitDay
	| ChiliPiperDistroRelativeDateUnitMonth
	| ChiliPiperDistroRelativeDateUnitQuarter
	| ChiliPiperDistroRelativeDateUnitWeek
	| ChiliPiperDistroRelativeDateUnitYear;

export type ChiliPiperDistroRelativeDateUnitDay = {
	type?: string | null;
};

export type ChiliPiperDistroRelativeDateUnitMonth = {
	type?: string | null;
};

export type ChiliPiperDistroRelativeDateUnitQuarter = {
	type?: string | null;
};

export type ChiliPiperDistroRelativeDateUnitWeek = {
	type?: string | null;
};

export type ChiliPiperDistroRelativeDateUnitYear = {
	type?: string | null;
};

export type ChiliPiperDistroRouteAssignee =
	| ChiliPiperDistroRouteAssigneeDistribution
	| ChiliPiperDistroRouteAssigneeOwner
	| ChiliPiperDistroRouteAssigneeUseAssignmentTable;

export type ChiliPiperDistroRouteAssigneeDistribution = {
	distributionId?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperDistroRouteAssigneeOwner = {
	type?: string | null;
};

export type ChiliPiperDistroRouteAssigneeUseAssignmentTable = {
	type?: string | null;
};

export type ChiliPiperDistroRouter = {
	/** Router identifier. */
	id?: ChiliPiperRouterId | null;
	/** Router display name. */
	name?: string | null;
	status?: ChiliPiperDistroRouterStatus | null;
	trigger?: ChiliPiperDistroTrigger | null;
};

export type ChiliPiperDistroRouterStatus =
	| ChiliPiperDistroRouterStatusActivating
	| ChiliPiperDistroRouterStatusActive
	| ChiliPiperDistroRouterStatusDeactivating
	| ChiliPiperDistroRouterStatusError
	| ChiliPiperDistroRouterStatusInactive;

export type ChiliPiperDistroRouterStatusActivating = {
	type?: string | null;
};

export type ChiliPiperDistroRouterStatusActive = {
	type?: string | null;
};

export type ChiliPiperDistroRouterStatusDeactivating = {
	type?: string | null;
};

export type ChiliPiperDistroRouterStatusError = {
	message?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroRouterStatusInactive = {
	type?: string | null;
};

export type ChiliPiperDistroRouterSummary = {
	/** Router identifier. */
	id?: ChiliPiperRouterId | null;
	/** Router display name. */
	name?: string | null;
	/** Workspace the router belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
};

export type ChiliPiperDistroRouterView = {
	/** Router identifier. */
	id?: ChiliPiperRouterId | null;
	/** Workspace the router belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Router display name. */
	name?: string | null;
	/** Router description. */
	description?: string | null;
	status?: ChiliPiperDistroRouterStatus | null;
	trigger?: ChiliPiperDistroTrigger | null;
	routing?: ChiliPiperDistroRoutingSummary | null;
};

export type ChiliPiperDistroRoutersListResponse = {
	/** Distro routers in the workspace. */
	routers?: Array<ChiliPiperDistroRouter> | null;
};

export type ChiliPiperDistroRoutingOutcome =
	| ChiliPiperDistroRoutingOutcomeRoute
	| ChiliPiperDistroRoutingOutcomeUnrepresentable;

export type ChiliPiperDistroRoutingOutcomeRoute = {
	distributionId?: string | null;
	assignee?: ChiliPiperDistroRouteAssignee | null;
	actions?: Array<ChiliPiperDistroAction> | null;
	convertLead?: ChiliPiperDistroLeadToContactConversion | null;
	addToCampaign?: ChiliPiperDistroCampaignAddition | null;
	type?: string | null;
};

export type ChiliPiperDistroRoutingOutcomeUnrepresentable = {
	kind?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroRoutingRowSummary = {
	/** Gating rule for this row, if any. */
	ruleId?: string | null;
	outcome?: ChiliPiperDistroRoutingOutcome | null;
};

export type ChiliPiperDistroRoutingStep =
	| ChiliPiperDistroRoutingStepEnrichment
	| ChiliPiperDistroRoutingStepSpamCheck
	| ChiliPiperDistroRoutingStepUnrepresentable;

export type ChiliPiperDistroRoutingStepEnrichment = {
	id?: string | null;
	fieldMappings?: Array<ChiliPiperDistroEnrichmentFieldMapping> | null;
	type?: string | null;
};

export type ChiliPiperDistroRoutingStepSpamCheck = {
	id?: string | null;
	salesforceWrite?: ChiliPiperDistroSpamSalesforceWrite | null;
	type?: string | null;
};

export type ChiliPiperDistroRoutingStepUnrepresentable = {
	kind?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroRoutingSummary = {
	/** Whether the summary was built from the full flow tree. */
	known?: boolean | null;
	/** Whether the routing is exactly what Edge could recreate. */
	representable?: boolean | null;
	/** Per-row routing summaries in order. */
	rows?: Array<ChiliPiperDistroRoutingRowSummary> | null;
	catchAll?: ChiliPiperDistroRoutingOutcome | null;
	/** Pre-distribution steps walked from the router. */
	routingSteps?: Array<ChiliPiperDistroRoutingStep> | null;
};

export type ChiliPiperDistroSimpleObjectType =
	| ChiliPiperDistroSimpleObjectTypeAccount
	| ChiliPiperDistroSimpleObjectTypeAccountTeamMember
	| ChiliPiperDistroSimpleObjectTypeCase
	| ChiliPiperDistroSimpleObjectTypeContact
	| ChiliPiperDistroSimpleObjectTypeCustomObject
	| ChiliPiperDistroSimpleObjectTypeDuplicateContact
	| ChiliPiperDistroSimpleObjectTypeDuplicateLead
	| ChiliPiperDistroSimpleObjectTypeLead
	| ChiliPiperDistroSimpleObjectTypeOpportunity
	| ChiliPiperDistroSimpleObjectTypeOpportunityTeamMember
	| ChiliPiperDistroSimpleObjectTypeTask;

export type ChiliPiperDistroSimpleObjectTypeAccount = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeAccountTeamMember = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeCase = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeContact = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeCustomObject = {
	value?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeDuplicateContact = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeDuplicateLead = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeLead = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeOpportunity = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeOpportunityTeamMember = {
	type?: string | null;
};

export type ChiliPiperDistroSimpleObjectTypeTask = {
	type?: string | null;
};

export type ChiliPiperDistroSpamFieldUpdate = {
	objectType?: ChiliPiperDistroSimpleObjectType | null;
	/** CRM field to set on the spam path. */
	field?: string | null;
	/** Value to write; omit to clear the field. */
	value?: ChiliPiperJsonValue | null;
};

export type ChiliPiperDistroSpamSalesforceWrite =
	| ChiliPiperDistroSpamSalesforceWriteEnabled
	| ChiliPiperDistroSpamSalesforceWriteOff;

export type ChiliPiperDistroSpamSalesforceWriteEnabled = {
	scoreField?: string | null;
	otherFields?: Array<ChiliPiperDistroSpamFieldUpdate> | null;
	type?: string | null;
};

export type ChiliPiperDistroSpamSalesforceWriteOff = {
	type?: string | null;
};

export type ChiliPiperDistroTrigger = {
	objectType?: ChiliPiperDistroSimpleObjectType | null;
	/** CRM events that make a record flow through the router. */
	eventTypes?: Array<ChiliPiperDistroTriggerEventType> | null;
	/** Optional gating rule; only matching records flow through. */
	evaluation?: string | null;
	delay?: ChiliPiperDistroTriggerDelay | null;
};

export type ChiliPiperDistroTriggerDelay =
	| ChiliPiperDistroTriggerDelayAfterRecordEval
	| ChiliPiperDistroTriggerDelayBeforeRecordEval;

export type ChiliPiperDistroTriggerDelayAfterRecordEval = {
	duration?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroTriggerDelayBeforeRecordEval = {
	duration?: string | null;
	type?: string | null;
};

export type ChiliPiperDistroTriggerEventType =
	| ChiliPiperDistroTriggerEventTypeNewRecord
	| ChiliPiperDistroTriggerEventTypeNewRecordOrUpdateField
	| ChiliPiperDistroTriggerEventTypeScheduled
	| ChiliPiperDistroTriggerEventTypeSignal
	| ChiliPiperDistroTriggerEventTypeUpdateField;

export type ChiliPiperDistroTriggerEventTypeNewRecord = {
	type?: string | null;
};

export type ChiliPiperDistroTriggerEventTypeNewRecordOrUpdateField = {
	expression?: ChiliPiperDistroFieldUpdateExpression | null;
	type?: string | null;
};

export type ChiliPiperDistroTriggerEventTypeScheduled = {
	schedulerId?: ChiliPiperResourceSchedulerId | null;
	type?: string | null;
};

export type ChiliPiperDistroTriggerEventTypeSignal = {
	type?: string | null;
};

export type ChiliPiperDistroTriggerEventTypeUpdateField = {
	expression?: ChiliPiperDistroFieldUpdateExpression | null;
	type?: string | null;
};

export type ChiliPiperEmail = string;

export type ChiliPiperEnabledCrm = string;

export type ChiliPiperEngagementOwner =
	| ChiliPiperEngagementOwnerAssignee
	| ChiliPiperEngagementOwnerBooker;

export type ChiliPiperEngagementOwnerAssignee = {
	type?: string | null;
};

export type ChiliPiperEngagementOwnerBooker = {
	type?: string | null;
};

export type ChiliPiperEngagementRelatedTo =
	| ChiliPiperEngagementRelatedToCompany
	| ChiliPiperEngagementRelatedToDeal
	| ChiliPiperEngagementRelatedToTicket;

export type ChiliPiperEngagementRelatedToCompany = {
	type?: string | null;
};

export type ChiliPiperEngagementRelatedToDeal = {
	type?: string | null;
};

export type ChiliPiperEngagementRelatedToTicket = {
	type?: string | null;
};

export type ChiliPiperEnrichmentField = {
	/** Provider-qualified field id to use in a waterfall's fields (e.g. LeadIQ.Person.FullName). */
	field?: string | null;
	/** Enrichment provider, e.g. LeadIq, Apollo, Clay. */
	provider?: string | null;
	/** Provider record, e.g. Person, Company, or a Clay table id. */
	record?: string | null;
	/** Human-readable record label (e.g. the Clay table name). */
	recordLabel?: string | null;
	/** Human-readable field label, when the provider has one. */
	label?: string | null;
	/** Value type, e.g. ShortText, Number, DateTime. */
	fieldType?: string | null;
	/** The data field this provider field usually populates, if any. */
	suggestedDataField?: string | null;
};

export type ChiliPiperEnrichmentFieldList = {
	/** Enrichment fields available to the workspace, grouped by provider and record. */
	fields?: Array<ChiliPiperEnrichmentField> | null;
};

export type ChiliPiperEnrichmentWaterfall = {
	/** Unique identifier of the waterfall. */
	id?: string | null;
	/** Human-readable waterfall name. */
	name?: string | null;
	/** True for a waterfall the tenant created; false for a built-in waterfall that every workspace has. */
	isCustom?: boolean | null;
	/** True when the waterfall is reusable: it is not exclusive to one usage (exclusivelyFor is empty). Built-in and custom waterfalls can both be templates; a waterfall created through this API is always one. */
	isTemplate?: boolean | null;
	/** Provider-qualified enrichment fields in evaluation order (e.g. LeadIQ.Person.FullName); the engine tries each in turn until one resolves. */
	fields?: Array<string> | null;
	/** The CRM data field this waterfall is bound to, if any (its result populates that field). */
	tiedToDataField?: string | null;
	/** If set, the single reference (format type/id, e.g. RuleRef/1234) this waterfall is exclusively used by. */
	exclusivelyFor?: string | null;
	metadata?: ChiliPiperSimpleMetadata | null;
};

export type ChiliPiperEvaluable =
	| ChiliPiperEvaluableRelativeDay
	| ChiliPiperEvaluableRelativeMonth
	| ChiliPiperEvaluableRelativeQuarter
	| ChiliPiperEvaluableRelativeWeek
	| ChiliPiperEvaluableRelativeYear;

export type ChiliPiperEvaluableRelativeDay = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number | null;
	/** How many consecutive periods the window spans. */
	length?: number | null;
	timeZone?: ChiliPiperOptionString | null;
	type?: string | null;
};

export type ChiliPiperEvaluableRelativeMonth = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number | null;
	/** How many consecutive periods the window spans. */
	length?: number | null;
	timeZone?: ChiliPiperOptionString | null;
	type?: string | null;
};

export type ChiliPiperEvaluableRelativeQuarter = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number | null;
	/** How many consecutive periods the window spans. */
	length?: number | null;
	timeZone?: ChiliPiperOptionString | null;
	type?: string | null;
};

export type ChiliPiperEvaluableRelativeWeek = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number | null;
	/** How many consecutive periods the window spans. */
	length?: number | null;
	timeZone?: ChiliPiperOptionString | null;
	type?: string | null;
};

export type ChiliPiperEvaluableRelativeYear = {
	/** Signed number of periods to shift from the current one; 0 = current period, negative = past, positive = future. */
	offset?: number | null;
	/** How many consecutive periods the window spans. */
	length?: number | null;
	timeZone?: ChiliPiperOptionString | null;
	type?: string | null;
};

export type ChiliPiperEventRelatedTo =
	| ChiliPiperEventRelatedToAccount
	| ChiliPiperEventRelatedToCampaign
	| ChiliPiperEventRelatedToCase
	| ChiliPiperEventRelatedToExplicitObject
	| ChiliPiperEventRelatedToNoRelationNeeded
	| ChiliPiperEventRelatedToOpportunity
	| ChiliPiperEventRelatedToRelationDisabled;

export type ChiliPiperEventRelatedToAccount = {
	type?: string | null;
};

export type ChiliPiperEventRelatedToCampaign = {
	campaignId?: ChiliPiperCampaignId | null;
	type?: string | null;
};

export type ChiliPiperEventRelatedToCase = {
	type?: string | null;
};

export type ChiliPiperEventRelatedToExplicitObject = {
	id?: ChiliPiperGenericSalesforceId | null;
	type?: string | null;
};

export type ChiliPiperEventRelatedToNoRelationNeeded = {
	type?: string | null;
};

export type ChiliPiperEventRelatedToOpportunity = {
	type?: string | null;
};

export type ChiliPiperEventRelatedToRelationDisabled = {
	type?: string | null;
};

export type ChiliPiperExecutableAction =
	| ChiliPiperExecutableActionCrmAddToCampaign
	| ChiliPiperExecutableActionCrmConvertLead
	| ChiliPiperExecutableActionCrmCreateEvent
	| ChiliPiperExecutableActionCrmMultiUpdateField
	| ChiliPiperExecutableActionCrmMultiUpdateOwnership
	| ChiliPiperExecutableActionCrmUpsertRecord
	| ChiliPiperExecutableActionHubspotCreateEngagement
	| ChiliPiperExecutableActionHubspotMultiUpdateField
	| ChiliPiperExecutableActionHubspotMultiUpdateOwnership
	| ChiliPiperExecutableActionHubspotUpsertRecord
	| ChiliPiperExecutableActionNotify;

export type ChiliPiperExecutableActionCrmAddToCampaign = {
	campaignId?: ChiliPiperCampaignId | null;
	memberStatus?: string | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionCrmConvertLead = {
	type?: string | null;
};

export type ChiliPiperExecutableActionCrmCreateEvent = {
	relatedTo?: ChiliPiperEventRelatedTo | null;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehavior | null;
	guestsBehavior?: ChiliPiperGuestsBehavior | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionCrmMultiUpdateField = {
	contact?: Array<ChiliPiperCrmUpdateContactField> | null;
	lead?: Array<ChiliPiperCrmUpdateLeadField> | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionCrmMultiUpdateOwnership = {
	contact?: Array<ChiliPiperCrmUpdateContactOwnership> | null;
	lead?: Array<ChiliPiperCrmUpdateLeadOwnership> | null;
	assignTo?: ChiliPiperAssignTo | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionCrmUpsertRecord = {
	settings?: ChiliPiperLeadOrContactSettings | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionHubspotCreateEngagement = {
	relatedTo?: ChiliPiperEngagementRelatedTo | null;
	owner?: ChiliPiperEngagementOwner | null;
	meetingCancellationBehavior?: ChiliPiperMeetingCancellationBehavior | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionHubspotMultiUpdateField = {
	contact?: Array<ChiliPiperHubspotUpdateContactField> | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionHubspotMultiUpdateOwnership = {
	contact?: Array<ChiliPiperHubspotUpdateContactOwnership> | null;
	assignTo?: ChiliPiperAssignTo | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionHubspotUpsertRecord = {
	settings?: ChiliPiperHubspotUpsertRecordSettings | null;
	type?: string | null;
};

export type ChiliPiperExecutableActionNotify = {
	channels?: Array<ChiliPiperConciergeNotificationChannel> | null;
	assignTo?: ChiliPiperAssignTo | null;
	type?: string | null;
};

export type ChiliPiperExpandedRouter = {
	id?: ChiliPiperConciergeRouterId | null;
	/** Customer-facing router name. */
	name?: string | null;
	/** URL slug used in the routing link path. */
	slug?: string | null;
	formMapping?: ChiliPiperConciergeFormMappingProcessed | null;
	settings?: ChiliPiperConciergeRouterSettings | null;
	/** Whether the router currently accepts (is active for) routing. */
	acceptsRouting?: boolean | null;
	routing?: ChiliPiperExpandedRoutes | null;
	meta?: ChiliPiperCrudMeta | null;
};

export type ChiliPiperExpandedRouterWithDataFields = {
	router?: ChiliPiperExpandedRouter | null;
	/** CRM data-field mappings referenced by the router. */
	dataFields?: Array<ChiliPiperDataFieldMappingsDto> | null;
	/** The router's Chili-webform guest fields with render metadata (type, options, order); empty for a third-party webform. */
	formFields?: Array<ChiliPiperConciergeFormField> | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
};

export type ChiliPiperExpandedRoutes = {
	sharedCrmUpsertRecord?: ChiliPiperCrmUpsertRecord | null;
	/** Ordered rule and spam-check routes, evaluated top to bottom. */
	rules?: Array<ChiliPiperNonCatchAllRoute> | null;
	catchAll?: ChiliPiperCatchAllRoute | null;
};

export type ChiliPiperExpectedHost =
	| ChiliPiperExpectedHostAssignee
	| ChiliPiperExpectedHostUser;

export type ChiliPiperExpectedHostAssignee = {
	index?: number | null;
	type?: string | null;
};

export type ChiliPiperExpectedHostUser = {
	id?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperFieldDataType =
	| ChiliPiperFieldDataTypeCheckbox
	| ChiliPiperFieldDataTypeDate
	| ChiliPiperFieldDataTypeDateTime
	| ChiliPiperFieldDataTypeEmail
	| ChiliPiperFieldDataTypeLongText
	| ChiliPiperFieldDataTypeNumber
	| ChiliPiperFieldDataTypePhone
	| ChiliPiperFieldDataTypePicklist
	| ChiliPiperFieldDataTypeRadioButton
	| ChiliPiperFieldDataTypeShortText
	| ChiliPiperFieldDataTypeTrueFalse;

export type ChiliPiperFieldDataTypeCheckbox = {
	values?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperFieldDataTypeDate = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypeDateTime = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypeEmail = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypeLongText = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypeNumber = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypePhone = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypePicklist = {
	values?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperFieldDataTypeRadioButton = {
	values?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperFieldDataTypeShortText = {
	type?: string | null;
};

export type ChiliPiperFieldDataTypeTrueFalse = {
	type?: string | null;
};

export type ChiliPiperFieldRequirement =
	| ChiliPiperFieldRequirementHidden
	| ChiliPiperFieldRequirementOptional
	| ChiliPiperFieldRequirementRequired;

export type ChiliPiperFieldRequirementHidden = {
	value?: string | null;
	type?: string | null;
};

export type ChiliPiperFieldRequirementOptional = {
	type?: string | null;
};

export type ChiliPiperFieldRequirementRequired = {
	type?: string | null;
};

export type ChiliPiperFlexibleRoundRobin = {
	/** Distribution the candidate assignees were drawn from. */
	distributionId?: ChiliPiperDistributionId | null;
	/** Candidate assignees eligible for the slot. */
	userIds?: Array<ChiliPiperUserId> | null;
};

export type ChiliPiperFlowId = string;

export type ChiliPiperFolder = {
	/** Unique identifier of the folder (asset group). */
	id?: string | null;
	/** Display name of the folder. */
	name?: string | null;
	/** Position of the folder within the workspace's ordered folder list (ascending). */
	displayOrder?: number | null;
	/** Number of assets currently assigned to this folder. */
	itemCount?: number | null;
	revision?: number | null;
};

export type ChiliPiperFormField = {
	/** Name of the CRM/form field this entry maps to. */
	reference?: string | null;
	requirement?: ChiliPiperFieldRequirement | null;
	dataType?: ChiliPiperFieldDataType | null;
};

export type ChiliPiperFromDistribution = {
	users?: Array<string> | null;
	distributionId?: string | null;
	algorithm?: ChiliPiperRoundRobinKind | null;
	teamRef?: ChiliPiperTeamRef | null;
	vacations?: Array<string> | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperGenericSalesforceId = string;

export type ChiliPiperGongUser = {
	/** Email of the linked Gong user. */
	email?: ChiliPiperEmail | null;
};

export type ChiliPiperGroupSchedulingLinkDetail = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	linkId?: ChiliPiperGroupSchedulingLinkId | null;
	name?: string | null;
	/** URL slug of the link. */
	slug?: string | null;
	/** Meeting types offered on this link. */
	meetingTypeIds?: Array<string> | null;
	/** Public URL a guest uses to book this link. */
	bookingUrl?: string | null;
	hostMeetingLimit?: ChiliPiperHostMeetingLimit | null;
};

export type ChiliPiperGroupSchedulingLinkDetails = {
	/** The group scheduling links. */
	links?: Array<ChiliPiperGroupSchedulingLinkDetail> | null;
};

export type ChiliPiperGroupSchedulingLinkId = string;

export type ChiliPiperGuestId = string;

export type ChiliPiperGuestMatch =
	| ChiliPiperGuestMatchContact
	| ChiliPiperGuestMatchHubspotCompanyAndContact
	| ChiliPiperGuestMatchHubspotContactOnly
	| ChiliPiperGuestMatchLead
	| ChiliPiperGuestMatchLeadAndContact;

export type ChiliPiperGuestMatchContact = {
	contactId?: ChiliPiperContactId | null;
	type?: string | null;
};

export type ChiliPiperGuestMatchHubspotCompanyAndContact = {
	companyId?: string | null;
	contactId?: string | null;
	type?: string | null;
};

export type ChiliPiperGuestMatchHubspotContactOnly = {
	contactId?: string | null;
	type?: string | null;
};

export type ChiliPiperGuestMatchLead = {
	id?: ChiliPiperLeadId | null;
	type?: string | null;
};

export type ChiliPiperGuestMatchLeadAndContact = {
	leadId?: ChiliPiperLeadId | null;
	contactId?: ChiliPiperContactId | null;
	type?: string | null;
};

export type ChiliPiperGuestsBehavior =
	| ChiliPiperGuestsBehaviorCreateEvents
	| ChiliPiperGuestsBehaviorDoNothing;

export type ChiliPiperGuestsBehaviorCreateEvents = {
	type?: string | null;
};

export type ChiliPiperGuestsBehaviorDoNothing = {
	type?: string | null;
};

export type ChiliPiperHandoffAdditionalAttendee = {
	id?: ChiliPiperHandoffAttendeeId | null;
	/** Whether this attendee's attendance is required. */
	required?: boolean | null;
};

export type ChiliPiperHandoffAttendeeId =
	| ChiliPiperHandoffAttendeeIdExternalAttendeeId
	| ChiliPiperHandoffAttendeeIdUserAttendeeId;

export type ChiliPiperHandoffAttendeeIdExternalAttendeeId = {
	email?: string | null;
	type?: string | null;
};

export type ChiliPiperHandoffAttendeeIdUserAttendeeId = {
	userId?: string | null;
	type?: string | null;
};

export type ChiliPiperHandoffBookerInviteSettings = {
	/** Whether to auto-decline the calendar event on the booker's behalf. */
	autoDeclineOnBookersBehalf?: boolean | null;
	/** Whether the booker's attendance is required. */
	required?: boolean | null;
};

export type ChiliPiperHandoffLog = {
	routingId?: ChiliPiperHandoffRoutingId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Routers evaluated for this routing. */
	routerIds?: Array<string> | null;
	status?: ChiliPiperHandoffLogStatus | null;
	/** When the routing was launched. */
	createdAt?: string | null;
	/** When the routing last changed. */
	updatedAt?: string | null;
	guestEmail?: string | null;
	crmRecordId?: ChiliPiperLeadOrContactId | null;
	guestMatch?: ChiliPiperGuestMatch | null;
	launchRejection?: ChiliPiperHandoffLogLaunchRejection | null;
	selection?: ChiliPiperHandoffLogSelection | null;
	meeting?: ChiliPiperHandoffLogMeeting | null;
};

export type ChiliPiperHandoffLogDetail = {
	log?: ChiliPiperHandoffLog | null;
	/** Per-router evaluation: which paths matched and why the others did not. */
	routers?: Array<ChiliPiperHandoffLogRouterEvaluation> | null;
};

export type ChiliPiperHandoffLogLaunchRejection = {
	/** Why the launch was rejected. */
	hint?: string | null;
	/** Error code of the rejection. */
	errorCode?: string | null;
};

export type ChiliPiperHandoffLogMeeting = {
	/** True when the meeting was booked; false when scheduling failed. */
	booked?: boolean | null;
	meetingId?: string | null;
	/** Users the booked meeting was assigned to. */
	assigneeIds?: Array<string> | null;
	failureDetails?: ChiliPiperJsonValue | null;
};

export type ChiliPiperHandoffLogPathEvaluation = {
	pathId?: string | null;
	/** True for the router's catch-all path. */
	catchAll?: boolean | null;
	/** Live or Later when the path forks into Handoff Live and a later booking. */
	liveFork?: string | null;
	/** Rules of the path. */
	ruleIds?: Array<string> | null;
	outcome?: ChiliPiperHandoffLogPathOutcome | null;
	/** Why the path did not match, errored or died. */
	reason?: string | null;
	distributionId?: string | null;
	/** Assignees the path evaluated to. */
	assignees?: Array<ChiliPiperAssigneeEvaluation> | null;
	meetingTypeId?: string | null;
};

export type ChiliPiperHandoffLogPathOutcome = string;

export type ChiliPiperHandoffLogRouterEvaluation = {
	routerId?: ChiliPiperHandoffRouterId | null;
	/** Rule paths in router order, then the catch-all. */
	paths?: Array<ChiliPiperHandoffLogPathEvaluation> | null;
};

export type ChiliPiperHandoffLogSelection = {
	routerId?: ChiliPiperHandoffRouterId | null;
	pathId?: string | null;
	/** Assignees picked for the meeting. */
	assignees?: Array<ChiliPiperAssigneeSelection> | null;
	host?: ChiliPiperExpectedHost | null;
	/** Additional attendees of the meeting. */
	additionalAttendees?: Array<ChiliPiperHandoffAdditionalAttendee> | null;
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	bookerId?: ChiliPiperUserId | null;
};

export type ChiliPiperHandoffLogStatus = string;

export type ChiliPiperHandoffLogsPage = {
	/** Handoff routings, newest first. */
	items?: Array<ChiliPiperHandoffLog> | null;
	/** Pass as cursor to get the next (older) page; absent on the last page. */
	nextCursor?: string | null;
};

/** use bookerInviteSettings and meetingHost */
export type ChiliPiperHandoffMeetingCreatedTarget =
	| ChiliPiperHandoffMeetingCreatedTargetBookerCalendar
	| ChiliPiperHandoffMeetingCreatedTargetBookerInvited
	| ChiliPiperHandoffMeetingCreatedTargetBookerNotInvited;

export type ChiliPiperHandoffMeetingCreatedTargetBookerCalendar = {
	autoDeclineOnBookersBehalf?: boolean | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperHandoffMeetingCreatedTargetBookerInvited = {
	autoDeclineOnBookersBehalf?: boolean | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperHandoffMeetingCreatedTargetBookerNotInvited = {
	type?: string | null;
};

export type ChiliPiperHandoffMeetingHost =
	| ChiliPiperHandoffMeetingHostAssignee
	| ChiliPiperHandoffMeetingHostBooker;

export type ChiliPiperHandoffMeetingHostAssignee = {
	index?: number | null;
	type?: string | null;
};

export type ChiliPiperHandoffMeetingHostBooker = {
	type?: string | null;
};

export type ChiliPiperHandoffPathFailure = {
	pathId?: string | null;
	/** Why the path cannot be booked, e.g. the host's calendar is not connected. */
	error?: string | null;
};

export type ChiliPiperHandoffRouter = {
	id?: ChiliPiperHandoffRouterId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Customer-facing router name; may be absent for legacy routers. */
	name?: string | null;
	routing?: ChiliPiperRouterRoutingSummary | null;
};

export type ChiliPiperHandoffRouterId = string;

export type ChiliPiperHandoffRoutingId = string;

export type ChiliPiperHasMore = string;

export type ChiliPiperHostMeetingLimit =
	| ChiliPiperHostMeetingLimitNoMeetingLimit
	| ChiliPiperHostMeetingLimitSetMeetingLimit;

export type ChiliPiperHostMeetingLimitNoMeetingLimit = {
	type?: string | null;
};

export type ChiliPiperHostMeetingLimitSetMeetingLimit = {
	/** Maximum meetings booked through this link per host within each reset period. */
	maximumMeetingsCount?: number | null;
	reset?: ChiliPiperMeetingLimitReset | null;
	type?: string | null;
};

export type ChiliPiperHttpQueryResponseA = {
	data?: ChiliPiperJsonValue | null;
	hasMore?: ChiliPiperHasMore | null;
	/** Whether more results exist beyond this page; drives pagination. */
	hasMoreItems?: boolean | null;
};

export type ChiliPiperHubspotContactOwnershipRow = {
	object?: ChiliPiperHubspotUpdateContactOwnershipTarget | null;
	/** HubSpot property that stores the owner. */
	field?: string | null;
};

export type ChiliPiperHubspotNoMatchBehaviour =
	| ChiliPiperHubspotNoMatchBehaviourCreateContact
	| ChiliPiperHubspotNoMatchBehaviourCreateContactIfCompanyExists
	| ChiliPiperHubspotNoMatchBehaviourDoNothing;

export type ChiliPiperHubspotNoMatchBehaviourCreateContact = {
	type?: string | null;
};

export type ChiliPiperHubspotNoMatchBehaviourCreateContactIfCompanyExists = {
	type?: string | null;
};

export type ChiliPiperHubspotNoMatchBehaviourDoNothing = {
	type?: string | null;
};

export type ChiliPiperHubspotObjectOwner = string;

export type ChiliPiperHubspotTenantInfo = {
	/** HubSpot portal (account) id of the connected account. */
	portalId?: number | null;
	/** HubSpot UI domain used to build links into the account. */
	uiDomain?: string | null;
	/** HubSpot account type (e.g. STANDARD, DEVELOPER, SANDBOX). */
	accountType?: string | null;
};

export type ChiliPiperHubspotUpdateContactField = {
	object?: ChiliPiperHubspotUpdateContactFieldTarget | null;
	/** HubSpot property to write. */
	field?: string | null;
	value?: ChiliPiperUpdateFieldValue | null;
};

export type ChiliPiperHubspotUpdateContactFieldTarget = string;

export type ChiliPiperHubspotUpdateContactOwnership = {
	object?: ChiliPiperHubspotUpdateContactOwnershipTarget | null;
	/** HubSpot property that stores the owner. */
	field?: string | null;
	assignTo?: ChiliPiperAssignTo | null;
};

export type ChiliPiperHubspotUpdateContactOwnershipTarget = string;

export type ChiliPiperHubspotUpsertRecordSettings = {
	noMatch?: ChiliPiperHubspotNoMatchBehaviour | null;
	whenMatch?: ChiliPiperHubspotWhenMatchBehaviour | null;
};

export type ChiliPiperHubspotUser = {
	/** Email of the linked HubSpot user. */
	email?: ChiliPiperEmail | null;
	/** Identifier of the linked HubSpot user. */
	id?: number | null;
};

export type ChiliPiperHubspotWhenMatchBehaviour =
	| ChiliPiperHubspotWhenMatchBehaviourDoNothing
	| ChiliPiperHubspotWhenMatchBehaviourUpdateContact;

export type ChiliPiperHubspotWhenMatchBehaviourDoNothing = {
	type?: string | null;
};

export type ChiliPiperHubspotWhenMatchBehaviourUpdateContact = {
	type?: string | null;
};

export type ChiliPiperInitResponse = {
	routingId?: ChiliPiperHandoffRoutingId | null;
	guestMatch?: ChiliPiperGuestMatch | null;
	/** Email of the guest being handed off. */
	guestEmail?: ChiliPiperEmail | null;
	/** Per-router evaluation results for the guest. */
	routers?: Array<ChiliPiperRouterResult> | null;
};

export type ChiliPiperInputColumnDefinition = {
	key?: ChiliPiperColumnKey | null;
	name?: ChiliPiperColumnName | null;
	required?: boolean | null;
	typeHint?: ChiliPiperColumnTypeHint | null;
};

export type ChiliPiperIntegrationConnectionStatus = string;

export type ChiliPiperIntegrationService = string;

export type ChiliPiperJourneyViolationCode = string;

/** only, yes, no, or the index of a reply or Chat AI exit */
export type ChiliPiperJourneyViolationExit = string;

export type ChiliPiperJourneyViolationKind = string;

export type ChiliPiperJsonObject = Record<string, ChiliPiperJsonValue>;

export type ChiliPiperKVColumnKeyAssignmentTableOut = {
	key?: ChiliPiperColumnKey | null;
	value?: ChiliPiperAssignmentTableOut | null;
};

export type ChiliPiperKVColumnKeyJson = {
	key?: ChiliPiperColumnKey | null;
	value?: ChiliPiperJsonValue | null;
};

export type ChiliPiperKnowledgeBaseEntry = {
	/** Knowledge base entry id. */
	id?: string | null;
	title?: string | null;
	sourceType?: ChiliPiperKnowledgeBaseSourceType | null;
	status?: ChiliPiperKnowledgeBaseEntryStatus | null;
	/** Why processing failed; present only when status is Failed. */
	failureReason?: string | null;
	/** Uploaded file name; present for File entries. */
	fileName?: string | null;
	/** Media type of the uploaded file; present for File entries. */
	mediaType?: string | null;
	/** Uploaded file size in bytes; present for File entries. */
	fileSizeBytes?: number | null;
	/** Source URLs; present for Link and NestedLinks entries. */
	urls?: Array<string> | null;
	createdAt?: string | null;
	/** User who created the entry; absent when created by a system process. */
	createdBy?: string | null;
	updatedAt?: string | null;
	/** User who last updated the entry; absent when updated by a system process. */
	updatedBy?: string | null;
};

export type ChiliPiperKnowledgeBaseEntryStatus = string;

export type ChiliPiperKnowledgeBaseSourceType = string;

export type ChiliPiperLater = {
	pathId?: string | null;
	assignees?: Array<ChiliPiperAssigneeEvaluation> | null;
	meetingCreatedIn?: ChiliPiperHandoffMeetingCreatedTarget | null;
	bookerInviteSettings?: ChiliPiperHandoffBookerInviteSettings | null;
	meetingHost?: ChiliPiperHandoffMeetingHost | null;
	additionalAttendees?: Array<ChiliPiperHandoffAdditionalAttendee> | null;
	startTimes?: ChiliPiperStartTimes | null;
	duration?: string | null;
	locations?: ChiliPiperMeetingLocations | null;
};

export type ChiliPiperLeadDomainFilterMode = string;

export type ChiliPiperLeadDomainFilters = {
	mode?: ChiliPiperLeadDomainFilterMode | null;
	/** Email domains to exclude from matching, e.g. ["example.com"]. */
	domains?: Array<string> | null;
};

export type ChiliPiperLeadId = {
	value?: string | null;
};

export type ChiliPiperLeadOrContactId =
	| ChiliPiperLeadOrContactIdContactId
	| ChiliPiperLeadOrContactIdLeadId;

export type ChiliPiperLeadOrContactIdContactId = {
	value?: string | null;
	type?: string | null;
};

export type ChiliPiperLeadOrContactIdLeadId = {
	value?: string | null;
	type?: string | null;
};

export type ChiliPiperLeadOrContactSettings = {
	noMatch?: ChiliPiperNoMatchBehaviour | null;
	whenMatch?: ChiliPiperWhenMatchBehaviour | null;
};

export type ChiliPiperLevels = {
	/** Earned score plus prolonged-reservation projection, before manual calibration. */
	current?: number | null;
	/** Score increment that will be added if this user receives the next assignment. Forward-looking; not included in `current` or `total`. */
	nextAssignmentDelta?: number | null;
	/** Manual-calibration adjustment applied on top of `current`. Absent when no calibration is in effect. When present, `total = current + calibrationDelta`. */
	calibrationDelta?: number | null;
	/** Current score with manual calibration applied. */
	total?: number | null;
};

export type ChiliPiperLinkPageConfig = {
	/** Custom heading shown on the link's public booking page; falls back to the meeting type name when absent. */
	title?: string | null;
};

export type ChiliPiperLive = {
	/** Identifier of the matched path. */
	pathId?: string | null;
	/** Assignee evaluation for the path. */
	assignees?: Array<ChiliPiperAssigneeEvaluation> | null;
	meetingCreatedIn?: ChiliPiperHandoffMeetingCreatedTarget | null;
	bookerInviteSettings?: ChiliPiperHandoffBookerInviteSettings | null;
	meetingHost?: ChiliPiperHandoffMeetingHost | null;
	/** Extra attendees added to the meeting. */
	additionalAttendees?: Array<ChiliPiperHandoffAdditionalAttendee> | null;
	/** Length of the Live meeting, which starts when booked. */
	duration?: string | null;
	locations?: ChiliPiperMeetingLocations | null;
};

export type ChiliPiperLiveCall = {
	assignment?: ChiliPiperConciergeRouteAssignment | null;
	/** First meeting type the call is logged as. */
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	/** Further meeting types of the call, in order. */
	additionalMeetingTypeIds?: Array<string> | null;
	/** Seconds the call rings before it counts as missed (default 25). */
	pickUpTimeSeconds?: number | null;
	/** How many times the call is tried before it is missed (default 1). */
	maximumCallAttempts?: number | null;
	callSuccess?: ChiliPiperCallSuccess | null;
	callMissed?: ChiliPiperCallMissed | null;
};

export type ChiliPiperLogicalOperator = string;

export type ChiliPiperMapAssignmentTableIdAssignmentTableView = Record<
	string,
	ChiliPiperAssignmentTableView
>;

export type ChiliPiperMapBoolean = Record<string, boolean>;

export type ChiliPiperMapColumnKeyOptionColumnName = Record<string, string>;

export type ChiliPiperMapIntegrationServiceIntegrationConnectionStatus = Record<
	string,
	ChiliPiperIntegrationConnectionStatus
>;

export type ChiliPiperMapIntegrationServiceMappingStatus = Record<
	string,
	ChiliPiperMappingStatus
>;

export type ChiliPiperMapLocaleMapStringString = Record<
	string,
	ChiliPiperMapStringString
>;

export type ChiliPiperMapRefinedStringRefinementV = Record<
	string,
	ChiliPiperAvailabilityFailure
>;

export type ChiliPiperMapRefinedStringRefinementV1 = Record<
	string,
	ChiliPiperUserAvailability
>;

export type ChiliPiperMapString = Record<string, string>;

export type ChiliPiperMapStringString = Record<string, string>;

export type ChiliPiperMapUserIdGongUser = Record<string, ChiliPiperGongUser>;

export type ChiliPiperMapUserIdHubspotUser = Record<
	string,
	ChiliPiperHubspotUser
>;

export type ChiliPiperMapUserIdSalesforceUser = Record<
	string,
	ChiliPiperSalesforceUser
>;

export type ChiliPiperMapUserIdSlackUser = Record<string, ChiliPiperSlackUser>;

export type ChiliPiperMapUserIdTeamsUser = Record<string, ChiliPiperTeamsUser>;

export type ChiliPiperMappingStatus = string;

/** Matched/related-object reference from a matching configuration (e.g. MatchedAccount = account matched via Lead-to-Account config). NOT for ordinary Salesforce objects — use NormalDataObject (plain string) for those. */
export type ChiliPiperMatchedObject = string;

export type ChiliPiperMatchingCondition =
	| ChiliPiperMatchingConditionConditionGroup
	| ChiliPiperMatchingConditionDeanonymizedFieldCondition
	| ChiliPiperMatchingConditionEvaluableCondition
	| ChiliPiperMatchingConditionSingleParameterCondition
	| ChiliPiperMatchingConditionSourceFieldCondition
	| ChiliPiperMatchingConditionStaticValueCondition;

export type ChiliPiperMatchingConditionConditionGroup = {
	id?: ChiliPiperConditionGroupId | null;
	name?: string | null;
	operator?: ChiliPiperLogicalOperator | null;
	conditions?: ChiliPiperNonEmptyListMatchingCondition | null;
	type?: string | null;
};

export type ChiliPiperMatchingConditionDeanonymizedFieldCondition = {
	conditionId?: ChiliPiperConditionId | null;
	source?: ChiliPiperDeanonymizedSource | null;
	sourceField?: ChiliPiperDataField | null;
	operator?: ChiliPiperOperator | null;
	dataReference?: ChiliPiperDataReference | null;
	type?: string | null;
};

export type ChiliPiperMatchingConditionEvaluableCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	evaluable?: ChiliPiperEvaluable | null;
	type?: string | null;
};

export type ChiliPiperMatchingConditionSingleParameterCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperSingleOperator | null;
	type?: string | null;
};

export type ChiliPiperMatchingConditionSourceFieldCondition = {
	conditionId?: ChiliPiperConditionId | null;
	sourceField?: ChiliPiperDataField | null;
	operator?: ChiliPiperOperator | null;
	dataReference?: ChiliPiperDataReference | null;
	type?: string | null;
};

export type ChiliPiperMatchingConditionStaticValueCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	value?: ChiliPiperStaticValue | null;
	type?: string | null;
};

export type ChiliPiperMatchingConfig = {
	/** Config id; pass as configId. For child configs this is the relatedChildObjectRef. */
	id?: string | null;
	type?: ChiliPiperMatchingConfigType | null;
	/** True for the workspace default config of this type. */
	isDefault?: boolean | null;
	/** Human-readable name shown in Matching Hub. */
	label?: string | null;
	/** Whether matching runs for this config. */
	enabled?: boolean | null;
	/** Current revision; pass it to update/delete for optimistic concurrency. */
	revision?: number | null;
	matching?: ChiliPiperMatchingToggles | null;
	filters?: ChiliPiperMatchingCondition | null;
	/** Ordered tiebreaks that pick one record when several match. */
	tiebreaks?: Array<ChiliPiperMatchingTiebreak> | null;
	leadDomainFilters?: ChiliPiperLeadDomainFilters | null;
	/** child only: Salesforce object the match starts from, e.g. Account. */
	sourceObject?: string | null;
	/** child only: child relationship name on sourceObject, e.g. Opportunities. */
	targetObjectRelation?: string | null;
	/** child only: Salesforce object of the matched children. */
	targetObject?: string | null;
	/** Return no match when filters leave several candidates and tiebreaks tie. */
	doNotMatchWhenInconclusiveAfterFilters?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type ChiliPiperMatchingConfigSummary = {
	/** Config id; pass as configId to matching-config-get/update/delete. */
	id?: string | null;
	type?: ChiliPiperMatchingConfigType | null;
	/** True for the workspace default config of this type. */
	isDefault?: boolean | null;
	/** Human-readable name shown in Matching Hub. */
	label?: string | null;
	/** Salesforce object being matched; null for prospect types. */
	sourceObject?: string | null;
	/** Salesforce object the source is matched to. */
	targetObject?: string | null;
	/** Whether matching runs for this config. */
	enabled?: boolean | null;
	revision?: number | null;
	updatedAt?: string | null;
};

export type ChiliPiperMatchingConfigType = string;

export type ChiliPiperMatchingOverrides = {
	/** Force useSosl in every leadToAccount config. */
	useSoslInLeadToAccount?: boolean | null;
	/** Force contactEmailDomainMatchingEnabled in every leadToAccount config. */
	contactEmailDomainMatchingEnabledInLeadToAccount?: boolean | null;
	/** Force emailEncrypted in every config that supports it. */
	emailEncrypted?: boolean | null;
	/** Turn lead-to-account matching on or off tenant-wide. */
	leadToAccountEnabled?: boolean | null;
	/** Turn prospect-to-lead matching on or off. */
	prospectToLeadMatchingEnabled?: boolean | null;
	/** Turn prospect-to-contact matching on or off. */
	prospectToContactMatchingEnabled?: boolean | null;
	/** Current revision of the tenant matching settings. */
	revision?: number | null;
	updatedAt?: string | null;
};

export type ChiliPiperMatchingQueryTemplate = {
	queryType?: ChiliPiperMatchingQueryType | null;
	/** Query text; Pebble placeholders such as {{ InputEmailDomain }} are filled at match time. */
	query?: string | null;
	templatingEngine?: ChiliPiperMatchingTemplatingEngine | null;
};

export type ChiliPiperMatchingQueryType = string;

export type ChiliPiperMatchingSmartField = string;

export type ChiliPiperMatchingTemplatingEngine = string;

export type ChiliPiperMatchingTiebreak =
	| ChiliPiperMatchingTiebreakAdvanced
	| ChiliPiperMatchingTiebreakField;

export type ChiliPiperMatchingTiebreakAdvanced = {
	description?: string | null;
	conditions?: ChiliPiperMatchingCondition | null;
	action?: ChiliPiperTiebreakAction | null;
	/** Sort records with an empty value last. Defaults: pickMax = true, pickMin = false. */
	nullsLast?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMatchingTiebreakField = {
	object?: ChiliPiperDataObject | null;
	field?: ChiliPiperDataField | null;
	smartField?: ChiliPiperMatchingSmartField | null;
	action?: ChiliPiperTiebreakAction | null;
	/** Sort records with an empty value last. Defaults: pickMax = true, pickMin = false. */
	nullsLast?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMatchingToggles = {
	/** leadToAccount / deanonToAccount: match the email (or de-anonymized company) domain against the account Website. */
	websiteDomainMatchEnabled?: boolean | null;
	/** leadToAccount / deanonToAccount: match the email (or de-anonymized company) domain against emails of the account's contacts. */
	contactEmailDomainMatchingEnabled?: boolean | null;
	/** Duplicate lead/contact and prospect types: match on the exact email address. */
	exactEmailMatchEnabled?: boolean | null;
	/** Use Salesforce duplicate rules to find matches (all types except case/opportunity/child). */
	salesforceDuplicateMatchEnabled?: boolean | null;
	/** Developer names of the Salesforce duplicate rules to use, in priority order; values come from salesforce-duplicate-rule-list. Omit or empty = all active rules. */
	salesforceDuplicateRules?: Array<string> | null;
	/** leadToAccount / deanonToAccount: use SOSL search for domain matching. */
	useSosl?: boolean | null;
	/** leadToAccount / deanonToAccount: match with `queryTemplate`. */
	templatedQueryMatchEnabled?: boolean | null;
	queryTemplate?: ChiliPiperMatchingQueryTemplate | null;
	/** leadToAccount / deanonToAccount / leadToRelatedLead: emails are stored encrypted in Salesforce. */
	emailEncrypted?: boolean | null;
	/** leadToRelatedLead: require an exact email-domain match (no subdomain matching). */
	strictDomainMatch?: boolean | null;
	/** leadToAccount / deanonToAccount, when website and contact-email-domain matching are both on: true = query both at once and let tiebreaks decide; false = query the website only when no account matched by contacts. Omitted on create = true. */
	queryContactsAndWebsiteTogether?: boolean | null;
};

export type ChiliPiperMeetingBookingLimit = {
	limitBy?: ChiliPiperMeetingBookingLimitBy | null;
	timeframe?: ChiliPiperMeetingBookingLimitTimeframe | null;
	/** Maximum bookings a single person (per the limitBy scope) may make within each timeframe window. */
	count?: number | null;
};

export type ChiliPiperMeetingBookingLimitBy = string;

export type ChiliPiperMeetingBookingLimitTimeframe = string;

export type ChiliPiperMeetingBriefId = string;

export type ChiliPiperMeetingBuffers = {
	/** Buffer reserved before the meeting to prevent back-to-back bookings. */
	before?: string | null;
	/** Buffer reserved after the meeting to prevent back-to-back bookings. */
	after?: string | null;
};

export type ChiliPiperMeetingCancellationBehavior =
	| ChiliPiperMeetingCancellationBehaviorDeleteEvent
	| ChiliPiperMeetingCancellationBehaviorDoNothing;

export type ChiliPiperMeetingCancellationBehaviorDeleteEvent = {
	type?: string | null;
};

export type ChiliPiperMeetingCancellationBehaviorDoNothing = {
	type?: string | null;
};

/** use bookerInviteSettings and meetingHost */
export type ChiliPiperMeetingCreatedTarget =
	| ChiliPiperMeetingCreatedTargetBookerCalendarIfExist
	| ChiliPiperMeetingCreatedTargetBookerInvitedIfExist
	| ChiliPiperMeetingCreatedTargetBookerNotInvited;

export type ChiliPiperMeetingCreatedTargetBookerCalendarIfExist = {
	autoDeclineOnBookersBehalf?: boolean | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMeetingCreatedTargetBookerInvitedIfExist = {
	autoDeclineOnBookersBehalf?: boolean | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMeetingCreatedTargetBookerNotInvited = {
	type?: string | null;
};

export type ChiliPiperMeetingHandling =
	| ChiliPiperMeetingHandlingFlexible
	| ChiliPiperMeetingHandlingStrict;

export type ChiliPiperMeetingHandlingFlexible = {
	reassignmentType?: ChiliPiperReassignmentType | null;
	allowPickingAssignee?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMeetingHandlingStrict = {
	hideAssignee?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMeetingHost =
	| ChiliPiperMeetingHostAssignee
	| ChiliPiperMeetingHostBooker;

export type ChiliPiperMeetingHostAssignee = {
	index?: number | null;
	type?: string | null;
};

export type ChiliPiperMeetingHostBooker = {
	type?: string | null;
};

export type ChiliPiperMeetingId = string;

export type ChiliPiperMeetingLimit =
	| ChiliPiperMeetingLimitMeetingLimitSet
	| ChiliPiperMeetingLimitMeetingLimitUnset;

/** Reset period of a meeting limit (availability and distribution Meeting limits). Uses every, startsOn, timezone and, for Weekly, resetDayOfWeek MONDAY..SUNDAY. Not the assignment-cap reset (DistributedAssignmentLimitReset). */
export type ChiliPiperMeetingLimitReset =
	| ChiliPiperMeetingLimitResetDaily
	| ChiliPiperMeetingLimitResetMonthly
	| ChiliPiperMeetingLimitResetWeekly;

export type ChiliPiperMeetingLimitResetDaily = {
	every?: number | null;
	startsOn?: string | null;
	resetLocalTime?: string | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timezone?: string | null;
	type?: string | null;
};

export type ChiliPiperMeetingLimitResetMonthly = {
	every?: number | null;
	startsOn?: string | null;
	resetDay?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timezone?: string | null;
	type?: string | null;
};

export type ChiliPiperMeetingLimitResetWeekly = {
	every?: number | null;
	startsOn?: string | null;
	resetDayOfWeek?: string | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timezone?: string | null;
	type?: string | null;
};

export type ChiliPiperMeetingLimitMeetingLimitSet = {
	userCaps?: Array<ChiliPiperUserLimit> | null;
	resetPeriodicity?: ChiliPiperMeetingLimitReset | null;
	type?: string | null;
};

export type ChiliPiperMeetingLimitMeetingLimitUnset = {
	type?: string | null;
};

export type ChiliPiperMeetingLocation =
	| ChiliPiperMeetingLocationAskTheGuest
	| ChiliPiperMeetingLocationCalendarPlatformConference
	| ChiliPiperMeetingLocationDefinedInMeetingType
	| ChiliPiperMeetingLocationGoToMeetingLink
	| ChiliPiperMeetingLocationGongLink
	| ChiliPiperMeetingLocationHostsDefaultConferenceDetails
	| ChiliPiperMeetingLocationHostsDefaultPhysicalLocation
	| ChiliPiperMeetingLocationRingCentralLink
	| ChiliPiperMeetingLocationTeamsMeetingLink
	| ChiliPiperMeetingLocationWebexLink
	| ChiliPiperMeetingLocationZoomOneTimeLink;

export type ChiliPiperMeetingLocationHost = string;

export type ChiliPiperMeetingLocationAskTheGuest = {
	index?: number | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationCalendarPlatformConference = {
	index?: number | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationDefinedInMeetingType = {
	index?: number | null;
	value?: string | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationGoToMeetingLink = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationGongLink = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationHostsDefaultConferenceDetails = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationHostsDefaultPhysicalLocation = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationRingCentralLink = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationTeamsMeetingLink = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationWebexLink = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocationZoomOneTimeLink = {
	index?: number | null;
	host?: ChiliPiperMeetingLocationHost | null;
	type?: string | null;
};

export type ChiliPiperMeetingLocations = {
	default?: ChiliPiperMeetingLocation | null;
	/** Additional selectable meeting locations offered alongside the default. */
	others?: Array<ChiliPiperMeetingLocation> | null;
};

export type ChiliPiperMeetingPrepBrief = {
	status?: ChiliPiperMeetingPrepBriefStatus | null;
	/** Generated brief text; present only once the status is Ready. */
	content?: string | null;
	/** Explanation when the brief was not produced, e.g. why it was skipped or failed. */
	reason?: string | null;
	/** Title of the meeting invite the brief was generated for. */
	inviteTitle?: string | null;
};

export type ChiliPiperMeetingPrepBriefConfig = {
	id?: ChiliPiperMeetingBriefId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Brief name shown in the Meeting Prep admin UI. */
	name?: string | null;
	/** Optional admin-facing description of the brief. */
	description?: string | null;
	/** Title of the calendar event that carries the brief. */
	inviteTitle?: string | null;
	/** Instructions the AI follows to write the brief. */
	prompt?: string | null;
	/** Meeting types this brief runs for. A meeting type can be in at most one brief. */
	meetingTypeIds?: Array<string> | null;
	/** Whether the brief may search the web. */
	webSearch?: boolean | null;
	crm?: ChiliPiperMeetingPrepCrm | null;
	/** Enrichment providers the brief may query. */
	enrichmentProviders?: Array<ChiliPiperMeetingPrepEnrichmentProvider> | null;
	/** Clay tables the brief may query; empty disables Clay. */
	clayTables?: Array<ChiliPiperMeetingPrepClayTable> | null;
	guestDataScope?: ChiliPiperMeetingPrepGuestDataScope | null;
	recipients?: ChiliPiperMeetingPrepRecipients | null;
	/** Where the brief is delivered; at least one. */
	deliveryChannels?: Array<ChiliPiperMeetingPrepDeliveryChannel> | null;
	generationTiming?: ChiliPiperMeetingPrepGenerationTiming | null;
	/** How long before the meeting generation starts; present only for BeforeMeeting timing. */
	generationLeadTime?: string | null;
	/** Last modification time. */
	updatedAt?: string | null;
};

export type ChiliPiperMeetingPrepBriefStatus = string;

export type ChiliPiperMeetingPrepClayTable = {
	id?: string | null;
	/** What the table contains; the brief agent reads it to decide when to query it. */
	description?: string | null;
};

export type ChiliPiperMeetingPrepCrm =
	| ChiliPiperMeetingPrepCrmHubspot
	| ChiliPiperMeetingPrepCrmNoCrm
	| ChiliPiperMeetingPrepCrmSalesforce;

export type ChiliPiperMeetingPrepCrmHubspot = {
	contact?: boolean | null;
	company?: boolean | null;
	relatedDeals?: boolean | null;
	relatedTickets?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMeetingPrepCrmNoCrm = {
	type?: string | null;
};

export type ChiliPiperMeetingPrepCrmSalesforce = {
	lead?: boolean | null;
	contact?: boolean | null;
	account?: boolean | null;
	relatedOpportunities?: boolean | null;
	relatedCases?: boolean | null;
	type?: string | null;
};

export type ChiliPiperMeetingPrepDeliveryChannel = string;

export type ChiliPiperMeetingPrepEnrichmentProvider = string;

export type ChiliPiperMeetingPrepGenerationTiming = string;

export type ChiliPiperMeetingPrepGuestDataScope = string;

export type ChiliPiperMeetingPrepMeetingTypeUsage = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	briefId?: ChiliPiperMeetingBriefId | null;
	/** Name of that brief. */
	briefName?: string | null;
};

export type ChiliPiperMeetingPrepRecipients = string;

export type ChiliPiperMeetingStartTime = {
	/** Bookable slot start time. */
	startTime?: string | null;
	/** Attendees available at this start time, each with how they were assigned. */
	attendees?: Array<ChiliPiperRequestedAttendee> | null;
};

export type ChiliPiperMeetingType = {
	/** Unique meeting-type identifier. */
	id?: ChiliPiperMeetingTypeId | null;
	/** Workspace the meeting type belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Internal meeting-type name; not shown to guests on the invite. */
	name?: string | null;
	/** Internal description; not shown to guests (see inviteDescription). */
	description?: string | null;
	/** Calendar-invite subject shown to the guest; supports {!CP.Object.Field} merge tags. */
	inviteTitle?: string | null;
	/** Calendar-invite body shown to the guest; supports {!CP.Object.Field} merge tags. */
	inviteDescription?: string | null;
	status?: ChiliPiperMeetingTypeStatus | null;
	/** Convenience flag; true iff status is Active. */
	isActive?: boolean | null;
	/** Meeting length. */
	duration?: string | null;
	location?: ChiliPiperMeetingLocations | null;
	buffers?: ChiliPiperMeetingBuffers | null;
	meetingLimit?: ChiliPiperMeetingBookingLimit | null;
	sharedWith?: ChiliPiperSharedWith | null;
	/** Reminders attached to the meeting type; null on the list path (ids only, not fetched). */
	reminders?: Array<ChiliPiperReminder> | null;
	availability?: ChiliPiperMeetingTypeAvailability | null;
	schedule?: ChiliPiperMeetingTypeSchedule | null;
	assigneesMeetingLimit?: ChiliPiperAssigneesMeetingLimit | null;
};

export type ChiliPiperMeetingTypeAvailability = {
	/** Minimum scheduling notice: no slot starts sooner than this from now. */
	minimumNotice?: string | null;
	/** How far in advance guests can book (rolling window from now). */
	bookingWindow?: string | null;
	slotIncrement?: ChiliPiperSlotIncrement | null;
};

export type ChiliPiperMeetingTypeId = string;

export type ChiliPiperMeetingTypeRef = {
	/** Referenced meeting-type identifier. */
	id?: ChiliPiperMeetingTypeId | null;
	/** Version token (last-modified instant) of the referenced meeting type. */
	timestamp?: string | null;
};

export type ChiliPiperMeetingTypeSchedule =
	| ChiliPiperMeetingTypeScheduleFixed
	| ChiliPiperMeetingTypeScheduleHostWorkingHours;

export type ChiliPiperMeetingTypeScheduleFixed = {
	workingHours?: ChiliPiperWorkingHours | null;
	/** IANA timezone of the working hours; null means each host's own timezone. */
	timezone?: string | null;
	/** Show slots to the guest in the schedule timezone; needs a timezone. */
	forceGuestTimezone?: boolean | null;
	/** First date the schedule applies (inclusive); null means no start limit. */
	activeFrom?: string | null;
	/** Last date the schedule applies (inclusive); null means no end limit. */
	activeTo?: string | null;
	type?: string | null;
};

export type ChiliPiperMeetingTypeScheduleHostWorkingHours = {
	type?: string | null;
};

export type ChiliPiperMeetingTypeStatus = string;

export type ChiliPiperNoMatchBehaviour =
	| ChiliPiperNoMatchBehaviourAlwaysCreateLead
	| ChiliPiperNoMatchBehaviourCreateContactOrLead
	| ChiliPiperNoMatchBehaviourCreateLead
	| ChiliPiperNoMatchBehaviourDoNothing;

export type ChiliPiperNoMatchBehaviourAlwaysCreateLead = {
	type?: string | null;
};

export type ChiliPiperNoMatchBehaviourCreateContactOrLead = {
	type?: string | null;
};

export type ChiliPiperNoMatchBehaviourCreateLead = {
	type?: string | null;
};

export type ChiliPiperNoMatchBehaviourDoNothing = {
	type?: string | null;
};

export type ChiliPiperNonCatchAllRoute =
	| ChiliPiperNonCatchAllRouteRuleRoute
	| ChiliPiperNonCatchAllRouteSpamCheckRoute;

export type ChiliPiperNonCatchAllRouteRuleRoute = {
	id?: ChiliPiperRuleId | null;
	ruleIds?: Array<ChiliPiperRuleId> | null;
	ruleType?: ChiliPiperRuleType | null;
	yes?: ChiliPiperYesActions | null;
	type?: string | null;
};

export type ChiliPiperNonCatchAllRouteSpamCheckRoute = {
	yes?: ChiliPiperYesActions | null;
	settings?: ChiliPiperSpamCheckSettings | null;
	type?: string | null;
};

export type ChiliPiperNonEmptyListMatchingCondition =
	Array<ChiliPiperMatchingCondition>;

export type ChiliPiperNonEmptyListNonOwnershipConditionsRequest =
	Array<ChiliPiperNonOwnershipConditionsRequest>;

export type ChiliPiperNonEmptyListOwnershipConditionsRequest =
	Array<ChiliPiperOwnershipConditionsRequest>;

export type ChiliPiperNonOwnershipConditionsRequest =
	| ChiliPiperNonOwnershipConditionsRequestConditionGroup
	| ChiliPiperNonOwnershipConditionsRequestEvaluableCondition
	| ChiliPiperNonOwnershipConditionsRequestObjectExistsCondition
	| ChiliPiperNonOwnershipConditionsRequestSingleParameterCondition
	| ChiliPiperNonOwnershipConditionsRequestStaticValueCondition
	| ChiliPiperNonOwnershipConditionsRequestValueCondition;

export type ChiliPiperNonOwnershipConditionsRequestConditionGroup = {
	id?: ChiliPiperConditionGroupId | null;
	name?: ChiliPiperOptionString | null;
	operator?: ChiliPiperLogicalOperator | null;
	conditions?: ChiliPiperNonEmptyListNonOwnershipConditionsRequest | null;
	type?: string | null;
};

export type ChiliPiperNonOwnershipConditionsRequestEvaluableCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	evaluable?: ChiliPiperEvaluable | null;
	type?: string | null;
};

export type ChiliPiperNonOwnershipConditionsRequestObjectExistsCondition = {
	conditionId?: ChiliPiperConditionId | null;
	reference?: ChiliPiperDataObjectReference | null;
	/** Whether the condition matches when the referenced object exists (true) or is absent (false). */
	exists?: boolean | null;
	type?: string | null;
};

export type ChiliPiperNonOwnershipConditionsRequestSingleParameterCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperSingleOperator | null;
	type?: string | null;
};

export type ChiliPiperNonOwnershipConditionsRequestStaticValueCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	value?: ChiliPiperStaticValue | null;
	type?: string | null;
};

export type ChiliPiperNonOwnershipConditionsRequestValueCondition = {
	conditionId?: ChiliPiperConditionId | null;
	lhsReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	rhsReference?: ChiliPiperDataReference | null;
	type?: string | null;
};

/** Standard CRM object name, e.g. "Account", "Contact", "Lead", "Opportunity", "Case". Use for direct conditions on any Salesforce/CRM object. Do NOT use MatchedAccount/MatchedContact/etc. here — those are special matching-config references. */
export type ChiliPiperNormalDataObject = string;

export type ChiliPiperOperator = string;

export type ChiliPiperOptionChiliProduct = ChiliPiperChiliProduct;

export type ChiliPiperOptionOwnershipReference = ChiliPiperOwnershipReference;

export type ChiliPiperOptionString = string;

export type ChiliPiperOptionTeamId = ChiliPiperTeamId;

export type ChiliPiperOrchestratorFlow = {
	name?: string | null;
	/** The number of the latest saved version. */
	version?: number | null;
	active?: boolean | null;
	/** The version that runs. It can be older than `version`. Not set: no version runs. */
	activeVersion?: number | null;
	/** The trigger first, then each branch to its end, in the order of the outputs. */
	nodes?: Array<ChiliPiperOrchestratorFlowNode> | null;
};

export type ChiliPiperOrchestratorFlowNode = {
	id?: string | null;
	/** The node type, e.g. the trigger or an action. */
	type?: string | null;
	/** The node before this one. Not set on the trigger. */
	parentId?: string | null;
	/** The output of the parent that this node is attached to. */
	outputId?: string | null;
	/** The branches that leave this node. */
	outputs?: Array<ChiliPiperOrchestratorNodeOutput> | null;
};

export type ChiliPiperOrchestratorFlowNodeDetail = {
	id?: string | null;
	/** The node type, e.g. the trigger or an action. */
	type?: string | null;
	/** The node before this one. Not set on the trigger. */
	parentId?: string | null;
	/** The output of the parent that this node is attached to. */
	outputId?: string | null;
	/** The branches that leave this node. */
	outputs?: Array<ChiliPiperOrchestratorNodeOutput> | null;
	data?: ChiliPiperJsonObject | null;
};

export type ChiliPiperOrchestratorNodeOutput = {
	id?: string | null;
	label?: string | null;
	type?: ChiliPiperOrchestratorNodeOutputType | null;
	/** The node attached to this output. Not set: the output is free. */
	occupiedByNodeId?: string | null;
};

export type ChiliPiperOrchestratorNodeOutputType = string;

export type ChiliPiperOrchestratorNodeVariable = {
	/** The variable as node settings hold it. Put it in a text setting as it is. */
	token?: string | null;
	name?: string | null;
	type?: ChiliPiperOrchestratorVariableType | null;
	/** What the value means, e.g. `Email` or a CRM record, where known. */
	businessType?: string | null;
	/** The node whose output this is. */
	nodeId?: string | null;
	/** How many fields it holds. Pass its `token` as `within` to list them. */
	fieldCount?: number | null;
};

export type ChiliPiperOrchestratorNodeVariables = {
	/** At most 50 entries. Deprecated variables and fields are left out. */
	variables?: Array<ChiliPiperOrchestratorNodeVariable> | null;
	/** Set when the list was cut: how many entries were left out. Use `search` to narrow it. */
	notShown?: number | null;
};

export type ChiliPiperOrchestratorVariableType = string;

/** Tie-break ordering when two users have an equal level. Currently always "AsConfigured" upstream. */
export type ChiliPiperOrderIfEqualState = string;

export type ChiliPiperOrgIntegrationConnection = {
	integration?: ChiliPiperIntegrationService | null;
	status?: ChiliPiperIntegrationConnectionStatus | null;
};

export type ChiliPiperOutputColumnDefinition = {
	key?: ChiliPiperColumnKey | null;
	name?: ChiliPiperColumnName | null;
	context?: ChiliPiperTableOutContext | null;
	required?: boolean | null;
};

export type ChiliPiperOwnershipConditionsRequest =
	| ChiliPiperOwnershipConditionsRequestConditionGroup
	| ChiliPiperOwnershipConditionsRequestEvaluableCondition
	| ChiliPiperOwnershipConditionsRequestObjectExistsCondition
	| ChiliPiperOwnershipConditionsRequestOwnershipCondition
	| ChiliPiperOwnershipConditionsRequestSingleParameterCondition
	| ChiliPiperOwnershipConditionsRequestStaticValueCondition
	| ChiliPiperOwnershipConditionsRequestValueCondition;

export type ChiliPiperOwnershipConditionsRequestConditionGroup = {
	id?: ChiliPiperConditionGroupId | null;
	name?: ChiliPiperOptionString | null;
	operator?: ChiliPiperLogicalOperator | null;
	conditions?: ChiliPiperNonEmptyListOwnershipConditionsRequest | null;
	type?: string | null;
};

export type ChiliPiperOwnershipConditionsRequestEvaluableCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	evaluable?: ChiliPiperEvaluable | null;
	type?: string | null;
};

export type ChiliPiperOwnershipConditionsRequestObjectExistsCondition = {
	conditionId?: ChiliPiperConditionId | null;
	reference?: ChiliPiperDataObjectReference | null;
	/** Whether the condition matches when the referenced object exists (true) or is absent (false). */
	exists?: boolean | null;
	type?: string | null;
};

export type ChiliPiperOwnershipConditionsRequestOwnershipCondition = {
	conditionId?: ChiliPiperConditionId | null;
	ownership?: ChiliPiperOptionOwnershipReference | null;
	teamId?: ChiliPiperOptionTeamId | null;
	searchOwnershipBy?: ChiliPiperSearchOwnershipByDTO | null;
	type?: string | null;
};

export type ChiliPiperOwnershipConditionsRequestSingleParameterCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperSingleOperator | null;
	type?: string | null;
};

export type ChiliPiperOwnershipConditionsRequestStaticValueCondition = {
	conditionId?: ChiliPiperConditionId | null;
	dataReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	value?: ChiliPiperStaticValue | null;
	type?: string | null;
};

export type ChiliPiperOwnershipConditionsRequestValueCondition = {
	conditionId?: ChiliPiperConditionId | null;
	lhsReference?: ChiliPiperDataReference | null;
	operator?: ChiliPiperOperator | null;
	rhsReference?: ChiliPiperDataReference | null;
	type?: string | null;
};

export type ChiliPiperOwnershipHost =
	| ChiliPiperOwnershipHostAssigneeFromDistribution
	| ChiliPiperOwnershipHostAssigneeFromOwnershipRule
	| ChiliPiperOwnershipHostAssigneeFromSimpleRule
	| ChiliPiperOwnershipHostBookerIfExists;

export type ChiliPiperOwnershipHostAssigneeFromDistribution = {
	distributionId?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperOwnershipHostAssigneeFromOwnershipRule = {
	ruleId?: ChiliPiperRuleId | null;
	type?: string | null;
};

export type ChiliPiperOwnershipHostAssigneeFromSimpleRule = {
	type?: string | null;
};

export type ChiliPiperOwnershipHostBookerIfExists = {
	type?: string | null;
};

export type ChiliPiperOwnershipInvitation = {
	ownershipSettings?: ChiliPiperOwnershipSettings | null;
	host?: ChiliPiperOwnershipHost | null;
	bookerInvitation?: ChiliPiperBookerInvitation | null;
	/** Users invited to every meeting booked through this link, in addition to the routed owner. */
	alwaysInvitedUsers?: Array<ChiliPiperAlwaysInvitedUser> | null;
};

export type ChiliPiperOwnershipReference = {
	source?: ChiliPiperDataSource | null;
	object?: ChiliPiperDataObject | null;
	field?: ChiliPiperDataField | null;
};

export type ChiliPiperOwnershipSchedulingLinkDetail = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	linkId?: ChiliPiperOwnershipSchedulingLinkId | null;
	name?: string | null;
	/** URL slug of the link. */
	slug?: string | null;
	/** Meeting types offered on this link. */
	meetingTypeIds?: Array<string> | null;
	/** Ownership-based routing configuration. */
	ownership?: ChiliPiperOwnershipInvitation | null;
	distribution?: ChiliPiperDistributionInvitation | null;
	/** Custom settings for the public booking page. */
	pageConfig?: ChiliPiperLinkPageConfig | null;
	sharedWith?: ChiliPiperSharedWith | null;
	/** Public URL a guest uses to book this link. */
	bookingUrl?: string | null;
};

export type ChiliPiperOwnershipSchedulingLinkDetails = {
	/** The ownership scheduling links. */
	links?: Array<ChiliPiperOwnershipSchedulingLinkDetail> | null;
};

export type ChiliPiperOwnershipSchedulingLinkId = string;

export type ChiliPiperOwnershipSettings =
	| ChiliPiperOwnershipSettingsWithMixedRouting
	| ChiliPiperOwnershipSettingsWithSimpleRule;

export type ChiliPiperOwnershipSettingsWithMixedRouting = {
	strategies?: Array<ChiliPiperRoutingStrategy> | null;
	type?: string | null;
};

export type ChiliPiperOwnershipSettingsWithSimpleRule = {
	rule?: ChiliPiperSimpleRule | null;
	scheduleWithTeamMember?: ChiliPiperScheduleWithTeamMember | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperPaginatedResultAssignmentTableDefinitionView = {
	results?: Array<ChiliPiperAssignmentTableDefinitionView> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultChatAiGuidance = {
	results?: Array<ChiliPiperChatAiGuidance> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultChatAiIntent = {
	results?: Array<ChiliPiperChatAiIntent> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultChatConversationLog = {
	results?: Array<ChiliPiperChatConversationLog> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultDistribution = {
	results?: Array<ChiliPiperDistribution> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultDistroLogEntry = {
	results?: Array<ChiliPiperDistroLogEntry> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultEnrichmentWaterfall = {
	results?: Array<ChiliPiperEnrichmentWaterfall> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultKnowledgeBaseEntry = {
	results?: Array<ChiliPiperKnowledgeBaseEntry> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultMatchingConfigSummary = {
	results?: Array<ChiliPiperMatchingConfigSummary> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultMeetingStartTime = {
	results?: Array<ChiliPiperMeetingStartTime> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultPersonalMeetingType = {
	results?: Array<ChiliPiperPersonalMeetingType> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultRuleView = {
	results?: Array<ChiliPiperRuleView> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultTeam = {
	results?: Array<ChiliPiperTeam> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultUMTUserResponse = {
	results?: Array<ChiliPiperUMTUserResponse> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultUser = {
	results?: Array<ChiliPiperUser> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultUserIntegrationStatus = {
	results?: Array<ChiliPiperUserIntegrationStatus> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultWebExperienceLog = {
	results?: Array<ChiliPiperWebExperienceLog> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPaginatedResultWorkspace = {
	results?: Array<ChiliPiperWorkspace> | null;
	total?: number | null;
	page?: number | null;
	pageSize?: number | null;
};

export type ChiliPiperPathResult =
	| ChiliPiperPathResultFork
	| ChiliPiperPathResultLater;

export type ChiliPiperPathResultFork = {
	live?: ChiliPiperLive | null;
	later?: ChiliPiperLater | null;
	type?: string | null;
};

export type ChiliPiperPathResultLater = {
	pathId?: string | null;
	assignees?: Array<ChiliPiperAssigneeEvaluation> | null;
	meetingCreatedIn?: ChiliPiperHandoffMeetingCreatedTarget | null;
	bookerInviteSettings?: ChiliPiperHandoffBookerInviteSettings | null;
	meetingHost?: ChiliPiperHandoffMeetingHost | null;
	additionalAttendees?: Array<ChiliPiperHandoffAdditionalAttendee> | null;
	startTimes?: ChiliPiperStartTimes | null;
	duration?: string | null;
	locations?: ChiliPiperMeetingLocations | null;
	type?: string | null;
};

export type ChiliPiperPersonalMeetingType = {
	/** Unique meeting-type identifier. */
	id?: ChiliPiperMeetingTypeId | null;
	/** The owner's personal workspace the meeting type belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Internal meeting-type name; not shown to guests on the invite. */
	name?: string | null;
	/** URL slug of the personal booking page. */
	slug?: string | null;
	/** Internal description; not shown to guests (see inviteDescription). */
	description?: string | null;
	/** Calendar-invite subject shown to the guest; supports {!CP.Object.Field} merge tags. */
	inviteTitle?: string | null;
	/** Calendar-invite body shown to the guest; supports {!CP.Object.Field} merge tags. */
	inviteDescription?: string | null;
	status?: ChiliPiperMeetingTypeStatus | null;
	/** Convenience flag; true iff status is Active. */
	isActive?: boolean | null;
	/** Meeting length. */
	duration?: string | null;
	location?: ChiliPiperMeetingLocations | null;
	buffers?: ChiliPiperMeetingBuffers | null;
	meetingLimit?: ChiliPiperMeetingBookingLimit | null;
	/** Whether bookings on this personal meeting type are synced to the CRM. */
	syncToCrm?: boolean | null;
	/** Reminders attached to the meeting type; null on the list path (ids only, not fetched). */
	reminders?: Array<ChiliPiperReminder> | null;
};

export type ChiliPiperPersonalSchedulingLinkDetail = {
	/** URL slug of the link. */
	slug?: string | null;
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	/** Name of the meeting type booked through this link. */
	meetingTypeName?: string | null;
	/** Public URL a guest uses to book this link. */
	bookingUrl?: string | null;
};

export type ChiliPiperPersonalSchedulingLinkDetails = {
	/** The user's personal scheduling links. */
	links?: Array<ChiliPiperPersonalSchedulingLinkDetail> | null;
};

export type ChiliPiperPlaybookId = string;

export type ChiliPiperPlaybookState = string;

export type ChiliPiperPrimitiveColumnTypeHint =
	| ChiliPiperPrimitiveColumnTypeHintBooleanColumnType
	| ChiliPiperPrimitiveColumnTypeHintNumberColumnType
	| ChiliPiperPrimitiveColumnTypeHintStringColumnType;

export type ChiliPiperPrimitiveColumnTypeHintBooleanColumnType = {
	type?: string | null;
};

export type ChiliPiperPrimitiveColumnTypeHintNumberColumnType = {
	type?: string | null;
};

export type ChiliPiperPrimitiveColumnTypeHintStringColumnType = {
	type?: string | null;
};

export type ChiliPiperPrioritization = {
	/** Ordered list of active user IDs in the order they will receive the next assignments. This is the authoritative assignment-ordering surface; level fields are informational. */
	queue?: Array<string> | null;
	/** Users currently on vacation and skipped by the queue until they return. */
	onVacation?: Array<string> | null;
	/** Users who have reached their assignment cap for the current period and are skipped until the cap resets. */
	reachedCap?: Array<string> | null;
};

export type ChiliPiperProcessedChiliFormMapping = {
	/** CRM data-field the answer maps to. */
	dataField?: ChiliPiperDataFieldRef | null;
	/** Field's display name shown to the guest. */
	label?: string | null;
	/** Helper text shown under the field. */
	description?: string | null;
	/** Whether the guest must fill the field. */
	required?: boolean | null;
	/** A prefilled value stored on the field but not shown to the guest. */
	hidden?: string | null;
	/** Enrichment waterfall that fills this field. */
	waterfallId?: string | null;
};

export type ChiliPiperProcessedInAppButtonMapping = {
	/** CRM data-field the answer maps to. */
	dataField?: ChiliPiperDataFieldRef | null;
};

export type ChiliPiperProcessedRouterLinkMapping = {
	/** CRM data-field the answer maps to. */
	dataField?: ChiliPiperDataFieldRef | null;
	/** Field's display name shown to the guest. */
	label?: string | null;
	/** Whether the guest must fill the field. */
	required?: boolean | null;
	/** A prefilled value stored on the field but not shown to the guest. */
	hidden?: string | null;
	waterfallId?: string | null;
};

export type ChiliPiperProcessedRouterTrigger =
	| ChiliPiperProcessedRouterTriggerProcessedChiliFormTrigger
	| ChiliPiperProcessedRouterTriggerProcessedInAppButtonTrigger
	| ChiliPiperProcessedRouterTriggerProcessedRouterLinkTrigger
	| ChiliPiperProcessedRouterTriggerProcessedThirdPartyFormTrigger;

export type ChiliPiperProcessedRouterTriggerProcessedChiliFormTrigger = {
	mapping?: Array<ChiliPiperProcessedChiliFormMapping> | null;
	email?: ChiliPiperDataFieldRef | null;
	phone?: string | null;
	type?: string | null;
};

export type ChiliPiperProcessedRouterTriggerProcessedInAppButtonTrigger = {
	mapping?: Array<ChiliPiperProcessedInAppButtonMapping> | null;
	email?: ChiliPiperDataFieldRef | null;
	phone?: string | null;
	type?: string | null;
};

export type ChiliPiperProcessedRouterTriggerProcessedRouterLinkTrigger = {
	mapping?: Array<ChiliPiperProcessedRouterLinkMapping> | null;
	email?: ChiliPiperDataFieldRef | null;
	phone?: string | null;
	type?: string | null;
};

export type ChiliPiperProcessedRouterTriggerProcessedThirdPartyFormTrigger = {
	mapping?: Array<ChiliPiperConciergeFormMappingEntry> | null;
	email?: ChiliPiperDataFieldRef | null;
	phone?: string | null;
	type?: string | null;
};

export type ChiliPiperPublisherInfo = {
	publishedAt?: string | null;
	publishedBy?: ChiliPiperCallerRef | null;
};

export type ChiliPiperReassignmentType = string;

export type ChiliPiperRecordHandling =
	| ChiliPiperRecordHandlingStrict
	| ChiliPiperRecordHandlingWorkingHours;

export type ChiliPiperRecordHandlingStrict = {
	type?: string | null;
};

export type ChiliPiperRecordHandlingWorkingHours = {
	type?: string | null;
};

export type ChiliPiperRedirect =
	| ChiliPiperRedirectLanding
	| ChiliPiperRedirectNoRedirect
	| ChiliPiperRedirectUrl;

export type ChiliPiperRedirectAfterBooking = {
	/** URL the visitor is sent to after booking. */
	url?: string | null;
	/** Append the form values to the URL as query parameters (default false). */
	forwardFormDataAsQueryParams?: boolean | null;
	/** Seconds the booked page shows before the redirect; 0 redirects at once (default 5). */
	delaySeconds?: number | null;
};

export type ChiliPiperRedirectLanding = {
	forwardFormDataAsQueryParams?: boolean | null;
	delayBeforeRedirect?: string | null;
	type?: string | null;
};

export type ChiliPiperRedirectNoRedirect = {
	type?: string | null;
};

export type ChiliPiperRedirectUrl = {
	url?: string | null;
	forwardFormDataAsQueryParams?: boolean | null;
	delayBeforeRedirect?: string | null;
	type?: string | null;
};

export type ChiliPiperRelatedChildObjectRef = string;

/** Related object path in slash-separated string format: <relation1>/<relation2>/.../topObject. The topObject is the last segment; relations precede it. Example: "Account/Lead" means Lead with Account as a relation. Each segment is a SimpleDataObject (NormalDataObject, MatchedObject,… */
export type ChiliPiperRelatedDataObject = string;

export type ChiliPiperReminder = {
	/** Server-assigned reminder identifier. */
	id?: string | null;
	/** Workspace the reminder lives in; required to update or delete it. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	channel?: ChiliPiperReminderChannel | null;
	trigger?: ChiliPiperReminderTrigger | null;
	/** Internal reminder name; not shown to recipients. */
	name?: string | null;
	/** Optional subject line (used by the email channel). */
	title?: string | null;
	/** Reminder message content delivered to the recipient. */
	body?: string | null;
	sendTo?: ChiliPiperReminderSendTo | null;
	sendFrom?: ChiliPiperReminderSendFrom | null;
	smsSendFrom?: ChiliPiperReminderSmsSendFrom | null;
};

export type ChiliPiperReminderChannel = string;

export type ChiliPiperReminderSendFrom = string;

export type ChiliPiperReminderSendTo = string;

export type ChiliPiperReminderSmsSendFrom = string;

export type ChiliPiperReminderTrigger = {
	kind?: ChiliPiperReminderTriggerKind | null;
	/** Lead time before (or lag after) the meeting. */
	offset?: string | null;
};

/** When a reminder fires. */
export type ChiliPiperReminderTriggerKind = string;

export type ChiliPiperRequestedAttendee =
	| ChiliPiperRequestedAttendeeAdditionalAttendee
	| ChiliPiperRequestedAttendeeAssignedViaTeam
	| ChiliPiperRequestedAttendeeFlexibleRoundRobinAssignee
	| ChiliPiperRequestedAttendeeManuallyAssigned
	| ChiliPiperRequestedAttendeeStrictRoundRobinAssignee;

export type ChiliPiperRequestedAttendeeAdditionalAttendee = {
	userId?: ChiliPiperUserId | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRequestedAttendeeAssignedViaTeam = {
	userId?: ChiliPiperUserId | null;
	teamId?: ChiliPiperTeamId | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRequestedAttendeeFlexibleRoundRobinAssignee = {
	distributionId?: ChiliPiperDistributionId | null;
	userIds?: Array<ChiliPiperUserId> | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRequestedAttendeeManuallyAssigned = {
	userId?: ChiliPiperUserId | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRequestedAttendeeStrictRoundRobinAssignee = {
	distributionId?: ChiliPiperDistributionId | null;
	userId?: ChiliPiperUserId | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperResourceSchedulerId = string;

export type ChiliPiperRoundRobinKind = string;

export type ChiliPiperRoundRobinSchedulingLinkDetail = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	distributionId?: string | null;
	linkId?: ChiliPiperRoundRobinSchedulingLinkId | null;
	name?: string | null;
	/** URL slug of the link. */
	slug?: string | null;
	/** Meeting types offered on this link. */
	meetingTypeIds?: Array<string> | null;
	members?: Array<ChiliPiperSchedulingLinkMemberDetail> | null;
	/** Distributions assigned to this link, with per-distribution attendance and resolved members. */
	assignments?: Array<ChiliPiperDistributionAssignment> | null;
	/** Public URL a guest uses to book this link. */
	bookingUrl?: string | null;
};

export type ChiliPiperRoundRobinSchedulingLinkDetails = {
	/** The round-robin scheduling links. */
	links?: Array<ChiliPiperRoundRobinSchedulingLinkDetail> | null;
};

export type ChiliPiperRoundRobinSchedulingLinkId = string;

export type ChiliPiperRouteOutcome =
	| ChiliPiperRouteOutcomeCallRep
	| ChiliPiperRouteOutcomeContactOptions
	| ChiliPiperRouteOutcomeRedirect
	| ChiliPiperRouteOutcomeSchedule;

export type ChiliPiperRouteOutcomeCallRep = {
	liveCall?: ChiliPiperLiveCall | null;
	type?: string | null;
};

export type ChiliPiperRouteOutcomeContactOptions = {
	liveCall?: ChiliPiperLiveCall | null;
	bookMeeting?: ChiliPiperCalendarBranch | null;
	/** ContactOptions: minutes the options page waits for the visitor to choose (default 10). */
	timeoutMinutes?: number | null;
	type?: string | null;
};

export type ChiliPiperRouteOutcomeRedirect = {
	url?: string | null;
	type?: string | null;
};

export type ChiliPiperRouteOutcomeSchedule = {
	assignment?: ChiliPiperConciergeRouteAssignment | null;
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	/** Further meeting types to offer on this path beyond `meetingTypeId`, in order; omit to book only `meetingTypeId`. */
	additionalMeetingTypeIds?: Array<string> | null;
	timeout?: ChiliPiperRouteTimeout | null;
	crmActions?: Array<ChiliPiperConciergeCrmAction> | null;
	redirectAfterBooking?: ChiliPiperRedirectAfterBooking | null;
	type?: string | null;
};

export type ChiliPiperRouteTimeout = {
	/** Minutes to wait for a booking before the timeout redirect fires (default 10). */
	minutes?: number | null;
	onTimeout?: ChiliPiperTimeoutRedirect | null;
	/** Actions run when the timeout fires, e.g. a CRM field update; default none. */
	crmActions?: Array<ChiliPiperConciergeTimeoutAction> | null;
};

export type ChiliPiperRouterBranding = {
	/** Cover/header image URL for the routing page. */
	coverImage?: string | null;
	/** Heading text shown on the routing page. */
	headingText?: string | null;
	/** Default language of the routing page. */
	language?: string | null;
};

export type ChiliPiperRouterForm = {
	/** True iff the webform is a Chili form (or absent); false iff it is a third-party form (edit via thirdPartyForm). */
	representable?: boolean | null;
	/** The Chili-form fields; empty when the webform is a third-party form Edge cannot model for write. */
	fields?: Array<ChiliPiperRouterFormField> | null;
	/** Retained for backwards compatibility; now always empty since every trigger kind is editable. */
	readOnlyTriggers?: Array<string> | null;
};

export type ChiliPiperRouterFormField = {
	/** CRM data-field the answer maps to (a default field name, an internal name, or a custom-field UUID). */
	dataField?: ChiliPiperDataFieldRef | null;
	/** The field's display name shown to the guest. */
	label?: string | null;
	/** Optional helper text shown under the field. */
	description?: string | null;
	/** Whether the guest must fill the field. */
	required?: boolean | null;
	/** A prefilled value stored on the field but not shown to the guest; absent for a normal visible field. */
	hidden?: string | null;
};

export type ChiliPiperRouterId = string;

export type ChiliPiperRouterInAppButton = {
	/** The button's data-field mappings; the same shape accepted on write. */
	fields?: Array<ChiliPiperRouterInAppButtonField> | null;
};

export type ChiliPiperRouterInAppButtonField = {
	/** CRM data-field the answer maps to; the mapping as a whole must include the email field (PersonEmail). */
	dataField?: ChiliPiperDataFieldRef | null;
};

export type ChiliPiperRouterLink = {
	/** The link's field mappings; the same shape accepted on write. Any backend waterfallId is not surfaced but is preserved on update. */
	fields?: Array<ChiliPiperRouterLinkField> | null;
};

export type ChiliPiperRouterLinkField = {
	/** CRM data-field the answer maps to. */
	dataField?: ChiliPiperDataFieldRef | null;
	/** The field's display name shown to the guest. */
	label?: string | null;
	/** Whether the guest must fill the field. */
	required?: boolean | null;
	/** A prefilled value stored on the field but not shown to the guest; absent for a normal visible field. */
	hidden?: string | null;
};

export type ChiliPiperRouterResult = {
	/** Handoff router that produced these path results. */
	routerId?: ChiliPiperHandoffRouterId | null;
	/** Matched paths within the router. */
	pathResults?: Array<ChiliPiperPathResult> | null;
	/** Matched paths whose availability could not be resolved; they cannot be booked. */
	failedPaths?: Array<ChiliPiperHandoffPathFailure> | null;
};

export type ChiliPiperRouterRoutingSummary = {
	/** False when built without the full routing tree; then rows/catchAll are empty. */
	known?: boolean | null;
	/** True when the routing is exactly what Edge's create/update would produce (routing update = full replace); when false, a routing update is overlaid onto the existing tree instead. */
	representable?: boolean | null;
	/** The rule chain walked in order. */
	rows?: Array<ChiliPiperRoutingRowSummary> | null;
	catchAll?: ChiliPiperRoutingCatchAllSummary | null;
};

export type ChiliPiperRouterThirdPartyForm = {
	/** The external-field to data-field mappings; the same shape accepted on write. */
	fields?: Array<ChiliPiperRouterThirdPartyFormField> | null;
};

export type ChiliPiperRouterThirdPartyFormField = {
	/** The external form field's name as submitted (e.g. "0-1/email"). */
	formFieldName?: string | null;
	/** CRM data-field the external field maps to; the mapping as a whole must include the email field (PersonEmail). */
	dataField?: ChiliPiperDataFieldRef | null;
	/** Optional display label for when the external field name is too programmatic. */
	label?: string | null;
};

export type ChiliPiperRoutingCatchAllSummary = {
	outcome?: ChiliPiperRoutingOutcome | null;
};

export type ChiliPiperRoutingOutcome =
	| ChiliPiperRoutingOutcomeCallRep
	| ChiliPiperRoutingOutcomeContactOptions
	| ChiliPiperRoutingOutcomeCrmAction
	| ChiliPiperRoutingOutcomeOther
	| ChiliPiperRoutingOutcomeOwnerAssign
	| ChiliPiperRoutingOutcomeRedirect
	| ChiliPiperRoutingOutcomeSchedule;

export type ChiliPiperRoutingOutcomeCallRep = {
	liveCall?: ChiliPiperLiveCall | null;
	/** ContactOptions / CallRep: meeting types on this call-flow path (from any branch); null when it has none. */
	meetingTypeIds?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperRoutingOutcomeContactOptions = {
	/** ContactOptions: post-booking CRM action chain of the direct book-a-meeting branch; null when that branch is absent. */
	meeting?: Array<ChiliPiperCrmAction> | null;
	/** ContactOptions: post-booking CRM action chain run after a successful call; null when there is no call branch. */
	callSuccess?: Array<ChiliPiperCrmAction> | null;
	/** ContactOptions: CRM action chain of the call-missed branch (its booking chain or bare actions); null when absent. */
	callMissed?: Array<ChiliPiperCrmAction> | null;
	/** ContactOptions / CallRep: meeting types on this call-flow path (from any branch); null when it has none. */
	meetingTypeIds?: Array<string> | null;
	/** ContactOptions: minutes the options page waits for the prospect to choose; null when unset. */
	timeoutMinutes?: number | null;
	meetingTimeout?: ChiliPiperRoutingTimeout | null;
	callMissedTimeout?: ChiliPiperRoutingTimeout | null;
	liveCall?: ChiliPiperLiveCall | null;
	bookMeeting?: ChiliPiperCalendarBranch | null;
	type?: string | null;
};

export type ChiliPiperRoutingOutcomeCrmAction = {
	type?: string | null;
};

export type ChiliPiperRoutingOutcomeOther = {
	kind?: string | null;
	type?: string | null;
};

export type ChiliPiperRoutingOutcomeOwnerAssign = {
	type?: string | null;
};

export type ChiliPiperRoutingOutcomeRedirect = {
	url?: string | null;
	type?: string | null;
};

export type ChiliPiperRoutingOutcomeSchedule = {
	distributionId?: string | null;
	userId?: string | null;
	/** Assignment-table rule whose matched row supplies the assignee (set only for an assignment-table Schedule). */
	ruleId?: string | null;
	/** Assignment-table column whose value is used as the assignee (set only for an assignment-table Schedule). */
	columnKey?: string | null;
	meetingTypeId?: string | null;
	/** Schedule: meeting types offered on the path beyond the first (`meetingTypeId`), in order; null when the path books only one. */
	additionalMeetingTypeIds?: Array<string> | null;
	crmActions?: Array<ChiliPiperCrmAction> | null;
	timeout?: ChiliPiperRoutingTimeout | null;
	/** Schedule: assignees on the path beyond the first (reported in distributionId / userId / ruleId+columnKey / owner), in order; null when the path has one. */
	additionalAssignments?: Array<ChiliPiperConciergeRouteAssignment> | null;
	redirectAfterBooking?: ChiliPiperRedirectAfterBooking | null;
	/** Schedule: true when the first assignee is the record owner found by the path's ownership rule; null otherwise. */
	owner?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRoutingResponse = {
	/** Identifier for this routing session; pass it to the concierge-schedule endpoint to book a slot. */
	routeId?: ChiliPiperConciergeRoutingId | null;
	/** Public URL where the guest completes routing/booking. */
	routingLink?: string | null;
	url?: string | null;
	distributionId?: string | null;
	/** Ids of the distributions the guest was routed to. */
	distributionIds?: Array<string> | null;
	assignment?: ChiliPiperAssignmentInfo | null;
	/** Resolved assignees for this routing (a specific user, an owner, or a distribution). */
	assignments?: Array<ChiliPiperAssignmentInfo> | null;
	/** Milliseconds before routing times out and the timeout redirect applies. */
	timeoutInMS?: string | null;
	/** URL the guest is redirected to if routing times out. */
	timeoutRedirectUrl?: string | null;
	/** True when the matched route allows booking a meeting; schedulingData is populated only then. */
	schedulingAllowed?: boolean | null;
	schedulingData?: ChiliPiperConciergeSchedulingData | null;
};

export type ChiliPiperRoutingRowSummary = {
	/** Rule that gates this row, if any. */
	ruleId?: string | null;
	/** Backend rule kind (e.g. boolean or ownership). */
	ruleType?: string | null;
	outcome?: ChiliPiperRoutingOutcome | null;
};

export type ChiliPiperRoutingStrategy =
	| ChiliPiperRoutingStrategyDistributionBasedRouting
	| ChiliPiperRoutingStrategyRuleBasedRouting;

export type ChiliPiperRoutingStrategyDistributionBasedRouting = {
	distributionId?: ChiliPiperDistributionId | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRoutingStrategyRuleBasedRouting = {
	ruleId?: ChiliPiperRuleId | null;
	scheduleWithTeamMember?: ChiliPiperScheduleWithTeamMember | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperRoutingTimeout = {
	/** Minutes to wait for a booking before the timeout redirect fires. */
	minutes?: number | null;
	onTimeout?: ChiliPiperTimeoutRedirect | null;
	/** Ordered actions run when the timeout fires; empty when there are none. */
	crmActions?: Array<ChiliPiperCrmAction> | null;
};

export type ChiliPiperRuleBuilderVersion = string;

export type ChiliPiperRuleId = string;

export type ChiliPiperRuleType = string;

export type ChiliPiperRuleView =
	| ChiliPiperRuleViewAssignmentTableRule
	| ChiliPiperRuleViewNonOwnershipRule
	| ChiliPiperRuleViewOwnershipRule;

export type ChiliPiperRuleViewAssignmentTableRule = {
	id?: ChiliPiperRuleId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Human-readable name of the rule. */
	name?: string | null;
	assignmentTableId?: ChiliPiperAssignmentTableId | null;
	conditions?: ChiliPiperNonOwnershipConditionsRequest | null;
	ruleBuilderVersion?: ChiliPiperRuleBuilderVersion | null;
	product?: ChiliPiperOptionChiliProduct | null;
	metadata?: ChiliPiperSimpleMetadata | null;
	type?: string | null;
};

export type ChiliPiperRuleViewNonOwnershipRule = {
	id?: ChiliPiperRuleId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** Human-readable name of the rule. */
	name?: string | null;
	conditions?: ChiliPiperNonOwnershipConditionsRequest | null;
	ruleBuilderVersion?: ChiliPiperRuleBuilderVersion | null;
	product?: ChiliPiperOptionChiliProduct | null;
	metadata?: ChiliPiperSimpleMetadata | null;
	type?: string | null;
};

export type ChiliPiperRuleViewOwnershipRule = {
	id?: ChiliPiperRuleId | null;
	workspaceId?: ChiliPiperWorkspaceId | null;
	teamId?: ChiliPiperOptionTeamId | null;
	/** Human-readable name of the rule. */
	name?: string | null;
	conditions?: ChiliPiperOwnershipConditionsRequest | null;
	ruleBuilderVersion?: ChiliPiperRuleBuilderVersion | null;
	product?: ChiliPiperOptionChiliProduct | null;
	metadata?: ChiliPiperSimpleMetadata | null;
	type?: string | null;
};

export type ChiliPiperRunResourceSchedulerResponse =
	| ChiliPiperRunResourceSchedulerResponseFailed
	| ChiliPiperRunResourceSchedulerResponseTriggered;

export type ChiliPiperRunResourceSchedulerResponseFailed = {
	message?: string | null;
	type?: string | null;
};

export type ChiliPiperRunResourceSchedulerResponseTriggered = {
	startedAt?: string | null;
	type?: string | null;
};

export type ChiliPiperSalesforceCampaign = {
	id?: ChiliPiperCampaignId | null;
	/** Campaign name. */
	name?: string | null;
	/** Campaign status (e.g. Planned, In Progress, Completed, Aborted), if set. */
	status?: string | null;
	/** Campaign start date (ISO-8601, e.g. 2025-01-31), if set. */
	startDate?: string | null;
	/** Campaign end date (ISO-8601, e.g. 2025-01-31), if set. */
	endDate?: string | null;
	/** Whether the campaign is active in Salesforce. */
	active?: boolean | null;
};

export type ChiliPiperSalesforceCampaignPage = {
	/** Campaigns on this page. */
	results?: Array<ChiliPiperSalesforceCampaign> | null;
	/** Total matching campaigns; omitted for search, which does not return a total. */
	total?: number | null;
	/** Zero-based index of this page. */
	page?: number | null;
	/** Number of items requested per page. */
	pageSize?: number | null;
};

export type ChiliPiperSalesforceContactOwnershipRow = {
	object?: ChiliPiperCrmUpdateContactOwnershipTarget | null;
	/** Salesforce field that stores the owner. */
	field?: string | null;
};

export type ChiliPiperSalesforceDuplicateRule = {
	/** Salesforce record id of the duplicate rule. */
	id?: string | null;
	/** Rule API name; use it in matching.salesforceDuplicateRules. */
	developerName?: string | null;
	/** Rule label shown in Salesforce Setup. */
	label?: string | null;
	/** Salesforce object the rule applies to, e.g. Lead. */
	sobjectType?: string | null;
	/** Whether the rule is active in Salesforce. */
	isActive?: boolean | null;
	createdAt?: string | null;
	lastModifiedAt?: string | null;
};

export type ChiliPiperSalesforceDuplicateRules = {
	/** Duplicate rules defined for the requested objects. */
	rules?: Array<ChiliPiperSalesforceDuplicateRule> | null;
	/** Salesforce Setup URL of a rule; replace ${duplicateRuleId} with the rule id. */
	settingsPageUrlTemplate?: string | null;
};

export type ChiliPiperSalesforceLeadOwnershipRow = {
	/** Salesforce lead field that stores the owner. */
	field?: string | null;
};

export type ChiliPiperSalesforceObjectOwner = string;

export type ChiliPiperSalesforceTenantInfo = {
	/** Base URL of the connected Salesforce org. */
	instanceUrl?: string | null;
	/** Salesforce organization id (Org Id) of the connected org. */
	organizationId?: string | null;
	/** Whether the connected org is a Salesforce sandbox. */
	isSandbox?: boolean | null;
};

export type ChiliPiperSalesforceUser = {
	/** Email of the linked Salesforce user. */
	email?: ChiliPiperEmail | null;
	/** Identifier of the linked Salesforce user. */
	id?: ChiliPiperSalesforceUserId | null;
	/** Display name of the linked Salesforce user, when known. */
	name?: string | null;
	/** Whether the linked Salesforce user is active, when known. */
	active?: boolean | null;
};

export type ChiliPiperSalesforceUserId = string;

export type ChiliPiperSalesloftAddToCadenceResult = {
	/** Resolved Salesloft prospect id. */
	prospectId?: number | null;
	/** Resolved Salesloft user (assignee) id. */
	userId?: number | null;
	/** Cadence the prospect was added to. */
	cadenceId?: number | null;
};

export type ChiliPiperSalesloftCadence = {
	/** Salesloft cadence id; pass to integration-salesloft-add-to-cadence. */
	id?: number | null;
	/** Cadence name. */
	name?: string | null;
	/** Salesloft cadence state (e.g. active, archived, draft). */
	state?: string | null;
	/** Tags applied to the cadence. */
	tags?: Array<string> | null;
	/** Whether this is a team cadence. */
	teamCadence?: boolean | null;
	/** Whether the cadence is shared. */
	shared?: boolean | null;
	/** Whether the cadence is still a draft. */
	draft?: boolean | null;
	/** Whether the cadence is archived. */
	archived?: boolean | null;
	/** When the cadence was created. */
	createdAt?: string | null;
	/** When the cadence was last updated, if ever. */
	updatedAt?: string | null;
};

export type ChiliPiperSalesloftCadencePage = {
	/** Cadences on this page. */
	results?: Array<ChiliPiperSalesloftCadence> | null;
	/** Total number of cadences for the tenant. */
	total?: number | null;
	/** Zero-based index of this page. */
	page?: number | null;
	/** Number of items requested per page. */
	pageSize?: number | null;
};

export type ChiliPiperSalesloftCadenceStep = {
	/** Cadence step id; pass as cadenceStepId to integration-salesloft-add-to-cadence. */
	id?: number | null;
	/** Step name. */
	name?: string | null;
	/** Human-friendly step name, if set. */
	displayName?: string | null;
	/** Step type (e.g. email, phone, other). */
	stepType?: string | null;
	/** Whether the step is disabled. */
	disabled?: boolean | null;
	/** Cadence day the step runs on. */
	day?: number | null;
	/** Ordinal position of the step within its day. */
	stepNumber?: number | null;
	/** Whether multitouch is enabled for the step. */
	multitouchEnabled?: boolean | null;
	/** When the step was created. */
	createdAt?: string | null;
	/** When the step was last updated, if ever. */
	updatedAt?: string | null;
};

export type ChiliPiperSalesloftCadenceStepPage = {
	/** Cadence steps on this page. */
	results?: Array<ChiliPiperSalesloftCadenceStep> | null;
	/** Total number of steps in the cadence. */
	total?: number | null;
	/** Zero-based index of this page. */
	page?: number | null;
	/** Number of items requested per page. */
	pageSize?: number | null;
};

export type ChiliPiperSalesloftProspect = {
	/** Salesloft prospect id. */
	id?: number | null;
	/** Prospect email address. */
	email?: ChiliPiperEmail | null;
	/** Linked CRM record id, if the prospect is mapped to one. */
	crmId?: string | null;
	/** CRM object type of the linked record (e.g. Contact, Lead), if any. */
	crmObjectType?: string | null;
};

export type ChiliPiperSalesloftProspectLookup = {
	prospect?: ChiliPiperSalesloftProspect | null;
};

export type ChiliPiperSalesloftUser = {
	/** Salesloft user id. */
	id?: number | null;
	/** User's email address. */
	email?: ChiliPiperEmail | null;
	/** User's display name, if set. */
	name?: string | null;
	/** User's first name, if set. */
	firstName?: string | null;
	/** User's last name, if set. */
	lastName?: string | null;
	/** When the user was created. */
	createdAt?: string | null;
	/** When the user was last updated, if ever. */
	updatedAt?: string | null;
};

export type ChiliPiperSalesloftUserPage = {
	/** Users on this page. */
	results?: Array<ChiliPiperSalesloftUser> | null;
	/** Total number of Salesloft users for the tenant. */
	total?: number | null;
	/** Zero-based index of this page. */
	page?: number | null;
	/** Number of items requested per page. */
	pageSize?: number | null;
};

export type ChiliPiperSanitizedAssigneeSelection =
	| ChiliPiperFromDistribution
	| ChiliPiperSanitizedAssigneeSelectionUser
	| ChiliPiperSanitizedAssigneeSelectionUserFromDistribution;

export type ChiliPiperSanitizedAssigneeSelectionUser = {
	id?: string | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperSanitizedAssigneeSelectionUserFromDistribution = {
	user?: string | null;
	distributionId?: string | null;
	algorithm?: ChiliPiperRoundRobinKind | null;
	teamRef?: ChiliPiperTeamRef | null;
	vacations?: Array<string> | null;
	required?: boolean | null;
	type?: string | null;
};

export type ChiliPiperScheduleMeetingResult =
	| ChiliPiperScheduleMeetingResultFailure
	| ChiliPiperScheduleMeetingResultSuccess;

export type ChiliPiperScheduleMeetingResultFailure = {
	details?: ChiliPiperJsonValue | null;
	type?: string | null;
};

export type ChiliPiperScheduleMeetingResultSuccess = {
	meetingId?: ChiliPiperMeetingId | null;
	assigneeIds?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperScheduleSimpleResponse = {
	/** Meeting type selected for the booking. */
	meetingTypeId?: ChiliPiperMeetingTypeId | null;
	host?: ChiliPiperExpectedHost | null;
	/** Assignees selected for the meeting. */
	selectedAssignees?: Array<ChiliPiperSanitizedAssigneeSelection> | null;
	/** Extra attendees added to the meeting. */
	additionalAttendees?: Array<ChiliPiperHandoffAdditionalAttendee> | null;
	scheduleMeetingResult?: ChiliPiperScheduleMeetingResult | null;
};

export type ChiliPiperScheduleWithTeamMember = string;

export type ChiliPiperSchedulingActions = {
	redirect?: ChiliPiperRedirect | null;
	/** CRM/notification actions executed after a meeting is scheduled. */
	actions?: Array<ChiliPiperExecutableAction> | null;
};

export type ChiliPiperSchedulingLinkInitResponse = {
	/** Opaque session id to pass to the schedule endpoint to complete booking. */
	routeId?: string | null;
	/** Resolved meeting type for this session. */
	meetingTypeRef?: ChiliPiperMeetingTypeRef | null;
	/** Meeting length used to compute the returned slots. */
	duration?: string | null;
	/** Available meeting locations to choose from. */
	locations?: ChiliPiperMeetingLocations | null;
	/** Bookable start times; present when the StartTimes output was requested. */
	startTimes?: Array<ChiliPiperMeetingStartTime> | null;
	/** Per-user reasons availability could not be computed, keyed by user id. */
	failures?: ChiliPiperMapRefinedStringRefinementV | null;
	/** Rendered suggested-times widget; present when that output was requested. */
	suggestedTimesWidget?: ChiliPiperSuggestedTimesWidget | null;
	/** One-time booking link; present when that output was requested. */
	singleUseLink?: ChiliPiperSingleUseLink | null;
	/** Guest form fields to collect before booking. */
	formFields?: Array<ChiliPiperFormField> | null;
};

export type ChiliPiperSchedulingLinkMemberDetail = {
	/** Member's email address; absent if not available. */
	email?: string | null;
	id?: ChiliPiperUserId | null;
	name?: string | null;
	/** Member's personal booking-page slug; absent if they have none. */
	slug?: string | null;
};

export type ChiliPiperSchedulingLinkScheduleResponseSuccess = {
	/** Id of the meeting created by the booking. */
	meetingId?: ChiliPiperMeetingId | null;
};

export type ChiliPiperSchedulingSettings = {
	assignments?: Array<ChiliPiperAssignment> | null;
	meetingTypeIds?: Array<ChiliPiperMeetingTypeId> | null;
	meetingCreatedTarget?: ChiliPiperMeetingCreatedTarget | null;
	bookerInviteSettings?: ChiliPiperBookerInviteSettings | null;
	meetingHost?: ChiliPiperMeetingHost | null;
	additionalAttendees?: Array<ChiliPiperAdditionalAttendee> | null;
	additionalNotificationRecipients?: Array<string> | null;
	scheduling?: ChiliPiperSchedulingActions | null;
	timeout?: ChiliPiperTimeoutActions | null;
};

export type ChiliPiperSearchOwnershipByDTO = string;

export type ChiliPiperSelectSimpleResponse = {
	suggestedTimesWidget?: ChiliPiperSuggestedTimesWidget | null;
	singleUseLink?: ChiliPiperSingleUseLink | null;
};

export type ChiliPiperSharedWith =
	| ChiliPiperSharedWithTeams
	| ChiliPiperSharedWithWorkspace;

export type ChiliPiperSharedWithTeams = {
	teamIds?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperSharedWithWorkspace = {
	type?: string | null;
};

export type ChiliPiperSimpleMetadata = {
	createdAt?: string | null;
	createdBy?: ChiliPiperCallerRef | null;
	updatedAt?: string | null;
	updatedBy?: ChiliPiperCallerRef | null;
	revision?: number | null;
};

export type ChiliPiperSimpleRule =
	| ChiliPiperSimpleRuleHubspotSimpleRule
	| ChiliPiperSimpleRuleSalesforceSimpleRule;

export type ChiliPiperSimpleRuleHubspotSimpleRule = {
	ownershipObject?: Array<ChiliPiperHubspotObjectOwner> | null;
	teamId?: ChiliPiperTeamId | null;
	type?: string | null;
};

export type ChiliPiperSimpleRuleSalesforceSimpleRule = {
	ownershipObject?: Array<ChiliPiperSalesforceObjectOwner> | null;
	teamId?: ChiliPiperTeamId | null;
	type?: string | null;
};

export type ChiliPiperSingleOperator = string;

export type ChiliPiperSingleUseLink = {
	/** One-time booking URL the guest can use to complete scheduling. */
	url?: string | null;
};

export type ChiliPiperSlackUser = {
	/** Slack user id of the linked Slack user. */
	id?: string | null;
	/** Email of the linked Slack user, when known. */
	email?: string | null;
	/** Display name of the linked Slack user, when known. */
	name?: string | null;
};

export type ChiliPiperSlotIncrement =
	| ChiliPiperSlotIncrementDynamic
	| ChiliPiperSlotIncrementFixed;

export type ChiliPiperSlotIncrementDynamic = {
	type?: string | null;
};

export type ChiliPiperSlotIncrementFixed = {
	every?: string | null;
	type?: string | null;
};

export type ChiliPiperSpamCheckSettings = {
	/** Whether the computed spam score is written to a CRM data field. */
	writeToDataField?: boolean | null;
};

export type ChiliPiperStartTime = {
	/** The bookable slot start time. */
	startTime?: string | null;
	/** use attendees (unified RequestedAttendee model) */
	availableFlexibleAttendees?: Array<ChiliPiperFlexibleRoundRobin> | null;
	/** Attendees eligible for this slot (unified RequestedAttendee model). */
	attendees?: Array<ChiliPiperRequestedAttendee> | null;
};

export type ChiliPiperStartTimes = {
	meetingTypeRef?: ChiliPiperMeetingTypeRef | null;
	/** use startTimes[].attendees (unified RequestedAttendee model) */
	strictAttendees?: Array<ChiliPiperStrictRoundRobin> | null;
	/** Bookable start times computed from assignee availability. */
	startTimes?: Array<ChiliPiperStartTime> | null;
	failures?: ChiliPiperMapRefinedStringRefinementV | null;
};

export type ChiliPiperStaticValue = ChiliPiperJsonValue;

export type ChiliPiperStrictRoundRobin = {
	/** Distribution the assignee was drawn from. */
	distributionId?: ChiliPiperDistributionId | null;
	/** The selected assignee. */
	userId?: ChiliPiperUserId | null;
};

export type ChiliPiperSuggestedTimesWidget = {
	/** Pre-rendered HTML snippet displaying the suggested time slots. */
	html?: string | null;
	/** Identifiers of the suggested slots embedded in the widget. */
	slotIds?: Array<string> | null;
};

export type ChiliPiperTableOut =
	| ChiliPiperTableOutDistributionAssignment
	| ChiliPiperTableOutUserAssignment;

export type ChiliPiperTableOutContext = string;

export type ChiliPiperTableOutType = string;

export type ChiliPiperTableOutDistributionAssignment = {
	distributionId?: ChiliPiperDistributionId | null;
	type?: string | null;
};

export type ChiliPiperTableOutUserAssignment = {
	userId?: ChiliPiperUserId | null;
	type?: string | null;
};

export type ChiliPiperTeam = {
	/** Unique identifier of the team. */
	id?: ChiliPiperTeamId | null;
	/** Workspace the team belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** The team's display name. */
	name?: string | null;
	/** User ids of the team's members. */
	members?: Array<string> | null;
	metadata?: ChiliPiperJsonValue | null;
};

export type ChiliPiperTeamId = string;

export type ChiliPiperTeamRef = {
	id?: ChiliPiperTeamId | null;
	revision?: number | null;
};

export type ChiliPiperTeamsUser = {
	/** Entra object id (aadObjectId) of the linked Teams user. */
	id?: string | null;
	/** Email of the linked Teams user, when known. */
	email?: string | null;
	/** Display name of the linked Teams user, when known. */
	name?: string | null;
};

export type ChiliPiperTenantData = {
	/** Unique identifier of the tenant. */
	tenantId?: ChiliPiperTenantId | null;
	/** Infrastructure cluster hosting the tenant's shard. */
	cluster?: string | null;
	/** The tenant's subdomain. */
	subdomain?: string | null;
};

export type ChiliPiperTenantId = string;

export type ChiliPiperTenantInfo =
	| ChiliPiperTenantInfoOrganization
	| ChiliPiperTenantInfoPersonal
	| ChiliPiperTenantInfoWebsitePreview;

export type ChiliPiperTenantInfoOrganization = {
	tenantData?: ChiliPiperTenantData | null;
	domains?: Array<string> | null;
	type?: string | null;
};

export type ChiliPiperTenantInfoPersonal = {
	tenantData?: ChiliPiperTenantData | null;
	email?: ChiliPiperEmail | null;
	type?: string | null;
};

export type ChiliPiperTenantInfoWebsitePreview = {
	tenantData?: ChiliPiperTenantData | null;
	websiteDomain?: string | null;
	type?: string | null;
};

export type ChiliPiperTiebreakAction = string;

export type ChiliPiperTier = string;

export type ChiliPiperTimeoutActions = {
	/** How long to wait before the timeout redirect and actions fire. */
	timeout?: string | null;
	redirect?: ChiliPiperRedirect | null;
	/** CRM/notification actions executed when routing times out. */
	actions?: Array<ChiliPiperExecutableAction> | null;
};

export type ChiliPiperTimeoutRedirect =
	| ChiliPiperTimeoutRedirectLanding
	| ChiliPiperTimeoutRedirectUrl;

export type ChiliPiperTimeoutRedirectLanding = {
	type?: string | null;
};

export type ChiliPiperTimeoutRedirectUrl = {
	url?: string | null;
	/** Seconds the page shows before the redirect; 0 redirects at once. */
	delaySeconds?: number | null;
	type?: string | null;
};

export type ChiliPiperTriggerType = string;

export type ChiliPiperUMTUserResponse = {
	/** Unique identifier of the user. */
	id?: ChiliPiperUserId | null;
	/** The user's display name. */
	name?: string | null;
	/** The user's email address. */
	email?: ChiliPiperEmail | null;
	/** Whether the user is a tenant-wide super administrator. */
	isSuperAdmin?: boolean | null;
	/** Workspaces this user manages as a workspace manager. */
	managedWorkspaces?: Array<string> | null;
	/** Teams this user manages as a team manager. */
	managedTeams?: Array<string> | null;
	/** The user's per-product entitlements and optional Good/Better/Best tier. */
	licenses?: ChiliPiperUserLicenses | null;
	/** Workspaces the user is a member of. */
	workspaces?: Array<string> | null;
	connections?: ChiliPiperUserConnections | null;
	mappings?: ChiliPiperUserIntegrationMappings | null;
	/** When the user was first invited to the tenant, if ever. */
	invitedAt?: string | null;
	/** When the most recent invite email was sent, if any. */
	inviteSentAt?: string | null;
	onboardingStatus?: ChiliPiperUserOnboardingStatus | null;
	/** Timestamp of the user's first successful login, if they have logged in. */
	firstLogin?: string | null;
	/** Timestamp of the user's most recent login, if any. */
	lastLogin?: string | null;
	extensionDownloadStatus?: ChiliPiperUserExtensionDownloadStatus | null;
	/** Teams the user belongs to, with membership details. */
	teams?: Array<ChiliPiperUserTeam> | null;
	/** The user's personal scheduling-link slug, if assigned. */
	slugs?: string | null;
	/** Per-integration timestamps of the last notification sent to the user. */
	notifiedAt?: Array<ChiliPiperUserIntegrationNotification> | null;
	personalDetails?: ChiliPiperUserPersonalDetails | null;
	metadata?: ChiliPiperSimpleMetadata | null;
	userProvisioningAutomationInfluence?: ChiliPiperUserProvisioningAutomationInfluence | null;
};

export type ChiliPiperUpdateFieldValue =
	| ChiliPiperUpdateFieldValueRelativeDay
	| ChiliPiperUpdateFieldValueRelativeMonth
	| ChiliPiperUpdateFieldValueRelativeQuarter
	| ChiliPiperUpdateFieldValueRelativeWeek
	| ChiliPiperUpdateFieldValueRelativeYear
	| ChiliPiperUpdateFieldValueStaticDate
	| ChiliPiperUpdateFieldValueStaticValue;

export type ChiliPiperUpdateFieldValueRelativeDay = {
	length?: number | null;
	offset?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperUpdateFieldValueRelativeMonth = {
	length?: number | null;
	offset?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperUpdateFieldValueRelativeQuarter = {
	offset?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperUpdateFieldValueRelativeWeek = {
	length?: number | null;
	offset?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperUpdateFieldValueRelativeYear = {
	length?: number | null;
	offset?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperUpdateFieldValueStaticDate = {
	value?: string | null;
	type?: string | null;
};

export type ChiliPiperUpdateFieldValueStaticValue = {
	value?: ChiliPiperJsonValue | null;
	type?: string | null;
};

export type ChiliPiperUser = {
	id?: ChiliPiperUserId | null;
	name?: string | null;
	/** User's email address. */
	email?: ChiliPiperEmail | null;
	/** Whether the user is a super administrator of the tenant. */
	isSuperAdmin?: boolean | null;
	/** Workspaces the user administers. */
	managedWorkspaces?: Array<string> | null;
	/** Teams the user administers. */
	managedTeams?: Array<string> | null;
	licenses?: ChiliPiperUserLicenses | null;
	salesforce?: ChiliPiperSalesforceUser | null;
	hubspot?: ChiliPiperHubspotUser | null;
	/** User's personal booking-page slug; absent if they have none. */
	slug?: string | null;
	/** All workspaces the user is a member of. */
	workspaces?: Array<string> | null;
	/** The user's personal workspace, when they have one. */
	personalWorkspaceId?: string | null;
	personalDetails?: ChiliPiperUserPersonalDetails | null;
	workingHours?: ChiliPiperWorkingHours | null;
	/** The user's configured scheduling timezone (IANA id); absent when synced from their connected calendar. Populated by user-read only. */
	timezone?: string | null;
};

export type ChiliPiperUserAvailability = string;

export type ChiliPiperUserAvailabilityConfigured = {
	userId?: ChiliPiperUserId | null;
	/** True when the user has customized their availability beyond the bootstrap default (a custom schedule, or default working hours/timezone changed from 9-5). */
	availabilityConfigured?: boolean | null;
};

export type ChiliPiperUserAvailabilityToggle = {
	userId?: ChiliPiperUserId | null;
	status?: ChiliPiperAvailabilityToggleStatus | null;
};

export type ChiliPiperUserCalibration = {
	userId?: ChiliPiperUserId | null;
	/** Manual offset added to this user's computed score to bias their position in the assignment queue (signed). */
	calibration?: number | null;
};

/** Per-integration connection status for the user's linked accounts, keyed by integration service. */
export type ChiliPiperUserConnections = Record<
	string,
	ChiliPiperConnectionStatusUpdate
>;

export type ChiliPiperUserExtensionDownloadStatus = string;

export type ChiliPiperUserId = string;

/** Per-integration CRM mapping status for the user, keyed by integration service. */
export type ChiliPiperUserIntegrationMappings = Record<
	string,
	ChiliPiperMappingStatus
>;

export type ChiliPiperUserIntegrationNotification = {
	/** The integration the user was notified about. */
	integrationType?: ChiliPiperIntegrationService | null;
	/** When the notification was sent. */
	notifiedAt?: string | null;
};

export type ChiliPiperUserIntegrationStatus = {
	/** Unique identifier of the user. */
	userId?: ChiliPiperUserId | null;
	/** The user's email address. */
	email?: ChiliPiperEmail | null;
	/** The user's display name. */
	name?: string | null;
	connections?: ChiliPiperMapIntegrationServiceIntegrationConnectionStatus | null;
	mappings?: ChiliPiperMapIntegrationServiceMappingStatus | null;
	/** Per-integration timestamps of the last notification sent to the user. */
	notifiedAt?: Array<ChiliPiperUserIntegrationNotification> | null;
};

export type ChiliPiperUserInviteResponse = {
	/** Id of the newly invited user. */
	userId?: ChiliPiperUserId | null;
};

export type ChiliPiperUserLicenses = {
	/** Whether the user holds a Distro (lead-routing) license. */
	distro?: boolean | null;
	/** Whether the user holds a ChiliCal organization license. */
	chiliCalOrg?: boolean | null;
	/** Whether the user holds a Concierge license. */
	concierge?: boolean | null;
	/** Whether the user holds a Concierge Live license. */
	conciergeLive?: boolean | null;
	/** Whether the user holds a Chat license. */
	chat?: boolean | null;
	/** Whether the user holds a Handoff license. */
	handoff?: boolean | null;
	tier?: ChiliPiperTier | null;
};

export type ChiliPiperUserLimit = {
	userId?: ChiliPiperUserId | null;
	/** Maximum assignments this user may receive per reset period (non-negative). */
	limit?: number | null;
};

export type ChiliPiperUserMe = {
	tenantId?: ChiliPiperTenantId | null;
	caller?: ChiliPiperCaller | null;
};

export type ChiliPiperUserOnboardingStatus = string;

export type ChiliPiperUserPersonalDetails = {
	/** The user's email address. */
	email?: ChiliPiperEmail | null;
	/** The user's first name. */
	firstName?: string | null;
	/** The user's last name. */
	lastName?: string | null;
	/** The user's job title. */
	jobTitle?: string | null;
	/** Free-text conferencing details shown on the user's meetings. */
	conferenceDetails?: string | null;
	/** The user's location. */
	location?: string | null;
	/** The user's phone number. */
	phoneNumber?: string | null;
	/** URL of the user's profile picture. */
	imageUrl?: string | null;
	/** URL of a custom company logo shown on the user's booking pages. */
	customCompanyLogoUrl?: string | null;
};

export type ChiliPiperUserProvisioningAutomationInfluence = {
	/** Identifier of the provisioning automation governing this user. */
	id?: string | null;
	/** Display name of the provisioning automation. */
	name?: string | null;
};

export type ChiliPiperUserStatistics = {
	/** Number of assignments booked directly to this user in the current period. */
	assigned?: number | null;
	/** Number of assignments that were later cancelled. */
	cancelled?: number | null;
	/** Number of assignments where the invitee did not show up. */
	noShow?: number | null;
	/** Number of assignments that were reassigned to this user from another. */
	reassignedToThis?: number | null;
	/** Number of assignments originally made to this user that were reassigned away. */
	reassignedFromThis?: number | null;
};

export type ChiliPiperUserTeam = {
	/** Unique identifier of the team. */
	id?: ChiliPiperTeamId | null;
	/** Workspace the team belongs to. */
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** The team's display name. */
	name?: string | null;
	/** User ids of all members of the team. */
	members?: Array<string> | null;
};

export type ChiliPiperUserWeight = {
	userId?: ChiliPiperUserId | null;
	/** Relative assignment share for the user (0–10000, default 100); higher weight receives proportionally more assignments, 0 disables the user. */
	weight?: number | null;
};

export type ChiliPiperVacationBuffer = {
	/** Days before a vacation starts to stop assigning to the user. */
	daysBeforeStart?: number | null;
	/** Days before a vacation ends after which the user becomes assignable again. */
	daysBeforeEnd?: number | null;
	/** Whether vacations are recognized at all (calendars are consulted). */
	recognitionEnabled?: boolean | null;
	freshness?: ChiliPiperVacationFreshness | null;
};

/** Whether vacation state is read live (RealTime) or from cache (Cached). */
export type ChiliPiperVacationFreshness = string;

export type ChiliPiperWebExperience = {
	id?: ChiliPiperPlaybookId | null;
	workspaceId?: string | null;
	name?: string | null;
	widgetType?: ChiliPiperWidgetType | null;
	trigger?: ChiliPiperJsonValue | null;
	conversation?: ChiliPiperJsonValue | null;
	passThrough?: ChiliPiperJsonValue | null;
	languageSettings?: ChiliPiperJsonValue | null;
	draftCreator?: ChiliPiperCreatorInfo | null;
	state?: ChiliPiperPlaybookState | null;
	version?: number | null;
	publisher?: ChiliPiperPublisherInfo | null;
	/** CRMs the web experience is enabled for. */
	enabledCrms?: Array<ChiliPiperEnabledCrm> | null;
	/** Opens the Web Experience in the journey builder of the Chili Piper app. */
	builderUrl?: string | null;
};

export type ChiliPiperWebExperienceAppearance = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	source?: ChiliPiperWebExperienceAppearanceSource | null;
	/** Company name shown in the chat header; absent when not set. */
	companyName?: string | null;
	/** Color of buttons and the launcher, e.g. `#543DFF` or `rgb(84, 61, 255)` (the app default). */
	actionColor?: string | null;
	/** Color of the chat header; absent when not set, the widget then uses its own look. */
	headerColor?: string | null;
	themeMode?: ChiliPiperWebExperienceThemeMode | null;
	launcherPosition?: ChiliPiperWebExperienceLauncherPosition | null;
	/** Distance of the widget from the page side, in pixels (0-32). */
	sideSpacing?: number | null;
	/** Distance of the widget from the page bottom, in pixels (0-32). */
	bottomSpacing?: number | null;
	defaultStateDesktop?: ChiliPiperWebExperienceWidgetState | null;
	defaultStateMobile?: ChiliPiperWebExperienceWidgetState | null;
	/** Background styling: show a gradient in the chat header. */
	showHeaderGradient?: boolean | null;
	/** Background styling: animate the background while the AI is typing. */
	showAiTypingAnimation?: boolean | null;
	/** Background styling of the embedded sidebar layout; absent when not set. */
	embedSidebarAmbientLayout?: boolean | null;
	consentFooter?: ChiliPiperWebExperienceConsentFooter | null;
	dataFieldsVisibility?: ChiliPiperMapBoolean | null;
};

export type ChiliPiperWebExperienceAppearanceSource = string;

export type ChiliPiperWebExperienceCheck = {
	webExperienceId?: ChiliPiperPlaybookId | null;
	/** False when the draft cannot be read; `notAnalysedReason` says why. */
	analysed?: boolean | null;
	/** Why the draft was not analysed. */
	notAnalysedReason?: string | null;
	/** Every rule the draft breaks. A publish is rejected while this is not empty. */
	violations?: Array<ChiliPiperWebExperienceRuleViolation> | null;
	/** Codes of the rules that could not be checked; `violations` says nothing about them. */
	rulesNotChecked?: Array<ChiliPiperJourneyViolationCode> | null;
	/** Set only when `navigateTo` was sent: the nodes that Navigate to node must not jump to. */
	forbiddenJumpTargets?: Array<ChiliPiperWebExperienceForbiddenJumpTarget> | null;
};

export type ChiliPiperWebExperienceConsentFooter = {
	/** Consent text shown under the chat. */
	text?: string | null;
	/** Links shown with the footer text. */
	links?: Array<ChiliPiperWebExperienceConsentLink> | null;
};

export type ChiliPiperWebExperienceConsentLink = {
	/** Link label. */
	text?: string | null;
	/** Link target, an http(s) URL. */
	url?: string | null;
};

export type ChiliPiperWebExperienceCrmId = {
	/** The CRM the record lives in: Salesforce, Hubspot or Marketo. Disambiguates the object type across CRMs. */
	type?: string | null;
	/** CRM object: Lead, Contact or Account. */
	objectType?: string | null;
	/** CRM record id in the connected CRM. */
	value?: string | null;
};

export type ChiliPiperWebExperienceCustomTrigger = {
	/** Custom trigger id. */
	id?: string | null;
	/** HTML id of the page element; a click on it or inside it starts the journey. */
	elementId?: string | null;
	/** Id of the Chat Web Experience that starts on click. */
	journeyId?: string | null;
	status?: ChiliPiperWebExperienceCustomTriggerStatus | null;
	/** Last change, ISO-8601. */
	updatedAt?: string | null;
};

export type ChiliPiperWebExperienceCustomTriggerList = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** The workspace's custom triggers, Draft and Active. */
	customTriggers?: Array<ChiliPiperWebExperienceCustomTrigger> | null;
};

export type ChiliPiperWebExperienceCustomTriggerStatus = string;

export type ChiliPiperWebExperienceFlowType = string;

export type ChiliPiperWebExperienceForbiddenJumpTarget = {
	nodeId?: number | null;
	/** Codes of the rules that a jump to this node would break. */
	codes?: Array<ChiliPiperJourneyViolationCode> | null;
	/** The texts of those rules. */
	messages?: Array<string> | null;
};

export type ChiliPiperWebExperienceLauncherPosition = string;

export type ChiliPiperWebExperienceLog = {
	/** Anonymous visitor id for the session. */
	guestId?: ChiliPiperGuestId | null;
	/** Numeric session identifier. */
	sessionId?: number | null;
	/** Web Experience (playbook) that handled the session. */
	playbookId?: string | null;
	flowType?: ChiliPiperWebExperienceFlowType | null;
	/** Guest email, once captured during the session. */
	guestEmail?: string | null;
	/** When the session began. */
	startedAt?: string | null;
	/** The last guest interaction time (drives whether the session ended); not the last message time. */
	lastGuestInteractionAt?: string | null;
	/** Whether the session has ended. */
	ended?: boolean | null;
	/** Page URL the visitor was on when the experience engaged. */
	targetedUrl?: string | null;
	/** Page URL where the visitor responded, if different. */
	respondedUrl?: string | null;
	routingOutcome?: ChiliPiperChatRoutingOutcome | null;
	/** Id of the rule that produced the routing outcome. */
	ruleId?: string | null;
	/** Name of the rule that produced the routing outcome. */
	ruleName?: string | null;
	/** All rules evaluated during the session, in order. */
	evaluatedRules?: Array<ChiliPiperChatRuleEvaluation> | null;
	/** Full assignee roster for the session — every conversation and meeting assignee, not just the primary. */
	assignments?: Array<ChiliPiperChatAssignment> | null;
	/** Primary rep assigned to the live conversation, if routed. */
	conversationAssigneeId?: string | null;
	/** When the visitor was routed to a rep. */
	routedAt?: string | null;
	/** Whether a meeting was booked during the session. */
	meetingBooked?: boolean | null;
	/** Meetings booked during the session. */
	meetings?: Array<ChiliPiperChatConversationMeeting> | null;
	/** Linked CRM records for the session — one per connected CRM. */
	crmIds?: Array<ChiliPiperWebExperienceCrmId> | null;
	dataFields?: ChiliPiperMapString | null;
	utms?: ChiliPiperWebExperienceUtms | null;
	/** Chat only: whether the AI chat assistant handled the session; absent for non-Chat flows. */
	chatAiStarted?: boolean | null;
	/** Chat only: whether a rep joined the live chat; absent for non-Chat flows. */
	repJoined?: boolean | null;
	/** Chat only: the session's Chat AI turns in chronological order (rep messages are not stored here); absent for non-Chat flows. */
	messages?: Array<ChiliPiperChatConversationMessage> | null;
};

/** The values filled into the violation's `message`, by name. */
export type ChiliPiperWebExperienceRuleArguments = Record<string, string>;

export type ChiliPiperWebExperienceRuleViolation = {
	code?: ChiliPiperJourneyViolationCode | null;
	kind?: ChiliPiperJourneyViolationKind | null;
	nodeId?: number | null;
	exit?: ChiliPiperJourneyViolationExit | null;
	arguments?: ChiliPiperWebExperienceRuleArguments | null;
	/** The rule's text for this violation. */
	message?: string | null;
};

export type ChiliPiperWebExperienceThemeMode = string;

export type ChiliPiperWebExperienceTimeRange = {
	/** Start time, `HH:mm` (24-hour clock). */
	start?: string | null;
	/** End time, `HH:mm`, later than start; `24:00` is the end of the day. */
	end?: string | null;
};

export type ChiliPiperWebExperienceUtms = {
	/** utm_campaign value, if set. */
	campaign?: string | null;
	/** utm_source value, if set. */
	source?: string | null;
	/** utm_medium value, if set. */
	medium?: string | null;
	/** utm_term value, if set. */
	term?: string | null;
	/** utm_content value, if set. */
	content?: string | null;
};

export type ChiliPiperWebExperienceWidgetState = string;

export type ChiliPiperWebExperienceWorkingHours = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** True when the workspace has no stored working hours; the values are then the default, Monday to Friday 09:00-17:00 UTC. */
	isDefault?: boolean | null;
	/** IANA time zone of the hours, e.g. `Europe/Prague`. */
	timeZone?: string | null;
	/** Working intervals on Monday; empty = closed. */
	monday?: Array<ChiliPiperWebExperienceTimeRange> | null;
	/** Working intervals on Tuesday; empty = closed. */
	tuesday?: Array<ChiliPiperWebExperienceTimeRange> | null;
	/** Working intervals on Wednesday; empty = closed. */
	wednesday?: Array<ChiliPiperWebExperienceTimeRange> | null;
	/** Working intervals on Thursday; empty = closed. */
	thursday?: Array<ChiliPiperWebExperienceTimeRange> | null;
	/** Working intervals on Friday; empty = closed. */
	friday?: Array<ChiliPiperWebExperienceTimeRange> | null;
	/** Working intervals on Saturday; empty = closed. */
	saturday?: Array<ChiliPiperWebExperienceTimeRange> | null;
	/** Working intervals on Sunday; empty = closed. */
	sunday?: Array<ChiliPiperWebExperienceTimeRange> | null;
};

export type ChiliPiperWebhook = {
	triggerType?: ChiliPiperTriggerType | null;
	/** Destination URL the event payload is POSTed to. */
	url?: string | null;
	/** Whether the subscription is active; a disabled webhook does not fire. */
	enabled?: boolean | null;
};

export type ChiliPiperWebhooks = {
	/** All webhook subscriptions configured for the tenant. */
	webhooks?: Array<ChiliPiperWebhook> | null;
};

export type ChiliPiperWhenMatchBehaviour =
	| ChiliPiperWhenMatchBehaviourDoNothing
	| ChiliPiperWhenMatchBehaviourUpdateContactOrLead
	| ChiliPiperWhenMatchBehaviourUpdateLeadOnly;

export type ChiliPiperWhenMatchBehaviourDoNothing = {
	type?: string | null;
};

export type ChiliPiperWhenMatchBehaviourUpdateContactOrLead = {
	type?: string | null;
};

export type ChiliPiperWhenMatchBehaviourUpdateLeadOnly = {
	type?: string | null;
};

export type ChiliPiperWidgetType = string;

export type ChiliPiperWorkInterval = {
	/** Start of the working interval as a local time (HH:mm), in the schedule timezone. */
	start?: string | null;
	/** End of the working interval as a local time (HH:mm); must be after start. 00:00 means midnight at the end of the day. */
	end?: string | null;
};

export type ChiliPiperWorkingHours = {
	/** Working intervals on Monday; empty means unavailable. */
	monday?: Array<ChiliPiperWorkInterval> | null;
	/** Working intervals on Tuesday; empty means unavailable. */
	tuesday?: Array<ChiliPiperWorkInterval> | null;
	/** Working intervals on Wednesday; empty means unavailable. */
	wednesday?: Array<ChiliPiperWorkInterval> | null;
	/** Working intervals on Thursday; empty means unavailable. */
	thursday?: Array<ChiliPiperWorkInterval> | null;
	/** Working intervals on Friday; empty means unavailable. */
	friday?: Array<ChiliPiperWorkInterval> | null;
	/** Working intervals on Saturday; empty means unavailable. */
	saturday?: Array<ChiliPiperWorkInterval> | null;
	/** Working intervals on Sunday; empty means unavailable. */
	sunday?: Array<ChiliPiperWorkInterval> | null;
};

export type ChiliPiperWorkspace = {
	/** Unique identifier of the workspace. */
	id?: ChiliPiperWorkspaceId | null;
	/** Human-readable workspace name. */
	name?: string | null;
	/** Optional emoji shown as the workspace's icon. */
	emoji?: string | null;
	/** Optional URL of the workspace's logo image. */
	logo?: string | null;
	metadata?: ChiliPiperSimpleMetadata | null;
};

export type ChiliPiperWorkspaceBranding = {
	workspaceId?: ChiliPiperWorkspaceId | null;
	/** The "Follow brand styling set by the Organization admin" toggle: true when the workspace has no style of its own and shows the organization's style. */
	followOrganizationBranding?: boolean | null;
	/** True when the organization admin locks workspace branding: the booking pages show the organization's style even if the workspace has its own. The organization branding is changed in the Chili Piper app. */
	lockedByOrganization?: boolean | null;
	workspaceStyle?: ChiliPiperWorkspaceBrandingStyle | null;
	appliedStyle?: ChiliPiperWorkspaceBrandingStyle | null;
};

export type ChiliPiperWorkspaceBrandingPersonalPagesMode = string;

export type ChiliPiperWorkspaceBrandingStyle = {
	/** Primary brand color, e.g. `#FF5500`. */
	primaryColor?: string | null;
	personalPagesMode?: ChiliPiperWorkspaceBrandingPersonalPagesMode | null;
	/** Calendar screen background color. */
	calendarBackgroundColor?: string | null;
	/** Calendar screen header text color. */
	calendarHeaderTextColor?: string | null;
	/** Meeting confirmation screen background color. */
	confirmationBackgroundColor?: string | null;
	/** Meeting confirmation screen bar color. */
	confirmationBarColor?: string | null;
	/** Meeting confirmation screen text color. */
	confirmationTextColor?: string | null;
	/** Form screen background color. */
	formBackgroundColor?: string | null;
	/** Custom CSS added to the booking pages; absent when not set. */
	customCss?: string | null;
};

export type ChiliPiperWorkspaceDistributionSettings = {
	/** Whether users on vacation are calibrated out of the fairness equation so they are not penalized for time off. */
	calibrateVacation?: boolean | null;
	/** Whether a cancelled meeting credits the assignment back to the user (they move back up the queue as if unassigned). */
	creditBackCancelled?: boolean | null;
	/** Whether a no-show credits the assignment back to the user, like `creditBackCancelled`. */
	creditBackNoShow?: boolean | null;
	orderIfEqualState?: ChiliPiperOrderIfEqualState | null;
	/** When the per-period assignment counters reset. */
	resetPeriodicity?: ChiliPiperWorkspaceResetPeriodicity | null;
	/** Vacation-awareness configuration. */
	vacationBuffer?: ChiliPiperVacationBuffer | null;
};

export type ChiliPiperWorkspaceId = string;

export type ChiliPiperWorkspaceResetPeriodicity =
	| ChiliPiperWorkspaceResetPeriodicityDaily
	| ChiliPiperWorkspaceResetPeriodicityMonthly
	| ChiliPiperWorkspaceResetPeriodicityNever
	| ChiliPiperWorkspaceResetPeriodicityQuarterly
	| ChiliPiperWorkspaceResetPeriodicityWeekly
	| ChiliPiperWorkspaceResetPeriodicityYearly;

/** Counters reset at the start of every day in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityDaily = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

/** Counters reset at the start of every month in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityMonthly = {
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

/** Counters never reset automatically. */
export type ChiliPiperWorkspaceResetPeriodicityNever = {
	type?: string | null;
};

/** Counters reset every quarter; `firstMonth` (1-3) is the first month of the quarter. */
export type ChiliPiperWorkspaceResetPeriodicityQuarterly = {
	firstMonth?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

/** Counters reset every week on `dayOfWeek` (1=Monday .. 7=Sunday) in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityWeekly = {
	dayOfWeek?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

/** Counters reset once a year in `monthOfYear` (1-12) in the given time zone. */
export type ChiliPiperWorkspaceResetPeriodicityYearly = {
	monthOfYear?: number | null;
	/** IANA timezone identifier (e.g. America/New_York, Europe/London, Asia/Tokyo) */
	timeZone?: string | null;
	type?: string | null;
};

export type ChiliPiperYesActions =
	| ChiliPiperYesActionsCallRepSettings
	| ChiliPiperYesActionsDisplayContactSettings
	| ChiliPiperYesActionsRedirectActions
	| ChiliPiperYesActionsSchedulingSettings;

export type ChiliPiperYesActionsCallRepSettings = {
	meetingTypeIds?: Array<ChiliPiperMeetingTypeId> | null;
	routeCallTo?: ChiliPiperAssignment | null;
	pickUpTime?: string | null;
	maximumCallAttempts?: number | null;
	callSuccess?: ChiliPiperCallSucceededActions | null;
	callMissed?: ChiliPiperCallMissedActions | null;
	type?: string | null;
};

export type ChiliPiperYesActionsDisplayContactSettings = {
	call?: ChiliPiperCallRepSettings | null;
	meeting?: ChiliPiperSchedulingSettings | null;
	timeoutDuration?: string | null;
	type?: string | null;
};

export type ChiliPiperYesActionsRedirectActions = {
	redirect?: ChiliPiperRedirect | null;
	actions?: Array<ChiliPiperExecutableAction> | null;
	type?: string | null;
};

export type ChiliPiperYesActionsSchedulingSettings = {
	assignments?: Array<ChiliPiperAssignment> | null;
	meetingTypeIds?: Array<ChiliPiperMeetingTypeId> | null;
	meetingCreatedTarget?: ChiliPiperMeetingCreatedTarget | null;
	bookerInviteSettings?: ChiliPiperBookerInviteSettings | null;
	meetingHost?: ChiliPiperMeetingHost | null;
	additionalAttendees?: Array<ChiliPiperAdditionalAttendee> | null;
	additionalNotificationRecipients?: Array<string> | null;
	scheduling?: ChiliPiperSchedulingActions | null;
	timeout?: ChiliPiperTimeoutActions | null;
	type?: string | null;
};

export type ChiliPiperOperationInputs = {
	'assetChangeHistory.list': {
		/** Workspace to query. */
		workspace: string;
		/** Start of the time window (inclusive), ISO-8601. */
		since: string;
		/** End of the time window (inclusive), ISO-8601. Defaults to now. */
		until?: string;
		/** Filter to one asset family: `TeamEvents`, `RuleEvents` or `DistributionEvents`. */
		eventGroup?: string;
		/** Filter by event type(s), e.g. `DistributionWeightChanged` (repeatable). */
		eventTypes?: Array<string>;
		/** Filter to a single distribution. */
		distribution?: string;
		/** Filter to a single rule. */
		rule?: string;
		/** Filter to a single team. */
		team?: string;
		/** Filter to changes concerning a single user. */
		user?: string;
		/** Filter to changes made by a single actor: a user id, or a caller ref as returned in `actor` (e.g. `user/<id>`). */
		actor?: string;
		/** 0-based page number (0 or greater). Defaults to the first page. */
		page?: number;
		/** Entries per page (1 or greater). Defaults to the backend default. */
		pageSize?: number;
		/** When true, each rule update entry also carries `ruleBefore` and `ruleAfter`: the rule before and after the change. */
		includeRuleRevisions?: boolean;
	};
	'assignmentTableDefinitions.create': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		name: ChiliPiperAssignmentTableNameInput;
		inputs: Array<ChiliPiperInColumnRequestInput>;
		outputs?: Array<ChiliPiperOutColumnRequestInput>;
	};
	'assignmentTableDefinitions.delete': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** The definition's current revision, for optimistic concurrency. */
		revision: number;
	};
	'assignmentTableDefinitions.get': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
	};
	'assignmentTableDefinitions.list': {
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** Case-sensitive filter on the definition name. */
		name?: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
	};
	'assignmentTableDefinitions.replace': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** The definition's current revision, for optimistic concurrency. */
		revision: number;
		name: ChiliPiperAssignmentTableNameInput;
		inputs: Array<ChiliPiperInColumnRequestInput>;
		outputs?: Array<ChiliPiperOutColumnRequestInput>;
	};
	'assignmentTableDefinitions.updateColumn': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The stable key of the column to patch. */
		columnKey: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** The definition's current revision, for optimistic concurrency. */
		revision: number;
		newName?: string;
	};
	'assignmentTables.delete': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** The table's current revision, for optimistic concurrency. */
		revision: number;
	};
	'assignmentTables.downloadCsv': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
	};
	'assignmentTables.get': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
	};
	'assignmentTables.getByIds': {
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** One or more assignment table ids to fetch. */
		ids: Array<string>;
	};
	'assignmentTables.uploadCsv': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** Revision of the table's DEFINITION the CSV was authored against. */
		definitionRevision: number;
		/** The table's current revision; omit on the first upsert. */
		revision?: number;
		/** The raw CSV text: a header row (optional `row_name`, input column names, and a `<key>_type` + `<key>` pair per output column key, as emitted by the CSV download) plus one row per assignment-table row. */
		csv: string;
		columnNameOverrides?: ChiliPiperMapStringInput;
	};
	'assignmentTables.upsert': {
		/** The assignment table's id. */
		assignmentTableId: string;
		/** The workspace that owns the assignment table. */
		workspaceId: string;
		/** The table's current revision; omit on the first upsert. */
		revision?: number;
		table: ChiliPiperAssignmentTableInput;
		definitionRevision: number;
	};
	'availability.createToggle': {
		userId: string;
		status: ChiliPiperAvailabilityToggleInput;
	};
	'availability.getToggle': {
		/** Users to read; each is returned once with their toggle status. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'availability.listCombinedSlots': {
		expectedHost: ChiliPiperAvailabilityExpectedHostInput;
		/** Attendees to schedule; availability is the intersection of the required ones. */
		attendees: Array<ChiliPiperRequestAttendeeInput>;
		meetingTypeRef: ChiliPiperMeetingTypeRefInput;
		meetingTypeOverride?: ChiliPiperMeetingTypeOverridesInput;
		interval: ChiliPiperTimeIntervalInput;
		pagination?: ChiliPiperPaginationInput;
	};
	'availability.updateConfigured': {
		/** Users to check; each is returned with whether they have configured their availability. */
		userIds?: Array<string>;
	};
	'chat.listLogs': {
		/** Optional workspace id to filter logs by. When omitted, the logs of the whole tenant are returned. */
		workspaceId?: string;
		/** time of start such as 2025-01-08T13:46:18.681Z (ISO8601 format) */
		start: string;
		/** time of end such as 2025-01-14T13:46:18.681Z (ISO8601 format) */
		end: string;
		/** Optional chat playbook id(s) to restrict the logs to; repeatable. When omitted, all playbooks are considered. */
		playbookId?: Array<string>;
		/** Optional guest email to filter logs by (case-insensitive exact match). When omitted, all guests are considered. */
		guestEmail?: string;
		/** Optional guest id to filter logs by (exact match). When omitted, all guests are considered. */
		guestId?: string;
		/** Optional routing-rule id to filter logs by (exact match on any rule executed in the session). Stable across rule renames. When omitted, all rules are considered. */
		ruleId?: string;
		/** Optional routing-rule name to filter logs by (exact match on any rule executed in the session). When omitted, all rules are considered. */
		ruleName?: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'chat.listTranscript': {
		/** Guest whose transcript to read (exact match). Find it via chat-logs. */
		guestId: string;
		/** Boundary timestamp cursor: echo the previous page's `nextCursor.before`; omit for the latest page. */
		before?: string;
		/** Message-archive ids already returned at `before` (echo `nextCursor.seenIds`); repeatable, ignored when `before` is omitted. */
		beforeSeenId?: Array<string>;
		/** Number of messages per page (1–200, default 50). */
		pageSize?: number;
	};
	'chatAi.createAvatars': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** Name of the new avatar, 3 to 50 characters. */
		name: string;
		/** Your id for this request, to retry it safely: the same id never makes a second avatar. Omit it to get a new id. */
		requestId?: string;
	};
	'chatAi.createGuidances': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** Short name shown in the app. */
		title: string;
		/** The instruction Chat AI follows, e.g. "You are a bot for Huntress only, do not focus on Chili Piper". May use the variable ${companyName}. */
		instruction: string;
		/** Defaults to true: applies to every conversation. False: applies only where an AI node links it. */
		isGeneric?: boolean;
		/** Emoji shown next to the guidance in the app. */
		emoji?: string;
	};
	'chatAi.createIntents': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** Short name shown in the app, e.g. "Pricing question". */
		title: string;
		/** When Chat AI should trigger the intent, in plain language, e.g. "the visitor asks about price". */
		description: string;
		/** Color shown for the intent in the app, e.g. #FF8800. */
		color?: string;
		/** Data fields Chat AI fills from the conversation when the intent triggers. */
		dataFields?: Array<ChiliPiperChatAiIntentDataFieldInput>;
	};
	'chatAi.deleteGuidances': {
		/** The guidance's id. */
		guidanceId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.deleteIntents': {
		/** The intent's id. */
		intentId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.listAvatarRequests': {
		/** The avatar request's id. */
		requestId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.listAvatars': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.listGuidances': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
	};
	'chatAi.listGuidancesGet': {
		/** The guidance's id. */
		guidanceId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.listIntents': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
		/** Also list the built-in intents. Default: custom intents only. */
		includeBuiltIn?: boolean;
	};
	'chatAi.listIntentsGet': {
		/** The intent's id. */
		intentId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.listPersonality': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.listVoices': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
	};
	'chatAi.updateGuidances': {
		/** The guidance's id. */
		guidanceId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** The version you last read. When set and the guidance changed since, the update fails with 409. Omit it to update the current version. */
		version?: number;
		/** New short name. */
		title?: string;
		/** New instruction. May use the variable ${companyName}. */
		instruction?: string;
		/** True: applies to every conversation. False: applies only where an AI node links it. */
		isGeneric?: boolean;
		/** New emoji shown next to the guidance in the app. */
		emoji?: string;
	};
	'chatAi.updateIntents': {
		/** The intent's id. */
		intentId: string;
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** The version you last read. When set and the intent changed since, the update fails with 409. Omit it to update the current version. */
		version?: number;
		/** New short name; Custom intents only. */
		title?: string;
		/** New trigger description; Custom intents only. */
		description?: string;
		/** New color shown for the intent in the app, e.g. #FF8800. */
		color?: string;
		/** Replaces the data fields; an empty list removes them. Custom intents only. */
		dataFields?: Array<ChiliPiperChatAiIntentDataFieldInput>;
	};
	'chatAi.updatePersonality': {
		/** The workspace whose Chat AI is configured. */
		workspaceId: string;
		/** Name the bot introduces itself with. */
		botName?: string;
		toneOfVoice?: ChiliPiperChatAiToneOfVoiceInput;
		answerLength?: ChiliPiperChatAiAnswerLengthInput;
		avatarMode?: ChiliPiperChatAiAvatarModeInput;
		logoType?: ChiliPiperChatAiLogoTypeInput;
		/** Public http(s) URL of a new custom logo; Edge downloads it (PNG, JPEG, GIF or WebP, max 5 MB). Do not combine with logoContent. */
		logoUrl?: string;
		/** New custom logo as base64; requires logoMediaType. The whole request must stay under 128 KB, so use logoUrl for larger images. */
		logoContent?: string;
		logoMediaType?: ChiliPiperChatAiLogoMediaTypeInput;
		avatarConfig?: ChiliPiperChatAiAvatarConfigInput;
	};
	'concierge.createRoutersConcierge': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Customer-facing router name; the slug is derived from it on publish. */
		name: string;
		routing: ChiliPiperRouterRoutingInput;
		/** Chili webform guest fields; the mapping must include the email field (PersonEmail). */
		form?: Array<ChiliPiperRouterFormFieldInput>;
		/** Third-party (external) webform field mappings (externalFieldName to dataField); must include PersonEmail. Mutually exclusive with form. */
		thirdPartyForm?: Array<ChiliPiperRouterThirdPartyFormFieldInput>;
		/** In-app-button trigger field mappings; the mapping must include the email field (PersonEmail). */
		inAppButton?: Array<ChiliPiperRouterInAppButtonFieldInput>;
		/** Router-link trigger field mappings (yields a shareable Router Link URL); must include the email field (PersonEmail). */
		routerLink?: Array<ChiliPiperRouterLinkFieldInput>;
		/** Cover image, heading and language for the routing page. */
		branding?: ChiliPiperRouterBrandingInput;
		/** Per-language string overrides for the routing page. */
		localizations?: ChiliPiperMapLocaleMapStringStringInput;
		/** Ordered pre-routing steps (enrichment, spam-check) run before the routes. */
		routingSteps?: Array<ChiliPiperConciergeRoutingStepInput>;
	};
	'concierge.deleteRoutersConcierge': {
		routerId: string;
	};
	'concierge.getRoutersConcierge': {
		routerId: string;
	};
	'concierge.listCallLogs': {
		/** Id of the workspace */
		workspaceId: string;
		/** Concierge Router Id */
		routerId: string;
		/** time of start such as 2025-01-08T13:46:18.681Z (ISO8601 format) */
		start: string;
		/** time of end such as 2025-01-14T13:46:18.681Z (ISO8601 format) */
		end: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of logs per page. Defaults to 20, maximum is 100. */
		pageSize?: number;
	};
	'concierge.listLogs': {
		/** Id of the workspace */
		workspaceId: string;
		/** Concierge Router Id */
		routerId: string;
		/** time of start such as 2025-01-08T13:46:18.681Z (ISO8601 format) */
		start: string;
		/** time of end such as 2025-01-14T13:46:18.681Z (ISO8601 format) */
		end: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of logs per page. Defaults to 20, maximum is 100. */
		pageSize?: number;
	};
	'concierge.listRoutersConcierge': Record<string, never>;
	'concierge.route': {
		host?: string;
		referer?: string;
		/** Guest-submitted form values keyed by data-field name (e.g. PersonEmail), not by a label like email. Smart-parameter aliases and a third-party form's mapped field names also work; other keys are ignored. Merged with query parameters and used to match routing rules and enrich the CRM record. */
		form: ChiliPiperMapStringInput;
		options?: ChiliPiperRoutingOptionsInput;
		/** Optional scheduling window {startsAt, duration}. When set and schedulingAllowed is true, the response includes schedulingData (meetingTypeRef, duration, locations, startTimes, failures). Use the returned routeId with the concierge-schedule endpoint to book a slot. */
		interval?: ChiliPiperTimeIntervalInput;
		/** DISTRO-4529: optional per-booking override of the meeting type's fixed length {meetingDurationOverride, beforeBufferDurationOverride, afterBufferDurationOverride, availabilityIncrementOverride}, each a duration string like "15 minutes". When set, the returned slots reflect the overridden length… */
		meetingTypeOverride?: ChiliPiperMeetingTypeOverridesInput;
	};
	'concierge.routeBySlug': {
		routerSlug: string;
		host?: string;
		referer?: string;
		/** Guest-submitted form values keyed by data-field name (e.g. PersonEmail), not by a label like email. Smart-parameter aliases and a third-party form's mapped field names also work; other keys are ignored. Merged with query parameters and used to match routing rules and enrich the CRM record. */
		form: ChiliPiperMapStringInput;
		options?: ChiliPiperRoutingOptionsInput;
		/** Optional scheduling window {startsAt, duration}. When set and schedulingAllowed is true, the response includes schedulingData (meetingTypeRef, duration, locations, startTimes, failures). Use the returned routeId with the concierge-schedule endpoint to book a slot. */
		interval?: ChiliPiperTimeIntervalInput;
		/** DISTRO-4529: optional per-booking override of the meeting type's fixed length {meetingDurationOverride, beforeBufferDurationOverride, afterBufferDurationOverride, availabilityIncrementOverride}, each a duration string like "15 minutes". When set, the returned slots reflect the overridden length… */
		meetingTypeOverride?: ChiliPiperMeetingTypeOverridesInput;
	};
	'concierge.schedule': {
		routingId: string;
		/** Chosen slot start time; must be one of the startTimes returned by the routing response. */
		startTime: string;
		location?: ChiliPiperPickedMeetingLocationInput;
		/** Extra guests to add to the invite besides the primary booker. Invited by email only; their calendar availability is NOT checked. */
		additionalGuests?: Array<ChiliPiperAdditionalGuestInput>;
	};
	'concierge.updateRoutersConcierge': {
		routerId: string;
		/** New router name; omit to keep the current one. A rename re-derives the slug. */
		name?: string;
		routing?: ChiliPiperRouterRoutingUpdateInput;
		/** Full replacement of the webform with a Chili form; converts a third-party webform to Chili. Must include PersonEmail. Mutually exclusive with thirdPartyForm. */
		form?: Array<ChiliPiperRouterFormFieldInput>;
		/** Full replacement of the third-party (external) webform mappings; converts a Chili webform to third-party. Must include PersonEmail. Mutually exclusive with form. */
		thirdPartyForm?: Array<ChiliPiperRouterThirdPartyFormFieldInput>;
		/** Full replacement of the in-app-button field mappings; must include PersonEmail. */
		inAppButton?: Array<ChiliPiperRouterInAppButtonFieldInput>;
		/** Full replacement of the router-link field mappings; must include PersonEmail. */
		routerLink?: Array<ChiliPiperRouterLinkFieldInput>;
		/** Cover/heading/language, merged per sub-field (omitted sub-fields are preserved). */
		branding?: ChiliPiperRouterBrandingInput;
		/** Full replacement of the per-language overrides. */
		localizations?: ChiliPiperMapLocaleMapStringStringInput;
		/** Full replacement of the pre-routing steps; omit to keep them, empty list clears them. */
		routingSteps?: Array<ChiliPiperConciergeRoutingStepInput>;
	};
	'conciergeFolders.create': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Display name for the new folder. */
		name: string;
	};
	'conciergeFolders.delete': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Identifier of the folder to delete. */
		folderId: string;
		/** Expected current revision of the folder; the delete is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
	};
	'conciergeFolders.list': {
		/** Workspace whose folders to list. */
		workspaceId: string;
	};
	'conciergeFolders.moveMove': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		routerId: ChiliPiperRouterIdInput;
		/** Target folder id; omit (null) to clear the router's folder membership (move to ungrouped). */
		folderId?: string;
	};
	'conciergeFolders.rename': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Identifier of the folder to rename. */
		folderId: string;
		/** Expected current revision of the folder; the rename is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
		/** New display name for the folder. */
		name: string;
	};
	'conciergeFolders.updateMoveBulk': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		routerIds?: Array<string>;
		/** Target folder id; omit (null) to clear the routers' folder membership (move to ungrouped). */
		folderId?: string;
	};
	'crm.cancelCancel': {
		/** Crm Event Id */
		crmEventId: string;
	};
	'crm.createNoshow': {
		/** Crm Event Id */
		crmEventId: string;
	};
	'crm.get': {
		/** Crm Event Id */
		crmEventId: string;
	};
	'crm.getActivity': {
		/** Crm Event Id */
		crmEventId: string;
	};
	'dataFields.create': {
		/** Human-readable name of the data field. */
		label: string;
		/** Optional free-text description of the data field. */
		description?: string;
		objectType: ChiliPiperDataFieldObjectTypeInput;
		dataType: ChiliPiperDataFieldDataTypeInput;
		/** Per-CRM mappings of the data field to a concrete CRM object/field. */
		mappings?: Array<ChiliPiperDataFieldMappingInput>;
		/** Optional URL-parameter aliases for the new field (lowercase slugs matching [-0-9a-z_]+); each must be unique across the tenant's data fields. Omit to create with none. */
		smartParameters?: Array<string>;
	};
	'dataFields.delete': {
		/** The data field's reference: a custom field's UUID, or a default/internal field's stable name. */
		reference: string;
	};
	'dataFields.get': {
		/** The data field's reference: a custom field's UUID, or a default/internal field's stable name. */
		reference: string;
	};
	'dataFields.list': {
		/** Case-insensitive substring match on the field label. */
		name?: string;
		/** Only these references (repeatable): custom UUIDs or default/internal names. */
		references?: Array<string>;
		/** Only fields of these object types (repeatable). */
		objectTypes?: Array<ChiliPiperDataFieldObjectTypeInput>;
		/** Only fields of these value types (repeatable), e.g. `Picklist`, `Email`. */
		dataTypes?: Array<ChiliPiperDataFieldDataTypeNameInput>;
	};
	'dataFields.update': {
		/** The data field's reference: a custom field's UUID, or a default/internal field's stable name. */
		reference: string;
		/** New human-readable name; omit to keep the current name. */
		label?: string;
		/** New free-text description; omit to keep the current one. */
		description?: string;
		objectType?: ChiliPiperDataFieldObjectTypeInput;
		dataType?: ChiliPiperDataFieldDataTypeInput;
		/** Replacement per-CRM mappings; omit to keep the current mappings. */
		mappings?: Array<ChiliPiperDataFieldMappingInput>;
	};
	'dataFields.updateSmartParameters': {
		/** The data field's reference: a custom field's UUID, or a default/internal field's stable name. */
		reference: string;
		/** The complete desired set of URL-parameter aliases (lowercase slugs matching [-0-9a-z_]+); replaces the field's current smart parameters. Each must be unique across the tenant's data fields. Send an empty list to clear all. */
		smartParameters?: Array<string>;
	};
	'distributionGroup.get': {
		/** Id of the distribution group. */
		groupId: string;
	};
	'distributionGroup.list': {
		/** Id of the workspace */
		workspaceId: string;
	};
	'distributionHistory.list': {
		/** Workspace to query. */
		workspace: string;
		/** Start of the time window (inclusive), ISO-8601. */
		since: string;
		/** End of the time window (inclusive), ISO-8601. Defaults to now. */
		until?: string;
		/** Filter by assignment type: `Meeting` or `Record`. */
		assignmentType?: string;
		/** Filter by product(s), e.g. `Concierge` (repeatable). */
		product?: Array<string>;
		/** Filter by assignment origin(s), e.g. `DistroRouting` (repeatable). */
		origin?: Array<string>;
		/** Filter to a single router. */
		router?: string;
		/** Filter to a single route. */
		route?: string;
		/** Filter to a single rule. */
		rule?: string;
		/** Filter by rule category, e.g. `Normal`, `CatchAll`. */
		ruleCategory?: string;
		/** Filter to a single team. */
		team?: string;
		/** Filter to specific assigned users (repeatable). */
		user?: Array<string>;
		/** Filter to a single distribution. */
		distribution?: string;
		/** Require these fields to be present: any of `Distribution`, `User`, `Team` (repeatable). */
		notNull?: Array<string>;
		/** Filter by event type(s), e.g. `Created`, `Reassigned` (repeatable). */
		eventTypes?: Array<string>;
	};
	'distributions.create': {
		distributionId: string;
		/** When true, reset the distribution's assignment counters and statistics to zero. Defaults to false. */
		resetDistribution?: boolean;
		/** Replacement per-user weights (absolute values). Omit to leave weights unchanged. */
		weights?: Array<ChiliPiperUserWeightInput>;
		/** Replacement per-user manual calibration offsets. Omit to leave calibration unchanged. */
		manualCalibration?: Array<ChiliPiperUserCalibrationInput>;
		assignmentTypeConfig?: ChiliPiperDistributionAssignmentTypeConfigInput;
		/** New per-user assignment cap. Omit to leave unchanged. */
		capping?: ChiliPiperDistributedAssignmentLimitInput;
		/** Move the distribution to this team. Omit to keep the current team. */
		teamId?: string;
	};
	'distributions.createAdjust': {
		distributionId: string;
		/** When true, reset the distribution's assignment counters and statistics to zero. Defaults to false. */
		resetDistribution?: boolean;
		/** Per-user weight deltas added to current weights (signed). Omit to leave weights unchanged. */
		weights?: Array<ChiliPiperUserAdjustmentInput>;
		/** Per-user calibration deltas added to current calibration (signed). Omit to leave unchanged. */
		manualCalibration?: Array<ChiliPiperUserAdjustmentInput>;
		assignmentTypeConfig?: ChiliPiperAssignmentTypeConfigInput;
		/** Move the distribution to this team. Omit to keep the current team. */
		teamId?: string;
	};
	'distributions.createPost': {
		/** Team whose members participate in the new distribution. */
		teamId: ChiliPiperTeamIdInput;
		/** Workspace to create the distribution in. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		assignmentTypeConfig: ChiliPiperDistributionAssignmentTypeConfigInput;
		/** Initial per-user weights. Omit to use the default weight for all users. */
		weights?: Array<ChiliPiperUserWeightInput>;
		/** Initial per-user manual calibration offsets. Omit for none. */
		manualCalibration?: Array<ChiliPiperUserCalibrationInput>;
		/** Per-user assignment cap. Omit for uncapped. */
		capping?: ChiliPiperDistributedAssignmentLimitInput;
		/** Human-readable name for the distribution. */
		name: string;
	};
	'distributions.delete': {
		distributionId: string;
	};
	'distributions.getWorkspaceSettings': {
		/** Id of the workspace */
		workspaceId: string;
	};
	'distributions.list': {
		/** Restrict results to these workspaces. Omit to search all accessible workspaces. */
		workspaceIds?: Array<string>;
		/** Zero-based page index. Defaults to 0. */
		page?: number;
		/** Number of distributions per page. */
		pageSize?: number;
		/** Filter to distributions matching this name. */
		name?: string;
		assignmentType?: ChiliPiperDistributionAssignmentTypeInput;
		/** Restrict results to distributions in which any of these users is a current (not removed) member. */
		member?: Array<string>;
	};
	'distributions.updateWorkspaceSettings': {
		/** Id of the workspace */
		workspaceId: string;
		/** If set, overwrites `calibrateVacation`; omit to keep the current value. */
		calibrateVacation?: boolean;
		/** If set, overwrites `creditBackCancelled`; omit to keep the current value. */
		creditBackCancelled?: boolean;
		/** If set, overwrites `creditBackNoShow`; omit to keep the current value. */
		creditBackNoShow?: boolean;
		/** If set, replaces the whole `resetPeriodicity`; omit to keep the current value. */
		resetPeriodicity?: ChiliPiperWorkspaceResetPeriodicityInput;
		/** If set, replaces the whole `vacationBuffer`; omit to keep the current value. */
		vacationBuffer?: ChiliPiperVacationBufferInput;
	};
	'distro.activateRoutersActivate': {
		routerId: string;
	};
	'distro.createRouters': {
		/** Workspace to create the router in. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Router display name. */
		name: string;
		routing: ChiliPiperDistroRoutingInput;
	};
	'distro.deactivateRoutersDeactivate': {
		routerId: string;
		/** Force deactivation even if the router's revision is stale (default: false). */
		force?: boolean;
	};
	'distro.deleteRouters': {
		routerId: string;
	};
	'distro.getLogs': {
		/** Log id, as returned by the distro logs list endpoint. */
		logId: string;
		/** Router the log belongs to, as returned by the distro logs list endpoint. */
		routerId: string;
	};
	'distro.getRouters': {
		routerId: string;
	};
	'distro.listLogs': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
		/** Id of the workspace */
		workspaceId: string;
		/** Restrict to logs assigning any of these users. */
		userIds?: Array<string>;
		/** Restrict to logs in any of these statuses. */
		status?: Array<ChiliPiperDistroLogStatusInput>;
		/** Restrict to logs using any of these distribution methods. */
		distributionMethod?: Array<ChiliPiperDistributionMethodInput>;
		/** Free-text search across the routed record. */
		search?: string;
		/** Lower bound (inclusive) on log creation time. */
		from?: string;
		/** Upper bound (inclusive) on log creation time. */
		to?: string;
	};
	'distro.listRouters': Record<string, never>;
	'distro.updateRouters': {
		routerId: string;
		/** New router name, if changing it. */
		name?: string;
		/** New router description, if changing it. */
		description?: string;
		routing?: ChiliPiperDistroRoutingInput;
	};
	'enrichment.createWaterfall': {
		/** The workspace that owns the enrichment waterfalls. */
		workspaceId: string;
		/** Human-readable waterfall name. */
		name: string;
		/** Provider-qualified enrichment fields (from enrichment-field-list) in evaluation order; the engine tries each in turn until one resolves. */
		fields: Array<string>;
		/** The CRM data field this waterfall populates, if any (from data-field-list). */
		tiedToDataField?: string;
	};
	'enrichment.deleteWaterfall': {
		/** Waterfall id from enrichment-waterfall-list. */
		waterfallId: string;
		/** The workspace that owns the enrichment waterfalls. */
		workspaceId: string;
		/** Expected current revision (optimistic concurrency); omit to use the latest. */
		revision?: number;
	};
	'enrichment.listField': {
		/** The workspace that owns the enrichment waterfalls. */
		workspaceId: string;
	};
	'enrichment.listWaterfall': {
		/** Workspace whose enrichment waterfalls to list. */
		workspaceId: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
	};
	'enrichment.updateWaterfall': {
		/** Waterfall id from enrichment-waterfall-list. */
		waterfallId: string;
		/** The workspace that owns the enrichment waterfalls. */
		workspaceId: string;
		/** Expected current revision (optimistic concurrency); omit to use the latest. */
		revision?: number;
		/** Human-readable waterfall name. */
		name: string;
		/** Provider-qualified enrichment fields (from enrichment-field-list) in evaluation order; replaces the current list. */
		fields: Array<string>;
		/** The CRM data field this waterfall populates; omit to untie it from any data field. */
		tiedToDataField?: string;
	};
	'gdpr.createAnonymizeProspects': {
		/** Emails of the prospects to anonymize: 1–100; duplicates (ignoring case) are sent once. */
		emails: Array<ChiliPiperEmailInput>;
	};
	'gdpr.createAnonymizeProspectsByTime': {
		/** Window start, inclusive. */
		from: string;
		/** Window end, exclusive; after from and not in the future. */
		to: string;
	};
	'handoff.createRoutersHandoff': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Customer-facing router name; the slug is derived from it on publish. */
		name: string;
		routing: ChiliPiperHandoffRouterRoutingInput;
	};
	'handoff.deleteRoutersHandoff': {
		routerId: string;
	};
	'handoff.getLogs': {
		routingId: string;
	};
	'handoff.getRoutersHandoff': {
		routerId: string;
	};
	'handoff.initialize': {
		workspaceId: string;
		userId: string;
		id?: ChiliPiperLeadOrContactIdInput;
		crmExplicits?: ChiliPiperCrmExplicitsInput;
		interval: ChiliPiperTimeIntervalInput;
		routerId?: string;
		meetingTypeOverride?: ChiliPiperMeetingTypeOverridesInput;
		type: 'CrmRequest' | 'GuestEmailRequest';
		guestEmail?: ChiliPiperEmailInput;
	};
	'handoff.listLogs': {
		/** Workspace to audit. */
		workspaceId: string;
		/** Start of the routing creation time range, inclusive (ISO8601, e.g. 2026-10-01T00:00:00Z). */
		from: string;
		/** End of the routing creation time range, exclusive; at most 31 days after from. */
		to: string;
		/** Only routings that evaluated this router. */
		routerId?: string;
		/** nextCursor from the previous page. */
		cursor?: string;
		/** Page size. Defaults to 25, maximum is 100. */
		limit?: number;
	};
	'handoff.listRoutersHandoff': {
		/** Filter handoff routers by workspace ID. Omit to list across all of the tenant's workspaces. */
		workspaceId?: string;
	};
	'handoff.schedule': {
		routingId: string;
		routerId: string;
		pathId: string;
		userId: string;
		/** Chosen slot start time (preferred session-backed flow); must be one of the startTimes returned by handoff-init for this path. */
		startTime?: string;
		/** Guest's IANA timezone used when booking the slot. */
		guestTimezone?: string;
		/** optional; defaults to meeting-type default location when new session-backed flow is used */
		location?: ChiliPiperPickedMeetingLocationInput;
		/** optional extra guests (each {email}) invited as external attendees alongside the primary guest; invited by email only, their calendar availability is NOT checked */
		additionalGuests?: Array<ChiliPiperAdditionalGuestInput>;
		/** Set true to book Handoff Live: use the `live.pathId` of a Fork from init and omit startTime. The meeting starts in 1 minute with an assignee who is available now. */
		live?: boolean;
		/** Live only: which Live-path assignee takes the call. Defaults to the first available assignee in routing order. */
		assigneeId?: string;
		/** use startTime (session-backed flow); ignored when startTime is provided */
		meetingTypeId?: string;
		meetingInvite?: ChiliPiperMeetingInviteInput;
		/** use startTime (session-backed flow); ignored when startTime is provided */
		crmExplicits?: ChiliPiperCrmExplicitsInput;
		/** legacy flow only; rejected with 400 when startTime or live: true is provided. Use additionalGuests, or configure additional attendees on the handoff router */
		additionalAttendees?: Array<ChiliPiperHandoffAdditionalAttendeeInput>;
		/** use startTime (session-backed flow); ignored when startTime is provided */
		assignees?: Array<ChiliPiperWithUserInput>;
		host?: ChiliPiperExpectedHostUserInput;
		timeInterval?: ChiliPiperMainEventTimeIntervalInput;
		/** use startTime (session-backed flow); ignored when startTime is provided */
		meetingTypeRelevantAt?: string;
	};
	'handoff.select': {
		routingId: string;
		routerId: string;
		pathId: string;
		userId: string;
		/** Requested output modes (suggested times and/or a single-use link). */
		outputs: Array<ChiliPiperSelectOutputModeInput>;
		/** Guest's IANA timezone used when computing suggested times. */
		guestTimezone?: string;
	};
	'handoff.updateRoutersHandoff': {
		routerId: string;
		/** New router name; omit to keep the current one. */
		name?: string;
		routing?: ChiliPiperHandoffRouterRoutingInput;
	};
	'health.ping': Record<string, never>;
	'integrations.getConnection': {
		integration: ChiliPiperIntegrationServiceInput;
	};
	'integrations.getGongUsers': {
		/** Chili Piper user ids to resolve to their CRM user records. */
		userIds?: Array<string>;
	};
	'integrations.getHubspotTenant': Record<string, never>;
	'integrations.getHubspotUsers': {
		/** Chili Piper user ids to resolve to their CRM user records. */
		userIds?: Array<string>;
	};
	'integrations.getSalesforceTenant': Record<string, never>;
	'integrations.getSalesforceUsers': {
		/** Chili Piper user ids to resolve to their CRM user records. */
		userIds?: Array<string>;
	};
	'integrations.getSlackUsers': {
		/** Chili Piper user ids to resolve to their CRM user records. */
		userIds?: Array<string>;
	};
	'integrations.getTeamsUsers': {
		/** Chili Piper user ids to resolve to their CRM user records. */
		userIds?: Array<string>;
	};
	'integrations.listSalesforceDuplicateRules': {
		/** Salesforce objects whose duplicate rules to list, e.g. Lead, Contact, Account. */
		dataObjects: Array<string>;
	};
	'integrations.listSalesloftCadences': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'integrations.listSalesloftCadencesSteps': {
		/** Salesloft cadence id whose steps to list. */
		cadenceId: number;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'integrations.listSalesloftUsers': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'integrations.replaceGongUserMappings': Record<string, string>;
	'integrations.replaceHubspotUserMappings': Record<string, number>;
	'integrations.replaceSalesforceUserMappings': Record<string, string>;
	'integrations.replaceSlackUserMappings': Record<string, string>;
	'integrations.replaceTeamsUserMappings': Record<string, string>;
	'integrations.searchSalesloftProspect': {
		/** Prospect email to match. */
		email?: string;
		/** Prospect CRM record id to match. */
		crmId?: string;
	};
	'integrations.searchUsers': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
		/** Restrict results to users connected to these integration services. Omit for all. */
		integrations?: Array<ChiliPiperIntegrationServiceInput>;
		/** Restrict results to users whose connection status is one of these. Omit for all. */
		statuses?: Array<ChiliPiperIntegrationConnectionStatusInput>;
	};
	'integrations.updateSalesloftAddToCadence': {
		/** Salesloft cadence id to add the prospect to. */
		cadenceId: number;
		/** Prospect email; preferred when both email and CRM id are supplied. At least one of prospectEmail / prospectCrmId is required. */
		prospectEmail?: string;
		/** Prospect CRM record id (Salesforce/HubSpot), an alternative to email. At least one of prospectEmail / prospectCrmId is required. */
		prospectCrmId?: string;
		/** Email of the Salesloft user to own the cadence membership; defaults to the prospect's owner when omitted. */
		assigneeEmail?: string;
		/** CRM record id of the assignee, an alternative to assigneeEmail. */
		assigneeCrmId?: string;
		/** Cadence step to start on; defaults to the cadence's first step when omitted. */
		cadenceStepId?: number;
	};
	'knowledgeBase.deleteEntries': {
		/** The knowledge base entry's id. */
		knowledgeEntryId: string;
		/** The workspace that owns the knowledge base. */
		workspaceId: string;
	};
	'knowledgeBase.listEntries': {
		/** The workspace that owns the knowledge base. */
		workspaceId: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
	};
	'knowledgeBase.listEntriesGet': {
		/** The knowledge base entry's id. */
		knowledgeEntryId: string;
		/** The workspace that owns the knowledge base. */
		workspaceId: string;
	};
	'knowledgeBase.uploadsEntriesFile': {
		/** The workspace that owns the knowledge base. */
		workspaceId: string;
		/** File name including the extension, e.g. `pricing-faq.md`. It becomes the entry's title. */
		fileName: string;
		/** Full text content of the file (UTF-8). The request must stay under 128 KB; split larger files. */
		content: string;
		mediaType?: ChiliPiperKnowledgeBaseFileMediaTypeInput;
	};
	'matchingConfigs.create': {
		/** Matching config type, e.g. leadToAccount. */
		type: ChiliPiperMatchingConfigTypeInput;
		/** The workspace that owns the matching config. */
		workspaceId: string;
		/** Config id; omit for the workspace default config of the type. Required for child. */
		configId?: string;
		/** Human-readable name; required for child configs. */
		label?: string;
		/** Whether matching runs for this config. Default true. */
		enabled?: boolean;
		matching?: ChiliPiperMatchingTogglesInput;
		filters?: ChiliPiperMatchingConditionInput;
		/** Ordered tiebreaks (at least one). leadToAccount and deanonToAccount must include a Field tiebreak on CreatedDate or LastModifiedDate. */
		tiebreaks: Array<ChiliPiperMatchingTiebreakInput>;
		leadDomainFilters?: ChiliPiperLeadDomainFiltersInput;
		/** child only (required): Salesforce object the match starts from. */
		sourceObject?: string;
		/** child only (required): child relationship name on sourceObject, e.g. Opportunities. */
		targetObjectRelation?: string;
		/** child only (required): Salesforce object of the matched children. */
		targetObject?: string;
		/** Return no match when filters leave several candidates and tiebreaks tie. Default false. */
		doNotMatchWhenInconclusiveAfterFilters?: boolean;
	};
	'matchingConfigs.delete': {
		/** Matching config type, e.g. leadToAccount. */
		type: ChiliPiperMatchingConfigTypeInput;
		/** The workspace that owns the matching config. */
		workspaceId: string;
		/** Config id; omit for the workspace default config of the type. Required for child. */
		configId?: string;
		/** Expected current revision (optimistic concurrency); omit to use the latest. */
		revision?: number;
	};
	'matchingConfigs.get': {
		/** Matching config type, e.g. leadToAccount. */
		type: ChiliPiperMatchingConfigTypeInput;
		/** The workspace that owns the matching config. */
		workspaceId: string;
		/** Config id; omit for the workspace default config of the type. Required for child. */
		configId?: string;
	};
	'matchingConfigs.getOverrides': Record<string, never>;
	'matchingConfigs.list': {
		/** The workspace that owns the matching config. */
		workspaceId: string;
		/** Only configs of this type. */
		type?: ChiliPiperMatchingConfigTypeInput;
		/** Fuzzy filter on the config label. */
		label?: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
	};
	'matchingConfigs.update': {
		/** Matching config type, e.g. leadToAccount. */
		type: ChiliPiperMatchingConfigTypeInput;
		/** The workspace that owns the matching config. */
		workspaceId: string;
		/** Config id; omit for the workspace default config of the type. Required for child. */
		configId?: string;
		/** Expected current revision (optimistic concurrency); omit to use the latest. */
		revision?: number;
		/** New name; omit to keep. */
		label?: string;
		/** Enable or disable the config; omit to keep. */
		enabled?: boolean;
		matching?: ChiliPiperMatchingTogglesInput;
		filters?: ChiliPiperMatchingConditionInput;
		/** Set true to remove all filters. Default false. */
		removeFilters?: boolean;
		/** Replacement tiebreak list (whole list); omit to keep. */
		tiebreaks?: Array<ChiliPiperMatchingTiebreakInput>;
		leadDomainFilters?: ChiliPiperLeadDomainFiltersInput;
		/** child only: new source object; omit to keep. */
		sourceObject?: string;
		/** child only: new child relationship name; omit to keep. */
		targetObjectRelation?: string;
		/** child only: new target object; omit to keep. */
		targetObject?: string;
		/** Omit to keep. */
		doNotMatchWhenInconclusiveAfterFilters?: boolean;
	};
	'matchingConfigs.updateOverrides': {
		/** Expected current revision (optimistic concurrency); omit to use the latest. */
		revision?: number;
		/** Force useSosl in every leadToAccount config. */
		useSoslInLeadToAccount?: boolean;
		/** Force contactEmailDomainMatchingEnabled in every leadToAccount config. */
		contactEmailDomainMatchingEnabledInLeadToAccount?: boolean;
		/** Force emailEncrypted in every config that supports it. */
		emailEncrypted?: boolean;
		/** Turn lead-to-account matching on or off tenant-wide. */
		leadToAccountEnabled?: boolean;
		/** Turn prospect-to-lead matching on or off. */
		prospectToLeadMatchingEnabled?: boolean;
		/** Turn prospect-to-contact matching on or off. */
		prospectToContactMatchingEnabled?: boolean;
	};
	'meetingPrepBriefs.delete': {
		briefId: string;
		/** The workspace the brief belongs to. */
		workspaceId: string;
	};
	'meetingPrepBriefs.get': {
		briefId: string;
		/** The workspace the brief belongs to. */
		workspaceId: string;
	};
	'meetingPrepBriefs.list': {
		/** Workspace to read. Omit to read across all of the tenant's workspaces. */
		workspaceId?: string;
		/** Case-insensitive brief name filter. */
		name?: string;
	};
	'meetingPrepBriefs.listMeetingTypeUsages': {
		/** Workspace to read. Omit to read across all of the tenant's workspaces. */
		workspaceId?: string;
	};
	'meetingPrepBriefs.upsert': {
		/** Workspace the brief lives in. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Brief to update; omit to create a new brief. */
		briefId?: string;
		/** Brief name; required on create. */
		name?: string;
		/** Admin-facing description; an empty string clears it. */
		description?: string;
		/** Calendar event title for the brief; an empty string clears it. */
		inviteTitle?: string;
		/** Instructions the AI follows to write the brief; required on create. */
		prompt?: string;
		/** Full list of meeting types the brief runs for (replaces the current list). Add an id to enable Meeting Prep for that meeting type, remove it to disable. Default on create: none. */
		meetingTypeIds?: Array<string>;
		/** Allow web search. Default on create: true. */
		webSearch?: boolean;
		crm?: ChiliPiperMeetingPrepCrmInput;
		/** Enrichment providers to query. Default on create: none. */
		enrichmentProviders?: Array<ChiliPiperMeetingPrepEnrichmentProviderInput>;
		/** Clay tables to query; empty disables Clay. Default on create: none. */
		clayTables?: Array<ChiliPiperMeetingPrepClayTableInput>;
		guestDataScope?: ChiliPiperMeetingPrepGuestDataScopeInput;
		recipients?: ChiliPiperMeetingPrepRecipientsInput;
		/** Where to deliver the brief; at least one. Default on create: [CalendarEvent]. */
		deliveryChannels?: Array<ChiliPiperMeetingPrepDeliveryChannelInput>;
		generationTiming?: ChiliPiperMeetingPrepGenerationTimingInput;
		/** Lead time before the meeting (e.g. "2 hours"); required when generationTiming is BeforeMeeting. */
		generationLeadTime?: string;
	};
	'meetingReminders.create': {
		/** Workspace to create the reminder in. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		channel: ChiliPiperReminderChannelInput;
		trigger: ChiliPiperReminderTriggerInputInput;
		/** Internal reminder name; not shown to recipients. */
		name: string;
		/** Optional subject line (used by the email channel). */
		title?: string;
		/** Reminder message content delivered to the recipient. */
		body: string;
		sendTo?: ChiliPiperReminderSendToInput;
		sendFrom?: ChiliPiperReminderSendFromInput;
		smsSendFrom?: ChiliPiperReminderSmsSendFromInput;
	};
	'meetingReminders.delete': {
		reminderId: string;
		/** The workspace the reminder belongs to. */
		workspaceId: string;
	};
	'meetingReminders.list': {
		/** Filter reminders by workspace ID. Omit to list across all of the tenant's workspaces. */
		workspaceId?: string;
	};
	'meetingReminders.update': {
		reminderId: string;
		/** The workspace the reminder belongs to. */
		workspaceId: string;
		/** New internal reminder name; omit to keep the current value. */
		name?: string;
		trigger?: ChiliPiperReminderTriggerInputInput;
		/** New subject line; omit to keep the current value. */
		title?: string;
		/** New message content; omit to keep the current value. */
		body?: string;
		sendTo?: ChiliPiperReminderSendToInput;
		sendFrom?: ChiliPiperReminderSendFromInput;
		smsSendFrom?: ChiliPiperReminderSmsSendFromInput;
	};
	'meetingTypeFolders.create': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Display name for the new folder. */
		name: string;
	};
	'meetingTypeFolders.delete': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Identifier of the folder to delete. */
		folderId: string;
		/** Expected current revision of the folder; the delete is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
	};
	'meetingTypeFolders.list': {
		/** Workspace whose folders to list. */
		workspaceId: string;
	};
	'meetingTypeFolders.moveMove': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		meetingTypeId: ChiliPiperMeetingTypeIdInput;
		/** Target folder id; omit (null) to clear the meeting type's folder membership (move to ungrouped). */
		folderId?: string;
	};
	'meetingTypeFolders.rename': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Identifier of the folder to rename. */
		folderId: string;
		/** Expected current revision of the folder; the rename is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
		/** New display name for the folder. */
		name: string;
	};
	'meetingTypeFolders.updateMoveBulk': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		meetingTypeIds?: Array<string>;
		/** Target folder id; omit (null) to clear the meeting types' folder membership (move to ungrouped). */
		folderId?: string;
	};
	'meetingTypes.attachReminders': {
		meetingTypeId: string;
		reminderId: string;
	};
	'meetingTypes.create': {
		/** Workspace to create the meeting type in. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Internal meeting-type name. */
		name: string;
		/** Meeting length. */
		duration: string;
		/** Internal description; left empty when omitted. */
		description?: string;
		/** Calendar-invite subject; defaults to the product template 'Meeting with <first name>' (not the name) when omitted. */
		inviteTitle?: string;
		/** Calendar-invite body; supports {!CP.Object.Field} merge tags. */
		inviteDescription?: string;
		location?: ChiliPiperMeetingLocationsInput;
		sharedWith?: ChiliPiperSharedWithInput;
		/** Caller-generated UUID that makes create idempotent: a retry with the same key returns the already-created meeting type instead of duplicating it; reusing it with a different payload fails with 409. */
		idempotencyKey?: string;
		availability?: ChiliPiperMeetingTypeAvailabilityUpdateInput;
		schedule?: ChiliPiperMeetingTypeScheduleInput;
		assigneesMeetingLimit?: ChiliPiperAssigneesMeetingLimitInput;
	};
	'meetingTypes.delete': {
		meetingTypeId: string;
	};
	'meetingTypes.detachReminders': {
		meetingTypeId: string;
		reminderId: string;
	};
	'meetingTypes.get': {
		meetingTypeId: string;
	};
	'meetingTypes.list': {
		/** Filter meeting types by workspace ID. Omit to list across all of the tenant's workspaces. */
		workspaceId?: string;
	};
	'meetingTypes.update': {
		meetingTypeId: string;
		/** New internal name; omit to keep the current value. */
		name?: string;
		/** New internal description; omit to keep the current value. */
		description?: string;
		/** New calendar-invite subject; omit to keep the current value. */
		inviteTitle?: string;
		/** New calendar-invite body; omit to keep the current value. */
		inviteDescription?: string;
		/** New meeting length; omit to keep the current value. */
		duration?: string;
		status?: ChiliPiperMeetingTypeStatusInput;
		location?: ChiliPiperMeetingLocationsInput;
		buffers?: ChiliPiperMeetingBuffersInput;
		meetingLimit?: ChiliPiperMeetingBookingLimitInput;
		sharedWith?: ChiliPiperSharedWithInput;
		availability?: ChiliPiperMeetingTypeAvailabilityUpdateInput;
		schedule?: ChiliPiperMeetingTypeScheduleInput;
		assigneesMeetingLimit?: ChiliPiperAssigneesMeetingLimitInput;
	};
	'meetings.cancel': {
		/** Meeting Id */
		meetingId: string;
	};
	'meetings.create': {
		/** The single host. Must own the personal meeting type. */
		hostUserId: ChiliPiperUserIdInput;
		/** A personal meeting type owned by the host. */
		meetingTypeId: ChiliPiperMeetingTypeIdInput;
		/** Meeting start, ISO-8601. Duration comes from the meeting type. */
		startTime: string;
		/** Primary guest's email. */
		guestEmail: ChiliPiperEmailInput;
		/** Primary guest's first name; fills the guest form's first name field. */
		guestFirstName?: string;
		/** Primary guest's last name; fills the guest form's last name field. */
		guestLastName?: string;
		/** Primary guest's timezone. */
		guestTimezone?: string;
		/** Optional CRM record id to associate the booking with. */
		guestCrmId?: string;
		/** Extra guests to add to the invite. */
		additionalGuests?: Array<ChiliPiperAdditionalGuestInput>;
		location?: ChiliPiperPickedMeetingLocationInput;
		/** Other guest form answers, keyed by data-field reference. */
		formData?: ChiliPiperMapStringInput;
		meetingNotifications?: ChiliPiperMeetingNotificationsBehaviourInput;
		/** Book over busy time, bypassing all availability checks. Defaults to false. Needs the scheduling-links.force-schedule permission. Not available over MCP. */
		force?: boolean;
	};
	'meetings.export': {
		/** Restrict the export to meetings in these workspaces. Omit to export across all accessible workspaces. */
		workspaceIds?: Array<string>;
		/** Start of the export window, inclusive. ISO-8601 instant. The window (start..end) must be at most 7 days wide. */
		start: string;
		/** End of the export window, exclusive. ISO-8601 instant. Must be after start and no more than 7 days after it. */
		end: string;
		/** Filter to meetings assigned to any of these user ids. */
		assigneeIds?: Array<string>;
		/** Filter to meetings hosted by any of these user ids. */
		hostIds?: Array<string>;
		/** Filter to meetings booked by any of these user ids. */
		bookerIds?: Array<string>;
		/** Filter to meetings created from any of these meeting types. */
		meetingTypeIds?: Array<string>;
		/** Filter by meeting status. One or more of Active, Canceled, NoShow, Completed. Omit to include all statuses. */
		status?: Array<ChiliPiperMeetingStatusInput>;
	};
	'meetings.get': {
		/** Meeting Id */
		meetingId: string;
	};
	'meetings.getActivity': {
		/** Meeting Id */
		meetingId: string;
	};
	'meetings.getMeetingPrep': {
		/** Meeting Id */
		meetingId: string;
	};
	'meetings.list': {
		/** Restrict results to meetings in these workspaces. Omit to search every workspace the API key can access. */
		workspaceIds?: Array<string>;
		/** Start of the query window, inclusive. Required. ISO-8601 instant, e.g. 2025-01-08T13:46:18.681Z. */
		start: string;
		/** End of the query window, exclusive. Required. ISO-8601 instant. */
		end: string;
		/** Zero-based page index. Defaults to 0. */
		page?: number;
		/** Number of meetings per page. Defaults to 10. */
		pageSize?: number;
		/** Filter by meeting status. One or more of Active, Canceled, NoShow, Completed. Omit to include all statuses. */
		status?: Array<ChiliPiperMeetingStatusInput>;
		/** Filter to meetings assigned to any of these user ids (the rep who owns the meeting). */
		assigneeIds?: Array<string>;
		/** Filter to meetings hosted by any of these user ids. */
		hostIds?: Array<string>;
		/** Filter to meetings booked by any of these user ids. */
		bookerIds?: Array<string>;
		/** Filter to meetings whose guest (booker) has this email address. */
		guestEmail?: string;
		/** Filter to meetings created from any of these meeting types. */
		meetingTypeIds?: Array<string>;
	};
	'meetings.markNoShow': {
		/** Meeting Id */
		meetingId: string;
	};
	'meetings.markShowed': {
		/** Meeting Id */
		meetingId: string;
	};
	'meetings.update': {
		/** Meeting Id */
		meetingId: string;
		/** New meeting start time (reschedule), ISO-8601 instant. Omit to leave the time unchanged. */
		startTime?: string;
		/** New assignee(s) for the meeting (reassign). Each entry records how the user was assigned — manually, via a team, or via a distribution. Omit to leave assignment unchanged. */
		assignees?: Array<ChiliPiperAssigneeInputInput>;
		/** New host user id for the meeting. Omit to leave the host unchanged. */
		hostId?: string;
		/** Replacement list of additional guests to invite (beyond the primary guest). Omit to leave guests unchanged. */
		additionalGuests?: Array<ChiliPiperAdditionalGuestInput>;
		primaryGuestAttendance?: ChiliPiperPrimaryGuestAttendanceInput;
	};
	'orchestrator.getFlow': {
		/** Id of the Orchestrator flow. */
		flowId: string;
		/** Id of the workspace */
		workspaceId: string;
	};
	'orchestrator.getFlowNode': {
		/** Id of the Orchestrator flow. */
		flowId: string;
		/** Id of a node of the flow, as orchestrator-flow-get lists it. */
		nodeId: string;
		/** Id of the workspace */
		workspaceId: string;
	};
	'orchestrator.listFlowNodeVariables': {
		/** Id of the Orchestrator flow. */
		flowId: string;
		/** Id of a node of the flow, as orchestrator-flow-get lists it. */
		nodeId: string;
		/** Id of the workspace */
		workspaceId: string;
		/** A variable's `token` from an earlier answer for this node: list the fields inside it. */
		within?: string;
		/** Keep only the entries whose name contains this text. */
		search?: string;
	};
	'personalMeetingTypes.create': {
		/** Existing tenant user in whose personal workspace the meeting type is created. */
		ownerUserId: ChiliPiperUserIdInput;
		/** Internal meeting-type name. */
		name: string;
		/** Meeting length. */
		duration: string;
		/** Internal description; left empty when omitted. */
		description?: string;
		/** Calendar-invite subject; defaults to the product template 'Meeting with <first name>' (not the name) when omitted. */
		inviteTitle?: string;
		/** Calendar-invite body; supports {!CP.Object.Field} merge tags. */
		inviteDescription?: string;
		location?: ChiliPiperMeetingLocationsInput;
		/** Whether bookings are synced to the CRM; defaults ON when omitted — send false to disable. */
		syncToCrm?: boolean;
		/** Caller-generated UUID that makes create idempotent: a retry with the same key returns the already-created meeting type instead of duplicating it; reusing it with a different payload fails with 409. */
		idempotencyKey?: string;
	};
	'personalMeetingTypes.delete': {
		meetingTypeId: string;
	};
	'personalMeetingTypes.get': {
		meetingTypeId: string;
	};
	'personalMeetingTypes.list': {
		/** Optional: scope the list to a single personal workspace. */
		workspaceId?: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
	};
	'personalMeetingTypes.update': {
		meetingTypeId: string;
		/** New internal name; omit to keep the current value. */
		name?: string;
		/** New internal description; omit to keep the current value. */
		description?: string;
		/** New calendar-invite subject; omit to keep the current value. */
		inviteTitle?: string;
		/** New calendar-invite body; omit to keep the current value. */
		inviteDescription?: string;
		/** New meeting length; omit to keep the current value. */
		duration?: string;
		status?: ChiliPiperMeetingTypeStatusInput;
		location?: ChiliPiperMeetingLocationsInput;
		buffers?: ChiliPiperMeetingBuffersInput;
		meetingLimit?: ChiliPiperMeetingBookingLimitInput;
		/** Enable/disable CRM sync; omit to keep the current value. */
		syncToCrm?: boolean;
	};
	'resourceScheduler.createRun': {
		resourceSchedulerId: string;
	};
	'ruleFolders.create': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Display name for the new folder. */
		name: string;
	};
	'ruleFolders.delete': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Identifier of the folder to delete. */
		folderId: string;
		/** Expected current revision of the folder; the delete is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
	};
	'ruleFolders.list': {
		/** Workspace whose folders to list. */
		workspaceId: string;
	};
	'ruleFolders.moveMove': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		ruleId: ChiliPiperRuleIdInput;
		/** Target folder id; omit (null) to clear the rule's folder membership (move to ungrouped). */
		folderId?: string;
	};
	'ruleFolders.rename': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** Identifier of the folder to rename. */
		folderId: string;
		/** Expected current revision of the folder; the rename is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
		/** New display name for the folder. */
		name: string;
	};
	'ruleFolders.updateMoveBulk': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		ruleIds?: Array<string>;
		/** Target folder id; omit (null) to clear the rules' folder membership (move to ungrouped). */
		folderId?: string;
	};
	'rules.create': {
		dto: ChiliPiperCreateRuleDtoInput;
	};
	'rules.delete': {
		ruleId: ChiliPiperRuleIdInput;
		/** Expected current revision of the rule; the delete is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
	};
	'rules.get': {
		ruleId: string;
		/** Return the rule as it was at this revision. Omit for the current rule. */
		revision?: number;
	};
	'rules.list': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. */
		pageSize?: number;
		/** Filter rules by workspace ID. */
		workspaceId?: string;
		/** Filter rules by name. */
		name?: string;
	};
	'rules.update': {
		ruleId: ChiliPiperRuleIdInput;
		/** Expected current revision of the rule; the update is rejected if it no longer matches (optimistic concurrency). */
		revision: number;
		dto: ChiliPiperUpdateRuleDtoInput;
	};
	'salesforceCampaigns.list': {
		/** Filter to active (true) or inactive (false) campaigns; omit for all. */
		isActive?: boolean;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'salesforceCampaigns.listSearch': {
		/** Text to match against campaign names; at least 2 characters. */
		searchText: string;
		/** Filter to active (true) or inactive (false) campaigns; omit for all. */
		isActive?: boolean;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'schedulingLinks.createAdminOneOnOne': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		name: string;
		/** URL slug for the link's public booking page; must be unique within the workspace. */
		slug: string;
		/** Meeting types offered on this link. */
		meetingTypeIds: Array<ChiliPiperMeetingTypeIdInput>;
		sharedWith?: ChiliPiperSharedWithInput;
		hostMeetingLimit?: ChiliPiperHostMeetingLimitInput;
	};
	'schedulingLinks.createGroup': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		name: string;
		/** URL slug for the link's public booking page; must be unique within the workspace. */
		slug: string;
		/** Meeting types offered on this link. */
		meetingTypeIds: Array<ChiliPiperMeetingTypeIdInput>;
		/** Fixed host of every meeting booked through this link. */
		hostUserId: ChiliPiperUserIdInput;
		/** Users who must attend; availability is the intersection of all required members. */
		requiredMemberIds?: Array<string>;
		/** Users invited but not required for availability. */
		optionalMemberIds?: Array<string>;
		sharedWith?: ChiliPiperSharedWithInput;
		hostMeetingLimit?: ChiliPiperHostMeetingLimitInput;
	};
	'schedulingLinks.createInitSimple': {
		link: ChiliPiperSchedulingLinkRefInput;
		/** Time window to compute availability within; a default window is used when omitted. */
		interval?: ChiliPiperTimeIntervalInput;
		/** Meeting type to book when the link offers several; required when the link is ambiguous. */
		meetingTypeId?: string;
		/** Email of the booking guest, used for CRM ownership lookup and pre-fill. */
		guestEmail?: string;
		/** Guest's timezone, used to render slot times. */
		guestTimezone?: string;
		/** Internal user booking on the guest's behalf, if any. An MCP session without the Super Admin role always books as itself: omit this field, or set it to your own user id. */
		bookerId?: string;
		/** Which availability output formats to return. */
		outputs?: Array<ChiliPiperOutputModeInput>;
		/** Per-booking overrides of the meeting type's fixed duration, buffers, and increment. */
		meetingTypeOverride?: ChiliPiperMeetingTypeOverridesInput;
	};
	'schedulingLinks.createListAdminOneOnOne': {
		/** Restrict to links in these workspaces; omit for all accessible workspaces. */
		filterWorkspaceIds?: Array<string>;
		/** Restrict to links with these slugs. */
		filterLinkSlugs?: Array<string>;
		/** Restrict to links offering any of these meeting types. */
		filterMeetingTypeId?: Array<string>;
		/** Build each bookingUrl for this host (admin one-on-one URLs embed the host's user slug). The user should be in the link's sharedWith scope; this is not checked. Omit to get bookingUrlTemplate only. */
		hostUserId?: string;
	};
	'schedulingLinks.createListGroup': {
		/** Restrict to links in these workspaces; omit for all accessible workspaces. */
		filterWorkspaceIds?: Array<string>;
		/** Restrict to links with these slugs. */
		filterLinkSlugs?: Array<string>;
		/** Restrict to links offering any of these meeting types. */
		filterMeetingTypeId?: Array<string>;
	};
	'schedulingLinks.createListOwnership': {
		/** Restrict to links in these workspaces; omit for all accessible workspaces. */
		filterWorkspaceIds?: Array<string>;
		/** Restrict to links with these slugs. */
		filterLinkSlugs?: Array<string>;
		/** Restrict to links offering any of these meeting types. */
		filterMeetingTypeId?: Array<string>;
		/** Restrict to links backed by any of these distributions. */
		filterDistributionIds?: Array<string>;
	};
	'schedulingLinks.createListRoundRobin': {
		/** Restrict to links in these workspaces; omit for all accessible workspaces. */
		filterWorkspaceIds?: Array<string>;
		/** Restrict to links with these slugs. */
		filterLinkSlugs?: Array<string>;
		/** Restrict to links offering any of these meeting types. */
		filterMeetingTypeId?: Array<string>;
		/** Restrict to links backed by any of these distributions. */
		filterDistributionIds?: Array<string>;
	};
	'schedulingLinks.createOwnership': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		name: string;
		/** URL slug for the link's public booking page; must be unique within the workspace. */
		slug: string;
		/** Meeting types offered on this link. */
		meetingTypeIds: Array<ChiliPiperMeetingTypeIdInput>;
		/** Primary ownership-based routing configuration. */
		ownership: ChiliPiperOwnershipInvitationInput;
		/** Fallback distribution-based routing used when ownership routing yields no assignee. */
		distribution: ChiliPiperDistributionInvitationInputInput;
		sharedWith?: ChiliPiperSharedWithInput;
		/** Optional custom settings for the public booking page. */
		pageConfig?: ChiliPiperLinkPageConfigInput;
	};
	'schedulingLinks.createRoundRobin': {
		workspaceId: ChiliPiperWorkspaceIdInput;
		name: string;
		/** URL slug for the link's public booking page; must be unique within the workspace. */
		slug: string;
		/** Meeting types offered on this link. */
		meetingTypeIds: Array<ChiliPiperMeetingTypeIdInput>;
		/** Distributions across which bookings are round-robined; the first listed is used as the round-robin host. */
		distributionIds: Array<ChiliPiperDistributionIdInput>;
		sharedWith?: ChiliPiperSharedWithInput;
	};
	'schedulingLinks.createRoutingForceScheduleSimple': {
		routeId: string;
		/** Chosen slot start time; must match one returned by the init call. */
		startTime: string;
		/** Booking guest's email. */
		guestEmail: ChiliPiperEmailInput;
		location?: ChiliPiperPickedMeetingLocationInput;
		/** Guest's timezone. */
		guestTimezone?: string;
		/** Optional CRM record id to associate the booking with. */
		guestCrmId?: string;
		/** Values for the link's guest form fields, keyed by field id. */
		formData?: ChiliPiperMapStringInput;
		/** Extra guests to add to the invite. Invited by email only; their calendar availability is NOT checked. */
		additionalGuests?: Array<ChiliPiperAdditionalGuestInput>;
		meetingNotifications?: ChiliPiperMeetingNotificationsBehaviourInput;
	};
	'schedulingLinks.createRoutingScheduleSimple': {
		routeId: string;
		/** Chosen slot start time; must match one returned by the init call. */
		startTime: string;
		/** Booking guest's email. */
		guestEmail: ChiliPiperEmailInput;
		location?: ChiliPiperPickedMeetingLocationInput;
		/** Guest's timezone. */
		guestTimezone?: string;
		/** Optional CRM record id to associate the booking with. */
		guestCrmId?: string;
		/** Values for the link's guest form fields, keyed by field id. */
		formData?: ChiliPiperMapStringInput;
		/** Extra guests to add to the invite. Invited by email only; their calendar availability is NOT checked. */
		additionalGuests?: Array<ChiliPiperAdditionalGuestInput>;
		meetingNotifications?: ChiliPiperMeetingNotificationsBehaviourInput;
	};
	'schedulingLinks.deleteAdminOneOnOne': {
		linkId: string;
	};
	'schedulingLinks.deleteGroup': {
		linkId: string;
	};
	'schedulingLinks.deleteOwnership': {
		linkId: string;
	};
	'schedulingLinks.deleteRoundRobin': {
		linkId: string;
	};
	'schedulingLinks.listPersonal': {
		userId: string;
	};
	'schedulingLinks.updateAdminOneOnOne': {
		linkId: string;
		name?: string;
		/** New URL slug; must be unique within the workspace. */
		slug?: string;
		/** Replacement set of meeting types offered on this link. */
		meetingTypeIds?: Array<string>;
		sharedWith?: ChiliPiperSharedWithInput;
		hostMeetingLimit?: ChiliPiperHostMeetingLimitInput;
	};
	'schedulingLinks.updateGroup': {
		linkId: string;
		name?: string;
		/** New URL slug; must be unique within the workspace. */
		slug?: string;
		/** Replacement set of meeting types offered on this link. */
		meetingTypeIds?: Array<string>;
		/** New fixed host for meetings booked through this link. */
		hostUserId?: string;
		/** Replacement required members; supplying members replaces the full member set. */
		requiredMemberIds?: Array<string>;
		/** Replacement optional members. */
		optionalMemberIds?: Array<string>;
		sharedWith?: ChiliPiperSharedWithInput;
		hostMeetingLimit?: ChiliPiperHostMeetingLimitInput;
	};
	'schedulingLinks.updateOwnership': {
		linkId: string;
		name?: string;
		/** New URL slug; must be unique within the workspace. */
		slug?: string;
		/** Replacement set of meeting types offered on this link. */
		meetingTypeIds?: Array<string>;
		/** New primary ownership-based routing configuration. */
		ownership?: ChiliPiperOwnershipInvitationInput;
		/** New fallback distribution-based routing configuration. */
		distribution?: ChiliPiperDistributionInvitationInputInput;
		sharedWith?: ChiliPiperSharedWithInput;
		/** New custom settings for the public booking page. */
		pageConfig?: ChiliPiperLinkPageConfigInput;
	};
	'schedulingLinks.updateRoundRobin': {
		linkId: string;
		name?: string;
		/** New URL slug; must be unique within the workspace. */
		slug?: string;
		/** Replacement set of meeting types offered on this link. */
		meetingTypeIds?: Array<string>;
		/** Replacement distributions; the first listed is used as the round-robin host. */
		distributionIds?: Array<string>;
		sharedWith?: ChiliPiperSharedWithInput;
	};
	'teams.create': {
		/** Workspace to create the team in. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** The new team's display name. */
		name: string;
		/** User ids to add as initial members. Omit to create an empty team. */
		members?: Array<string>;
	};
	'teams.createUsersAdd': {
		/** Team to add the users to. */
		teamId: ChiliPiperTeamIdInput;
		/** User ids to add to the team. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'teams.createUsersRemove': {
		/** Team to remove the users from. */
		teamId: ChiliPiperTeamIdInput;
		/** User ids to remove from the team. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'teams.createUsersRemoveFromAll': {
		/** List of workspace ids. If not provided, all workspaces are considered. */
		workspaceIds?: Array<string>;
		/** User ids to remove from every team they belong to. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'teams.delete': {
		teamId: string;
	};
	'teams.get': {
		/** Restrict results to teams in these workspaces. Omit for all. */
		workspaceIds?: Array<string>;
		/** Zero-based page index. Defaults to 0. */
		page?: number;
		/** Number of teams per page. */
		pageSize?: number;
		/** Free-text term matched against team name. */
		name?: string;
		/** Restrict results to teams containing any of these user ids. */
		member?: Array<string>;
	};
	'tenant.get': Record<string, never>;
	'users.createLicenses': {
		/** Map of user id to the full set of licenses to assign that user, replacing their current licenses. */
		update: ChiliPiperMapRefinedStringRefinementVInput;
	};
	'users.invitesInvite': {
		/** Email address of the user to invite. */
		email: ChiliPiperEmailInput;
		/** Display name for the new user. Defaults to the email local-part if omitted. */
		name?: string;
		/** Salesforce user id to link the new user to, if provisioning from Salesforce. */
		salesforceId?: ChiliPiperSalesforceUserIdInput;
		/** Roles to grant the new user. Defaults to a standard User role if omitted. */
		roles?: Array<ChiliPiperRoleInput>;
		/** Product licenses to assign the new user. Omit to invite without any licenses. */
		licenses?: Array<ChiliPiperLicenseInput>;
		/** Workspaces to add the new user to. Omit to use the tenant default. */
		workspaces?: Array<string>;
		/** Whether to email the invitation immediately. Defaults to false: the account is created in the not-yet-invited state and no email is sent. Set true to also dispatch the invite email now (equivalent to a follow-up user-send-invites call). */
		sendInvite?: boolean;
	};
	'users.listFind': {
		/** Search by email or name */
		query: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'users.listFindByFilter': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
		/** Free-text term matched against user name and email. Omit to match all users. */
		search?: string;
		/** Restrict results to users whose email is one of these exact addresses. */
		searchEmails?: Array<string>;
		/** Restrict results to these specific user ids. */
		userIds?: Array<string>;
		/** Restrict results to members of this workspace. */
		workspace?: string;
		/** Filter by admin status: true for admins only, false for non-admins only. */
		isAdmin?: boolean;
		/** User ids to exclude from the results. */
		excludedUsers?: Array<string>;
		ordering?: ChiliPiperUserOrderingInput;
	};
	'users.listFindById': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
		body: Array<string>;
	};
	'users.listMe': Record<string, never>;
	'users.listRead': {
		userId: string;
	};
	'users.sendsSendInvites': {
		/** Users to send (or resend) invite emails to. Omit to send invites to all not-yet-onboarded users. */
		userIds?: Array<string>;
	};
	'users.update': {
		userId: string;
		/** First name. Omit to leave unchanged; send null to clear. */
		firstName?: string | null;
		/** Last name. Omit to leave unchanged; send null to clear. */
		lastName?: string | null;
		/** Job title. Omit to leave unchanged; send null to clear. */
		jobTitle?: string | null;
		/** Free-text conferencing / video-meeting details. Omit to leave unchanged; send null to clear. */
		conferenceDetails?: string | null;
		/** Location. Omit to leave unchanged; send null to clear. */
		location?: string | null;
		/** Phone number. Omit to leave unchanged; send null to clear. */
		phoneNumber?: string | null;
		/** Personal booking-page slug; must be unique in the tenant (a clash returns 409). Omit to leave unchanged; send null to remove the slug (deletes the booking link). Changing it retires the old slug. */
		slug?: string | null;
		/** IANA timezone id to pin the user's scheduling timezone (e.g. "America/New_York"). Omit to leave unchanged; send null to revert to syncing from the connected calendar. */
		timezone?: string | null;
		workingHours?: ChiliPiperWorkingHoursInput;
	};
	'users.updateRoles': {
		userId: string;
		/** true grants the Super Admin role, false removes it. Omit to keep the current value. */
		isSuperAdmin?: boolean;
		/** Full set of workspace ids the user manages (Workspace Manager role); replaces the current set, [] removes all. The user must be a member of each workspace. Omit to keep the current set. */
		managedWorkspaces?: Array<string>;
		/** Full set of team ids the user manages (Team Manager role); replaces the current set, [] removes all. Omit to keep the current set. */
		managedTeams?: Array<string>;
	};
	'webExperienceSettings.createCustomTriggers': {
		/** The workspace that owns the settings. */
		workspaceId: string;
		/** HTML id of the page element (without `#`), e.g. `book-demo-button`. Must not be blank; spaces around it are removed. */
		elementId: string;
		/** Id of a published Chat Web Experience in the same workspace. */
		journeyId: string;
		/** true = Active (live on the website at once); false = Draft (saved, not live). */
		active?: boolean;
	};
	'webExperienceSettings.deleteCustomTriggers': {
		/** The custom trigger's id. */
		customTriggerId: string;
		/** The workspace that owns the settings. */
		workspaceId: string;
	};
	'webExperienceSettings.listAppearance': {
		/** The workspace that owns the settings. */
		workspaceId: string;
	};
	'webExperienceSettings.listCustomTriggers': {
		/** The workspace that owns the settings. */
		workspaceId: string;
	};
	'webExperienceSettings.listWorkingHours': {
		/** The workspace that owns the settings. */
		workspaceId: string;
	};
	'webExperienceSettings.updateAppearance': {
		/** The workspace that owns the settings. */
		workspaceId: string;
		/** Company name shown in the chat header; send an empty string to remove it. */
		companyName?: string;
		/** Color of buttons and the launcher, as `#RGB`, `#RRGGBB`, `rgb(r, g, b)` or `rgba(r, g, b, a)`; e.g. `#543DFF`. */
		actionColor?: string;
		/** Color of the chat header, as `#RGB`, `#RRGGBB`, `rgb(r, g, b)` or `rgba(r, g, b, a)` with r, g, b 0-255 and a 0-1, spaces only around the commas; e.g. `#543DFF`. Send an empty string to remove it; the widget then uses its own look. null is the same as omitting the field: the saved color stays. */
		headerColor?: string;
		themeMode?: ChiliPiperWebExperienceThemeModeInput;
		launcherPosition?: ChiliPiperWebExperienceLauncherPositionInput;
		/** Distance of the widget from the page side, in pixels (0-32). */
		sideSpacing?: number;
		/** Distance of the widget from the page bottom, in pixels (0-32). */
		bottomSpacing?: number;
		defaultStateDesktop?: ChiliPiperWebExperienceWidgetStateInput;
		defaultStateMobile?: ChiliPiperWebExperienceWidgetStateInput;
		/** Background styling: show a gradient in the chat header. */
		showHeaderGradient?: boolean;
		/** Background styling: animate the background while the AI is typing. */
		showAiTypingAnimation?: boolean;
		/** Background styling of the embedded sidebar layout. */
		embedSidebarAmbientLayout?: boolean;
		consentFooter?: ChiliPiperWebExperienceConsentFooterInput;
		dataFieldsVisibility?: ChiliPiperMapBooleanInput;
	};
	'webExperienceSettings.updateWorkingHours': {
		/** The workspace that owns the settings. */
		workspaceId: string;
		/** IANA time zone, e.g. `America/New_York`. */
		timeZone?: string;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		monday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		tuesday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		wednesday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		thursday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		friday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		saturday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
		/** Working intervals of the day; replaces the current ones, [] = closed. Omit to keep the day. */
		sunday?: Array<ChiliPiperWebExperienceTimeRangeInput>;
	};
	'webExperiences.create': {
		/** The workspace to create the Web Experience in. */
		workspaceId: string;
		name: string;
		widgetType: ChiliPiperWidgetTypeInput;
		trigger: ChiliPiperJsonValue;
		conversation: ChiliPiperJsonValue;
		passThrough?: ChiliPiperJsonValue;
		languageSettings?: ChiliPiperJsonValue;
	};
	'webExperiences.delete': {
		/** The Web Experience's id (a UUID). */
		webExperienceId: string;
	};
	'webExperiences.deleteCompanyLogo': {
		/** The workspace whose chat header logo is read or changed. */
		workspaceId: string;
	};
	'webExperiences.get': {
		/** The Web Experience's id (a UUID). */
		webExperienceId: string;
	};
	'webExperiences.list': {
		/** Filter Web Experiences by workspace ID. Omit to list across all of the tenant's workspaces. */
		workspaceId?: string;
	};
	'webExperiences.listCheck': {
		/** The Web Experience's id (a UUID). */
		webExperienceId: string;
		/** The node id of a NavigateTo node of the draft. The response then lists the nodes that it must not jump to. */
		navigateTo?: number;
	};
	'webExperiences.listCompanyLogo': {
		/** The workspace whose chat header logo is read or changed. */
		workspaceId: string;
	};
	'webExperiences.listLogs': {
		/** Id of the workspace */
		workspaceId: string;
		/** time of start such as 2025-01-08T13:46:18.681Z (ISO8601 format) */
		start: string;
		/** time of end such as 2025-01-14T13:46:18.681Z (ISO8601 format) */
		end: string;
		/** Optional flow type(s) to restrict the logs to; repeatable (Chat | Scheduling | Offer | Announcement). When omitted, all flow types are considered. */
		flowType?: Array<ChiliPiperWebExperienceFlowTypeInput>;
		/** Optional Web Experience (playbook) id(s) to restrict the logs to; repeatable. When omitted, all experiences in the workspace are considered. */
		playbookId?: Array<string>;
		/** Optional guest email to filter logs by (case-insensitive exact match). When omitted, all guests are considered. */
		guestEmail?: string;
		/** Optional guest id to filter logs by (exact match). When omitted, all guests are considered. */
		guestId?: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'webExperiences.publishPublish': {
		/** The Web Experience's id (a UUID). */
		webExperienceId: string;
	};
	'webExperiences.update': {
		/** The Web Experience's id (a UUID). */
		webExperienceId: string;
		/** Renames the draft; the live version keeps its name until the next publish. */
		name?: string;
		/** Toggles the published version between Live (true) and Paused (false); requires a prior publish. */
		enabled?: boolean;
		trigger?: ChiliPiperJsonValue;
		conversation?: ChiliPiperJsonValue;
		passThrough?: ChiliPiperJsonValue;
		languageSettings?: ChiliPiperJsonValue;
	};
	'webExperiences.updateCompanyLogo': {
		/** The workspace whose chat header logo is read or changed. */
		workspaceId: string;
		/** Public http(s) URL of the new logo; Edge downloads it (PNG or JPEG only, max 5 MB). Do not combine with logoContent. */
		logoUrl?: string;
		/** New logo as base64 (PNG or JPEG only, max 5 MB); requires logoMediaType. The whole request must stay under 128 KB, so use logoUrl for larger images. */
		logoContent?: string;
		logoMediaType?: ChiliPiperCompanyLogoMediaTypeInput;
	};
	'webhooks.create': {
		triggerType: ChiliPiperTriggerTypeInput;
		/** Destination URL the event payload is POSTed to. */
		url: string;
		/** Whether the subscription is active; a disabled webhook does not fire. */
		enabled: boolean;
	};
	'webhooks.delete': {
		triggerType: ChiliPiperTriggerTypeInput;
		/** Destination URL of the webhook to delete. */
		url: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.update': {
		triggerType: ChiliPiperTriggerTypeInput;
		/** Destination URL the event payload is POSTed to. */
		url: string;
		/** Whether the subscription is active; a disabled webhook does not fire. */
		enabled: boolean;
	};
	'workspaces.create': {
		/** Workspace name. Need not be unique. */
		name: string;
		/** Optional emoji shown as the workspace's icon. */
		emoji?: string;
		/** Optional URL of the workspace's logo image. */
		logo?: string;
	};
	'workspaces.createUsersAdd': {
		/** Workspace to add the users to. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** User ids to add to the workspace. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'workspaces.createUsersRemove': {
		/** Workspace to remove the users from. */
		workspaceId: ChiliPiperWorkspaceIdInput;
		/** User ids to remove from the workspace. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'workspaces.createUsersRemoveFromAll': {
		/** User ids to remove from every workspace they belong to. */
		userIds: Array<ChiliPiperUserIdInput>;
	};
	'workspaces.delete': {
		/** Id of the team workspace. */
		workspaceId: string;
	};
	'workspaces.get': {
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
		/** Case-insensitive substring match on the workspace name. */
		name?: string;
		/** List of workspace ids. If not provided, all workspaces are considered. */
		workspaceIds?: Array<string>;
	};
	'workspaces.getGet': {
		/** Id of the team workspace. */
		workspaceId: string;
	};
	'workspaces.getUsers': {
		workspaceId?: string;
		/** Page number. First page has index 0. */
		page?: number;
		/** Number of items per page. Maximum is 50 */
		pageSize?: number;
	};
	'workspaces.listBranding': {
		/** Id of the team workspace. */
		workspaceId: string;
	};
	'workspaces.update': {
		/** Id of the team workspace. */
		workspaceId: string;
		/** New workspace name. Omit to leave unchanged. */
		name?: string;
		/** Emoji shown as the workspace's icon. Omit to leave unchanged; send null to clear. */
		emoji?: string | null;
		/** URL of the workspace's logo image. Omit to leave unchanged; send null to clear. */
		logo?: string | null;
	};
	'workspaces.updateBranding': {
		/** Id of the team workspace. */
		workspaceId: string;
		/** true: the workspace drops its own style and follows the organization's style (send no style field with it). false: the workspace keeps a style of its own; if it had none, it starts from the style it shows now. */
		followOrganizationBranding?: boolean;
		/** Primary brand color as `#RRGGBB`, e.g. `#FF5500`. */
		primaryColor?: string;
		personalPagesMode?: ChiliPiperWorkspaceBrandingPersonalPagesModeInput;
		/** Calendar screen background color as `#RRGGBB`. */
		calendarBackgroundColor?: string;
		/** Calendar screen header text color as `#RRGGBB`. */
		calendarHeaderTextColor?: string;
		/** Meeting confirmation screen background color as `#RRGGBB`. */
		confirmationBackgroundColor?: string;
		/** Meeting confirmation screen bar color as `#RRGGBB`. */
		confirmationBarColor?: string;
		/** Meeting confirmation screen text color as `#RRGGBB`. */
		confirmationTextColor?: string;
		/** Form screen background color as `#RRGGBB`. */
		formBackgroundColor?: string;
		/** Custom CSS added to the booking pages; send an empty string to remove it. */
		customCss?: string;
	};
};

export type ChiliPiperOperationOutputs = {
	'assetChangeHistory.list': Array<ChiliPiperAssetChangeHistoryEntry>;
	'assignmentTableDefinitions.create': ChiliPiperAssignmentTableDefinitionView;
	'assignmentTableDefinitions.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'assignmentTableDefinitions.get': ChiliPiperAssignmentTableDefinitionView;
	'assignmentTableDefinitions.list': ChiliPiperPaginatedResultAssignmentTableDefinitionView;
	'assignmentTableDefinitions.replace': ChiliPiperAssignmentTableDefinitionView;
	'assignmentTableDefinitions.updateColumn': ChiliPiperAssignmentTableDefinitionView;
	'assignmentTables.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'assignmentTables.downloadCsv': FileOutput;
	'assignmentTables.get': ChiliPiperAssignmentTableView;
	'assignmentTables.getByIds': ChiliPiperMapAssignmentTableIdAssignmentTableView;
	'assignmentTables.uploadCsv': ChiliPiperAssignmentTableView;
	'assignmentTables.upsert': ChiliPiperAssignmentTableView;
	'availability.createToggle': ChiliPiperUserAvailabilityToggle;
	'availability.getToggle': Array<ChiliPiperUserAvailabilityToggle>;
	'availability.listCombinedSlots': ChiliPiperPaginatedResultMeetingStartTime;
	'availability.updateConfigured': Array<ChiliPiperUserAvailabilityConfigured>;
	'chat.listLogs': ChiliPiperPaginatedResultChatConversationLog;
	'chat.listTranscript': ChiliPiperChatTranscriptPage;
	'chatAi.createAvatars': ChiliPiperChatAiAvatarRequest;
	'chatAi.createGuidances': ChiliPiperChatAiGuidance;
	'chatAi.createIntents': ChiliPiperChatAiIntent;
	'chatAi.deleteGuidances': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'chatAi.deleteIntents': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'chatAi.listAvatarRequests': ChiliPiperChatAiAvatarRequest;
	'chatAi.listAvatars': Array<ChiliPiperChatAiAvatar>;
	'chatAi.listGuidances': ChiliPiperPaginatedResultChatAiGuidance;
	'chatAi.listGuidancesGet': ChiliPiperChatAiGuidance;
	'chatAi.listIntents': ChiliPiperPaginatedResultChatAiIntent;
	'chatAi.listIntentsGet': ChiliPiperChatAiIntent;
	'chatAi.listPersonality': ChiliPiperChatAiPersonality;
	'chatAi.listVoices': Array<ChiliPiperChatAiVoice>;
	'chatAi.updateGuidances': ChiliPiperChatAiGuidance;
	'chatAi.updateIntents': ChiliPiperChatAiIntent;
	'chatAi.updatePersonality': ChiliPiperChatAiPersonality;
	'concierge.createRoutersConcierge': ChiliPiperConciergeRouter;
	'concierge.deleteRoutersConcierge': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'concierge.getRoutersConcierge': ChiliPiperConciergeRouter;
	'concierge.listCallLogs': Array<ChiliPiperConciergeCallFlow>;
	'concierge.listLogs': ChiliPiperJsonValue;
	'concierge.listRoutersConcierge': ChiliPiperConciergeRoutersListResponse;
	'concierge.route': ChiliPiperRoutingResponse;
	'concierge.routeBySlug': ChiliPiperRoutingResponse;
	'concierge.schedule': ChiliPiperConciergeScheduleResponse;
	'concierge.updateRoutersConcierge': ChiliPiperConciergeRouter;
	'conciergeFolders.create': ChiliPiperFolder;
	'conciergeFolders.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'conciergeFolders.list': Array<ChiliPiperFolder>;
	'conciergeFolders.moveMove': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'conciergeFolders.rename': ChiliPiperFolder;
	'conciergeFolders.updateMoveBulk': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'crm.cancelCancel': ChiliPiperHttpQueryResponseA;
	'crm.createNoshow': ChiliPiperHttpQueryResponseA;
	'crm.get': ChiliPiperHttpQueryResponseA;
	'crm.getActivity': ChiliPiperActivityResponse;
	'dataFields.create': ChiliPiperDataFieldDetails;
	'dataFields.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'dataFields.get': ChiliPiperDataFieldDetails;
	'dataFields.list': Array<ChiliPiperDataFieldDetails>;
	'dataFields.update': ChiliPiperDataFieldDetails;
	'dataFields.updateSmartParameters': ChiliPiperDataFieldDetails;
	'distributionGroup.get': ChiliPiperDistributionGroup;
	'distributionGroup.list': Array<ChiliPiperDistributionGroupSummary>;
	'distributionHistory.list': Array<ChiliPiperDistributionHistoryEntry>;
	'distributions.create': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'distributions.createAdjust': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'distributions.createPost': ChiliPiperCreateDistributionResponse;
	'distributions.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'distributions.getWorkspaceSettings': ChiliPiperWorkspaceDistributionSettings;
	'distributions.list': ChiliPiperPaginatedResultDistribution;
	'distributions.updateWorkspaceSettings': ChiliPiperWorkspaceDistributionSettings;
	'distro.activateRoutersActivate': ChiliPiperDistroRouterView;
	'distro.createRouters': ChiliPiperDistroRouterView;
	'distro.deactivateRoutersDeactivate': ChiliPiperDistroRouterView;
	'distro.deleteRouters': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'distro.getLogs': ChiliPiperDistroLogDetail;
	'distro.getRouters': ChiliPiperDistroRouterView;
	'distro.listLogs': ChiliPiperPaginatedResultDistroLogEntry;
	'distro.listRouters': ChiliPiperDistroRoutersListResponse;
	'distro.updateRouters': ChiliPiperDistroRouterView;
	'enrichment.createWaterfall': ChiliPiperEnrichmentWaterfall;
	'enrichment.deleteWaterfall': ChiliPiperEnrichmentWaterfall;
	'enrichment.listField': ChiliPiperEnrichmentFieldList;
	'enrichment.listWaterfall': ChiliPiperPaginatedResultEnrichmentWaterfall;
	'enrichment.updateWaterfall': ChiliPiperEnrichmentWaterfall;
	'gdpr.createAnonymizeProspects': ChiliPiperAnonymizeProspectsResponse;
	'gdpr.createAnonymizeProspectsByTime': ChiliPiperAnonymizeProspectsByTimeResponse;
	'handoff.createRoutersHandoff': ChiliPiperHandoffRouter;
	'handoff.deleteRoutersHandoff': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'handoff.getLogs': ChiliPiperHandoffLogDetail;
	'handoff.getRoutersHandoff': ChiliPiperHandoffRouter;
	'handoff.initialize': ChiliPiperInitResponse;
	'handoff.listLogs': ChiliPiperHandoffLogsPage;
	'handoff.listRoutersHandoff': Array<ChiliPiperHandoffRouter>;
	'handoff.schedule': ChiliPiperScheduleSimpleResponse;
	'handoff.select': ChiliPiperSelectSimpleResponse;
	'handoff.updateRoutersHandoff': ChiliPiperHandoffRouter;
	'health.ping': {
		/** The response body as text. */
		text: string;
		/** The content type ChiliPiper answered with. */
		contentType: string | null;
	};
	'integrations.getConnection': ChiliPiperOrgIntegrationConnection;
	'integrations.getGongUsers': ChiliPiperMapUserIdGongUser;
	'integrations.getHubspotTenant': ChiliPiperHubspotTenantInfo;
	'integrations.getHubspotUsers': ChiliPiperMapUserIdHubspotUser;
	'integrations.getSalesforceTenant': ChiliPiperSalesforceTenantInfo;
	'integrations.getSalesforceUsers': ChiliPiperMapUserIdSalesforceUser;
	'integrations.getSlackUsers': ChiliPiperMapUserIdSlackUser;
	'integrations.getTeamsUsers': ChiliPiperMapUserIdTeamsUser;
	'integrations.listSalesforceDuplicateRules': ChiliPiperSalesforceDuplicateRules;
	'integrations.listSalesloftCadences': ChiliPiperSalesloftCadencePage;
	'integrations.listSalesloftCadencesSteps': ChiliPiperSalesloftCadenceStepPage;
	'integrations.listSalesloftUsers': ChiliPiperSalesloftUserPage;
	'integrations.replaceGongUserMappings': ChiliPiperMapUserIdGongUser;
	'integrations.replaceHubspotUserMappings': ChiliPiperMapUserIdHubspotUser;
	'integrations.replaceSalesforceUserMappings': ChiliPiperMapUserIdSalesforceUser;
	'integrations.replaceSlackUserMappings': ChiliPiperMapUserIdSlackUser;
	'integrations.replaceTeamsUserMappings': ChiliPiperMapUserIdTeamsUser;
	'integrations.searchSalesloftProspect': ChiliPiperSalesloftProspectLookup;
	'integrations.searchUsers': ChiliPiperPaginatedResultUserIntegrationStatus;
	'integrations.updateSalesloftAddToCadence': ChiliPiperSalesloftAddToCadenceResult;
	'knowledgeBase.deleteEntries': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'knowledgeBase.listEntries': ChiliPiperPaginatedResultKnowledgeBaseEntry;
	'knowledgeBase.listEntriesGet': ChiliPiperKnowledgeBaseEntry;
	'knowledgeBase.uploadsEntriesFile': ChiliPiperKnowledgeBaseEntry;
	'matchingConfigs.create': ChiliPiperMatchingConfig;
	'matchingConfigs.delete': ChiliPiperMatchingConfig;
	'matchingConfigs.get': ChiliPiperMatchingConfig;
	'matchingConfigs.getOverrides': ChiliPiperMatchingOverrides;
	'matchingConfigs.list': ChiliPiperPaginatedResultMatchingConfigSummary;
	'matchingConfigs.update': ChiliPiperMatchingConfig;
	'matchingConfigs.updateOverrides': ChiliPiperMatchingOverrides;
	'meetingPrepBriefs.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'meetingPrepBriefs.get': ChiliPiperMeetingPrepBriefConfig;
	'meetingPrepBriefs.list': Array<ChiliPiperMeetingPrepBriefConfig>;
	'meetingPrepBriefs.listMeetingTypeUsages': Array<ChiliPiperMeetingPrepMeetingTypeUsage>;
	'meetingPrepBriefs.upsert': ChiliPiperMeetingPrepBriefConfig;
	'meetingReminders.create': ChiliPiperReminder;
	'meetingReminders.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'meetingReminders.list': Array<ChiliPiperReminder>;
	'meetingReminders.update': ChiliPiperReminder;
	'meetingTypeFolders.create': ChiliPiperFolder;
	'meetingTypeFolders.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'meetingTypeFolders.list': Array<ChiliPiperFolder>;
	'meetingTypeFolders.moveMove': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'meetingTypeFolders.rename': ChiliPiperFolder;
	'meetingTypeFolders.updateMoveBulk': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'meetingTypes.attachReminders': ChiliPiperMeetingType;
	'meetingTypes.create': ChiliPiperMeetingType;
	'meetingTypes.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'meetingTypes.detachReminders': ChiliPiperMeetingType;
	'meetingTypes.get': ChiliPiperMeetingType;
	'meetingTypes.list': Array<ChiliPiperMeetingType>;
	'meetingTypes.update': ChiliPiperMeetingType;
	'meetings.cancel': ChiliPiperHttpQueryResponseA;
	'meetings.create': ChiliPiperSchedulingLinkScheduleResponseSuccess;
	'meetings.export': FileOutput;
	'meetings.get': ChiliPiperHttpQueryResponseA;
	'meetings.getActivity': ChiliPiperActivityResponse;
	'meetings.getMeetingPrep': ChiliPiperMeetingPrepBrief;
	'meetings.list': ChiliPiperHttpQueryResponseA;
	'meetings.markNoShow': ChiliPiperHttpQueryResponseA;
	'meetings.markShowed': ChiliPiperHttpQueryResponseA;
	'meetings.update': ChiliPiperHttpQueryResponseA;
	'orchestrator.getFlow': ChiliPiperOrchestratorFlow;
	'orchestrator.getFlowNode': ChiliPiperOrchestratorFlowNodeDetail;
	'orchestrator.listFlowNodeVariables': ChiliPiperOrchestratorNodeVariables;
	'personalMeetingTypes.create': ChiliPiperPersonalMeetingType;
	'personalMeetingTypes.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'personalMeetingTypes.get': ChiliPiperPersonalMeetingType;
	'personalMeetingTypes.list': ChiliPiperPaginatedResultPersonalMeetingType;
	'personalMeetingTypes.update': ChiliPiperPersonalMeetingType;
	'resourceScheduler.createRun': ChiliPiperRunResourceSchedulerResponse;
	'ruleFolders.create': ChiliPiperFolder;
	'ruleFolders.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'ruleFolders.list': Array<ChiliPiperFolder>;
	'ruleFolders.moveMove': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'ruleFolders.rename': ChiliPiperFolder;
	'ruleFolders.updateMoveBulk': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'rules.create': ChiliPiperRuleView;
	'rules.delete': ChiliPiperRuleView;
	'rules.get': ChiliPiperRuleView;
	'rules.list': ChiliPiperPaginatedResultRuleView;
	'rules.update': ChiliPiperRuleView;
	'salesforceCampaigns.list': ChiliPiperSalesforceCampaignPage;
	'salesforceCampaigns.listSearch': ChiliPiperSalesforceCampaignPage;
	'schedulingLinks.createAdminOneOnOne': ChiliPiperAdminSchedulingLinkDetail;
	'schedulingLinks.createGroup': ChiliPiperGroupSchedulingLinkDetail;
	'schedulingLinks.createInitSimple': ChiliPiperSchedulingLinkInitResponse;
	'schedulingLinks.createListAdminOneOnOne': ChiliPiperAdminSchedulingLinkDetails;
	'schedulingLinks.createListGroup': ChiliPiperGroupSchedulingLinkDetails;
	'schedulingLinks.createListOwnership': ChiliPiperOwnershipSchedulingLinkDetails;
	'schedulingLinks.createListRoundRobin': ChiliPiperRoundRobinSchedulingLinkDetails;
	'schedulingLinks.createOwnership': ChiliPiperOwnershipSchedulingLinkDetail;
	'schedulingLinks.createRoundRobin': ChiliPiperRoundRobinSchedulingLinkDetail;
	'schedulingLinks.createRoutingForceScheduleSimple': ChiliPiperSchedulingLinkScheduleResponseSuccess;
	'schedulingLinks.createRoutingScheduleSimple': ChiliPiperSchedulingLinkScheduleResponseSuccess;
	'schedulingLinks.deleteAdminOneOnOne': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'schedulingLinks.deleteGroup': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'schedulingLinks.deleteOwnership': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'schedulingLinks.deleteRoundRobin': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'schedulingLinks.listPersonal': ChiliPiperPersonalSchedulingLinkDetails;
	'schedulingLinks.updateAdminOneOnOne': ChiliPiperAdminSchedulingLinkDetail;
	'schedulingLinks.updateGroup': ChiliPiperGroupSchedulingLinkDetail;
	'schedulingLinks.updateOwnership': ChiliPiperOwnershipSchedulingLinkDetail;
	'schedulingLinks.updateRoundRobin': ChiliPiperRoundRobinSchedulingLinkDetail;
	'teams.create': ChiliPiperTeam;
	'teams.createUsersAdd': ChiliPiperTeam;
	'teams.createUsersRemove': ChiliPiperTeam;
	'teams.createUsersRemoveFromAll': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'teams.delete': ChiliPiperTeam;
	'teams.get': ChiliPiperPaginatedResultTeam;
	'tenant.get': ChiliPiperTenantInfo;
	'users.createLicenses': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'users.invitesInvite': ChiliPiperUserInviteResponse;
	'users.listFind': ChiliPiperPaginatedResultUser;
	'users.listFindByFilter': ChiliPiperPaginatedResultUMTUserResponse;
	'users.listFindById': ChiliPiperPaginatedResultUser;
	'users.listMe': ChiliPiperUserMe;
	'users.listRead': ChiliPiperUser;
	'users.sendsSendInvites': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': ChiliPiperUser;
	'users.updateRoles': ChiliPiperUser;
	'webExperienceSettings.createCustomTriggers': ChiliPiperWebExperienceCustomTrigger;
	'webExperienceSettings.deleteCustomTriggers': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'webExperienceSettings.listAppearance': ChiliPiperWebExperienceAppearance;
	'webExperienceSettings.listCustomTriggers': ChiliPiperWebExperienceCustomTriggerList;
	'webExperienceSettings.listWorkingHours': ChiliPiperWebExperienceWorkingHours;
	'webExperienceSettings.updateAppearance': ChiliPiperWebExperienceAppearance;
	'webExperienceSettings.updateWorkingHours': ChiliPiperWebExperienceWorkingHours;
	'webExperiences.create': ChiliPiperWebExperience;
	'webExperiences.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'webExperiences.deleteCompanyLogo': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'webExperiences.get': ChiliPiperWebExperience;
	'webExperiences.list': Array<ChiliPiperWebExperience>;
	'webExperiences.listCheck': ChiliPiperWebExperienceCheck;
	'webExperiences.listCompanyLogo': ChiliPiperCompanyLogo;
	'webExperiences.listLogs': ChiliPiperPaginatedResultWebExperienceLog;
	'webExperiences.publishPublish': ChiliPiperWebExperience;
	'webExperiences.update': ChiliPiperWebExperience;
	'webExperiences.updateCompanyLogo': ChiliPiperCompanyLogo;
	'webhooks.create': ChiliPiperWebhook;
	'webhooks.delete': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.list': ChiliPiperWebhooks;
	'webhooks.update': ChiliPiperWebhook;
	'workspaces.create': ChiliPiperWorkspace;
	'workspaces.createUsersAdd': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.createUsersRemove': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.createUsersRemoveFromAll': {
		/** ChiliPiper accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.delete': ChiliPiperWorkspace;
	'workspaces.get': ChiliPiperPaginatedResultWorkspace;
	'workspaces.getGet': ChiliPiperWorkspace;
	'workspaces.getUsers': ChiliPiperPaginatedResultUser;
	'workspaces.listBranding': ChiliPiperWorkspaceBranding;
	'workspaces.update': ChiliPiperWorkspace;
	'workspaces.updateBranding': ChiliPiperWorkspaceBranding;
};
