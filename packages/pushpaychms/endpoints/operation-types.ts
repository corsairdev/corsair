// Generated from PushpayChms's OpenAPI spec (https://docs.pushpay.io/chms-v2/openapi/chms-api-specs.json,
// fetched 2026-12-12); pushpaychms-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type PushpayChmsJsonValue =
	| null
	| boolean
	| number
	| string
	| PushpayChmsJsonValue[]
	| { [key: string]: PushpayChmsJsonValue | undefined };

export const PUSHPAYCHMS_OPERATION_IDS = [
	'assignmentSwaps.get',
	'assignmentSwaps.update',
	'assignments.createSwap',
	'assignments.delete',
	'assignments.deleteMany',
	'assignments.get',
	'assignments.getAssociatedTimes',
	'assignments.getAvailableAssignmentSwaps',
	'assignments.update',
	'assignments.updateAssociatedTimes',
	'autoSchedule.autoScheduleAssignments',
	'blockoutDates.deleteIndividualBlockoutDate',
	'blockoutDates.deleteIndividualBlockoutDateOccurrence',
	'blockoutDates.updateIndividualBlockoutDate',
	'campuses.list',
	'campuses.updateCampus',
	'church.addIndividualFavoriteCampus',
	'church.deleteIndividualFavoriteCampus',
	'church.get',
	'church.getPrivacyDefaults',
	'church.listAreasOfTown',
	'church.listAttendanceGroupings',
	'church.listCampusServiceTimes',
	'church.listCountries',
	'church.listCustomFields',
	'church.listEnvelopeUserOptions',
	'church.listEthnicities',
	'church.listHomeboundMinistryOptions',
	'church.listLeadershipRoles',
	'church.listMembershipTypes',
	'church.listMobileCarriers',
	'church.listPreferredLanguages',
	'church.listReasonsLeft',
	'church.listReligions',
	'church.listSchoolGrades',
	'church.listSchools',
	'church.listServices',
	'church.listSocialNetworks',
	'church.updatePrivacyDefaults',
	'departments.list',
	'departments.listIndividualsDepartments',
	'eventPositions.copyEventPositionAssignments',
	'eventPositions.createAssignment',
	'eventPositions.listCandidates',
	'eventPositions.update',
	'eventPositions.updateAssociatedTimes',
	'eventTeams.updateAssociatedTimes',
	'events.assignEventAttendanceGrouping',
	'events.create',
	'events.createSharedCampuses',
	'events.delete',
	'events.deleteOccurrence',
	'events.deletePhoto',
	'events.get',
	'events.getCalendar',
	'events.getOccurrence',
	'events.getRegistration',
	'events.getSummary',
	'events.list',
	'events.listAttendees',
	'events.listCalendar',
	'events.listCandidates',
	'events.listGuests',
	'events.listIndividualAdminEvents',
	'events.listIndividualCalendar',
	'events.listResources',
	'events.listRooms',
	'events.listSharedCampuses',
	'events.listSharedEvent',
	'events.listSharedEvents',
	'events.registerIndividual',
	'events.search',
	'events.update',
	'events.updateAttendees',
	'events.updateInvitationSettings',
	'events.updateRegistration',
	'events.updateSharedCampus',
	'events.updateSummary',
	'families.create',
	'families.deletePhoto',
	'families.get',
	'families.list',
	'families.listFamilyMetricsGiving',
	'families.listFamilyNotes',
	'families.update',
	'files.deleteIndividualFile',
	'files.get',
	'files.importIndividuals',
	'files.importSacraments',
	'files.listIndividualFiles',
	'files.updateIndividualFile',
	'files.upload',
	'files.uploadIndividualFile',
	'forms.addManager',
	'forms.createAutomation',
	'forms.createResponse',
	'forms.deleteAutomation',
	'forms.deleteManager',
	'forms.get',
	'forms.getIndividualForms',
	'forms.getResponse',
	'forms.list',
	'forms.listAutomations',
	'forms.listIndividualFormResponses',
	'forms.listQuestions',
	'forms.listRespondents',
	'forms.listResponses',
	'forms.updateAutomation',
	'groups.addMembers',
	'groups.createMessageComment',
	'groups.deleteMembers',
	'groups.deleteMessage',
	'groups.deleteMessageComment',
	'groups.deletePhoto',
	'groups.get',
	'groups.getAttendanceNeededCount',
	'groups.getIndividualsGroup',
	'groups.getMessage',
	'groups.getSettings',
	'groups.joinGroup',
	'groups.leaveGroup',
	'groups.list',
	'groups.listAdmin',
	'groups.listAreas',
	'groups.listAttendance',
	'groups.listAttendanceGroupings',
	'groups.listCalendar',
	'groups.listEventOwnerCandidates',
	'groups.listEvents',
	'groups.listIndividualsGroups',
	'groups.listIndividualsGroupsHistory',
	'groups.listIndividualsRequestingToJoinGroup',
	'groups.listLeaders',
	'groups.listMeetDays',
	'groups.listMeetTimes',
	'groups.listMembers',
	'groups.listMessageComments',
	'groups.listMessages',
	'groups.listSpecialDays',
	'groups.listTypes',
	'groups.searchParticipantCandidates',
	'groups.syncGroupAttendanceGroupings',
	'groups.update',
	'groups.updateIndividualGroups',
	'groups.updateIndividualsGroup',
	'groups.updateMemberRoles',
	'groups.updateMembers',
	'groups.updateMessage',
	'groups.updateMessageComment',
	'groups.updateSettings',
	'individuals.create',
	'individuals.createNote',
	'individuals.deleteMessage',
	'individuals.deleteMessageReply',
	'individuals.deletePhoto',
	'individuals.get',
	'individuals.getDuplicateIndividualsForIndividual',
	'individuals.getIgnoredIndividualsForIndividual',
	'individuals.getMergedIndividualHistory',
	'individuals.getMetricsDuplicates',
	'individuals.getMetricsFormResponses',
	'individuals.getMetricsGroups',
	'individuals.getPrivacySettings',
	'individuals.list',
	'individuals.listAbilities',
	'individuals.listCategorizedTimelines',
	'individuals.listContextualTimelines',
	'individuals.listDuplicateIndividuals',
	'individuals.listGifts',
	'individuals.listHistory',
	'individuals.listMergeIndividuals',
	'individuals.listMessageReplies',
	'individuals.listMessages',
	'individuals.listMetricsAttendance',
	'individuals.listMetricsAttendanceRange',
	'individuals.listMetricsGiving',
	'individuals.listMetricsGivingRange',
	'individuals.listMetricsGroupsHistory',
	'individuals.listMetricsServing',
	'individuals.listMetricsServingRange',
	'individuals.listNotes',
	'individuals.listPassions',
	'individuals.listPledges',
	'individuals.listScheduledGifts',
	'individuals.listSocialNetworks',
	'individuals.listTimeline',
	'individuals.mergeIndividuals',
	'individuals.sendIndividualMessage',
	'individuals.sendIndividualMessageReply',
	'individuals.update',
	'individuals.updateContactInfo',
	'individuals.updateMessage',
	'individuals.updateMessageReply',
	'individuals.updatePrivacySettings',
	'individuals.updateScheduledGift',
	'individuals.updateSocialNetworks',
	'needs.create',
	'needs.createItem',
	'needs.delete',
	'needs.deleteItem',
	'needs.deleteItemAssignee',
	'needs.listGroupNeeds',
	'needs.listIndividualNeeds',
	'needs.listItems',
	'needs.reassignNeedCoordinator',
	'needs.sendNeedInformEmail',
	'needs.update',
	'needs.updateItem',
	'needs.updateItemAssignee',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.listIndividualNoteLeaders',
	'notes.update',
	'sacraments.create',
	'sacraments.deleteIndividualSacrament',
	'sacraments.get',
	'sacraments.updateIndividualSacrament',
	'savedSearches.addUpdateSavedAdvancedSearchIndividual',
	'savedSearches.deleteSavedSearch',
	'savedSearches.duplicateSavedAdvancedSearch',
	'savedSearches.leaveSavedSearch',
	'savedSearches.listSavedAdvancedSearch',
	'savedSearches.listSavedAdvancedSearchIndividual',
	'savedSearches.listSavedAdvancedSearchIndividuals',
	'savedSearches.listSavedAdvancedSearches',
	'savedSearches.listSavedAdvancedSearchesList',
	'savedSearches.updateSavedSearchIndividualStar',
	'scheduleCategories.createCategoryFile',
	'scheduleCategories.createCategoryOrganizer',
	'scheduleCategories.createPlanOrganizer',
	'scheduleCategories.createScheduleCategory',
	'scheduleCategories.createScheduleServicePlan',
	'scheduleCategories.createServingRotationPlan',
	'scheduleCategories.deleteEvents',
	'scheduleCategories.deletePlanOrganizer',
	'scheduleCategories.deleteScheduleCategory',
	'scheduleCategories.deleteSchedules',
	'scheduleCategories.deleteServingRotationPlan',
	'scheduleCategories.get',
	'scheduleCategories.getNotificationMetrics',
	'scheduleCategories.list',
	'scheduleCategories.listCategoryEvents',
	'scheduleCategories.listCategoryIndividuals',
	'scheduleCategories.listCategoryOrganizers',
	'scheduleCategories.listPlanOrganizers',
	'scheduleCategories.listScheduleDates',
	'scheduleCategories.listScheduleServicePlan',
	'scheduleCategories.listServingRotations',
	'scheduleCategories.messageVolunteers',
	'scheduleCategories.sendScheduleCategoryNotifications',
	'scheduleCategories.updateScheduleCategory',
	'scheduleCategories.updateServingRotationPlan',
	'scheduleEvents.assignServingRotationToEvent',
	'scheduleEvents.conflictsServingRotationToEvent',
	'scheduleEvents.copyEventAssignmentsEvent',
	'scheduleEvents.copyEventsAssignmentsEvent',
	'scheduleEvents.createEventFile',
	'scheduleEvents.getSchedulingEvent',
	'scheduleEvents.setCheckinLabels',
	'scheduleEvents.updateEventPositionsAssociatedTimes',
	'scheduleEvents.updateSchedulingEvent',
	'scheduleFamilies.createFamilyBlockoutDate',
	'scheduleFamilies.listFamilyAssignments',
	'scheduleFamilies.listFamilyBlockoutDates',
	'scheduleFamilies.listFamilyOpenEventPositions',
	'scheduleFamilies.updateFamilyAssignments',
	'scheduleIndividuals.createIndividualBlockoutDate',
	'scheduleIndividuals.createVolunteerPosition',
	'scheduleIndividuals.getIndividualOpenEventPosition',
	'scheduleIndividuals.getIndividualUnifiedServingPreferences',
	'scheduleIndividuals.listIndividualBlockoutDates',
	'scheduleIndividuals.listIndividualOpenEventPositions',
	'scheduleIndividuals.listIndividualPositions',
	'scheduleIndividuals.updateIndividualUnifiedServingPreferences',
	'schedulePositions.createVolunteer',
	'schedulePositions.migrateVolunteer',
	'schedulePositions.searchPositions',
	'schedulePositions.updatePosition',
	'scheduleTeams.createTeamOrganizer',
	'scheduleTeams.deleteTeamOrganizer',
	'scheduleTeams.listTeamOrganizers',
	'scheduleTeams.searchTeams',
	'schedules.createMany',
	'schedules.createOrganizer',
	'schedules.createServingReminderTime',
	'schedules.delete',
	'schedules.deleteOrganizer',
	'schedules.get',
	'schedules.list',
	'schedules.listAssignmentMetrics',
	'schedules.listOrganizer',
	'schedules.listServingReminderTimes',
	'schedules.messageSchedulers',
	'schedules.openEventPositions',
	'schedules.openScheduleNotification',
	'schedules.openScheduleNotificationRecipients',
	'schedules.update',
	'scheduling.listIndividualAssignments',
	'scheduling.updateIndividualAssignments',
	'search.listDepartmentDetailAdvancedSearchResults',
	'search.listEventAttendanceAdvancedSearchResults',
	'search.listGroupAdvancedSearchResults',
	'search.listIndividualAdvancedSearchResults',
	'search.listIndividualGroupAdvancedSearchResults',
	'search.listScheduleAdvancedSearchResults',
	'search.listScheduleFileAdvancedSearchResults',
	'search.listScheduleTotalAdvancedSearchResults',
	'search.listSchedulingAssignmentAdvancedSearchResults',
	'search.listSchedulingCategoriesAdvancedSearchResults',
	'search.listSchedulingIndividualAdvancedSearchResults',
	'search.listSchedulingOrganizerAdvancedSearchResults',
	'search.listSchedulingPositionAdvancedSearchResults',
	'search.listSchedulingVolunteerAdvancedSearchResults',
	'search.listSongAdvancedSearchResults',
	'search.saveAdvancedSearch',
	'search.updateAdvancedSearch',
	'servicePlans.createScheduleServicePlanItem',
	'servicePlans.deleteScheduleServicePlan',
	'servicePlans.deleteScheduleServicePlanItem',
	'servicePlans.updateBulkServicePlanItems',
	'servicePlans.updateScheduleServicePlan',
	'servicePlans.updateScheduleServicePlanItem',
	'servingReminders.deleteTime',
	'servingReminders.updateTime',
	'servingRotations.createPositionAssignment',
	'servingRotations.listPositionCandidates',
	'servingRotations.updatePosition',
	'session.get',
	'settings.listFinancialSettings',
	'settings.updateFinancialSettings',
	'songs.getDetail',
	'songs.getVersionLinks',
	'stepIndividuals.complete',
	'stepIndividuals.delete',
	'stepIndividuals.get',
	'stepIndividuals.list',
	'stepIndividuals.update',
	'templates.create',
	'templates.delete',
	'templates.get',
	'templates.list',
	'templates.update',
	'templates.useTemplateToCreateEntity',
	'volunteers.update',
	'workflowSteps.get',
	'workflowSteps.list',
	'workflowSteps.listForWorkflow',
	'workflowSteps.listManagers',
	'workflows.get',
	'workflows.list',
	'workflows.listManagers',
] as const;

export type PushpayChmsOperationId = (typeof PUSHPAYCHMS_OPERATION_IDS)[number];

export type PushpayChmsAddressSerializerInput = {
	name?: string;
	street?: string;
	city?: string;
	state?: string;
	zip?: string;
	longitude?: string;
	latitude?: string;
	country_iso?: string;
	carrier_route?: string;
};

export type PushpayChmsAssignmentStatusInput =
	| 'PENDING'
	| 'ACCEPTED'
	| 'DECLINED'
	| 'CHECKED_IN';

export type PushpayChmsBaptismInput = {
	type?: string;
	status?: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING';
	date_performed?: string;
	parish?: Array<PushpayChmsParishInput>;
	godparents?: Array<PushpayChmsGodParentsInput>;
	notes?: string;
};

/** The id field will be of the form "TYPE_ID" where TYPE is one of the following and determines the accepted format for the value property: | id | value | |-------------------------------------|---------------------| | text:individual/{id:0-9+} | string | | date:individual/{id:0-9+} | ISO8601 date… */
export type PushpayChmsBasicIndividualsCustomFieldsSerializerInput = {
	id?: string;
	value?: string;
};

export type PushpayChmsColumnOrderInput = {
	/** A domain-specific sortable column. Unknown columns are rejected by domains that support sorting. */
	column: string;
	/** Sort direction. Matching is case-insensitive. */
	direction?: string;
};

export type PushpayChmsEventPositionCandidateSortByInput = 'NAME' | 'FAMILY';

export type PushpayChmsEventRangeTypeFilterInput =
	| 'ALL'
	| 'PAST'
	| 'CURRENT'
	| 'FUTURE';

export type PushpayChmsFormSortByInput =
	| 'TITLE'
	| 'DATE_CREATED'
	| 'DAT_END'
	| 'DATE_START'
	| 'LAST_RESPONSE'
	| 'MATCHED_RESPONSES'
	| 'STATUS'
	| 'TITLE'
	| 'TOTAL_RESPONSES'
	| 'UNMATCHED_RESPONSES';

export type PushpayChmsFormStatusInput =
	| 'ACTIVE'
	| 'SCHEDULED'
	| 'UNPUBLISHED'
	| 'EXPIRED'
	| 'ARCHIVED';

export type PushpayChmsGodParentsInput = {
	isTrained?: boolean;
	name?: string;
};

export type PushpayChmsGroupInteractionTypeInput =
	| 'MEMBERS_INTERACT'
	| 'ANNOUNCE_ONLY'
	| 'ADMINISTRATIVE';

export type PushpayChmsIndividualDetailsRequestSerializerInput = {
	birthday?: string;
	campus_id?: number;
	church_service?: Array<number>;
	first_name?: string;
	last_name?: string;
	middle_name?: string;
	prefix?: string;
	suffix?: string;
	email?: string;
	email_unsubscribed?: boolean;
	/** The reason a person was unsubscribed */
	email_unsubscribed_reason?:
		| 'BLOCKED'
		| 'BOUNCED'
		| 'DISENGAGED'
		| 'DOMAIN_UNSUBSCRIBED'
		| 'SITE_UNSUBSCRIBED';
	family_id?: number;
	/** The position of the individual in the family */
	family_position?: 'PRIMARY_CONTACT' | 'SPOUSE' | 'CHILD' | 'OTHER';
	/** The marital status of the individual */
	marital_status?: 'MARRIED' | 'SINGLE' | 'WIDOWED' | 'DIVORCED' | 'SEPARATED';
	/** The gender of the individual */
	gender?: 'MALE' | 'FEMALE';
	/** The allergies of the individual */
	allergies?: string;
	/** Does this individual have allergies? */
	confirmed_no_allergies?: 'NOT_SPECIFIED';
	/** Individual's barcode for quick access */
	barcode?: string;
	school_id?: number;
	school_grade_id?: number;
	legal_first_name?: string;
	listed?: boolean;
	active?: boolean;
	limited_access_user?: boolean;
	deceased?: string;
	reason_left_id?: number;
	membership_type_id?: number;
	membership_start_date?: string;
	/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
	baptized?: boolean;
	/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
	baptized_date?: string;
	cid?: string;
	addresses?: {
		mailing?: PushpayChmsAddressSerializerInput;
		home?: PushpayChmsAddressSerializerInput;
		work?: PushpayChmsAddressSerializerInput;
	};
	phone?: {
		mobile?: string;
		home?: string;
		work?: string;
		fax?: string;
		pager?: string;
		mobile_carrier_id?: string;
	};
	preferred_number?: PushpayChmsPreferredNumberTypesInput;
	custom_fields?: Array<PushpayChmsBasicIndividualsCustomFieldsSerializerInput>;
};

export type PushpayChmsIndividualGroupStatusInput =
	| 'INVITED'
	| 'REQUESTING'
	| 'MEMBER'
	| 'LEADER'
	| 'MAIN_LEADER'
	| 'COACH'
	| 'DIRECTOR';

export type PushpayChmsIndividualSearchConfigurationInput =
	PushpayChmsSearchConfigurationInput & {
		/** Specify which profile types to include in the search results. The default is [‘active’] if no values are provided. */
		filter_profile_type?: Array<'active' | 'inactive' | 'deceased'>;
		/** Whether or not to include unlisted in the search results. Not available to all users */
		include_unlisted?: boolean;
		/** Whether or not to include limited access users in the search results. Not available to all users */
		include_lau?: boolean;
		/** Whether or not to include pending profiles in the search results. Not available to all users */
		include_pending?: boolean;
		/** Whether or not the results of the search should be returned. This may be set to false when return_family_positions has a value. Defaults to true */
		return_search_results?: boolean;
		/** family members related to search results to return */
		return_family_positions?: Array<
			'PRIMARY_CONTACT' | 'SPOUSE' | 'CHILD' | 'OTHER'
		>;
	};

export type PushpayChmsParishInput = {
	email?: string;
	name?: string;
	street?: string;
	street2?: string;
	city?: string;
	state?: string;
	zip?: string;
	diocese?: string;
	diocese_email?: string;
};

export type PushpayChmsPositionRequestBodyInput = {
	name?: string;
	quantity?: number;
};

export type PushpayChmsPreferredNumberTypesInput =
	| 'HOME'
	| 'MOBILE'
	| 'WORK'
	| 'NONE';

export type PushpayChmsScheduleEventRequestBodyInput = {
	name?: string;
	start?: string;
	end?: string;
};

export type PushpayChmsScheduleServingReminderTimesRequestBodyInput = {
	days_before?: number;
	/** hh:mm:ss */
	time_of_day?: string;
};

export type PushpayChmsSearchConfigurationInput = {
	/** The columns to be returned in the output. Currently only used by the export action */
	columns?: Array<string>;
	/** Domain-specific ordering for the search results, in precedence order */
	order_by?: Array<PushpayChmsColumnOrderInput>;
};

export type PushpayChmsServicePlanItemLinkRequestInput = {
	url?: string;
	label?: string;
};

export type PushpayChmsSharedEventStatusInput =
	| 'ACCEPTED'
	| 'DECLINED'
	| 'INVITED'
	| 'REVOKED';

export type PushpayChmsStepActionRuntimeChoiceInputInput = {
	/** Existing step action ID being submitted at completion time */
	action_id: number;
	/** Optional runtime filter IDs for this action */
	filter_ids?: Array<number> | null;
	/** Optional runtime selection/value overrides for this action */
	runtime_params?: PushpayChmsStepActionRuntimeParamsInputInput;
};

export type PushpayChmsStepActionRuntimeParamsInputInput = {
	/** Whether the action should run */
	selected?: boolean;
	/** Runtime action value override (for example, baptism date) */
	value?: number | string | boolean;
	/** Additional runtime metadata (for example, assigned step manager ID for step actions). For actions that add the person to another step, omit or pass null to auto-assign when the target step has exactly one active step guide and the workflow_auto_assign_step_guide feature flag is on; pass 0 to… */
	auxiliary_value?: number | string | boolean;
	/** Individual ID to send a mail merge action as. Honored only when that individual delegated email sending to the current user; otherwise the current user sends. */
	send_as_id?: number | null;
};

export type PushpayChmsTeamRequestBodyInput = {
	name?: string;
	positions?: Array<PushpayChmsPositionRequestBodyInput>;
};

export type PushpayChmsTeamStatusFilterInput =
	| 'ACTIVE'
	| 'ARCHIVED'
	| 'ACTIVE_AND_ARCHIVED';

export type PushpayChmsTemplateEntityTypeInput = string;

export type PushpayChmsTemplateSharingLevelInput = string;

export type PushpayChmsTimelineCategoriesInput =
	| 'FORMS'
	| 'GROUPS'
	| 'GIVING'
	| 'ATTENDANCE'
	| 'SERVING'
	| 'PROCESSES'
	| 'INDIVIDUAL';

export type PushpayChmsTimelineTypesInput =
	| 'LEFT_GROUP'
	| 'JOINED_GROUP'
	| 'FIRST_SERVED_IN_POSITION'
	| 'INDIVIDUAL_CREATED'
	| 'INDIVIDUAL_BAPTIZED'
	| 'FIRST_GIFT'
	| 'COMMITMENT'
	| 'BECAME_GROUP_MEMBER'
	| 'BECAME_GROUP_LEADER'
	| 'BECAME_GROUP_COACH'
	| 'BECAME_GROUP_DIRECTOR'
	| 'FILLED_OUT_FORM'
	| 'BECAME_FORM_MANAGER'
	| 'IN_PROCESS_QUEUE'
	| 'BECAME_PROCESS_MANAGER'
	| 'BECAME_QUEUE_MANAGER';

export type PushpayChmsUpdateUnifiedServingTimeInput = {
	name: string;
	/** Local datetime, `YYYY-MM-DD HH:MM:SS` */
	start: string;
	/** Local datetime, `YYYY-MM-DD HH:MM:SS` */
	end: string;
	recurrence_rule?: string | null;
};

export type PushpayChmsAction = {
	allowed?: boolean | null;
	reasons?: Array<string> | null;
};

export type PushpayChmsAddressSerializer = {
	name?: string | null;
	street?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	longitude?: string | null;
	latitude?: string | null;
	country_iso?: string | null;
	carrier_route?: string | null;
};

export type PushpayChmsAlertSerializer = {
	id?: number | null;
	assignment_id?: number | null;
	volunteer_id?: number | null;
	alert_type?: string | null;
	/** Either warning or info */
	severity?: string | null;
	message?: string | null;
	/** Present on FAMILY_SERVING_PREFERENCE info alerts about a family member, only while serves_with_family is on. THIS_TIME: serves within 30 minutes of the event. OTHER_TIME: serves at datetime_start that day. AVAILABLE: could serve this position, with no datetime_start. */
	family_serving_info?: {
		name_first?: string | null;
		type?: string | null;
		/** The family member's assignment start, in the church's local time */
		datetime_start?: string | null;
	} | null;
};

export type PushpayChmsAssignEventAttendanceGroupingResponse = {
	event_id?: number | null;
	grouping_id?: number | null;
};

export type PushpayChmsAssignmentAdvanceSearchSerializer = {
	id?: number | null;
	date_modified?: string | null;
	is_public?: number | null;
	event?: {
		campus_timezone?: string | null;
		datetime_end?: string | null;
		datetime_start?: string | null;
		id?: number | null;
		name?: string | null;
	} | null;
	status?: {
		date_modified?: string | null;
		name?: string | null;
		reason?: string | null;
	} | null;
	individual?: {
		email_primary?: string | null;
		first_name?: string | null;
		id?: number | null;
		last_name?: string | null;
		name?: string | null;
	} | null;
	volunteer?: {
		id?: number | null;
	} | null;
	category?: {
		id?: number | null;
		name?: string | null;
		organizers?: Array<PushpayChmsOrganizer> | null;
	} | null;
	position?: {
		id?: number | null;
		name?: string | null;
	} | null;
	schedule?: {
		events?: Array<PushpayChmsSchedulingEventSerializer> | null;
		id?: number | null;
		name?: string | null;
	} | null;
	campus?: {
		id?: number | null;
		name?: string | null;
	} | null;
	team?: {
		id?: number | null;
		name?: string | null;
		organizers?: Array<PushpayChmsOrganizer> | null;
	} | null;
};

export type PushpayChmsAssignmentAssociatedTimeSerializer = {
	category_id?: number | null;
	schedule_id?: number | null;
	event_id?: number | null;
	event_team_id?: number | null;
	event_position_id?: number | null;
	assignment_id?: number | null;
	associated_time_id?: number | null;
	is_required?: boolean | null;
};

export type PushpayChmsAssignmentSerializer = {
	id?: number | null;
	category_id?: number | null;
	schedule_id?: number | null;
	event_id?: number | null;
	event_team_id?: number | null;
	event_position_id?: number | null;
	status?: string | null;
	status_reason?: string | null;
	status_date_modified?: string | null;
	notifier_id?: number | null;
	date_notified?: string | null;
	volunteer?: PushpayChmsVolunteerSerializer | null;
	assignment_associated_times?: Array<PushpayChmsAssignmentAssociatedTimeSerializer> | null;
	alerts?: Array<PushpayChmsAlertSerializer> | null;
};

export type PushpayChmsAssignmentSwapSerializer = {
	id?: number | null;
	status?: string | null;
	context_data?: {
		source_assignment?: PushpayChmsAssignmentSerializer | null;
		destination_assignment?: PushpayChmsAssignmentSerializer | null;
	} | null;
};

export type PushpayChmsAssociatedTimeSerializer = {
	id?: number | null;
	name?: string | null;
	start?: string | null;
	end?: string | null;
};

export type PushpayChmsAttendanceSummarySerializer =
	PushpayChmsBasicEventOccurrenceSerializer & {
		status?: string | null;
		topic?: string | null;
		notes?: string | null;
		prayer_requests?: string | null;
		people_information?: string | null;
		total_attendance?: number | null;
		visitors?: number | null;
		email_to?: string | null;
	};

export type PushpayChmsAvailableAssignmentSwapSerializer = {
	id?: number | null;
	category_id?: number | null;
	schedule_id?: number | null;
	event_id?: number | null;
	event_position_id?: number | null;
	status?: string | null;
	status_reason?: string | null;
	status_date_modified?: string | null;
	notifier_id?: number | null;
	date_notified?: string | null;
	context_data?: {
		event?: PushpayChmsBasicSchedulingEventSerializer | null;
		individual?: {
			id?: number | null;
			name?: string | null;
		} | null;
		position?: {
			id?: number | null;
			name?: string | null;
		} | null;
		team?: {
			id?: number | null;
			name?: string | null;
		} | null;
	} | null;
};

export type PushpayChmsAvailableScheduleDateSerializer = {
	start?: string | null;
	end?: string | null;
};

export type PushpayChmsBaptism = {
	type?: string | null;
	status?: string | null;
	date_performed?: string | null;
	parish?: Array<PushpayChmsParish> | null;
	godparents?: Array<PushpayChmsGodParents> | null;
	notes?: string | null;
};

export type PushpayChmsBaseResourceSerializer = {
	id?: number | null;
	campuse_id?: number | null;
	name?: string | null;
	description?: string | null;
	notify_leaders_of_approval_groups?: boolean | null;
	listed?: boolean | null;
	grouping?: {
		id?: number | null;
		name?: string | null;
	} | null;
};

export type PushpayChmsBasicCOASerializer = {
	id?: number | null;
	name?: string | null;
	/** in cents */
	amount?: number | null;
};

export type PushpayChmsBasicCampusSerializer = {
	id?: number | null;
	name?: string | null;
	timezone?: string | null;
	locale?: string | null;
	country?: string | null;
	public_gift_message?: string | null;
	distance?: number | null;
	actions?: {
		can_give?: PushpayChmsAction | null;
		can_split_gifts?: PushpayChmsAction | null;
		can_create_individuals?: PushpayChmsAction | null;
		can_view_all_events_admin_calendar?: PushpayChmsAction | null;
		can_view_facilities_calendar?: PushpayChmsAction | null;
		can_view_draft_events_calendar?: PushpayChmsAction | null;
		can_view_campus_wide_calendar?: PushpayChmsAction | null;
		can_edit_schedules?: PushpayChmsAction | null;
		can_perform_volunteer_checkin?: PushpayChmsAction | null;
	} | null;
};

export type PushpayChmsBasicChurchSerializer = {
	id?: number | null;
	master_ecg_id?: string | null;
	name?: string | null;
	subdomain?: string | null;
	api_base_url?: string | null;
	base_url?: string | null;
	welcomeText?: string | null;
	is_fake?: boolean | null;
	public_find_group_name?: string | null;
	urls?: Record<string, PushpayChmsJsonValue> | null;
	features?: Array<string> | null;
};

export type PushpayChmsBasicCountrySerializer = {
	iso?: string | null;
	iso3?: string | null;
	name?: string | null;
	display_name?: string | null;
};

export type PushpayChmsBasicCustomFieldSerializer = {
	id?: string | null;
	type?: string | null;
	domain?: string | null;
	label?: string | null;
	admin_only?: boolean | null;
	choices?: Array<PushpayChmsIdName> | null;
};

export type PushpayChmsBasicDepartmentSerializer = {
	id?: number | null;
	owner_id?: number | null;
	name?: string | null;
	coach_term?: string | null;
	coach_term_plural?: string | null;
	director_term?: string | null;
	director_term_plural?: string | null;
	/** `true` when the current viewer has an explicit row in `individual_department_admins` for this department. Master / full-group admins administer departments by role rather than by assignment, so they receive `false` here even though they can edit the department; consumers that want "can the… */
	is_administered?: boolean | null;
};

export type PushpayChmsBasicEventOccurrenceSerializer = {
	event_id?: number | null;
	occurrence?: string | null;
	start?: string | null;
	end?: string | null;
	event?: PushpayChmsBasicEventWithGroupSerializer | null;
};

export type PushpayChmsBasicEventPositionSerializer = {
	id?: number | null;
	needed?: number | null;
	quanitity?: number | null;
	should_print_checkin_label?: boolean | null;
	is_open?: boolean | null;
	category_id?: number | null;
	event_team_id?: number | null;
	position_id?: number | null;
	schedule_id?: number | null;
	event_position_associated_times?: Array<PushpayChmsEventPositionAssociatedTimeSerializer> | null;
	assignments?: Array<PushpayChmsAssignmentSerializer> | null;
	position?: PushpayChmsBasicSchedulingPositionSerializer | null;
};

export type PushpayChmsBasicEventSerializer = {
	id?: number | null;
	campus_id?: number | null;
	name?: string | null;
	description?: string | null;
	start?: string | null;
	end?: string | null;
	setup?: string | null;
	cleanup?: string | null;
	room_ratio?: string | null;
	attend_max_quantity?: string | null;
	room_description?: string | null;
	phone?: string | null;
	recurs?: boolean | null;
	recur_end_date?: string | null;
	guest_counts?: {
		going?: number | null;
		maybe?: number | null;
		not_going?: number | null;
		not_responded?: number | null;
		requesting?: number | null;
	} | null;
	address?: PushpayChmsAddressSerializer | null;
	images?: PushpayChmsImages | null;
	checkin?: PushpayChmsCheckinObject | null;
	checkin_label_type?: string | null;
	checkin_label_quantity?: number | null;
};

export type PushpayChmsBasicEventSummarySerializer = {
	event_id?: number | null;
	occurrence?: string | null;
	start?: string | null;
	end?: string | null;
	status?: string | null;
	visitors?: number | null;
	total_attendance?: number | null;
	topic?: string | null;
	notes?: string | null;
	prayer_requests?: string | null;
	people_information?: string | null;
	email_to?: string | null;
	email_sent?: string | null;
};

export type PushpayChmsBasicEventWithGroupSerializer =
	PushpayChmsBasicEventSerializer & {
		group?: {
			id?: string | null;
			name?: string | null;
		} | null;
	};

export type PushpayChmsBasicFamilyProfileSerializer = {
	id?: number | null;
	last_name?: string | null;
	/** Only present when checkin_message exists for the family */
	message?: string | null;
	address?: PushpayChmsAddressSerializer | null;
	actions?: Record<string, PushpayChmsAction> | null;
	messages?: Array<{
		type?: string | null;
		message?: string | null;
	}> | null;
	images?: PushpayChmsImages | null;
};

export type PushpayChmsBasicFinancialSettingsSerializer = {
	organization_id?: number | null;
	system_wide_financials?: string | null;
	allow_credit_card?: boolean | null;
	allow_public_giving?: boolean | null;
};

export type PushpayChmsBasicFormManagerSerializer = {
	form_id?: number | null;
	manager_id?: number | null;
	form?: PushpayChmsBasicFormSerializer | null;
	manager?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsBasicFormResponseSerializer = {
	id?: number | null;
	individual_id?: number | null;
	form_id?: number | null;
	created?: string | null;
	payment_status?: string | null;
	form?: PushpayChmsBasicFormSerializer | null;
};

export type PushpayChmsBasicFormSerializer = {
	id?: number | null;
	title?: string | null;
	description?: string | null;
	url?: string | null;
	campus_id?: number | null;
	start?: string | null;
	end?: string | null;
	public?: boolean | null;
	manager_count?: number | null;
	status?: PushpayChmsFormStatus | null;
	actions?: {
		can_view_form?: PushpayChmsAction | null;
		can_edit_form?: PushpayChmsAction | null;
		can_respond_to_form?: PushpayChmsAction | null;
	} | null;
};

export type PushpayChmsBasicGroupEventOccurrenceSerializer = {
	event_id?: number | null;
	occurrence?: string | null;
	start?: string | null;
	end?: string | null;
	event?: PushpayChmsBasicEventSerializer | null;
};

export type PushpayChmsBasicGroupSerializer = {
	id?: number | null;
	campus_id?: number | null;
	name?: string | null;
	inactive?: boolean | null;
	group_type?: PushpayChmsIdName | null;
	interaction_type?: PushpayChmsGroupInteractionType | null;
	membership_type?: string | null;
	main_leader?: PushpayChmsMainLeaderSerializer | null;
	images?: PushpayChmsImages | null;
	owner_id?: number | null;
	coach_id?: number | null;
	director_id?: number | null;
	public_signup_form?: PushpayChmsBasicFormSerializer | null;
	department?: {
		id?: number | null;
	} | null;
	is_system_group?: boolean | null;
};

export type PushpayChmsBasicIndividualEventPositionSerializer = {
	individual_id?: number | null;
	alerts?: Array<string> | null;
	event_position?:
		| (PushpayChmsBasicEventPositionSerializer & {
				start?: string | null;
				end?: string | null;
		  })
		| null;
};

export type PushpayChmsBasicIndividualEventsProfileWithEventSerializer = {
	event_id?: number | null;
	individual_id?: number | null;
	status?: string | null;
	comment?: string | null;
	quantity?: number | null;
	event?: PushpayChmsBasicEventSerializer | null;
};

export type PushpayChmsBasicIndividualEventsProfileWithIndividualSerializer = {
	event_id?: number | null;
	individual_id?: number | null;
	status?: string | null;
	comment?: string | null;
	quantity?: number | null;
	individual?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsBasicIndividualGroupsProfileSerializer = {
	group_id?: number | null;
	individual_id?: number | null;
	status?: PushpayChmsIndividualGroupStatus | null;
	date_added?: string | null;
	receive_sms?: boolean | null;
	individual?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsBasicIndividualGroupsProfileWithGroupSerializer =
	PushpayChmsBasicIndividualGroupsProfileSerializer & {
		group?:
			| (PushpayChmsBasicGroupSerializer & {
					/** Owner / coach / director references for this group, deduped (same individual playing multiple roles appears once) and filtered to populated ids. Stale / deleted ids are silently dropped from the roster rather than producing a placeholder. Only present when the request included `with_leaders=true`. */
					leaders?: Array<PushpayChmsIndividualReferenceSerializer> | null;
			  })
			| null;
		actions?: {
			can_edit_individual_group_communication_settings?: PushpayChmsAction | null;
			can_join_group?: PushpayChmsAction | null;
			can_leave_group?: PushpayChmsAction | null;
		} | null;
	};

export type PushpayChmsBasicIndividualMetricSerializer = {
	id?: number | null;
	count?: number | null;
	start?: string | null;
};

export type PushpayChmsBasicIndividualMetricSummarySerializer = {
	first?: string | null;
	latest?: string | null;
};

export type PushpayChmsBasicIndividualProfileSerializer = {
	id?: number | null;
	family_id?: number | null;
	campus_id?: number | null;
	birthday?: string | null;
	name?: string | null;
	name_prefix?: string | null;
	first_name?: string | null;
	middle_name?: string | null;
	last_name?: string | null;
	name_suffix?: string | null;
	legal_first_name?: string | null;
	email?: string | null;
	email_unsubscribed?: boolean | null;
	/** The reason a person was unsubscribed */
	email_unsubscribed_reason?: string | null;
	images?: PushpayChmsImages | null;
	created?: string | null;
	/** The position of the individual in the family */
	family_position?: string | null;
	/** The marital status of the individual */
	marital_status?: string | null;
	/** The gender of the individual */
	gender?: string | null;
	addresses?: {
		mailing?: PushpayChmsAddressSerializer | null;
		home?: PushpayChmsAddressSerializer | null;
		work?: PushpayChmsAddressSerializer | null;
	} | null;
	phone?: {
		mobile?: string | null;
		home?: string | null;
		work?: string | null;
		fax?: string | null;
		pager?: string | null;
		mobile_carrier_id?: string | null;
	} | null;
	preferred_number?: PushpayChmsPreferredNumberTypes | null;
	active?: boolean | null;
	deceased?: string | null;
	membership_type_id?: number | null;
	date_child_work_start?: string | null;
	date_child_work_stop?: string | null;
	is_child_work_approved?: boolean | null;
	approval_status_modifier_id?: string | null;
	denied_status_reason?: string | null;
};

export type PushpayChmsBasicIndividualsChangeSetSerializer = {
	category?: string | null;
	field?: string | null;
	previous?: string | null;
	updated?: string | null;
};

/** The id field will be of the form "TYPE_ID" where TYPE is one of the following and determines the accepted format for the value property: | id | value | |-------------------------------------|---------------------| | text:individual/{id:0-9+} | string | | date:individual/{id:0-9+} | ISO8601 date… */
export type PushpayChmsBasicIndividualsCustomFieldsSerializer = {
	id?: string | null;
	value?: string | null;
};

export type PushpayChmsBasicLeadershipRoleSerializer = {
	id?: number | null;
	name?: string | null;
	identifier?: string | null;
	description?: string | null;
	status?: string | null;
	assignees?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
};

export type PushpayChmsBasicMobileCarrierSerializer = PushpayChmsIdName & {
	major?: boolean | null;
};

export type PushpayChmsBasicNeedDetailsSerializer = {
	id?: number | null;
	group_id?: number | null;
	name?: string | null;
	description?: string | null;
	coordinator?: PushpayChmsBasicIndividualProfileSerializer | null;
	address?: PushpayChmsAddressSerializer | null;
	total_items?: number | null;
	items_taken?: number | null;
	end_Date?: string | null;
};

export type PushpayChmsBasicNeedSerializer = {
	id?: number | null;
	group_id?: number | null;
	coordinator_id?: number | null;
	name?: string | null;
	external_listed?: boolean | null;
	listed?: boolean | null;
	items_count?: number | null;
	items_taken?: number | null;
	group?: PushpayChmsBasicGroupSerializer | null;
	coordinator?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsBasicNoteSerializer = {
	id?: number | null;
	individual_id?: number | null;
	note?: string | null;
	sharing_level?: string | null;
	context?: string | null;
	context_id?: number | null;
	/** The type property will be present, and the other keys will be present depending on the value of the type */
	context_object?: {
		type?: string | null;
		group?: PushpayChmsBasicGroupSerializer | null;
		department?: PushpayChmsBasicDepartmentSerializer | null;
		individual_queue?: PushpayChmsBasicQueueSerializer | null;
	} | null;
	creator?: PushpayChmsBasicIndividualProfileSerializer | null;
	date?: string | null;
	hidden_process?: boolean | null;
	can_delete_note?: PushpayChmsAction | null;
	can_edit_note?: PushpayChmsAction | null;
};

export type PushpayChmsBasicNoteWithIndividualSerializer =
	PushpayChmsBasicNoteSerializer & {
		individual?: PushpayChmsBasicIndividualProfileSerializer | null;
	};

export type PushpayChmsBasicPledgeSerializer = {
	id?: number | null;
	campus_id?: number | null;
	/** in cents */
	pledged?: number | null;
	/** in cents */
	paid?: number | null;
	/** in cents */
	expected?: number | null;
	/** in cents */
	total?: number | null;
	coa?: PushpayChmsBasicCOASerializer | null;
	recurrence?: {
		frequency?: string | null;
		end?: string | null;
	} | null;
	start?: string | null;
	created?: string | null;
	/** URL to view this pledge's detail page, when available. */
	detail_url?: string | null;
};

export type PushpayChmsBasicProcessSerializer = {
	id?: number | null;
	campus_id?: number | null;
	owner_id?: number | null;
	name?: string | null;
	hidden?: boolean | null;
	archived?: boolean | null;
	managers?: Array<string> | null;
	process_managers?: Array<PushpayChmsProcessManagerDetail> | null;
	status?: Array<PushpayChmsProcessStatusType> | null;
	/** The process's Convert to Workflow migration state. Only returned by the processes list, and only when convert_to_workflow is on. */
	migration_state?: string | null;
};

export type PushpayChmsBasicQueueSerializer = {
	id?: number | null;
	process_id?: number | null;
	process_campus_id?: number | null;
	children?: boolean | null;
	name?: string | null;
	order_by?: number | null;
	description?: string | null;
	note?: string | null;
	process?: PushpayChmsBasicProcessSerializer | null;
	automations?: PushpayChmsProcessQueueAutomationDetail | null;
	assigned_count?: number | null;
	unassigned_count?: number | null;
	/** The Convert to Workflow migration state of the queue's process. Only returned by the queues list and the assignments list, and only when convert_to_workflow is on. */
	process_migration_state?: string | null;
	process_name?: string | null;
	queue_managers?: Array<PushpayChmsProcessQueueManagerDetail> | null;
	managers?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
	integrations?: Array<{
		entity?: {
			id?: number | null;
			name?: string | null;
		} | null;
	}> | null;
};

export type PushpayChmsBasicScheduleSerializer = {
	id?: number | null;
	category_id?: number | null;
	name?: string | null;
	start?: string | null;
	end?: string | null;
	allowed_signup_type?: boolean | null;
	same_people_serve_all_times?: boolean | null;
	needed?: number | null;
};

export type PushpayChmsBasicScheduledGiftSerializer = {
	id?: number | null;
	campus_id?: number | null;
	merchant?: {
		schedule_id?: string | null;
		transaction_id?: string | null;
		notes?: string | null;
		status?: string | null;
	} | null;
	/** in cents */
	total?: number | null;
	inactive?: boolean | null;
	splits?: Array<{
		coa?: PushpayChmsBasicCOASerializer | null;
	}> | null;
	recurrence?: {
		frequency?: string | null;
		interval?: number | null;
		end?: string | null;
		/** array of integers */
		month_days?: Array<number> | null;
		/** array of weekdays */
		week_days?: Array<string> | null;
		times?: number | null;
	} | null;
	remaining?: number | null;
	/** The type of the transaction */
	payment_type?: string | null;
	/** The type of card used, if available */
	payment_method_type?: string | null;
	start?: string | null;
	next?: string | null;
	stopped?: string | null;
	created?: string | null;
};

export type PushpayChmsBasicSchedulingEventSerializer = {
	id?: number | null;
	name?: string | null;
	recurrence_rule?: string | null;
	service_plan_id?: number | null;
	serving_rotation_id?: number | null;
	start?: string | null;
	end?: string | null;
};

export type PushpayChmsBasicSchedulingPositionSerializer = {
	id?: number | null;
	team_id?: number | null;
	name?: string | null;
};

export type PushpayChmsBasicSocialNetworkSerializer = {
	id?: number | null;
	type?: string | null;
	url?: string | null;
};

export type PushpayChmsCampusServiceSerializer = {
	id?: number | null;
	campus_id?: number | null;
	day_of_week?: string | null;
	start?: string | null;
	end?: string | null;
};

export type PushpayChmsCategorySerializer = {
	id?: number | null;
	name?: string | null;
	organizer?: PushpayChmsBasicIndividualProfileSerializer | null;
	teams?: Array<PushpayChmsTeamSerializer> | null;
	campus?: PushpayChmsBasicCampusSerializer | null;
	start?: string | null;
	end?: string | null;
	allowed_replacement_type?: string | null;
	recipient_types?: string | null;
	default_assignment_status?: string | null;
	child_work_approved_required?: boolean | null;
	archived?: boolean | null;
	has_service_plans?: boolean | null;
	has_serving_rotations?: boolean | null;
	actions?: {
		can_edit_category?: PushpayChmsAction | null;
		can_delete_category?: PushpayChmsAction | null;
	} | null;
};

export type PushpayChmsCheckinAnnouncementObject = {
	title?: string | null;
	body?: string | null;
	source?: string | null;
	source_id?: number | null;
};

export type PushpayChmsCheckinObject = {
	grouping_id?: number | null;
	room_ratio?: number | null;
	room_description?: string | null;
	checkin_label_type?: string | null;
	checkin_label_quantity?: number | null;
	attend_max_quantity?: number | null;
	checkin_type?: string | null;
	announcement?: PushpayChmsCheckinAnnouncementObject | null;
};

export type PushpayChmsCreateIndividualEventsSerializer = {
	assignments_count?: number | null;
	/** Map individual_id to 'CREATED'/'UPDATED' */
	assignments?: Record<string, PushpayChmsJsonValue> | null;
};

export type PushpayChmsDepartmentDetailsSerializer = {
	id?: number | null;
	group_id?: number | null;
	department_name?: string | null;
	coach_term?: string | null;
	director_term?: string | null;
	group_name?: string | null;
	owner_id?: number | null;
	owner_name?: string | null;
	coach_id?: number | null;
	coach_name?: string | null;
	director_id?: number | null;
	director_name?: string | null;
	campus_id?: number | null;
	campus_name?: string | null;
};

export type PushpayChmsDuplicateIndividualProfileSerializer =
	PushpayChmsBasicIndividualProfileSerializer & {
		spouse?: PushpayChmsBasicIndividualProfileSerializer | null;
		campus?: {
			id?: number | null;
			name?: string | null;
		} | null;
		match_score?: number | null;
		/** matches to an individual have source and match keys, matches to params just have the matches */
		matches?: {
			/** The fields that match the user being compared to */
			source?: Array<string> | null;
			/** The fields that match this user */
			match?: Array<string> | null;
		} | null;
	};

export type PushpayChmsEventAttendanceSummarySerializer = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
	leaders?: number | null;
	total_leaders?: number | null;
	members?: number | null;
	total_members?: number | null;
	visitors?: number | null;
	children?: number | null;
};

export type PushpayChmsEventAttendeesIndividualSerializer = {
	event_id?: number | null;
	individual_id?: number | null;
	occurrence_date?: string | null;
	individual?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsEventCandidateIndividualSerializer =
	PushpayChmsBasicIndividualProfileSerializer & {
		attended?: number | null;
	};

export type PushpayChmsEventFileSerializer = {
	id?: number | null;
	doc_id?: number | null;
	label?: string | null;
	file_name?: string | null;
	description?: string | null;
	url?: string | null;
	file_size?: number | null;
	mime_type?: string | null;
	updated?: string | null;
	created?: string | null;
};

export type PushpayChmsEventPositionAssociatedTimeSerializer = {
	event_position_id?: number | null;
	event_team_id?: number | null;
	event_id?: number | null;
	schedule_id?: number | null;
	category_id?: number | null;
	position_id?: number | null;
	associated_time_id?: number | null;
	is_required?: boolean | null;
};

export type PushpayChmsEventPositionSerializer =
	PushpayChmsBasicEventPositionSerializer & {
		assignments?: Array<PushpayChmsAssignmentSerializer> | null;
	};

export type PushpayChmsEventResourceSerializer = {
	event_id?: number | null;
	resource_id?: number | null;
	status?: string | null;
	quantity?: number | null;
	setup_notes?: string | null;
	resource?: PushpayChmsResourceSerializer | null;
};

export type PushpayChmsEventRoomSerializer = {
	event_id?: number | null;
	room_id?: number | null;
	status?: string | null;
	primary_room?: boolean | null;
	layout?: string | null;
	include_head_table?: boolean | null;
	setup_notes?: string | null;
	room?: PushpayChmsRoomSerializer | null;
	resources?: Array<PushpayChmsEventResourceSerializer> | null;
};

export type PushpayChmsEventTeamSerializer = {
	id?: number | null;
	needed?: number | null;
	quantity?: number | null;
	event_id?: number | null;
	team_id?: number | null;
	event_positions?: Array<PushpayChmsEventPositionSerializer> | null;
	team?: PushpayChmsTeamSerializer | null;
};

export type PushpayChmsFamilyGivingMetricSerializer = {
	family_id?: number | null;
	date?: string | null;
	/** family total gifts */
	count?: number | null;
	members?: Array<PushpayChmsBasicIndividualMetricSerializer> | null;
};

export type PushpayChmsFamilyProfileSerializer =
	PushpayChmsBasicFamilyProfileSerializer & {
		members?: Array<PushpayChmsIndividualDetailsSerializer> | null;
		/** Individuals authorized for pickup or check-in on behalf of this family */
		authorized_individuals?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
	};

export type PushpayChmsFileSerializer = {
	id?: number | null;
	label?: string | null;
	file_name?: string | null;
	description?: string | null;
	url?: string | null;
	file_size?: number | null;
	mime_type?: string | null;
	updated?: string | null;
	created?: string | null;
};

export type PushpayChmsFormAutomationSerializer = {
	choice_id?: number | null;
	condition_id?: number | null;
	form_id?: number | null;
	id?: number | null;
	question_id?: number | null;
	target_id?: number | null;
	type_id?: number | null;
	type_name?: string | null;
};

/** The invoice_id, payment_status, and payment_url will be returned when payment is needed for a form response. Make sure you redirect to the payment_url in order to finish the payment process to save the form response. */
export type PushpayChmsFormPaymentNeededSerializer = {
	invoice_id?: number | null;
	payment_status?: string | null;
	payment_url?: string | null;
};

export type PushpayChmsFormProfile = {
	id?: number | null;
	title?: string | null;
	explaination?: string | null;
	fields?: Array<PushpayChmsFormProfileField> | null;
};

export type PushpayChmsFormProfileField = {
	id?: number | null;
	name?: string | null;
	required?: boolean | null;
};

export type PushpayChmsFormQuestionSerializer = {
	/** question id */
	id?: number | null;
	/** question type */
	type?: string | null;
	/** the id of the form the question belongs to */
	form_id?: number | null;
	/** question header */
	question?: string | null;
	explaination?: string | null;
	required?: boolean | null;
	admin_only?: boolean | null;
	single_choice?: boolean | null;
	/** min_value will only exist for NUMBER question type */
	min_value?: number | null;
	/** max_value will only exist for NUMBER question type */
	max_value?: number | null;
	/** only for CHECKBOXES, DONATION_AMOUNT, PRIORITIZE, PRODUCT, PULLDOWN_MENU, RADIO_BUTTONS, SCALE */
	choices?: Array<{
		/** choice id */
		id?: number | null;
		value?: string | null;
		disabled?: boolean | null;
		/** array of messages explaining why question choice is disabled */
		disabled_reasons?: Array<string> | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		coa_id?: number | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		tax_deductible?: boolean | null;
		/** only for PRODUCT */
		discountable?: boolean | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		price?: number | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		total_available?: number | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		quantity_sold?: number | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		min_value?: number | null;
		/** only for DONATION_AMOUNT, PRODUCT */
		max_value?: number | null;
	}> | null;
	/** only for SCALE */
	range?: Array<{
		/** range id */
		id?: number | null;
		value?: string | null;
	}> | null;
};

export type PushpayChmsFormRespondentSerializer = {
	id?: number | null;
	actions?: {
		can_edit_profile?: PushpayChmsAction | null;
	} | null;
	family_id?: number | null;
	campus_id?: number | null;
	name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	addresses?: {
		mailing?: PushpayChmsAddressSerializer | null;
	} | null;
	phone?: {
		mobile?: string | null;
		home?: string | null;
		work?: string | null;
		mobile_carrier_id?: string | null;
	} | null;
	/** The marital status of the individual */
	marital_status?: string | null;
	/** The gender of the individual */
	gender?: string | null;
};

export type PushpayChmsFormStatus = string;

export type PushpayChmsFullEventOccurrenceType = {
	event_id?: number | null;
	occurrence?: string | null;
	start?: string | null;
	end?: string | null;
	group_id?: number | null;
	checkin_label_type?: string | null;
	checkin_label_quantity?: number | null;
	event?: PushpayChmsFullEventSerializer | null;
};

export type PushpayChmsFullEventSerializer = PushpayChmsBasicEventSerializer & {
	actions?: {
		can_edit?: {
			allowed?: boolean | null;
			reasons?: Array<string> | null;
		} | null;
		can_view_guest_list?: {
			allowed?: boolean | null;
			reasons?: Array<string> | null;
		} | null;
	} | null;
	approval_status?: string | null;
	approval_status_id?: number | null;
	description?: string | null;
	use_campus_address?: boolean | null;
	uses_resources?: boolean | null;
	setup_notes?: string | null;
	estimated_attendance?: string | null;
	modifier?: PushpayChmsBasicIndividualProfileSerializer | null;
	creator?: PushpayChmsBasicIndividualProfileSerializer | null;
	group?: PushpayChmsBasicGroupSerializer | null;
	date_modified?: string | null;
	date_created?: string | null;
	recurrence?: {
		frequency?: string | null;
		interval?: number | null;
		frequency_modifier?: string | null;
		end?: string | null;
	} | null;
	next_occurrence?: {
		start?: string | null;
		end?: string | null;
		occurrence?: string | null;
	} | null;
	type_id?: number | null;
	owner?: PushpayChmsBasicIndividualProfileSerializer | null;
	all_day?: boolean | null;
	invitation_settings?: {
		show_guest_list?: boolean | null;
		allow_additional_guests?: boolean | null;
		notify_owner_of_status_changes?: boolean | null;
		attend_max_quantity?: number | null;
	} | null;
	attendance?: {
		occurrence_has_before?: boolean | null;
		occurrence_has?: boolean | null;
		occurrence_has_after?: boolean | null;
		occurrence_last_with?: string | null;
	} | null;
	registration?: {
		closed?: boolean | null;
		form_id?: number | null;
		url?: string | null;
	} | null;
};

export type PushpayChmsFullFormResponseSerializer =
	PushpayChmsBasicFormResponseSerializer & {
		profile?: {
			update_individual?: boolean | null;
			fields?: Array<{
				field_id?: number | null;
				/** This property is an object for a mailing_address type field */
				answer?: string | null;
			}> | null;
		} | null;
		answers?: Array<{
			question_id?: number | null;
			/** The answer will equal one of the following based on the question type: * SINGLE_LINE_TEXT, PARAGRAPH_TEXT: `string` * DATE: `ISO8601 date string` * NUMBER: `integer` * RADIO_BUTTONS, PULLDOWN_MENU: `integer` choice_id from the question choices * CHECKBOXES, PRIORITIZE: `[integer]` Array of… */
			answer?: string | null;
		}> | null;
		payment?: {
			method?: string | null;
			total?: number | null;
			discount?: {
				is_percentage?: boolean | null;
				value?: number | null;
				amount?: number | null;
			} | null;
		} | null;
		confirmation_code?: string | null;
		confirmation_code_on?: boolean | null;
		confirmation_text?: string | null;
	};

export type PushpayChmsFullFormSerializer = PushpayChmsBasicFormSerializer & {
	/** not implemented yet */
	disabled?: boolean | null;
	show_confirmation_code?: boolean | null;
	confirmation_text?: string | null;
	is_template?: boolean | null;
	unavailable_message_title?: string | null;
	unavailable_message_description?: string | null;
	authentication_required?: boolean | null;
	total_form_pages?: number | null;
	/** True when a payment item maps to a giving fund that fell back. Only computed for users who can edit the form; always false otherwise. */
	has_incorrect_fund_mapping?: boolean | null;
	files?: Array<PushpayChmsFileSerializer> | null;
	profile?: PushpayChmsFormProfile | null;
};

export type PushpayChmsFullGroupSerializer = {
	id?: number | null;
	campus_id?: number | null;
	name?: string | null;
	description?: string | null;
	inactive?: boolean | null;
	group_type?: PushpayChmsIdName | null;
	interaction_type?: PushpayChmsGroupInteractionType | null;
	membership_type?: string | null;
	images?: PushpayChmsImages | null;
	member_count?: number | null;
	childcare?: boolean | null;
	listed?: boolean | null;
	full?: boolean | null;
	main_leader?: PushpayChmsMainLeaderSerializer | null;
	meet_day?: PushpayChmsIdName | null;
	meet_time?: PushpayChmsIdName | null;
	area?: PushpayChmsIdName | null;
	address?: PushpayChmsAddressSerializer | null;
	allowed_attachment_extensions?: Array<string> | null;
	/** Contextual reports the current user may run for this group, matching the legacy group detail page (group details only). Lowercase values are the legacy system report types. */
	available_reports?: Array<string> | null;
};

export type PushpayChmsGodParents = {
	isTrained?: boolean | null;
	name?: string | null;
};

export type PushpayChmsGroupAttendanceGroupingsSerializer = {
	id?: number | null;
	group_id?: number | null;
	name?: string | null;
};

export type PushpayChmsGroupInteractionType = string;

export type PushpayChmsGroupMessageCommentSerializer = {
	id?: number | null;
	message_id?: number | null;
	body?: string | null;
	created?: string | null;
	files?: PushpayChmsFileSerializer | null;
};

export type PushpayChmsGroupMessageSerializer = {
	id?: number | null;
	subject?: string | null;
	body?: string | null;
	view_count?: number | null;
	pinned?: boolean | null;
	locked?: boolean | null;
	leaders_only?: boolean | null;
	created?: string | null;
	total_comments?: number | null;
	actions?: {
		can_comment?: PushpayChmsAction | null;
		can_edit?: PushpayChmsAction | null;
		can_delete?: PushpayChmsAction | null;
	} | null;
	creator?: PushpayChmsBasicIndividualProfileSerializer | null;
	recent_comments?: PushpayChmsGroupMessageCommentSerializer | null;
	files?: PushpayChmsFileSerializer | null;
};

export type PushpayChmsGroupMetricSerializer = {
	/** Count of the groups where the individual is a member. Does not include other membership types. */
	member?: number | null;
	/** Count of the groups where the individual is a leader */
	leader?: number | null;
	/** Count of the groups where the individual is a coach */
	coach?: number | null;
	/** Count of the groups where the individual is a director */
	director?: number | null;
	/** Count of the groups that the individual has been invited */
	invited?: number | null;
	/** Count of the groups where the individual has requested to join */
	requesting?: number | null;
};

export type PushpayChmsGroupParticipantCandidateSerializer = {
	id?: number | null;
	name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
};

export type PushpayChmsGroupSpecialDaysSerializer = {
	type?: string | null;
	date?: string | null;
	individuals?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
};

export type PushpayChmsGroupsHistoryMetricSerializer = {
	/** Count of the groups where the individual is a member. Does not include other membership types. */
	member?: number | null;
	/** Count of the groups where the individual is a leader */
	leader?: number | null;
	/** ISO 8601 year-month date */
	date?: string | null;
};

export type PushpayChmsIdName = {
	id?: number | null;
	name?: string | null;
};

export type PushpayChmsIdWithName = {
	id?: number | null;
	name?: string | null;
};

export type PushpayChmsImages = {
	thumbnail?: string | null;
	medium?: string | null;
	large?: string | null;
};

export type PushpayChmsImportError = {
	row?: number | null;
	message?: string | null;
};

export type PushpayChmsImportSerializer = {
	errors?: Array<PushpayChmsImportError> | null;
	rows?: number | null;
	success?: boolean | null;
};

export type PushpayChmsIndividualBlockoutDateSerializer = {
	id?: number | null;
	individual_id?: number | null;
	start?: string | null;
	end?: string | null;
	reason?: string | null;
};

export type PushpayChmsIndividualDetailsSerializer =
	PushpayChmsBasicIndividualProfileSerializer &
		PushpayChmsModifiedMetadata & {
			actions?: {
				can_add_individual_to_positions?: PushpayChmsAction | null;
				can_add_individual_to_process_queues?: PushpayChmsAction | null;
				can_change_limited_access_user?: PushpayChmsAction | null;
				can_create_form_response?: PushpayChmsAction | null;
				can_create_general_notes?: PushpayChmsAction | null;
				can_create_gift?: PushpayChmsAction | null;
				can_create_individual_message?: PushpayChmsAction | null;
				can_create_pledge?: PushpayChmsAction | null;
				can_create_transaction?: PushpayChmsAction | null;
				can_deny_pending_profiles?: PushpayChmsAction | null;
				can_edit_communication_preferences?: PushpayChmsAction | null;
				can_edit_deceased?: PushpayChmsAction | null;
				can_edit_full_profile?: PushpayChmsAction | null;
				can_edit_inactive?: PushpayChmsAction | null;
				can_edit_individual_file?: PushpayChmsAction | null;
				can_edit_login?: PushpayChmsAction | null;
				can_edit_pending_profiles?: PushpayChmsAction | null;
				can_edit_privacy_settings?: PushpayChmsAction | null;
				can_edit_profile?: PushpayChmsAction | null;
				can_edit_profile_admin?: PushpayChmsAction | null;
				can_manage_individual_serving?: PushpayChmsAction | null;
				can_mass_join_groups?: PushpayChmsAction | null;
				can_mass_leave_groups?: PushpayChmsAction | null;
				can_merge_as_loser?: PushpayChmsAction | null;
				can_merge_as_winner?: PushpayChmsAction | null;
				can_move_individual_transactions?: PushpayChmsAction | null;
				can_order_background_check?: PushpayChmsAction | null;
				can_read_individual_sacrament?: PushpayChmsAction | null;
				can_save_individual_sacrament?: PushpayChmsAction | null;
				can_view_background_checks?: PushpayChmsAction | null;
				can_view_contact_card?: PushpayChmsAction | null;
				can_view_individual?: PushpayChmsAction | null;
				can_view_individual_attendance?: PushpayChmsAction | null;
				can_view_individual_files?: PushpayChmsAction | null;
				can_view_individual_forms?: PushpayChmsAction | null;
				can_view_individual_gifts?: PushpayChmsAction | null;
				can_view_individual_giving_statement?: PushpayChmsAction | null;
				can_view_individual_groups?: PushpayChmsAction | null;
				can_view_individual_history?: PushpayChmsAction | null;
				can_view_individual_involvement?: PushpayChmsAction | null;
				can_view_individual_messages?: PushpayChmsAction | null;
				can_view_individual_needs?: PushpayChmsAction | null;
				can_view_individual_notes?: PushpayChmsAction | null;
				can_view_individual_pledge_statement?: PushpayChmsAction | null;
				can_view_individual_pledges?: PushpayChmsAction | null;
				can_view_individual_processes?: PushpayChmsAction | null;
				can_view_individual_scheduled_gifts?: PushpayChmsAction | null;
				can_view_individual_serving?: PushpayChmsAction | null;
				can_view_individuals_my_fit?: PushpayChmsAction | null;
				can_view_profile_admin?: PushpayChmsAction | null;
				can_view_scheduling_entities_organized?: PushpayChmsAction | null;
			} | null;
			/** The allergies of the individual */
			allergies?: string | null;
			/** Does this individual have allergies? */
			confirmed_no_allergies?: string | null;
			/** Individual's barcode for quick access */
			barcode?: string | null;
			school_id?: number | null;
			school_grade_id?: number | null;
			alternate_name?: string | null;
			legal_first_name?: string | null;
			middle_name?: string | null;
			maiden_name?: string | null;
			name_prefix?: string | null;
			name_suffix?: string | null;
			listed?: boolean | null;
			limited_access_user?: boolean | null;
			cid?: string | null;
			membership_start_date?: string | null;
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized?: boolean | null;
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized_date?: string | null;
			commitment_date?: string | null;
			commitment_story?: string | null;
			current_story?: string | null;
			reason_left?: string | null;
			reason_left_id?: number | null;
			preferred_service?: {
				id?: number | null;
				name?: string | null;
			} | null;
			style?: {
				id?: number | null;
				name?: string | null;
			} | null;
			last_login?: string | null;
			campus_name?: string | null;
			membership_type_name?: string | null;
			school_grade?: string | null;
			age?: string | null;
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized_note?: string | null;
			emergency_contact_name?: string | null;
			giving_number?: string | null;
			/** Use the [`/church/envelope_user_options`](#/church/readEnvelopeUserOptions) API to get the envelope user options in order to look up the value by id. */
			envelope_user_id?: number | null;
			/** Use the [`/church/religions`](#/church/readReligions) API to get the religion options in order to look up the value by id. */
			religion_id?: number | null;
			/** Use the [`/church/preferred_languages`](#/church/readPreferredLanguages) API to get the preferred language options in order to look up the value by id. */
			preferred_language_id?: string | null;
			/** Use the [`/church/ethnicities`](#/church/readEthnicities) API to get the ethnicity options in order to look up the value by id. */
			ethnicity_id?: string | null;
			external_safe_environment_id?: string | null;
			external_diocesan_id?: string | null;
			external_fundraising_id?: string | null;
			/** Use the [`/church/homebound_ministries`](#/church/readHomeboundMinistryOptions) API to get the homebound ministry options in order to look up the value by id. */
			homebound_ministry_id?: number | null;
			/** Family/Household Mailing Name */
			family_household_mailing_name?: string | null;
			military?: string | null;
			work_title?: string | null;
			protected_fields?: Array<string> | null;
			date_anyone_run_giving_statement?: string | null;
			date_family_run_giving_statement?: string | null;
			last_attended_date?: string | null;
			last_giving_date?: string | null;
			membership_date?: string | null;
			membership_date_stop?: string | null;
			creator?: PushpayChmsBasicIndividualProfileSerializer | null;
		};

export type PushpayChmsIndividualDetailsWithCustomFieldsSerializer =
	PushpayChmsIndividualDetailsSerializer & {
		custom_fields?: Array<PushpayChmsBasicIndividualsCustomFieldsSerializer> | null;
	};

export type PushpayChmsIndividualEventPositionSerializer =
	PushpayChmsBasicIndividualEventPositionSerializer & {
		schedule?: PushpayChmsScheduleSerializer | null;
	};

export type PushpayChmsIndividualFavoriteCampusSerializer = {
	individual_id?: number | null;
	campus_id?: number | null;
	date_created?: string | null;
};

export type PushpayChmsIndividualFileSerializer = {
	/** The file's id */
	file_id?: number | null;
	/** The individual's id */
	individual_id?: number | null;
	file?: PushpayChmsFileSerializer | null;
};

export type PushpayChmsIndividualGroupStatus = string;

export type PushpayChmsIndividualGroupsHistorySerializer = {
	group_id?: number | null;
	group_name?: string | null;
	status?: PushpayChmsIndividualGroupStatus | null;
	type?: string | null;
	created?: string | null;
};

export type PushpayChmsIndividualHistorySerializer = {
	id?: number | null;
	modifier_id?: number | null;
	modifier?: PushpayChmsMinimalIndividualProfileSerializer | null;
	source?: {
		type?: string | null;
		/** The api user name if APIv1, or the application name if APIv2 */
		name?: string | null;
	} | null;
	changeset?: Array<PushpayChmsBasicIndividualsChangeSetSerializer> | null;
	modified?: string | null;
};

export type PushpayChmsIndividualMailingAddressOutput = {
	street?: string | null;
	city?: string | null;
	state?: string | null;
	postal_code?: string | null;
};

export type PushpayChmsIndividualMessageReplySerializer = {
	id?: number | null;
	body?: string | null;
	created?: string | null;
	message?: PushpayChmsIndividualMessageSerializer | null;
	creator?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsIndividualMessageSerializer = {
	id?: number | null;
	subject?: string | null;
	body?: string | null;
	created?: string | null;
	sender?: PushpayChmsBasicIndividualProfileSerializer | null;
	recipient?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsIndividualMessageWithRecentRepliesSerializer =
	PushpayChmsIndividualMessageSerializer & {
		reply_count?: number | null;
		recent_replies?: PushpayChmsIndividualMessageReplySerializer | null;
	};

export type PushpayChmsIndividualOutput = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
	email_primary?: string | null;
	campus_id?: number | null;
	phones?: Array<PushpayChmsPhoneOutput> | null;
	mailing_address?: PushpayChmsIndividualMailingAddressOutput | null;
	family_id?: number | null;
	preferred_phone_type?: string | null;
	images?: PushpayChmsImages | null;
};

export type PushpayChmsIndividualPositionSerializer =
	PushpayChmsBasicSchedulingPositionSerializer & {
		category?: {
			id?: number | null;
			name?: string | null;
		} | null;
		team?: {
			id?: number | null;
			name?: string | null;
		} | null;
	};

export type PushpayChmsIndividualPrivacySettingsSerializer = {
	listed?: boolean | null;
	address_privacy_level?: string | null;
	anniversary_privacy_level?: string | null;
	birthday_privacy_level?: string | null;
	email_privacy_level?: string | null;
	phone_privacy_level?: string | null;
};

/** Minimal reference shape produced by `IndividualReferenceService::getReferenceInformation` / `getReferencesInformation`. Used by the embedded `leaders` array on `/individuals/{id}/groups?with_leaders=true`. */
export type PushpayChmsIndividualReferenceSerializer = {
	id?: number | null;
	name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	images?: PushpayChmsImages | null;
	email?: string | null;
};

export type PushpayChmsIndividualSavedSearchDetails = {
	/** Id of the saved search */
	id?: number | null;
	/** Name of the saved search */
	name?: string | null;
	/** Whether the individual is the owner of the saved search */
	is_owner?: boolean | null;
	/** Whether the individual has starred the saved search */
	is_starred?: boolean | null;
	/** Whether the individual was given edit access to the saved search by another individual */
	is_editor?: boolean | null;
	/** Whether the individual has authorization to edit a saved search based on system permission level */
	can_edit?: boolean | null;
	/** Id of the individual that shared the saved search */
	invited_by_individual_id?: number | null;
};

export type PushpayChmsIndividualTimelineSerializer = {
	category?: PushpayChmsTimelineCategories | null;
	type?: PushpayChmsTimelineTypes | null;
	date?: string | null;
	/** The name of the activity's context object */
	name?: string | null;
	/** Additional information about the activity */
	description?: string | null;
	/** The image URL for the activity, where applicable. E.G. group image. */
	image?: string | null;
	/** Further information about the activity, such as paid amount for forms, etc. */
	subtext?: string | null;
	/** The ID of the campus where the timeline event took place */
	campus_id?: number | null;
	/** Information about the context of the timeline entry. Transaction/giving entries include additional refund properties. */
	context?:
		| (PushpayChmsTimelineContext | PushpayChmsTransactionTimelineContext)
		| null;
	/** Information about how the contexts are grouped */
	grouping?: {
		type?: PushpayChmsTimelineGroupingTypes | null;
		id?: number | null;
	} | null;
	/** If true, this context and id can be used to get peer records from the contextual timeline endpoint */
	has_peers?: boolean | null;
};

export type PushpayChmsIndividualsDepartmentSerializer = {
	individual_id?: number | null;
	department_id?: number | null;
	campus_id?: number | null;
	created?: string | null;
	department?: PushpayChmsBasicDepartmentSerializer | null;
};

export type PushpayChmsIndividualsSocialNetworkSerializer = {
	type?: string | null;
	url?: string | null;
	value?: string | null;
};

export type PushpayChmsMainLeaderSerializer = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
	email?: string | null;
	actions?: {
		can_view_profile?: PushpayChmsAction | null;
	} | null;
};

export type PushpayChmsMeDetailsSerializer =
	PushpayChmsBasicIndividualProfileSerializer & {
		/** Deprecated */
		analytics_user_types?: Array<string> | null;
		user_types?: Array<string> | null;
		username?: string | null;
	};

export type PushpayChmsMergedIndividualOutputType = {
	loserId?: number | null;
	winnerId?: number | null;
	creatorId?: number | null;
	modifierId?: number | null;
	dateCreated?: string | null;
	dateModified?: string | null;
};

export type PushpayChmsMinimalIndividualOutput = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
};

export type PushpayChmsMinimalIndividualProfileSerializer = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
};

export type PushpayChmsMinimalIndividualWithImagesOutput = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
	images?: PushpayChmsImages | null;
};

export type PushpayChmsModifiedMetadata = {
	created?: string | null;
	creator?: PushpayChmsBasicIndividualProfileSerializer | null;
	modified?: string | null;
	modifier?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsNeedDetailsSerializer =
	PushpayChmsBasicNeedDetailsSerializer &
		Record<string, PushpayChmsJsonValue> & {
			items?: Array<PushpayChmsNeedItemDetailsSerializer> | null;
		};

export type PushpayChmsNeedItemDetailsSerializer = {
	id?: number | null;
	need_id?: number | null;
	name?: string | null;
	date?: string | null;
	order_by?: number | null;
	assignee?: PushpayChmsBasicIndividualProfileSerializer | null;
};

export type PushpayChmsOrganizer = {
	id?: number | null;
	name?: string | null;
};

export type PushpayChmsOrganizerAdvanceSearchSerializer = {
	type?: string | null;
	id?: number | null;
	schedule?: {
		events?: Array<PushpayChmsSchedulingEventSerializer> | null;
		id?: number | null;
	} | null;
	organizer?: {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
	} | null;
	category?: {
		id?: number | null;
		name?: string | null;
	} | null;
	campus?: {
		id?: number | null;
		name?: string | null;
	} | null;
	team?: {
		id?: number | null;
		name?: string | null;
	} | null;
};

export type PushpayChmsPaginatedList = {
	total?: number | null;
	page?: number | null;
	per_page?: number | null;
};

export type PushpayChmsParish = {
	email?: string | null;
	name?: string | null;
	street?: string | null;
	street2?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	diocese?: string | null;
	diocese_email?: string | null;
};

export type PushpayChmsPhoneOutput = {
	number?: string | null;
	type?: string | null;
};

export type PushpayChmsPositionAdvanceSearchSerializer = {
	id?: number | null;
	name?: string | null;
	status?: string | null;
	status_date?: string | null;
	description?: string | null;
	needed?: number | null;
	filling?: number | null;
	percentage?: number | null;
	category?: {
		id?: number | null;
		name?: string | null;
		organizers?: Array<PushpayChmsOrganizer> | null;
	} | null;
	campus?: {
		id?: number | null;
		name?: string | null;
	} | null;
	team?: {
		id?: number | null;
		name?: string | null;
		organizers?: Array<PushpayChmsOrganizer> | null;
	} | null;
};

export type PushpayChmsPositionSerializer =
	PushpayChmsBasicSchedulingPositionSerializer & {
		volunteers?: Array<PushpayChmsVolunteerSerializer> | null;
	};

export type PushpayChmsPreferredNumberTypes = string;

export type PushpayChmsPrivacyDefaultsSerializer = {
	default_admin_created_profile?: string | null;
	default_approved_profile?: string | null;
	default_congregant_created_profile?: string | null;
	default_listed?: boolean | null;
	default_address_privacy_level?: string | null;
	default_anniversary_privacy_level?: string | null;
	default_birthday_privacy_level?: string | null;
	default_email_privacy_level?: string | null;
	default_phone_privacy_level?: string | null;
};

export type PushpayChmsProcessManagerDetail = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
	email_primary?: string | null;
	process_id?: number | null;
	status_id?: number | null;
};

export type PushpayChmsProcessQueueAutomationDefaults = string;

export type PushpayChmsProcessQueueAutomationDetail = {
	id?: number | null;
	name?: string | null;
	parent_name?: string | null;
	type?: PushpayChmsProcessQueueAutomationTypes | null;
	default?: PushpayChmsProcessQueueAutomationDefaults | null;
};

export type PushpayChmsProcessQueueAutomationTypes = string;

export type PushpayChmsProcessQueueManagerDetail = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	name?: string | null;
	email_primary?: string | null;
	queue_id?: number | null;
	status_id?: number | null;
};

export type PushpayChmsProcessStatusType = string;

export type PushpayChmsRemoveBasicIndividualGroupsProfileSerializer = {
	group_id?: number | null;
	individual_id?: number | null;
	status?: string | null;
};

export type PushpayChmsResourceSerializer =
	PushpayChmsBaseResourceSerializer & {
		quantity?: number | null;
	};

export type PushpayChmsRoomSerializer = PushpayChmsBaseResourceSerializer & {
	allow_layout?: boolean | null;
	allow_conflicts?: boolean | null;
};

export type PushpayChmsSacramentSerializer = {
	id?: number | null;
	individual_id?: number | null;
	sacrament?: PushpayChmsBaptism | null;
};

export type PushpayChmsScheduleAdvanceSearchSerializer = {
	id?: number | null;
	accepted?: number | null;
	still_needed?: number | null;
	checked_in?: number | null;
	pending?: number | null;
	events?: Array<PushpayChmsSchedulingEventSerializer> | null;
	category?: {
		id?: number | null;
		name?: string | null;
		organizers?: Array<PushpayChmsOrganizer> | null;
	} | null;
	campus?: {
		id?: number | null;
		name?: string | null;
	} | null;
};

export type PushpayChmsScheduleAssignmentMetric = {
	status?: string | null;
	total?: number | null;
	not_notified_count?: number | null;
	notified_count?: number | null;
};

export type PushpayChmsScheduleSerializer =
	PushpayChmsBasicScheduleSerializer & {
		events?: Array<PushpayChmsSchedulingEventSerializer> | null;
		associated_times?: Array<PushpayChmsAssociatedTimeSerializer> | null;
		metrics?: PushpayChmsSchedulingAssignmentMetricsSerializer | null;
	};

export type PushpayChmsScheduleTotalsAdvanceSearchSerializer = {
	still_needed?: number | null;
	needed?: number | null;
	accepted?: number | null;
	checked_in?: number | null;
	declined?: number | null;
	pending?: number | null;
};

export type PushpayChmsSchedulesSerializer =
	Array<PushpayChmsScheduleSerializer>;

export type PushpayChmsSchedulingAssignmentMetricsSerializer = {
	total_assignments?: number | null;
	pending_assignments?: number | null;
	declined_assignments?: number | null;
	accepted_assignments?: number | null;
	checked_in_assignments?: number | null;
	not_notified_assignments?: number | null;
	pending_swaps?: number | null;
	pending_replacements?: number | null;
};

export type PushpayChmsSchedulingEventSerializer =
	PushpayChmsBasicSchedulingEventSerializer & {
		event_files?: Array<PushpayChmsEventFileSerializer> | null;
		event_teams?: Array<PushpayChmsEventTeamSerializer> | null;
		metrics?: PushpayChmsSchedulingAssignmentMetricsSerializer | null;
		has_associated_times?: boolean | null;
	};

export type PushpayChmsSchedulingIndividualSerializer =
	PushpayChmsBasicIndividualProfileSerializer & {
		receive_scheduling_emails?: boolean | null;
		receive_scheduling_texts?: boolean | null;
		alerts?: Array<PushpayChmsAlertSerializer> | null;
		last_served_date?: string | null;
	};

export type PushpayChmsSearchFileDetailSerializer = {
	actual_name?: string | null;
	attached_to?: string | null;
	attachment_id?: number | null;
	attachment_type?: string | null;
	category_id?: number | null;
	category_name?: string | null;
	creator_id?: number | null;
	creator_name?: string | null;
	date_last_used?: string | null;
	doc_id?: number | null;
	file_type?: string | null;
	label?: string | null;
	service_plan_id?: number | null;
	size?: number | null;
	url?: string | null;
};

export type PushpayChmsServicePlanItemFileSerializer = {
	id?: number | null;
	category_id?: number | null;
	service_plan_id?: number | null;
	service_plan_item_id?: number | null;
	doc_id?: number | null;
	label?: string | null;
	file_name?: string | null;
	description?: string | null;
	url?: string | null;
	file_size?: number | null;
	mime_type?: string | null;
};

export type PushpayChmsServicePlanItemLinkSerializer = {
	id?: number | null;
	category_id?: number | null;
	service_plan_id?: number | null;
	service_plan_item_id?: number | null;
	label?: string | null;
	url?: string | null;
};

export type PushpayChmsServicePlanItemSerializer = {
	id?: number | null;
	category_id?: number | null;
	service_plan_id?: number | null;
	order_by?: number | null;
	item_type?: string | null;
	duration?: number | null;
	name?: string | null;
	description?: string | null;
	links?: Array<PushpayChmsServicePlanItemLinkSerializer> | null;
	files?: Array<PushpayChmsServicePlanItemFileSerializer> | null;
};

export type PushpayChmsServicePlanSerializer = {
	id?: number | null;
	category_id?: number | null;
	name?: string | null;
	event_starttime_offset?: number | null;
	items?: Array<PushpayChmsServicePlanItemSerializer> | null;
	duration?: number | null;
};

export type PushpayChmsServingReminderTimeSerializer = {
	id?: number | null;
	category_id?: number | null;
	schedule_id?: number | null;
	days_before?: number | null;
	time_of_day?: string | null;
};

export type PushpayChmsServingRotationAssignmentSerializer = {
	id?: number | null;
	category_id?: number | null;
	serving_rotation_id?: number | null;
	serving_rotation_team_id?: number | null;
	serving_rotation_position_id?: number | null;
	volunteer_id?: number | null;
	volunteer?: PushpayChmsVolunteerSerializer | null;
	alerts?: Array<PushpayChmsAlertSerializer> | null;
};

export type PushpayChmsServingRotationPositionSerializer = {
	id?: number | null;
	category_id?: number | null;
	serving_rotation_id?: number | null;
	serving_rotation_team_id?: number | null;
	position_id?: number | null;
	position?: PushpayChmsPositionSerializer | null;
	quantity?: number | null;
};

export type PushpayChmsServingRotationSerializer = {
	id?: number | null;
	category_id?: number | null;
	name?: string | null;
	serving_rotation_teams?: Array<PushpayChmsServingRotationTeamSerializer> | null;
};

export type PushpayChmsServingRotationTeamSerializer = {
	id?: number | null;
	category_id?: number | null;
	serving_rotation_id?: number | null;
	team_id?: number | null;
	team?: PushpayChmsTeamSerializer | null;
	serving_rotation_positions?: Array<PushpayChmsServingRotationPositionSerializer> | null;
};

export type PushpayChmsSharedEventSerializer = {
	event_id?: number | null;
	campus_id?: number | null;
	status?: PushpayChmsSharedEventStatus | null;
	campus?: PushpayChmsBasicCampusSerializer | null;
	event_occurrence?: PushpayChmsBasicEventOccurrenceSerializer | null;
	modifier_id?: number | null;
	creator_id?: number | null;
	date_modified?: string | null;
	date_created?: string | null;
};

export type PushpayChmsSharedEventStatus = string;

export type PushpayChmsSongKey = string;

export type PushpayChmsSongSearchSerializer = {
	song_id?: number | null;
	ccli_number?: string | null;
	song_select_id?: string | null;
	title?: string | null;
	authors?: string | null;
	version_id?: number | null;
	version_title?: string | null;
	primary_version?: number | null;
	time_signature?: string | null;
	tempo?: string | null;
	duration?: number | null;
	song_keys?: string | null;
	key_file_count?: number | null;
	version_file_count?: number | null;
	archived?: number | null;
	creator_id?: number | null;
	modifier_id?: number | null;
	date_created?: string | null;
	date_modified?: string | null;
	date_last_used?: string | null;
};

export type PushpayChmsSongSerializer = {
	id?: number | null;
	title?: string | null;
	authors?: string | null;
	ccli_number?: number | null;
	song_select_id?: number | null;
	time_signature?: string | null;
	tempo?: number | null;
	duration?: number | null;
	key_name?: PushpayChmsSongKey | null;
};

export type PushpayChmsSongVersionLinkSerializer = {
	id?: number | null;
	version_id?: number | null;
	url?: string | null;
	label?: string | null;
};

export type PushpayChmsStepActivityActor = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
};

export type PushpayChmsStepActivityChange = {
	from?: (string | null | number | null) | null;
	to?: (string | number) | null;
};

export type PushpayChmsStepActivityEntity = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
};

export type PushpayChmsStepActivitySource = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
};

/** Whether the same person can be on the step more than once. ALLOW (the default) lets them, NEVER skips anyone with any row on the step, and ONE_ACTIVE skips anyone with an active (not Done) row and blocks reopening a Done row while another is active. Repeats within one request are added once.… */
export type PushpayChmsStepDuplicatesSetting = string;

export type PushpayChmsStepIndividualHistoryEntry = {
	date_time_stamp?: string | null;
	activity_type?: string | null;
	change?: PushpayChmsStepActivityChange | null;
	entity?: PushpayChmsStepActivityEntity | null;
	actor?: PushpayChmsStepActivityActor | null;
	source?: PushpayChmsStepActivitySource | null;
	/** Outcome of an EGRESS action. Prefixed SUCCESS or FAILED, optionally followed by a colon and a detail code or message (for example SUCCESS: VOLUNTEER_CREATED, FAILED: POSITION_UNAVAILABLE). Null for non-EGRESS entries. */
	result?: string | null;
};

export type PushpayChmsStepIndividualOutput = {
	id?: number | null;
	creator_id?: number | null;
	modifier_id?: number | null;
	date_created?: string | null;
	date_modified?: string | null;
	date_completed?: string | null;
	due_date?: string | null;
	status?: string | null;
	individual?: PushpayChmsIndividualOutput | null;
	manager?: PushpayChmsMinimalIndividualOutput | null;
	step?: PushpayChmsIdWithName | null;
	workflow?: {
		archived?: boolean | null;
		id?: number | null;
		name?: string | null;
		public?: boolean | null;
	} | null;
	history?: Array<PushpayChmsStepIndividualHistoryEntry> | null;
};

export type PushpayChmsStepManagerOutput = {
	id?: number | null;
	individual?: {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		email_primary?: string | null;
	} | null;
	step_id?: number | null;
	status?: number | null;
};

export type PushpayChmsStepOutput = {
	id?: number | null;
	/** Whether the step is archived. Always false while step_archive_column is off. */
	archived?: boolean | null;
	name?: string | null;
	description?: string | null;
	instructions?: string | null;
	due_date_absolute_date?: string | null;
	due_date_days_later?: number | null;
	due_date_type?: string | null;
	due_date_weekday?: string | null;
	due_date_week_number?: string | null;
	duplicates_setting?: PushpayChmsStepDuplicatesSetting | null;
	notify_managers_days?: number | null;
	pref_notify_managers_assigned?: boolean | null;
	pref_notify_managers_unassigned?: boolean | null;
	campus?: {
		id?: number | null;
		name?: string | null;
	} | null;
	workflow?: {
		archived?: boolean | null;
		id?: number | null;
		name?: string | null;
		public?: boolean | null;
	} | null;
	actions?: Array<{
		apply_mode?: string | null;
		entity?: {
			id?: number | null;
			name?: string | null;
		} | null;
		entity_type?: string | null;
		filter_ids?: Array<number> | null;
		id?: number | null;
		type?: string | null;
		value?: string | null;
	}> | null;
	integrations?: Array<{
		entity?: {
			id?: number | null;
			/** FORM: the form title. STEP: "{step name} – {workflow name}" of the source step, or an empty string when the source step is outside the current user's campus access. */
			name?: string | null;
		} | null;
		/** FORM: a form whose responses add people to this step. STEP: a step in another workflow with an action that moves people into this step; `entity.id` is that source step's id. */
		entity_type?: string | null;
	}> | null;
	managers?: Array<PushpayChmsMinimalIndividualWithImagesOutput> | null;
	status_counts?: {
		done?: number | null;
		in_process?: number | null;
		not_started?: number | null;
		overdue?: number | null;
		unassigned?: number | null;
		waiting?: number | null;
	} | null;
	weekday?: string | null;
	week_number?: string | null;
};

export type PushpayChmsTeamSerializer = {
	id?: number | null;
	name?: string | null;
	positions?: Array<PushpayChmsPositionSerializer> | null;
};

export type PushpayChmsTemplate = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	entity_type?: PushpayChmsTemplateEntityType | null;
	sharing_level?: PushpayChmsTemplateSharingLevel | null;
	campus_id?: number | null;
	shared_campus_ids?: Array<number> | null;
	backing_entity_id?: number | null;
	originating_entity_id?: number | null;
	usage_count?: number | null;
	last_used_date?: string | null;
	is_system_defined?: boolean | null;
	creator?: PushpayChmsMinimalIndividualProfileSerializer | null;
	date_created?: string | null;
	date_modified?: string | null;
	actions?: {
		can_edit?: PushpayChmsAction | null;
		can_share?: PushpayChmsAction | null;
		can_delete?: PushpayChmsAction | null;
		can_duplicate?: PushpayChmsAction | null;
	} | null;
};

export type PushpayChmsTemplateEntityType = string;

export type PushpayChmsTemplateSharingLevel = string;

export type PushpayChmsTimelineCategories = string;

/** Context information for non-transaction timeline entries */
export type PushpayChmsTimelineContext = {
	type?: string | null;
	id?: number | null;
};

export type PushpayChmsTimelineGroupingTypes = string;

export type PushpayChmsTimelineTypes = string;

/** Context information for transaction/giving timeline entries */
export type PushpayChmsTransactionTimelineContext = {
	type?: string | null;
	id?: number | null;
	/** Indicates whether this transaction is a refund. */
	is_refund?: boolean | null;
	/** Indicates whether this transaction has been refunded. */
	has_refunds?: boolean | null;
	/** Total refunded amount in cents, returned as a negative value (e.g., -3000 represents $30.00 refunded). Only present when has_refunds is true. */
	refunds_total?: number | null;
	/** Remaining unrefunded amount in cents. Zero indicates a fully refunded transaction. Only present when has_refunds is true. */
	unrefunded_amount?: number | null;
	/** Notes associated with the transaction, when available. */
	notes?: string | null;
	/** URL to view this transaction's detail page, when available. */
	detail_url?: string | null;
};

export type PushpayChmsUnifiedCategoryPreference = {
	category_id?: number | null;
	name?: string | null;
	interval?: string | null;
	number?: number | null;
	available_serving_times?: Array<PushpayChmsUnifiedServingTime> | null;
	selected_serving_times?: Array<PushpayChmsUnifiedServingTime> | null;
	has_invalid_serving_times?: boolean | null;
	teams?: Array<{
		team_id?: number | null;
		name?: string | null;
		positions?: Array<PushpayChmsUnifiedPositionPreference> | null;
	}> | null;
};

export type PushpayChmsUnifiedGlobalPreference = {
	serve_with_family?: boolean | null;
	interval?: string | null;
	number?: number | null;
	weekly?: PushpayChmsUnifiedWeeklyPreference | null;
};

/** A serving time stored in the deprecated `preference_times` format */
export type PushpayChmsUnifiedLegacyServingTime = {
	id?: number | null;
	category_id?: number | null;
	individual_id?: number | null;
	position_id?: number | null;
	start?: string | null;
	end?: string | null;
};

export type PushpayChmsUnifiedPositionPreference = {
	position_id?: number | null;
	name?: string | null;
	interval?: string | null;
	number?: number | null;
	selected_serving_times?: Array<PushpayChmsUnifiedServingTime> | null;
	legacy_serving_times?: Array<PushpayChmsUnifiedLegacyServingTime> | null;
	has_invalid_serving_times?: boolean | null;
};

export type PushpayChmsUnifiedServingPreferencesSerializer = {
	individual_id?: number | null;
	/** Whether frequency limits come from `global` or from each `category` */
	frequency_mode?: string | null;
	global?: PushpayChmsUnifiedGlobalPreference | null;
	/** The individual's active categories */
	category?: Array<PushpayChmsUnifiedCategoryPreference> | null;
};

export type PushpayChmsUnifiedServingTime = {
	name?: string | null;
	/** Local datetime, `YYYY-MM-DD HH:MM:SS` */
	start?: string | null;
	/** Local datetime, `YYYY-MM-DD HH:MM:SS` */
	end?: string | null;
	recurrence_rule?: string | null;
	/** False when the selected time no longer matches an available serving time */
	is_valid?: boolean | null;
};

export type PushpayChmsUnifiedWeeklyPreference = {
	preference_type?: string | null;
	/** `null` for UNLIMITED. WEEKS_PER_MONTH has exactly one value from 1 to 5. WEEKS_OF_MONTH has one or more values from 1 to 5. */
	preference?: Array<string> | null;
};

export type PushpayChmsUpdateIndividualGroupsOutputSerializer = Array<{
	group_id?: number | null;
	result?: string | null;
	/** This array is always present, but has values only when `result` is `ERROR` */
	errors?: Array<string> | null;
}>;

export type PushpayChmsVolunteerAdvanceSearchSerializer = {
	id?: number | null;
	blockout_dates?: Array<PushpayChmsIndividualBlockoutDateSerializer> | null;
	serving_preferences?: {
		individual_id?: number | null;
		preference_type?: string | null;
		preference?: Array<number> | null;
	} | null;
	serving_preference_times?: Array<{
		id?: number | null;
		individual_id?: number | null;
		position_id?: number | null;
		category_id?: number | null;
		start?: string | null;
		end?: string | null;
	}> | null;
	serving_rotations?: Array<string> | null;
	status?: {
		name?: string | null;
	} | null;
	volunteer?: {
		id?: number | null;
	} | null;
	individual?: {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		phone_mobile?: string | null;
		email_primary?: string | null;
		mailing_street?: string | null;
		mailing_city?: string | null;
		mailing_state?: string | null;
		mailing_zip?: string | null;
	} | null;
	category?: {
		id?: number | null;
		name?: string | null;
	} | null;
	position?: {
		id?: number | null;
		name?: string | null;
		history?: Array<{
			position_id?: number | null;
			status?: string | null;
			date_created?: string | null;
		}> | null;
	} | null;
	campus?: {
		id?: number | null;
		name?: string | null;
	} | null;
	team?: {
		id?: number | null;
		organizers?: Array<PushpayChmsOrganizer> | null;
		name?: string | null;
	} | null;
	assignment?: {
		assignment?: {
			name?: string | null;
		} | null;
	} | null;
};

export type PushpayChmsVolunteerMessageSerializer = {
	recipient_count?: number | null;
	missing_email_count?: number | null;
};

export type PushpayChmsVolunteerMigrationSerializer = {
	migration_count?: number | null;
};

export type PushpayChmsVolunteerSerializer = {
	id?: number | null;
	position_id?: number | null;
	individual?: PushpayChmsSchedulingIndividualSerializer | null;
	alerts?: Array<PushpayChmsAlertSerializer> | null;
};

export type PushpayChmsWorkflowManagerOutput = {
	id?: number | null;
	individual?: {
		id?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		email_primary?: string | null;
	} | null;
	workflow_id?: number | null;
	status?: number | null;
};

export type PushpayChmsWorkflowOutput = {
	id?: number | null;
	name?: string | null;
	public?: boolean | null;
	archived?: boolean | null;
	campus?: PushpayChmsIdWithName | null;
	description?: string | null;
	instructions?: string | null;
	steps?: Array<PushpayChmsIdWithName> | null;
	managers?: Array<PushpayChmsMinimalIndividualWithImagesOutput> | null;
};

export type PushpayChmsOperationInputs = {
	'assignmentSwaps.get': {
		/** The assignment_swap_id */
		id: number;
	};
	'assignmentSwaps.update': {
		/** The assignment_swap_id */
		id: number;
		status?: 'PENDING' | 'ACCEPTED' | 'DECLINED';
	};
	'assignments.createSwap': {
		/** The assignment's id */
		id: number;
		individual_ids?: Array<number>;
	};
	'assignments.delete': {
		/** The assignment's id */
		id: number;
	};
	'assignments.deleteMany': {
		event_ids: Array<number>;
		statuses?: Array<PushpayChmsAssignmentStatusInput>;
		include_notified?: boolean;
	};
	'assignments.get': {
		/** The assignment's id */
		id: number;
	};
	'assignments.getAssociatedTimes': {
		/** The assignment id */
		id: number;
	};
	'assignments.getAvailableAssignmentSwaps': {
		/** The assignment id */
		id: number;
	};
	'assignments.update': {
		/** The assignment's id */
		id: number;
		status?: 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CHECKED_IN';
	};
	'assignments.updateAssociatedTimes': {
		/** The assignment id */
		assignment_id: number;
		/** The associated time's id */
		associated_time_id: number;
		is_required?: boolean;
	};
	'autoSchedule.autoScheduleAssignments': {
		event_ids?: Array<number>;
		position_ids?: Array<number>;
		filter_preferences?: Array<
			| 'BLOCKOUT_DATE'
			| 'SPECIFIC_WEEKS_SERVING_PREFERENCE'
			| 'FREQUENCY_SERVING_PREFERENCE'
			| 'SERVING_PREFERENCE_TIMES'
			| 'FAMILY_SERVING_PREFERENCE'
			| 'SERVING_LIMIT_PREFERENCE'
		>;
	};
	'blockoutDates.deleteIndividualBlockoutDate': {
		/** The blockout date's id */
		id: number;
	};
	'blockoutDates.deleteIndividualBlockoutDateOccurrence': {
		/** The blockout date's id */
		id: number;
		/** The date of the occurrence to remove (ISO 8601 date) */
		occurrence: string;
	};
	'blockoutDates.updateIndividualBlockoutDate': {
		/** The blockout date's id */
		id: number;
		reason?: string;
		start?: string;
		end?: string;
	};
	'campuses.list': {
		/** Current location coordinates */
		location?: {
			/** Current location latitude */
			latitude?: number;
			/** Current location longitude */
			longitude?: number;
		};
		/** Filter groups using the entity, such as public or listed */
		used_by_groups_filter?: string;
	};
	'campuses.updateCampus': {
		online_gift_message?: string;
	};
	'church.addIndividualFavoriteCampus': {
		/** The current user's individual id */
		individual_id: number;
		/** The campus id to mark as favorite */
		campus_id: number;
	};
	'church.deleteIndividualFavoriteCampus': {
		/** The current user's individual id */
		individual_id: number;
		/** The campus id to remove from favorites */
		campus_id: number;
	};
	'church.get': Record<string, never>;
	'church.getPrivacyDefaults': Record<string, never>;
	'church.listAreasOfTown': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'church.listAttendanceGroupings': Record<string, never>;
	'church.listCampusServiceTimes': {
		/** The campus id */
		id: number;
	};
	'church.listCountries': Record<string, never>;
	'church.listCustomFields': Record<string, never>;
	'church.listEnvelopeUserOptions': Record<string, never>;
	'church.listEthnicities': Record<string, never>;
	'church.listHomeboundMinistryOptions': Record<string, never>;
	'church.listLeadershipRoles': {
		/** The campus id */
		id: number;
		/** Status of the leadership role. If this param is not provided, both will be included. */
		status?: 'ENABLED' | 'DISABLED';
		/** Include leadership roles that are assigned or unassigned to individuals. If this param is not provided, both will be included. */
		assignment?: 'ASSIGNED' | 'UNASSIGNED';
	};
	'church.listMembershipTypes': Record<string, never>;
	'church.listMobileCarriers': Record<string, never>;
	'church.listPreferredLanguages': Record<string, never>;
	'church.listReasonsLeft': Record<string, never>;
	'church.listReligions': Record<string, never>;
	'church.listSchoolGrades': Record<string, never>;
	'church.listSchools': Record<string, never>;
	'church.listServices': Record<string, never>;
	'church.listSocialNetworks': Record<string, never>;
	'church.updatePrivacyDefaults': {
		default_admin_created_profile?: 'LIMITED' | 'BASIC';
		default_approved_profile?: 'LIMITED' | 'BASIC';
		default_congregant_created_profile?: 'PENDING' | 'LIMITED' | 'BASIC';
		default_listed?: boolean;
		default_address_privacy_level?:
			| 'LEADERSHIP_ONLY'
			| 'GROUP_MEMBERS'
			| 'EVERYONE';
		default_anniversary_privacy_level?:
			| 'LEADERSHIP_ONLY'
			| 'GROUP_MEMBERS'
			| 'EVERYONE';
		default_birthday_privacy_level?:
			| 'LEADERSHIP_ONLY'
			| 'GROUP_MEMBERS'
			| 'EVERYONE';
		default_email_privacy_level?:
			| 'LEADERSHIP_ONLY'
			| 'GROUP_MEMBERS'
			| 'EVERYONE';
		default_phone_privacy_level?:
			| 'LEADERSHIP_ONLY'
			| 'GROUP_MEMBERS'
			| 'EVERYONE';
	};
	'departments.list': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter groups using the entity, such as public or listed */
		used_by_groups_filter?: string;
	};
	'departments.listIndividualsDepartments': {
		/** The individual's id */
		id: number;
	};
	'eventPositions.copyEventPositionAssignments': {
		/** The source event position to copy the assignments from */
		source_id: number;
		/** The target event position to copy the assignments to */
		target_id: number;
	};
	'eventPositions.createAssignment': {
		/** The event position's id */
		id: number;
		individual_ids?: Array<number>;
		update_existing_status?: boolean;
	};
	'eventPositions.listCandidates': {
		/** The event position id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Candidate sort order. NAME orders by last name, then first name (the default). FAMILY raises candidates who prefer to serve with family: first those with a family member serving within 30 minutes of this event, then families who could both be placed here, then everyone else by name. A… */
		sort_by?: PushpayChmsEventPositionCandidateSortByInput;
	};
	'eventPositions.update': {
		/** The event position id */
		id: number;
		quantity?: number;
	};
	'eventPositions.updateAssociatedTimes': {
		/** The event position's id */
		event_position_id: number;
		/** The associated time's id */
		associated_time_id: number;
		is_required?: boolean;
	};
	'eventTeams.updateAssociatedTimes': {
		/** The event team's id */
		event_team_id: number;
		/** The associated time's id */
		associated_time_id: number;
		is_required?: boolean;
	};
	'events.assignEventAttendanceGrouping': {
		/** The event's id */
		event_id: number;
		grouping_id: number;
	};
	'events.create': {
		all_day?: boolean;
		approval_status_id?: number;
		cleanup?: string;
		/** To confirm if a change is being "forced" (overiding any warnding) set to true. */
		confirm_change?: boolean;
		description?: string;
		end?: string;
		group_id?: number;
		name?: string;
		occurrence?: string;
		owner_id?: number;
		setup?: string;
		start?: string;
		/** Require leader approval or form response to get on the guest list */
		type_id?: number;
		uses_resources?: boolean;
		phone?: string;
		location_name?: string;
		location_street?: string;
		location_city?: string;
		location_state?: string;
		location_zip?: string;
		apply_changes_to?: 'ONLY_THIS_DATE' | 'THIS_AND_FUTURE_DATES' | 'ALL_DATES';
		recurs?: boolean;
		recur_end_date?: string;
		/** Daily = D | Weekly = W | Monthly by Day = MO | Monthly by Date = MP */
		recur_frequency?: 'D' | 'W' | 'MO' | 'MP';
		recur_interval?: number;
		recur_freq_modifier?: 'SU' | 'MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA';
		attend_max_quantity?: number;
		checkin_label_quantity?: number;
		checkin_label_type?: 'NONE' | 'NAME' | 'SECURE';
		grouping_id?: number;
		room_description?: string;
		room_ratio?: number;
		checkin_type?: 'NONE' | 'CHECKIN' | 'PRECHECK' | 'INSTANT';
		checkin_announcement?: {
			title?: string;
			body?: string;
		};
	};
	'events.createSharedCampuses': {
		/** The event's id */
		id: number;
		campus_ids?: Array<number>;
	};
	'events.delete': {
		/** The event's id */
		id: number;
	};
	'events.deleteOccurrence': {
		/** The event's id */
		id: number;
		/** The occurrence date (in YYYYMMDD format) */
		occurrence: number;
	};
	'events.deletePhoto': {
		/** The event's id */
		id: number;
	};
	'events.get': {
		/** The event's id */
		id: number;
		/** The date of the occurance, for example "20201101" */
		occurrence?: string;
		/** Adds a "attendance" object with basic attendance info for the event */
		attendance_info?: boolean;
	};
	'events.getCalendar': {
		start?: string;
		end?: string;
		campus_ids?: Array<number>;
		campus_id: number;
		type?: 'ALL_EVENTS_ADMIN' | 'CAMPUS_WIDE' | 'PUBLIC' | 'FACILITIES';
		include_shared_events?: boolean;
		group_type_ids?: Array<number>;
		group_name?: string;
		attendance_grouping_ids?: Array<number>;
		department_ids?: Array<number>;
	};
	'events.getOccurrence': {
		/** The event's id */
		eventId: number;
		/** the event's occurrence */
		occurrence: string;
	};
	'events.getRegistration': {
		/** The individual's id */
		id: number;
		/** The event's id */
		event_id: number;
	};
	'events.getSummary': {
		/** The event's id */
		id: number;
		/** The occurrence date (in YYYYMMDD format) */
		occurrence: number;
	};
	'events.list': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		name?: string;
		range_type?: PushpayChmsEventRangeTypeFilterInput;
	};
	'events.listAttendees': {
		/** The event's id */
		id: number;
		/** The occurrence date (in YYYYMMDD format) */
		occurrence: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'events.listCalendar': {
		/** The event's id */
		id: number;
		/** YYYY-MM-DD ISO-8601 */
		start?: string;
		/** YYYY-MM-DD ISO-8601 */
		end?: string;
	};
	'events.listCandidates': {
		/** The event's id */
		id: number;
		/** YYYYMMDD ISO-8601 */
		occurrence?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'events.listGuests': {
		/** The event's id */
		id: number;
		status?: 'REQUESTING' | 'GOING' | 'NOT_GOING' | 'MAYBE' | 'NOT_RESPONDED';
		name?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'events.listIndividualAdminEvents': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		name?: string;
		range_type?: PushpayChmsEventRangeTypeFilterInput;
	};
	'events.listIndividualCalendar': {
		start?: string;
		end?: string;
		campus_ids?: Array<number>;
		include_shared_events?: boolean;
		group_type_ids?: Array<number>;
		group_name?: string;
		attendance_grouping_ids?: Array<number>;
		/** The individual's id */
		id: number;
	};
	'events.listResources': {
		/** The event's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		status?: 'PENDING' | 'APPROVED';
		exclude_child_resources?: boolean;
	};
	'events.listRooms': {
		/** The event's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		status?: 'PENDING' | 'APPROVED';
	};
	'events.listSharedCampuses': {
		/** The event's id */
		id: number;
	};
	'events.listSharedEvent': {
		/** The event's id */
		id: number;
		/** The campus' id */
		campus_id: number;
	};
	'events.listSharedEvents': {
		/** An array of event_ids to filter by */
		event_ids?: Array<number>;
		/** An array of campus_ids to filter by */
		campus_ids?: Array<number>;
		/** An array of shared event statuses to filter by */
		status?: Array<PushpayChmsSharedEventStatusInput>;
		/** An array of shared event statuses to sort by, in ascending order */
		sort_by?: Array<PushpayChmsSharedEventStatusInput>;
		range_type?: PushpayChmsEventRangeTypeFilterInput;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'events.registerIndividual': {
		/** The event's id */
		event_id: number;
		individual_ids?: Array<number>;
		status?: 'REQUESTING' | 'GOING' | 'NOT_GOING' | 'MAYBE' | 'NOT_RESPONDED';
	};
	'events.search': {
		name?: string;
		range_type?: PushpayChmsEventRangeTypeFilterInput;
		campus_ids?: Array<number>;
		group_ids?: Array<number>;
		group_type_ids?: Array<number>;
		group_name?: string;
		attendance_grouping_ids?: Array<number>;
		department_ids?: Array<number>;
		organizer_individual_id?: number;
		/** Filter results to specific event IDs */
		event_ids?: Array<number>;
		/** The page number to return */
		page?: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
	};
	'events.update': {
		/** The event's id */
		id: number;
		all_day?: boolean;
		approval_status_id?: number;
		cleanup?: string;
		/** To confirm if a change is being "forced" (overiding any warnding) set to true. */
		confirm_change?: boolean;
		description?: string;
		end?: string;
		group_id?: number;
		name?: string;
		occurrence?: string;
		owner_id?: number;
		setup?: string;
		start?: string;
		/** Require leader approval or form response to get on the guest list */
		type_id?: number;
		uses_resources?: boolean;
		phone?: string;
		location_name?: string;
		location_street?: string;
		location_city?: string;
		location_state?: string;
		location_zip?: string;
		apply_changes_to?: 'ONLY_THIS_DATE' | 'THIS_AND_FUTURE_DATES' | 'ALL_DATES';
		recurs?: boolean;
		recur_end_date?: string;
		/** Daily = D | Weekly = W | Monthly by Day = MO | Monthly by Date = MP */
		recur_frequency?: 'D' | 'W' | 'MO' | 'MP';
		recur_interval?: number;
		recur_freq_modifier?: 'SU' | 'MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA';
		attend_max_quantity?: number;
		checkin_label_quantity?: number;
		checkin_label_type?: 'NONE' | 'NAME' | 'SECURE';
		grouping_id?: number;
		room_description?: string;
		room_ratio?: number;
		checkin_type?: 'NONE' | 'CHECKIN' | 'PRECHECK' | 'INSTANT';
		checkin_announcement?: {
			title?: string;
			body?: string;
		};
	};
	'events.updateAttendees': {
		/** The event's id */
		id: number;
		/** The occurrence date (in YYYYMMDD format) */
		occurrence: number;
		data: Array<string>;
	};
	'events.updateInvitationSettings': {
		/** The event's id */
		id: number;
		show_guest_list?: boolean;
		allow_additional_guests?: boolean;
		notify_owner_of_status_changes?: boolean;
		attend_max_quantity?: number;
	};
	'events.updateRegistration': {
		/** The individual's id */
		id: number;
		/** The event's id */
		event_id: number;
		/** The individual's status for the event */
		status?: 'GOING' | 'MAYBE' | 'NOT_GOING';
		comment?: string;
		/** The quantity of people included in the rsvp */
		quantity?: number;
	};
	'events.updateSharedCampus': {
		/** The event's id */
		id: number;
		/** The campus' id */
		campus_id: number;
	};
	'events.updateSummary': {
		/** The event's id */
		id: number;
		/** The occurrence date (in YYYYMMDD format) */
		occurrence: number;
		topic?: string;
		notes?: string;
		prayer_requests?: string;
		people_information?: string;
		send_to?: 'LEADERS' | 'MEMBERS' | 'NONE';
		status?: 'DID_NOT_MEET' | 'MET';
		visitors?: number;
	};
	'families.create': {
		/** When provided, will create a new family with this individual as the primary contact (all other fields ignored) */
		individual_id?: number;
		last_name?: string;
		campus_id?: number;
		address?: {
			street?: string;
			city?: string;
			state?: string;
			zip?: string;
			country_iso?: string;
		};
		/** valid only when can_edit_checkin_message is TRUE */
		message?: string;
		phone?: string;
		members?: Array<PushpayChmsIndividualDetailsRequestSerializerInput>;
	};
	'families.deletePhoto': {
		/** The family id */
		id: number;
	};
	'families.get': {
		/** The family id */
		id: number;
		/** Include deceased family members */
		include_deceased?: boolean;
		/** Include inactive family members. Defaults to the value of include_deceased if not specified. */
		include_inactive?: boolean;
	};
	'families.list': {
		/** Partial last name search */
		last_name?: string;
		/** Partial email search */
		email?: string;
		/** Partial mobile phone search */
		phone?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'families.listFamilyMetricsGiving': {
		/** The family's id */
		id: number;
		/** Starting date for data (max range to end date is 12 months) */
		start?: string;
		/** Ending date for data (max range from start date is 12 months) */
		end?: string;
	};
	'families.listFamilyNotes': {
		/** The family's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The contexts to get notes for */
		context?: Array<'GROUP' | 'DEPARTMENT' | 'PROCESS_QUEUE' | 'GENERAL'>;
		/** The sharing level to get notes for */
		sharing_level?: Array<'PRIVATE' | 'CONTEXT_LEADERS' | 'ALL_LEADERS'>;
		/** Include the context */
		include_context?: boolean;
		/** Include the creator */
		include_creator?: boolean;
	};
	'families.update': {
		/** The family id */
		id: number;
		last_name?: string;
		campus_id?: number;
		address?: {
			street?: string;
			city?: string;
			state?: string;
			zip?: string;
			country_iso?: string;
		};
		membership_type_id?: number;
		membership_start_date?: string;
		/** valid only when can_edit_checkin_message is TRUE */
		message?: string;
		phone?: string;
		active?: boolean;
		deceased?: string;
		reason_left_id?: number;
	};
	'files.deleteIndividualFile': {
		/** The individual's id */
		id: number;
		/** The file's id */
		file_id: number;
	};
	'files.get': {
		/** The file id */
		id: number;
	};
	'files.importIndividuals': {
		/** File to upload */
		file: FileInput;
	};
	'files.importSacraments': {
		/** File to upload */
		file: FileInput;
	};
	'files.listIndividualFiles': {
		/** The individual's id */
		id: number;
	};
	'files.updateIndividualFile': {
		/** The individual's id */
		id: number;
		/** The file's id */
		file_id: number;
		/** File to upload */
		file?: FileInput;
		/** Label for file */
		label?: string;
		/** Description of file */
		description?: string;
		/** Make file private */
		private?: boolean;
	};
	'files.upload': {
		/** File to upload */
		file: FileInput;
		/** Label for file */
		label?: string;
		/** Description of file */
		description?: string;
		/** Make file private */
		private?: boolean;
	};
	'files.uploadIndividualFile': {
		/** The individual's id */
		id: number;
		/** File to upload */
		file: FileInput;
		/** Label for file */
		label?: string;
		/** Description of file */
		description?: string;
		/** Make file private */
		private?: boolean;
	};
	'forms.addManager': {
		/** The form's id */
		id: number;
		individual_id?: number;
	};
	'forms.createAutomation': {
		/** The form id */
		id: number;
		automation_type_id?: number;
		automation_type_name?: 'group' | 'event' | 'queue' | 'new pos.' | 'step';
		choice_id?: number;
		condition_id?: number;
		form_id?: number;
		question_id?: number;
		target_id?: number;
	};
	'forms.createResponse': {
		/** The form id */
		id: number;
		individual_id?: number;
		profile?: {
			update_individual?: boolean;
			fields?: Array<{
				field_id?: number;
				/** This property is an object for a mailing_address type field */
				answer?: string;
			}>;
		};
		answers?: Array<{
			question_id?: number;
			/** The answer will equal one of the following based on the question type: * SINGLE_LINE_TEXT, PARAGRAPH_TEXT: `string` * DATE: `ISO8601 date string` * NUMBER: `integer` * RADIO_BUTTONS, PULLDOWN_MENU: `integer` choice_id from the question choices * CHECKBOXES, PRIORITIZE: `[integer]` Array of… */
			answer?: string;
		}>;
	};
	'forms.deleteAutomation': {
		/** The form automation id */
		id: number;
	};
	'forms.deleteManager': {
		/** The form's id */
		id: number;
		/** The form manager id */
		manager_id: number;
	};
	'forms.get': {
		/** The form id */
		id: number;
	};
	'forms.getIndividualForms': {
		/** The individuals id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter forms by active status */
		status?: 'ACTIVE' | 'INACTIVE' | 'ALL';
		/** Partial name search */
		name?: string;
		/** Include forms that the user is a form administrator */
		include_administrated_forms?: boolean;
	};
	'forms.getResponse': {
		/** The response id */
		id: number;
		/** The confirmation_code for the form response. (required if logged out) */
		confirmation_code?: string;
	};
	'forms.list': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Campus ID to match */
		campus_id?: number;
		/** Restricts return to forms with questions */
		form_must_have_questions?: boolean;
		/** Returns forms managed by this user id */
		managed_by?: number;
		/** Partial title search */
		title?: string;
		/** Restricts return to forms that are publicaly listed */
		publicly_listed?: boolean;
		/** Sort form list response */
		sort_by?: PushpayChmsFormSortByInput;
		/** Sort form list direction */
		sort_direction?: string;
		/** Form status to match */
		status?: PushpayChmsFormStatusInput;
		/** Returns the form metrics */
		with_metrics?: boolean;
	};
	'forms.listAutomations': {
		/** The form id */
		id: number;
		/** Restricts return to a specific automation */
		automation_id?: number;
		/** Restricts return to automations attached to this choice */
		choice_id?: number;
		/** Restricts return to automations attached to this question */
		question_id?: number;
		/** Restricts return to automations of this automation type id */
		type_id?: number;
		/** Restricts return to automations of this automation type name (case-insensitive) */
		type_name?: 'group' | 'event' | 'queue' | 'new pos.' | 'step';
	};
	'forms.listIndividualFormResponses': {
		/** The individual's id */
		id: number;
		/** Include forms that the user is a form administrator */
		include_administrated_forms?: boolean;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Order results are returned, created%20desc, created%20asc, title%20desc, title%20asc */
		order?: string;
	};
	'forms.listQuestions': {
		/** The form id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Return questions that are on a specific form page (think page breaks) */
		form_page?: number;
	};
	'forms.listRespondents': {
		/** The form id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** filters the results by the family_id */
		family_id?: number;
		/** filters the results by the family_id of the individual */
		individual_id?: number;
	};
	'forms.listResponses': {
		/** The form id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The payment id used when making a payment */
		payment_id?: number;
	};
	'forms.updateAutomation': {
		/** The form automation id */
		id: number;
		automation_type_id?: number;
		choice_id?: number;
		condition_id?: number;
		question_id?: number;
		target_id?: number;
	};
	'groups.addMembers': {
		/** The group's id */
		id: number;
		/** Partial name search */
		name?: string;
		/** Status of members */
		status?: 'all' | 'leader' | 'member';
		/** Exclude limited access users */
		exclude_lau?: boolean;
		/** The ids of the individuals */
		individual_ids: Array<number>;
	};
	'groups.createMessageComment': {
		/** The message id */
		id: number;
		/** The sort direction */
		sort_by?: 'NEWEST' | 'OLDEST';
		subject?: string;
		body?: string;
	};
	'groups.deleteMembers': {
		/** The group's id */
		id: number;
		/** Partial name search */
		name?: string;
		/** Status of members */
		status?: 'all' | 'leader' | 'member';
		/** Exclude limited access users */
		exclude_lau?: boolean;
		ids?: Array<number>;
	};
	'groups.deleteMessage': {
		/** The message id */
		id: number;
	};
	'groups.deleteMessageComment': {
		/** The message id */
		id: number;
		/** The comment id */
		comment_id: number;
	};
	'groups.deletePhoto': {
		/** The group's id */
		id: number;
	};
	'groups.get': {
		/** The group's id */
		id: number;
	};
	'groups.getAttendanceNeededCount': {
		/** The group's id */
		id: number;
		/** the start date to filter by */
		start?: string;
		/** the end date to filter by */
		end?: string;
	};
	'groups.getIndividualsGroup': {
		/** The individual's id */
		id: number;
		/** The group's id */
		group_id: number;
	};
	'groups.getMessage': {
		/** The message id */
		id: number;
	};
	'groups.getSettings': {
		/** The group's id */
		group_id: number;
	};
	'groups.joinGroup': {
		/** The individual's id */
		id: number;
		/** The group's id */
		group_id: number;
	};
	'groups.leaveGroup': {
		/** The individual's id */
		id: number;
		/** The group's id */
		group_id: number;
	};
	'groups.list': {
		/** Partial name search */
		name?: string;
		/** An array of campus_ids to filter by */
		campus_ids?: Array<number>;
		/** Show suggested groups (only works for logged in users) */
		show_suggestions?: boolean;
		/** An individual id to check if can individual join/leave group */
		context_individual_id?: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listAdmin': {
		/** Partial name search */
		name?: string;
		/** The action that will be performed on the groups */
		action?: 'CREATE_EVENT' | 'EDIT_EVENT' | 'FULL_GROUP';
		/** The campus id of the groups */
		campus_id?: number;
		/** Show suggested groups (only works for logged in users) */
		show_suggestions?: boolean;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listAreas': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter groups using the entity, such as public or listed */
		used_by_groups_filter?: string;
	};
	'groups.listAttendance': {
		/** The group's id */
		id: number;
		/** Start date */
		start?: string;
		/** End date */
		end?: string;
	};
	'groups.listAttendanceGroupings': {
		/** The group's id */
		id: number;
	};
	'groups.listCalendar': {
		/** The group's id */
		id: number;
		/** Start date */
		start?: string;
		/** End date */
		end?: string;
	};
	'groups.listEventOwnerCandidates': {
		/** The group's id */
		id: number;
		/** Partial name search */
		name?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listEvents': {
		/** The group's id */
		id: number;
		/** event name */
		name?: string;
	};
	'groups.listIndividualsGroups': {
		/** The individual's id */
		id: number;
		/** groups with a specific interaction type */
		interaction_type?: Array<PushpayChmsGroupInteractionTypeInput>;
		/** individual status in groups, defaults to MEMBER and LEADER */
		status?: Array<PushpayChmsIndividualGroupStatusInput>;
		/** restrict group list to only those in the provided ids */
		ids?: Array<number>;
		/** get inactive groups or not */
		inactive?: boolean;
		/** When `true`, each item's `group` object includes a `leaders` array resolving the group's owner / coach / director ids to full individual references (deduped, missing roles omitted). Used by the Groups List "My Group Leaders" sidebar so the roster is available without N+1 calls to… */
		with_leaders?: boolean;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listIndividualsGroupsHistory': {
		/** The individual's id */
		id: number;
	};
	'groups.listIndividualsRequestingToJoinGroup': {
		/** The group's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listLeaders': {
		/** The group's id */
		id: number;
		/** Partial name search */
		name?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listMeetDays': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter groups using the entity, such as public or listed */
		used_by_groups_filter?: string;
	};
	'groups.listMeetTimes': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter groups using the entity, such as public or listed */
		used_by_groups_filter?: string;
	};
	'groups.listMembers': {
		/** The group's id */
		id: number;
		/** Partial name search */
		name?: string;
		/** Status of members */
		status?: 'all' | 'leader' | 'member';
		/** Exclude limited access users */
		exclude_lau?: boolean;
		/** Include group members who were added to the group before this date */
		added_before?: string;
		/** Include group members who were added to the group after this date */
		added_after?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listMessageComments': {
		/** The message id */
		id: number;
		/** The sort direction */
		sort_by?: 'NEWEST' | 'OLDEST';
	};
	'groups.listMessages': {
		/** The group's id */
		id: number;
		/** Type of messages to get */
		leaders_only?: boolean;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listSpecialDays': {
		/** The group's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'groups.listTypes': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter groups using the entity, such as public or listed */
		used_by_groups_filter?: string;
	};
	'groups.searchParticipantCandidates': {
		/** The target group's id */
		group_id: number;
		/** The page number to return */
		page?: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** Individual advanced-search filter tree */
		filters: Record<string, PushpayChmsJsonValue>;
	};
	'groups.syncGroupAttendanceGroupings': {
		/** The group's id */
		id: number;
		adds?: Array<number>;
		removes?: Array<number>;
	};
	'groups.update': {
		/** The group's id */
		id: number;
		main_leader_id?: number;
	};
	'groups.updateIndividualGroups': {
		/** The individual's id */
		id: number;
		data?: Array<{
			groupId?: number;
			action?: 'REMOVE';
		}>;
	};
	'groups.updateIndividualsGroup': {
		/** The individual's id */
		id: number;
		/** The group's id */
		group_id: number;
		receive_sms?: boolean;
	};
	'groups.updateMemberRoles': {
		/** The group's id */
		group_id: number;
		individual_ids: Array<number>;
		/** LEADER/MEMBER update individual_groups.status_id; MAIN_LEADER promotes the individual to group owner; NONE removes the individual from individual_groups while leaving any coach_id/director_id column pointing at them intact (use with `is_coach=false`/`is_director=false` to clear those too). */
		primary_role?: 'LEADER' | 'MEMBER' | 'MAIN_LEADER' | 'NONE';
		/** Set or clear groups.coach_id (single-individual only) */
		is_coach?: boolean;
		/** Set or clear groups.director_id (single-individual only) */
		is_director?: boolean;
		/** Only valid alongside `primary_role=MAIN_LEADER`. Reassigns the outgoing main leader (the group's current owner) to this role once the new main leader is promoted. NONE removes the outgoing leader from the group. When omitted, the outgoing leader keeps their existing leader status. */
		previous_main_leader_role?: 'LEADER' | 'MEMBER' | 'NONE';
		/** Set or clear groups.coach_id for the outgoing main leader (only valid alongside `primary_role=MAIN_LEADER`). Cannot be combined with `is_coach` in the same request — both target the same column for two different individuals. */
		previous_main_leader_is_coach?: boolean;
		/** Set or clear groups.director_id for the outgoing main leader (only valid alongside `primary_role=MAIN_LEADER`). Cannot be combined with `is_director` in the same request — both target the same column for two different individuals. */
		previous_main_leader_is_director?: boolean;
	};
	'groups.updateMembers': {
		/** The group's id */
		id: number;
		/** Partial name search */
		name?: string;
		/** Status of members */
		status?: 'all' | 'leader' | 'member';
		/** Exclude limited access users */
		exclude_lau?: boolean;
		individual_ids?: Array<number>;
		bodyStatus?: 'INVITED' | 'REQUESTING' | 'MEMBER' | 'LEADER';
	};
	'groups.updateMessage': {
		/** The message id */
		id: number;
		subject?: string;
		body?: string;
		locked?: boolean;
		pinned?: boolean;
	};
	'groups.updateMessageComment': {
		/** The message id */
		id: number;
		/** The comment id */
		comment_id: number;
		body?: string;
	};
	'groups.updateSettings': {
		/** The group's id */
		group_id: number;
		meeting?: {
			meeting_day_id?: number | null;
			meeting_time_id?: number | null;
			childcare_available?: boolean | null;
		};
		location?: {
			area_id?: number | null;
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country_iso?: string | null;
		};
		notifications?: {
			notify_leaders_on_join_or_leave?: boolean | null;
			member_default_emails?: boolean | null;
			member_default_comments?: boolean | null;
			member_default_weekly_digest?: boolean | null;
			member_default_texts?: boolean | null;
		};
		/** Admin-only — Group Leaders are rejected with 403 if they include this section. */
		privileges?: {
			can_edit_group_settings?: boolean | null;
			can_add_or_remove_participants?: boolean | null;
			can_update_participant_contact?: boolean | null;
			can_upload_files?: boolean | null;
			can_auto_generate_logins?: boolean | null;
			can_publish_events_to_campus_calendar?: boolean | null;
			can_request_rooms_and_resources?: boolean | null;
			can_access_family_info_in_reports?: boolean | null;
		};
		/** Admin-only — Group Leaders are rejected with 403 if they include this section. */
		organization?: {
			group_type_id?: number | null;
			department_id?: number | null;
			cross_reference_search_id?: number | null;
			is_approval_group?: boolean | null;
		};
		/** Replace-all selection of event_grouping ids. Send `null` (or omit) for no change; send `[]` to clear all selections. Admin-only — Group Leaders are rejected with 403 if they include this field. */
		attendance_grouping_ids?: Array<number> | null;
	};
	'individuals.create': {
		birthday?: string;
		campus_id?: number;
		church_service?: Array<number>;
		first_name?: string;
		last_name?: string;
		middle_name?: string;
		prefix?: string;
		suffix?: string;
		email?: string;
		email_unsubscribed?: boolean;
		/** The reason a person was unsubscribed */
		email_unsubscribed_reason?:
			| 'BLOCKED'
			| 'BOUNCED'
			| 'DISENGAGED'
			| 'DOMAIN_UNSUBSCRIBED'
			| 'SITE_UNSUBSCRIBED';
		family_id?: number;
		/** The position of the individual in the family */
		family_position?: 'PRIMARY_CONTACT' | 'SPOUSE' | 'CHILD' | 'OTHER';
		/** The marital status of the individual */
		marital_status?:
			| 'MARRIED'
			| 'SINGLE'
			| 'WIDOWED'
			| 'DIVORCED'
			| 'SEPARATED';
		/** The gender of the individual */
		gender?: 'MALE' | 'FEMALE';
		/** The allergies of the individual */
		allergies?: string;
		/** Does this individual have allergies? */
		confirmed_no_allergies?: 'NOT_SPECIFIED';
		/** Individual's barcode for quick access */
		barcode?: string;
		school_id?: number;
		school_grade_id?: number;
		legal_first_name?: string;
		listed?: boolean;
		active?: boolean;
		limited_access_user?: boolean;
		deceased?: string;
		reason_left_id?: number;
		membership_type_id?: number;
		membership_start_date?: string;
		/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
		baptized?: boolean;
		/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
		baptized_date?: string;
		cid?: string;
		addresses?: {
			mailing?: PushpayChmsAddressSerializerInput;
			home?: PushpayChmsAddressSerializerInput;
			work?: PushpayChmsAddressSerializerInput;
		};
		phone?: {
			mobile?: string;
			home?: string;
			work?: string;
			fax?: string;
			pager?: string;
			mobile_carrier_id?: string;
		};
		preferred_number?: PushpayChmsPreferredNumberTypesInput;
		custom_fields?: Array<PushpayChmsBasicIndividualsCustomFieldsSerializerInput>;
	};
	'individuals.createNote': {
		/** The individual's id */
		id: number;
		note?: string;
		context?: 'GROUP' | 'DEPARTMENT' | 'PROCESS_QUEUE' | 'GENERAL';
		context_id?: number;
		sharing_level?: 'PRIVATE' | 'CONTEXT_LEADERS' | 'ALL_LEADERS';
	};
	'individuals.deleteMessage': {
		/** The individual message id */
		id: number;
	};
	'individuals.deleteMessageReply': {
		/** The individual message reply id */
		id: number;
	};
	'individuals.deletePhoto': {
		/** The individual's id */
		id: number;
	};
	'individuals.get': {
		/** The individual's id */
		id: number;
		/** Comma-separated extras. `spouse` adds the active spouse of a married primary contact or spouse, when the viewer can see them. */
		include?: string;
	};
	'individuals.getDuplicateIndividualsForIndividual': {
		/** The individual's id */
		id: number;
	};
	'individuals.getIgnoredIndividualsForIndividual': {
		/** The individual's id */
		id: number;
	};
	'individuals.getMergedIndividualHistory': {
		/** Return records created since this ISO8601 date (inclusive) */
		since?: string;
		/** The page number to return */
		page?: number;
		/** The number of records per page */
		perPage?: number;
	};
	'individuals.getMetricsDuplicates': Record<string, never>;
	'individuals.getMetricsFormResponses': {
		/** The individual's id */
		id: number;
		/** Form responses are considered "recent" if they were created within this many days of the current date */
		recent_range?: number;
	};
	'individuals.getMetricsGroups': {
		/** The individual's id */
		id: number;
	};
	'individuals.getPrivacySettings': {
		/** The individual's id */
		id: number;
	};
	'individuals.list': {
		/** Partial search of names, phone numbers, and email addresses */
		name?: string;
		/** Include inactive individuals in the results */
		include_inactive?: boolean;
		/** Exclude limited access users in the results */
		exclude_limited_access_user?: boolean;
		/** Include deceased individuals in the results. When true, the response will include a `deceased` date field for matching individuals. */
		include_deceased?: boolean;
		/** Whether or not to include unlisted individuals in the results. Not available to all users. */
		include_unlisted?: boolean;
		/** Filter individuals by campus scope. `all` returns individuals from all campuses, `current` returns only individuals at the caller's campus, `other` returns individuals at campuses other than the caller's. */
		campus_scope?: 'all' | 'current' | 'other';
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listAbilities': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listCategorizedTimelines': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Categories of items to return */
		categories?: Array<PushpayChmsTimelineCategoriesInput>;
		/** The individual's id */
		id: number;
	};
	'individuals.listContextualTimelines': {
		/** The individual's id */
		id: number;
		context_type: PushpayChmsTimelineTypesInput;
		/** The context's id */
		context_id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listDuplicateIndividuals': {
		/** Match the last name */
		last_name?: string;
		/** Match the first name */
		first_name?: string;
		/** Exclude family members in family */
		family_id?: number;
		/** Match the email address */
		email?: string;
		/** Match the primary email address */
		emails?: Array<string>;
		/** Match the phone number */
		phone?: string;
		/** Match the phone numbers */
		phones?: Array<string>;
		/** Match the mailing street */
		streets?: Array<string>;
		/** minimum score that will return a matching individual (min is 4, default is 16) */
		min_match_score?: number;
	};
	'individuals.listGifts': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listHistory': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listMergeIndividuals': {
		/** Partial first and last name search */
		name?: string;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listMessageReplies': {
		/** The individual message id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listMessages': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listMetricsAttendance': {
		/** The individual's id */
		id: number;
		/** Starting date for data (max range to end date is 12 months) */
		start?: string;
		/** Ending date for data (max range from start date is 12 months) */
		end?: string;
	};
	'individuals.listMetricsAttendanceRange': {
		/** The individual's id */
		id: number;
	};
	'individuals.listMetricsGiving': {
		/** The individual's id */
		id: number;
		/** Starting date for data (max range to end date is 12 months) */
		start?: string;
		/** Ending date for data (max range from start date is 12 months) */
		end?: string;
	};
	'individuals.listMetricsGivingRange': {
		/** The individual's id */
		id: number;
	};
	'individuals.listMetricsGroupsHistory': {
		/** The individual's id */
		id: number;
		/** The number of months to return. Always includes the current month. */
		months_ago?: number;
	};
	'individuals.listMetricsServing': {
		/** The individual's id */
		id: number;
		/** Starting date for data (max range to end date is 12 months) */
		start?: string;
		/** Ending date for data (max range from start date is 12 months) */
		end?: string;
	};
	'individuals.listMetricsServingRange': {
		/** The individual's id */
		id: number;
	};
	'individuals.listNotes': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The contexts to get notes for */
		context?: Array<'GROUP' | 'DEPARTMENT' | 'PROCESS_QUEUE' | 'GENERAL'>;
		/** The context ids to filte notes for */
		context_id?: number;
		/** The sharing level to get notes for */
		sharing_level?: Array<'PRIVATE' | 'CONTEXT_LEADERS' | 'ALL_LEADERS'>;
		/** Include the context */
		include_context?: boolean;
		/** Include the creator */
		include_creator?: boolean;
	};
	'individuals.listPassions': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listPledges': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'individuals.listScheduledGifts': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter repeating gifts by active status */
		status?: 'ACTIVE' | 'INACTIVE' | 'ALL';
	};
	'individuals.listSocialNetworks': {
		/** The individual's id */
		id: number;
	};
	'individuals.listTimeline': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Types of items to return */
		types?: Array<PushpayChmsTimelineTypesInput>;
		/** when an item has peers, only return it if it is the latest peer */
		latest_peer_only?: boolean;
		/** include family members in timeline entries */
		include_family?: boolean;
	};
	'individuals.mergeIndividuals': {
		/** The winner individual's id */
		winner_id: number;
		loser_ids?: Array<number>;
		profile_overrides?: PushpayChmsIndividualDetailsRequestSerializerInput;
	};
	'individuals.sendIndividualMessage': {
		/** The individual's id */
		id: number;
		subject?: string;
		body?: string;
	};
	'individuals.sendIndividualMessageReply': {
		/** The individual message id */
		id: number;
		body?: string;
	};
	'individuals.update': {
		/** The individual's id */
		id: number;
		birthday?: string;
		campus_id?: number;
		church_service?: Array<number>;
		first_name?: string;
		last_name?: string;
		middle_name?: string;
		prefix?: string;
		suffix?: string;
		email?: string;
		email_unsubscribed?: boolean;
		/** The reason a person was unsubscribed */
		email_unsubscribed_reason?:
			| 'BLOCKED'
			| 'BOUNCED'
			| 'DISENGAGED'
			| 'DOMAIN_UNSUBSCRIBED'
			| 'SITE_UNSUBSCRIBED';
		family_id?: number;
		/** The position of the individual in the family */
		family_position?: 'PRIMARY_CONTACT' | 'SPOUSE' | 'CHILD' | 'OTHER';
		/** The marital status of the individual */
		marital_status?:
			| 'MARRIED'
			| 'SINGLE'
			| 'WIDOWED'
			| 'DIVORCED'
			| 'SEPARATED';
		/** The gender of the individual */
		gender?: 'MALE' | 'FEMALE';
		/** The allergies of the individual */
		allergies?: string;
		/** Does this individual have allergies? */
		confirmed_no_allergies?: 'NOT_SPECIFIED';
		/** Individual's barcode for quick access */
		barcode?: string;
		school_id?: number;
		school_grade_id?: number;
		legal_first_name?: string;
		listed?: boolean;
		active?: boolean;
		limited_access_user?: boolean;
		deceased?: string;
		reason_left_id?: number;
		membership_type_id?: number;
		membership_start_date?: string;
		/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
		baptized?: boolean;
		/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
		baptized_date?: string;
		cid?: string;
		addresses?: {
			mailing?: PushpayChmsAddressSerializerInput;
			home?: PushpayChmsAddressSerializerInput;
			work?: PushpayChmsAddressSerializerInput;
		};
		phone?: {
			mobile?: string;
			home?: string;
			work?: string;
			fax?: string;
			pager?: string;
			mobile_carrier_id?: string;
		};
		preferred_number?: PushpayChmsPreferredNumberTypesInput;
		custom_fields?: Array<PushpayChmsBasicIndividualsCustomFieldsSerializerInput>;
	};
	'individuals.updateContactInfo': {
		/** The individual's id */
		id: number;
		first_name?: string;
		last_name?: string;
		email?: string;
		phone?: {
			mobile?: string;
			mobile_carrier_id?: string;
		};
	};
	'individuals.updateMessage': {
		/** The individual message id */
		id: number;
		subject?: string;
		body?: string;
	};
	'individuals.updateMessageReply': {
		/** The individual message reply id */
		id: number;
		body?: string;
	};
	'individuals.updatePrivacySettings': {
		/** The individual's id */
		id: number;
		listed?: boolean;
		address_privacy_level?: 'LEADERSHIP_ONLY' | 'GROUP_MEMBERS' | 'EVERYONE';
		anniversary_privacy_level?:
			| 'LEADERSHIP_ONLY'
			| 'GROUP_MEMBERS'
			| 'EVERYONE';
		birthday_privacy_level?: 'LEADERSHIP_ONLY' | 'GROUP_MEMBERS' | 'EVERYONE';
		email_privacy_level?: 'LEADERSHIP_ONLY' | 'GROUP_MEMBERS' | 'EVERYONE';
		phone_privacy_level?: 'LEADERSHIP_ONLY' | 'GROUP_MEMBERS' | 'EVERYONE';
	};
	'individuals.updateScheduledGift': {
		/** The individual's id */
		id: number;
		/** The scheduled gift's id */
		gift_id: number;
		merchant_status?: 'CANCELLED';
	};
	'individuals.updateSocialNetworks': {
		/** The individual's id */
		id: number;
		type?: string;
		value?: string;
	};
	'needs.create': {
		group_id?: number;
		name?: string;
		description?: string;
		coordinator_id?: number;
		address?: {
			name?: string;
			street?: string;
			city?: string;
			state?: string;
			zip?: string;
			country_iso?: string;
		};
		ordered_item_ids?: Array<number>;
		items?: Array<{
			name?: string;
			date?: string;
		}>;
	};
	'needs.createItem': {
		/** The need's id */
		id: number;
		name?: string;
		date?: string;
	};
	'needs.delete': {
		/** The need's id */
		id: number;
	};
	'needs.deleteItem': {
		/** The need's id */
		id: number;
		/** The need item's id */
		item_id: number;
	};
	'needs.deleteItemAssignee': {
		/** The need item's id */
		id: number;
	};
	'needs.listGroupNeeds': {
		/** The group's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'needs.listIndividualNeeds': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Filter by time range */
		range_type?: 'ALL' | 'FUTURE' | 'PAST';
	};
	'needs.listItems': {
		/** The need's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'needs.reassignNeedCoordinator': {
		/** The need's id */
		id: number;
		coordinator_id?: number;
	};
	'needs.sendNeedInformEmail': {
		/** The need's id */
		id: number;
		message?: string;
		/** Individual ids to send the email to */
		send_to?: Array<number>;
	};
	'needs.update': {
		/** The need's id */
		id: number;
		group_id?: number;
		name?: string;
		description?: string;
		coordinator_id?: number;
		address?: {
			name?: string;
			street?: string;
			city?: string;
			state?: string;
			zip?: string;
			country_iso?: string;
		};
		ordered_item_ids?: Array<number>;
	};
	'needs.updateItem': {
		/** The need's id */
		id: number;
		/** The need item's id */
		item_id: number;
		name?: string;
		date?: string;
		order_by?: number;
		assignee_id?: number;
	};
	'needs.updateItemAssignee': {
		/** The need item's id */
		id: number;
		individual_id?: number;
	};
	'notes.delete': {
		/** The note's id */
		id: number;
	};
	'notes.get': {
		/** The note's id */
		id: number;
	};
	'notes.list': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The contexts to get notes for */
		context?: Array<'GROUP' | 'DEPARTMENT' | 'PROCESS_QUEUE' | 'GENERAL'>;
		/** The sharing level to get notes for */
		sharing_level?: Array<'PRIVATE' | 'CONTEXT_LEADERS' | 'ALL_LEADERS'>;
		/** Only show notes I have created OR shared with me */
		show?: 'CREATED_BY_ME' | 'SHARED_WITH_ME';
	};
	'notes.listIndividualNoteLeaders': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The contexts to get notes for */
		context?: Array<'GROUP' | 'DEPARTMENT' | 'PROCESS_QUEUE' | 'GENERAL'>;
		/** The sharing level to get notes for */
		sharing_level?: Array<'PRIVATE' | 'CONTEXT_LEADERS' | 'ALL_LEADERS'>;
	};
	'notes.update': {
		/** The note's id */
		id: number;
		note?: string;
		sharing_level?: 'PRIVATE' | 'CONTEXT_LEADERS' | 'ALL_LEADERS';
	};
	'sacraments.create': {
		/** The individual's id */
		id: number;
		individual_id?: number;
		sacrament?: PushpayChmsBaptismInput;
	};
	'sacraments.deleteIndividualSacrament': {
		/** The individual's id */
		individual_id: number;
		/** The sacrament id */
		id: number;
	};
	'sacraments.get': {
		/** The individual's id */
		id: number;
	};
	'sacraments.updateIndividualSacrament': {
		/** The individual's id */
		individual_id: number;
		/** The sacrament id */
		id: number;
		sacrament?: PushpayChmsBaptismInput;
	};
	'savedSearches.addUpdateSavedAdvancedSearchIndividual': {
		/** The search's id */
		search_id: number;
		/** The individual's id */
		individual_id: number;
		/** Whether the individual has starred the saved search */
		is_starred?: boolean;
		/** Whether the individual is the owner of the saved search */
		is_owner?: boolean;
		/** Whether or not the individual will be allowed to edit the saved search */
		can_edit?: boolean;
		/** Remove the individual's association with this saved search */
		remove?: boolean;
	};
	'savedSearches.deleteSavedSearch': {
		/** The individual id associated with the saved search */
		individual_id: number;
		/** The saved search's id */
		id: number;
	};
	'savedSearches.duplicateSavedAdvancedSearch': {
		/** The saved search's id to duplicate */
		id: number;
		data: string;
	};
	'savedSearches.leaveSavedSearch': {
		/** The individual's id */
		individual_id: number;
		/** The saved search's id */
		saved_search_id: number;
	};
	'savedSearches.listSavedAdvancedSearch': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The id of the saved search */
		id: number;
	};
	'savedSearches.listSavedAdvancedSearchIndividual': {
		/** The search's id */
		search_id: number;
		/** The individual's id */
		individual_id: number;
	};
	'savedSearches.listSavedAdvancedSearchIndividuals': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The saved search's id */
		search_id: number;
	};
	'savedSearches.listSavedAdvancedSearches': {
		/** The individual's id */
		individual_id: number;
	};
	'savedSearches.listSavedAdvancedSearchesList': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The individual's id */
		individual_id: number;
		/** The id of the insight domain */
		insight_id: number;
		/** The string to search for within saved search names */
		search_term?: string;
		/** Denotes if the individual is the owner of a saved search */
		is_owner?: boolean;
	};
	'savedSearches.updateSavedSearchIndividualStar': {
		/** The search's id */
		search_id: number;
		/** The individual's id */
		individual_id: number;
		data: boolean;
	};
	'scheduleCategories.createCategoryFile': {
		/** Category id */
		id: number;
		/** File to upload */
		file?: FileInput;
	};
	'scheduleCategories.createCategoryOrganizer': {
		/** Category id */
		id: number;
		individual_id?: number;
	};
	'scheduleCategories.createPlanOrganizer': {
		/** Category Id */
		id: number;
		individual_id?: number;
	};
	'scheduleCategories.createScheduleCategory': {
		campus_id?: number;
		name?: string;
		recurrence_pattern?: 'DAILY' | 'WEEKLY' | 'DOES_NOT_REPEAT';
		default_assignment_status?: 'PENDING' | 'ASSIGNED';
		teams?: Array<PushpayChmsTeamRequestBodyInput>;
		events?: Array<PushpayChmsScheduleEventRequestBodyInput>;
		associated_times?: Array<PushpayChmsScheduleEventRequestBodyInput>;
		allowed_replacement_type?: 'NONE' | 'CATEGORY' | 'TEAM' | 'POSITION';
		child_work_approved_required?: boolean;
		category_organizer_ids?: Array<number>;
	};
	'scheduleCategories.createScheduleServicePlan': {
		/** Category id */
		id: number;
		category_id?: number;
		name?: string;
		event_starttime_offset?: number;
	};
	'scheduleCategories.createServingRotationPlan': {
		/** Category id */
		id: number;
		name?: string;
	};
	'scheduleCategories.deleteEvents': {
		/** The category's id */
		id: number;
		event_ids: Array<number>;
	};
	'scheduleCategories.deletePlanOrganizer': {
		/** Category Id */
		id: number;
		/** Id of the Individual */
		individualId: number;
	};
	'scheduleCategories.deleteScheduleCategory': {
		/** The category's id */
		id: number;
	};
	'scheduleCategories.deleteSchedules': {
		/** Category id */
		id: number;
		schedule_ids: Array<number>;
	};
	'scheduleCategories.deleteServingRotationPlan': {
		/** Category id */
		id: number;
		name?: string;
	};
	'scheduleCategories.get': {
		/** The category's id */
		id: number;
	};
	'scheduleCategories.getNotificationMetrics': {
		/** The category's id */
		id: number;
		/** The context of the notification */
		notification_context:
			| 'ALERT_VOLUNTEERS'
			| 'MESSAGE_VOLUNTEERS'
			| 'SEND_REQUESTS';
		/** The schedule ids to filter by */
		schedule_ids?: number;
		/** The event ids to filter by */
		event_ids?: number;
		/** The notification statuses to filter by */
		notification_statuses?: 'NOTIFIED' | 'NOT_NOTIFIED' | 'ALL';
	};
	'scheduleCategories.list': Record<string, never>;
	'scheduleCategories.listCategoryEvents': {
		/** The category's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The ending date for the event */
		end_date?: string;
		/** Exclude events with empty assignments */
		exclude_empty?: boolean;
	};
	'scheduleCategories.listCategoryIndividuals': {
		/** The category's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduleCategories.listCategoryOrganizers': {
		/** Category id */
		id: number;
	};
	'scheduleCategories.listPlanOrganizers': {
		/** Category Id */
		id: number;
	};
	'scheduleCategories.listScheduleDates': {
		/** Category id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduleCategories.listScheduleServicePlan': {
		/** Category id */
		id: number;
	};
	'scheduleCategories.listServingRotations': {
		/** Category id */
		id: number;
		/** Get the full rotation or only the base data */
		get_full_serving_rotations?: boolean;
	};
	'scheduleCategories.messageVolunteers': {
		/** The category's id */
		id: number;
		/** the files to attach to the message */
		files?: Array<FileInput>;
		/** the subject of the message */
		subject?: string;
		/** the body of the message */
		body?: string;
		/** the position ids to filter volunteers by */
		position_ids?: Array<number>;
		/** the statuses to filter volunteers by */
		statuses?: Array<'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CHECKED_IN'>;
		/** the schedule ids to filter volunteers by */
		schedule_ids?: Array<number>;
		/** the serving rotation ids to filter volunteers by */
		serving_rotation_ids?: Array<number>;
		/** the event ids to filter volunteers by */
		event_ids?: Array<number>;
		/** individual ids to exclude from the message recipients */
		excluded_individual_ids?: Array<number>;
		/** whether to include public signups in the message recipients (cannot be used with serving_rotation_ids) */
		include_public_signups?: boolean;
		/** When true, a preview email will be sent to the scheduler only. */
		send_scheduler_copy?: boolean;
		/** If this is set to true the emails will not be sent. Dry run is now deprecated, it's recommended to use the getNotificationMetrics endpoint instead. */
		dry_run?: boolean;
	};
	'scheduleCategories.sendScheduleCategoryNotifications': {
		/** The category's id */
		id: number;
		/** List of schedule IDs to send notifications for */
		schedule_ids: Array<number>;
		/** List of event IDs to send notifications for */
		event_ids?: Array<number>;
		/** Email subject line */
		subject?: string;
		/** Email message content */
		message?: string;
		/** Filter recipients by notification status */
		notified_status?: 'NOTIFIED' | 'NOT_NOTIFIED' | 'NOTIFIED_AND_NOT_NOTIFIED';
		/** If this is set to true the emails will not be sent. Dry run is now deprecated, it's recommended to use the getNotificationMetrics endpoint instead. */
		dry_run?: boolean;
		/** List of individual IDs to exclude from notifications */
		excluded_individual_ids?: Array<number>;
		/** List of file IDs to attach to the notification */
		file_ids?: Array<number>;
	};
	'scheduleCategories.updateScheduleCategory': {
		/** The category's id */
		id: number;
		name?: string;
		allowed_replacement_type?: 'NONE' | 'CATEGORY' | 'TEAM' | 'POSITION';
		child_work_approved_required?: boolean;
		archived?: boolean;
		default_assignment_status?: 'PENDING' | 'ASSIGNED';
		week_starts_on_day?:
			| 'SUNDAY'
			| 'MONDAY'
			| 'TUESDAY'
			| 'WEDNESDAY'
			| 'THURSDAY'
			| 'FRIDAY'
			| 'SATURDAY';
	};
	'scheduleCategories.updateServingRotationPlan': {
		/** Category id */
		id: number;
		name?: string;
	};
	'scheduleEvents.assignServingRotationToEvent': {
		/** Schedule Event id */
		event_id: number;
		/** Schedule serving rotation id */
		serving_rotation_id: number;
		data?: Array<number>;
	};
	'scheduleEvents.conflictsServingRotationToEvent': {
		/** Schedule Event id */
		event_id: number;
		/** Schedule serving rotation id */
		serving_rotation_id: number;
	};
	'scheduleEvents.copyEventAssignmentsEvent': {
		/** Schedule Event id */
		id: number;
		/** Schedule Event id to copy from */
		copyFromEventId: number;
	};
	'scheduleEvents.copyEventsAssignmentsEvent': {
		/** Source schedule event id */
		id: number;
		data: Array<number>;
	};
	'scheduleEvents.createEventFile': {
		/** Schedule Event id */
		id: number;
		/** File to upload */
		file?: FileInput;
	};
	'scheduleEvents.getSchedulingEvent': {
		/** Schedule Event id */
		id: number;
		/** Get full event details */
		get_full_event?: boolean;
	};
	'scheduleEvents.setCheckinLabels': {
		/** The event id */
		id: number;
		data?: Array<{
			position_id?: number;
			should_print_checkin_label?: boolean;
		}>;
	};
	'scheduleEvents.updateEventPositionsAssociatedTimes': {
		/** The event's id */
		event_id: number;
		data?: Array<{
			is_required?: boolean;
			event_position_id?: number;
			associated_time_id?: number;
		}>;
	};
	'scheduleEvents.updateSchedulingEvent': {
		/** Schedule Event id */
		id: number;
	};
	'scheduleFamilies.createFamilyBlockoutDate': {
		/** The family's id */
		id: number;
		start: string;
		end: string;
		reason?: string;
		/** An iCalendar RRULE string for recurring blockout dates */
		recurrence_rule?: string;
	};
	'scheduleFamilies.listFamilyAssignments': {
		/** The family's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduleFamilies.listFamilyBlockoutDates': {
		/** The family's id */
		id: number;
		/** The date to start getting blockout dates for */
		start_date?: string;
		/** The end date to getting blockout dates */
		end_date?: string;
	};
	'scheduleFamilies.listFamilyOpenEventPositions': {
		/** The individuals's id */
		id: number;
		/** start date of open positions to search for */
		after?: string;
		/** Family individual ids to not include */
		exclude_individual_id?: Array<number>;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduleFamilies.updateFamilyAssignments': {
		/** The family's id */
		id: number;
		excluded_individual_ids?: Array<number>;
		status?: 'ACCEPTED' | 'DECLINED';
	};
	'scheduleIndividuals.createIndividualBlockoutDate': {
		/** The individuals's id */
		id: number;
		reason?: string;
		start?: string;
		end?: string;
	};
	'scheduleIndividuals.createVolunteerPosition': {
		/** The individual's id */
		id: number;
		positions_ids?: Array<number>;
	};
	'scheduleIndividuals.getIndividualOpenEventPosition': {
		/** The individuals's id */
		id: number;
		/** The event position's id */
		event_position_id: number;
	};
	'scheduleIndividuals.getIndividualUnifiedServingPreferences': {
		/** The individual's id */
		id: number;
	};
	'scheduleIndividuals.listIndividualBlockoutDates': {
		/** The individuals's id */
		id: number;
		/** The date to start getting blockout dates for */
		start_date?: string;
		/** The end date to getting blockout dates */
		end_date?: string;
	};
	'scheduleIndividuals.listIndividualOpenEventPositions': {
		/** The individuals's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduleIndividuals.listIndividualPositions': {
		/** The individuals's id */
		id: number;
		/** Return 'ALL', 'ACTIVE' or 'INACTIVE' positions for an individual. */
		status?: 'ALL' | 'ACTIVE' | 'INACTIVE';
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduleIndividuals.updateIndividualUnifiedServingPreferences': {
		/** The individual's id */
		id: number;
		frequency_mode?: 'GLOBAL' | 'CATEGORY';
		global?: {
			serve_with_family?: boolean;
			interval?: 'WEEK' | 'MONTH' | null;
			number?: number | null;
			/** Required when `global` is provided */
			weekly?: {
				preference_type?: 'UNLIMITED' | 'WEEKS_PER_MONTH' | 'WEEKS_OF_MONTH';
				/** Must be `null` for UNLIMITED. WEEKS_PER_MONTH requires exactly one value from 1 to 5. WEEKS_OF_MONTH requires one or more values from 1 to 5. */
				preference?: Array<number> | null;
			};
		};
		category?: Array<{
			category_id: number;
			interval?: 'WEEK' | 'MONTH' | null;
			number?: number | null;
			selected_serving_times: Array<PushpayChmsUpdateUnifiedServingTimeInput>;
			positions: Array<{
				position_id: number;
				interval?: 'WEEK' | 'MONTH' | null;
				number?: number | null;
				selected_serving_times: Array<PushpayChmsUpdateUnifiedServingTimeInput>;
			}>;
		}>;
	};
	'schedulePositions.createVolunteer': {
		/** The position's id */
		id: number;
		individual_ids?: Array<number>;
	};
	'schedulePositions.migrateVolunteer': {
		/** The position's id */
		id: number;
		from_group_id?: number;
		from_position_ids?: Array<number>;
	};
	'schedulePositions.searchPositions': {
		/** Search term used to search position by name */
		search_term?: string;
		/** Used to filter positions by ACTIVE and INACTIVE */
		status_filter?: 'ACTIVE' | 'INACTIVE';
		/** Individual Id to filter out positions where they are already a member */
		exclude_member_id?: number;
		/** Show positions that can be added */
		show_positions_to_add?: boolean;
		/** Filter results to specific position IDs */
		position_ids?: Array<number>;
	};
	'schedulePositions.updatePosition': {
		/** The position's id */
		id: number;
		/** Position description */
		description?: string;
		/** Number of volunteers needed for this position */
		needed?: number;
		/** Array of background check type IDs required for this position */
		background_check_type_ids?: Array<number>;
	};
	'scheduleTeams.createTeamOrganizer': {
		/** Team Id */
		id: number;
		individual_id?: number;
	};
	'scheduleTeams.deleteTeamOrganizer': {
		/** Team Id */
		id: number;
		/** Individual Id */
		individual_id: number;
	};
	'scheduleTeams.listTeamOrganizers': {
		/** Team Id */
		id: number;
	};
	'scheduleTeams.searchTeams': {
		/** Search term to filter teams by name */
		search_term?: string;
		/** Filter teams by status */
		status_filter?: PushpayChmsTeamStatusFilterInput;
	};
	'schedules.createMany': {
		/** Category id */
		id: number;
		/** the count of new schedules to create */
		count?: number;
		schedule_dates?: Array<string>;
	};
	'schedules.createOrganizer': {
		/** Schedule Id */
		id: number;
		schedule_id?: number;
		individual_id?: number;
	};
	'schedules.createServingReminderTime': {
		/** The schedule id */
		id: number;
		/** An integer from 1 to 7 */
		days_before?: number;
		/** The time of day in HH:MM format */
		time_of_day?: string;
	};
	'schedules.delete': {
		/** The schedule id */
		id: number;
	};
	'schedules.deleteOrganizer': {
		/** Schedule Id */
		id: number;
	};
	'schedules.get': {
		/** The schedule id */
		id: number;
	};
	'schedules.list': {
		/** Category id */
		id: number;
		/** list of ids */
		schedule_ids?: string;
		/** sort order of schedule dates */
		sort?: 'DESC' | 'ASC';
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** Will return schedules with an end date after given date */
		after?: string;
		/** Will return schedules with an end date before given date and sort by descending */
		before?: string;
		/** Weill return schedules with an end date after the given start date and schedules with a start date before the given end date */
		between?: {
			end?: string;
			start?: string;
		};
		/** Will return event teams for each scheduling event as well as assignments and associated times. */
		getFullSchedules?: boolean;
		/** Will attach assignment metrics to the schedule entity and also each event in the schedule. */
		withMetrics?: boolean;
	};
	'schedules.listAssignmentMetrics': {
		/** Schedule Id */
		id: number;
		/** Category Id */
		categoryId?: number;
		/** Whether we should include past events */
		includePastEvents?: boolean;
		/** Event Ids to filter the metrics */
		eventIds?: Array<number>;
	};
	'schedules.listOrganizer': {
		/** Schedule Id */
		id: number;
	};
	'schedules.listServingReminderTimes': {
		/** The schedule id */
		id: number;
	};
	'schedules.messageSchedulers': {
		/** The schedule id */
		id: number;
		assignment_id?: string;
		event_position_id?: string;
		message?: string;
	};
	'schedules.openEventPositions': {
		/** The schedule id */
		id: number;
		data?: Array<{
			position_id?: number;
			is_open?: boolean;
		}>;
	};
	'schedules.openScheduleNotification': {
		/** The schedule id */
		id: number;
		/** The subject line for the notification email */
		subject?: string;
		/** The message that will be sent to volunteers in the recipient list. Required when dry_run is false. */
		message?: string;
		/** If this is set to true the emails will not be sent. Dry run is now deprecated, it's recommended to use the getNotificationMetrics endpoint instead. */
		dry_run?: boolean;
		/** Pass in an array of individual ids that represent who should not be included in the recipient list. */
		excluded_individual_ids?: Array<number>;
		/** Array of file IDs to attach to the notification */
		file_ids?: Array<number>;
		/** When true, a preview email will be sent to the scheduler only. */
		send_scheduler_copy?: boolean;
	};
	'schedules.openScheduleNotificationRecipients': {
		/** The schedule id */
		id: number;
	};
	'schedules.update': {
		/** The schedule id */
		id: number;
		/** whether or not the settings of the target schedule should be applied to all future schedules */
		apply_settings_to_all?: boolean;
		events?: Array<PushpayChmsScheduleEventRequestBodyInput>;
		associated_times?: Array<PushpayChmsScheduleEventRequestBodyInput>;
		same_people_serve_all_times?: boolean;
		serving_reminder_message?: string;
		serving_reminder_times?: Array<PushpayChmsScheduleServingReminderTimesRequestBodyInput>;
	};
	'scheduling.listIndividualAssignments': {
		/** The individual's id */
		id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'scheduling.updateIndividualAssignments': {
		/** The individual's id */
		id: number;
		status?: 'ACCEPTED' | 'DECLINED';
	};
	'search.listDepartmentDetailAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listEventAttendanceAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listGroupAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listIndividualAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsIndividualSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listIndividualGroupAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listScheduleAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listScheduleFileAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listScheduleTotalAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSchedulingAssignmentAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSchedulingCategoriesAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSchedulingIndividualAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSchedulingOrganizerAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSchedulingPositionAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSchedulingVolunteerAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.listSongAdvancedSearchResults': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		configuration?: PushpayChmsSearchConfigurationInput;
		filters?: Record<string, PushpayChmsJsonValue>;
	};
	'search.saveAdvancedSearch': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** ID for the saved search */
		id?: number;
		/** Name of the saved search */
		name?: string;
		/** ID for the insight for this saved search */
		insight_id?: 'individuals:search';
		/** Whether or not the current user is the owner of the search being saved */
		is_owner?: boolean;
		/** Whether or not the current user is the editor the saved search */
		is_editor?: boolean;
		/** Whether or not the current user can edit the saved search */
		can_edit?: boolean;
		/** Domain of where the search exists */
		domain?: 'individuals';
		/** Information related to the search conditions */
		filters?: {
			conditions?: Array<{
				conditions?: {
					id?: string;
					include_value?: {
						include_value?: Array<string>;
					};
					is_complete?: boolean;
					is_initialized?: boolean;
					is_saved?: boolean;
					operator?: string;
					type?: string;
					uid?: string;
					value?: string;
				};
			}>;
			/** The formula defines how multiple filter sets should be used in constructing the search. */
			formula?: string;
			/** Operator to use for the filter */
			operator?:
				| 'contains'
				| 'does_not_contain'
				| 'ends_with'
				| 'equal'
				| 'greater_than'
				| 'in'
				| 'not_in'
				| 'not_equal'
				| 'is_not_set'
				| 'is_set'
				| 'less_than'
				| 'greater_than_or_equal'
				| 'in_the_last'
				| 'in_the_next'
				| 'in_the_previous'
				| 'in_the_current'
				| 'in_the_upcoming'
				| 'between'
				| 'not_between'
				| 'less_than_or_equal'
				| 'not_in_the_last'
				| 'not_in_the_next'
				| 'not_in_the_previous'
				| 'not_in_the_current'
				| 'not_in_the_upcoming'
				| 'starts_with';
			/** Determines whether the filter is a single filter or a group of filters */
			type?: 'group' | 'single';
		};
		/** Information related to the columns visible on the search Page */
		columns?: {
			age?: {
				index?: number;
				visible?: boolean;
			};
			allergies?: {
				index?: number;
				visible?: boolean;
			};
			anniversary?: {
				index?: number;
				visible?: boolean;
			};
			avatar?: {
				index?: number;
				visible?: boolean;
			};
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized?: {
				index?: number;
				visible?: boolean;
			};
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized_date?: {
				index?: number;
				visible?: boolean;
			};
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized_note?: {
				index?: number;
				visible?: boolean;
			};
			barcode?: {
				index?: number;
				visible?: boolean;
			};
			birthday?: {
				index?: number;
				visible?: boolean;
			};
			campus_name?: {
				index?: number;
				visible?: boolean;
			};
			commitment_date?: {
				index?: number;
				visible?: boolean;
			};
			commitment_story?: {
				index?: number;
				visible?: boolean;
			};
			created?: {
				index?: number;
				visible?: boolean;
			};
			current_story?: {
				index?: number;
				visible?: boolean;
			};
			date_anyone_run_giving_statement?: {
				index?: number;
				visible?: boolean;
			};
			date_child_work_start?: {
				index?: number;
				visible?: boolean;
			};
			date_child_work_stop?: {
				index?: number;
				visible?: boolean;
			};
			date_family_run_giving_statement?: {
				index?: number;
				visible?: boolean;
			};
			deceased?: {
				index?: number;
				visible?: boolean;
			};
			email?: {
				index?: number;
				visible?: boolean;
			};
			emergency_contact_name?: {
				index?: number;
				visible?: boolean;
			};
			emergency_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			family_id?: {
				index?: number;
				visible?: boolean;
			};
			family_position?: {
				index?: number;
				visible?: boolean;
			};
			fax_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			floating_action_button?: {
				index?: number;
				visible?: boolean;
			};
			gender?: {
				index?: number;
				visible?: boolean;
			};
			giving_number?: {
				index?: number;
				visible?: boolean;
			};
			home_city?: {
				index?: number;
				visible?: boolean;
			};
			home_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			home_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			home_state?: {
				index?: number;
				visible?: boolean;
			};
			home_street?: {
				index?: number;
				visible?: boolean;
			};
			home_zip?: {
				index?: number;
				visible?: boolean;
			};
			how_they_heard?: {
				index?: number;
				visible?: boolean;
			};
			how_they_joined?: {
				index?: number;
				visible?: boolean;
			};
			id?: {
				index?: number;
				visible?: boolean;
			};
			last_attended_date?: {
				index?: number;
				visible?: boolean;
			};
			last_giving_date?: {
				index?: number;
				visible?: boolean;
			};
			last_login?: {
				index?: number;
				visible?: boolean;
			};
			legal_first_name?: {
				index?: number;
				visible?: boolean;
			};
			mailing_carrier_route?: {
				index?: number;
				visible?: boolean;
			};
			mailing_city?: {
				index?: number;
				visible?: boolean;
			};
			mailing_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			mailing_state?: {
				index?: number;
				visible?: boolean;
			};
			mailing_zip?: {
				index?: number;
				visible?: boolean;
			};
			marital_status?: {
				index?: number;
				visible?: boolean;
			};
			membership_date?: {
				index?: number;
				visible?: boolean;
			};
			membership_date_stop?: {
				index?: number;
				visible?: boolean;
			};
			membership_type_name?: {
				index?: number;
				visible?: boolean;
			};
			middle_name?: {
				index?: number;
				visible?: boolean;
			};
			military?: {
				index?: number;
				visible?: boolean;
			};
			mobile_carrier?: {
				index?: number;
				visible?: boolean;
			};
			mobile_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			modified?: {
				index?: number;
				visible?: boolean;
			};
			name?: {
				index?: number;
				visible?: boolean;
			};
			name_prefix?: {
				index?: number;
				visible?: boolean;
			};
			name_suffix?: {
				index?: number;
				visible?: boolean;
			};
			other_city?: {
				index?: number;
				visible?: boolean;
			};
			other_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			other_state?: {
				index?: number;
				visible?: boolean;
			};
			other_zip?: {
				index?: number;
				visible?: boolean;
			};
			preferred_number?: {
				index?: number;
				visible?: boolean;
			};
			school_grade?: {
				index?: number;
				visible?: boolean;
			};
			work_city?: {
				index?: number;
				visible?: boolean;
			};
			work_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			work_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			work_state?: {
				index?: number;
				visible?: boolean;
			};
			work_title?: {
				index?: number;
				visible?: boolean;
			};
			work_zip?: {
				index?: number;
				visible?: boolean;
			};
		};
		/** Information related to settings for the search configuration */
		settings?: {
			exclude_children?: boolean;
			filter_profile_type?: Array<'active' | 'inactive' | 'deceased'>;
			group_by?: Array<string>;
			include_campuses?: Array<number>;
			include_unlisted?: boolean;
			only_search_when_filtered?: boolean;
			order_by?: Array<{
				column?: string;
				direction?: string;
			}>;
			return_family_positions?: Array<string>;
			return_search_results?: boolean;
		};
	};
	'search.updateAdvancedSearch': {
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
		/** The search's id */
		id: number;
		/** Name of the saved search */
		name?: string;
		/** ID for the insight for this saved search */
		insight_id?: 'individuals:search';
		/** Whether or not the current user is the owner of the search being saved */
		is_owner?: boolean;
		/** Whether or not the current user is the editor the saved search */
		is_editor?: boolean;
		/** Whether or not the current user can edit the saved search */
		can_edit?: boolean;
		/** Domain of where the search exists */
		domain?: 'individuals';
		/** Information related to the search conditions */
		filters?: {
			conditions?: Array<{
				conditions?: {
					id?: string;
					include_value?: {
						include_value?: Array<string>;
					};
					is_complete?: boolean;
					is_initialized?: boolean;
					is_saved?: boolean;
					operator?: string;
					type?: string;
					uid?: string;
					value?: string;
				};
			}>;
			/** The formula defines how multiple filter sets should be used in constructing the search. */
			formula?: string;
			/** Operator to use for the filter */
			operator?:
				| 'contains'
				| 'does_not_contain'
				| 'ends_with'
				| 'equal'
				| 'greater_than'
				| 'in'
				| 'not_in'
				| 'not_equal'
				| 'is_not_set'
				| 'is_set'
				| 'less_than'
				| 'greater_than_or_equal'
				| 'in_the_last'
				| 'in_the_next'
				| 'in_the_previous'
				| 'in_the_current'
				| 'in_the_upcoming'
				| 'between'
				| 'not_between'
				| 'less_than_or_equal'
				| 'not_in_the_last'
				| 'not_in_the_next'
				| 'not_in_the_previous'
				| 'not_in_the_current'
				| 'not_in_the_upcoming'
				| 'starts_with';
			/** Determines whether the filter is a single filter or a group of filters */
			type?: 'group' | 'single';
		};
		/** Information related to the columns visible on the search Page */
		columns?: {
			age?: {
				index?: number;
				visible?: boolean;
			};
			allergies?: {
				index?: number;
				visible?: boolean;
			};
			anniversary?: {
				index?: number;
				visible?: boolean;
			};
			avatar?: {
				index?: number;
				visible?: boolean;
			};
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized?: {
				index?: number;
				visible?: boolean;
			};
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized_date?: {
				index?: number;
				visible?: boolean;
			};
			/** If you are using the Sacraments feature, then the Sacraments API would be more effective and up-to-date alternative for surfacing baptism data */
			baptized_note?: {
				index?: number;
				visible?: boolean;
			};
			barcode?: {
				index?: number;
				visible?: boolean;
			};
			birthday?: {
				index?: number;
				visible?: boolean;
			};
			campus_name?: {
				index?: number;
				visible?: boolean;
			};
			commitment_date?: {
				index?: number;
				visible?: boolean;
			};
			commitment_story?: {
				index?: number;
				visible?: boolean;
			};
			created?: {
				index?: number;
				visible?: boolean;
			};
			current_story?: {
				index?: number;
				visible?: boolean;
			};
			date_anyone_run_giving_statement?: {
				index?: number;
				visible?: boolean;
			};
			date_child_work_start?: {
				index?: number;
				visible?: boolean;
			};
			date_child_work_stop?: {
				index?: number;
				visible?: boolean;
			};
			date_family_run_giving_statement?: {
				index?: number;
				visible?: boolean;
			};
			deceased?: {
				index?: number;
				visible?: boolean;
			};
			email?: {
				index?: number;
				visible?: boolean;
			};
			emergency_contact_name?: {
				index?: number;
				visible?: boolean;
			};
			emergency_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			family_id?: {
				index?: number;
				visible?: boolean;
			};
			family_position?: {
				index?: number;
				visible?: boolean;
			};
			fax_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			floating_action_button?: {
				index?: number;
				visible?: boolean;
			};
			gender?: {
				index?: number;
				visible?: boolean;
			};
			giving_number?: {
				index?: number;
				visible?: boolean;
			};
			home_city?: {
				index?: number;
				visible?: boolean;
			};
			home_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			home_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			home_state?: {
				index?: number;
				visible?: boolean;
			};
			home_street?: {
				index?: number;
				visible?: boolean;
			};
			home_zip?: {
				index?: number;
				visible?: boolean;
			};
			how_they_heard?: {
				index?: number;
				visible?: boolean;
			};
			how_they_joined?: {
				index?: number;
				visible?: boolean;
			};
			id?: {
				index?: number;
				visible?: boolean;
			};
			last_attended_date?: {
				index?: number;
				visible?: boolean;
			};
			last_giving_date?: {
				index?: number;
				visible?: boolean;
			};
			last_login?: {
				index?: number;
				visible?: boolean;
			};
			legal_first_name?: {
				index?: number;
				visible?: boolean;
			};
			mailing_carrier_route?: {
				index?: number;
				visible?: boolean;
			};
			mailing_city?: {
				index?: number;
				visible?: boolean;
			};
			mailing_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			mailing_state?: {
				index?: number;
				visible?: boolean;
			};
			mailing_zip?: {
				index?: number;
				visible?: boolean;
			};
			marital_status?: {
				index?: number;
				visible?: boolean;
			};
			membership_date?: {
				index?: number;
				visible?: boolean;
			};
			membership_date_stop?: {
				index?: number;
				visible?: boolean;
			};
			membership_type_name?: {
				index?: number;
				visible?: boolean;
			};
			middle_name?: {
				index?: number;
				visible?: boolean;
			};
			military?: {
				index?: number;
				visible?: boolean;
			};
			mobile_carrier?: {
				index?: number;
				visible?: boolean;
			};
			mobile_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			modified?: {
				index?: number;
				visible?: boolean;
			};
			name?: {
				index?: number;
				visible?: boolean;
			};
			name_prefix?: {
				index?: number;
				visible?: boolean;
			};
			name_suffix?: {
				index?: number;
				visible?: boolean;
			};
			other_city?: {
				index?: number;
				visible?: boolean;
			};
			other_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			other_state?: {
				index?: number;
				visible?: boolean;
			};
			other_zip?: {
				index?: number;
				visible?: boolean;
			};
			preferred_number?: {
				index?: number;
				visible?: boolean;
			};
			school_grade?: {
				index?: number;
				visible?: boolean;
			};
			work_city?: {
				index?: number;
				visible?: boolean;
			};
			work_country_iso?: {
				index?: number;
				visible?: boolean;
			};
			work_phone_number?: {
				index?: number;
				visible?: boolean;
			};
			work_state?: {
				index?: number;
				visible?: boolean;
			};
			work_title?: {
				index?: number;
				visible?: boolean;
			};
			work_zip?: {
				index?: number;
				visible?: boolean;
			};
		};
		/** Information related to settings for the search configuration */
		settings?: {
			exclude_children?: boolean;
			filter_profile_type?: Array<'active' | 'inactive' | 'deceased'>;
			group_by?: Array<string>;
			include_campuses?: Array<number>;
			include_unlisted?: boolean;
			only_search_when_filtered?: boolean;
			order_by?: Array<{
				column?: string;
				direction?: string;
			}>;
			return_family_positions?: Array<string>;
			return_search_results?: boolean;
		};
	};
	'servicePlans.createScheduleServicePlanItem': {
		/** Service plan id */
		id: number;
		name?: string;
		description?: string;
		item_type?: 'ITEM' | 'SECTION_HEADER';
		duration?: number;
		links?: Array<PushpayChmsServicePlanItemLinkRequestInput>;
		fileIds?: Array<number>;
	};
	'servicePlans.deleteScheduleServicePlan': {
		/** Service plan id */
		id: number;
	};
	'servicePlans.deleteScheduleServicePlanItem': {
		/** Service plan item id */
		id: number;
	};
	'servicePlans.updateBulkServicePlanItems': {
		/** Service plan id */
		id: number;
		order?: Array<number>;
		count_before?: number;
	};
	'servicePlans.updateScheduleServicePlan': {
		/** Service plan id */
		id: number;
		name?: string;
	};
	'servicePlans.updateScheduleServicePlanItem': {
		/** Service plan item id */
		id: number;
		name?: string;
		description?: string;
		item_type?: 'ITEM' | 'SECTION_HEADER';
		duration?: number;
		links?: Array<PushpayChmsServicePlanItemLinkRequestInput>;
		fileIds?: Array<number>;
	};
	'servingReminders.deleteTime': {
		/** The serving reminder time's id */
		id: number;
	};
	'servingReminders.updateTime': {
		/** The serving reminder time's id */
		id: number;
		/** An integer from 1 to 7 */
		days_before?: number;
		/** The time of day in HH:MM format */
		time_of_day?: string;
	};
	'servingRotations.createPositionAssignment': {
		/** The serving rotation position's id */
		id: number;
		individual_ids?: Array<number>;
		update_existing_status?: boolean;
	};
	'servingRotations.listPositionCandidates': {
		/** The serving rotation position id */
		id: number;
	};
	'servingRotations.updatePosition': {
		/** The serving rotation position id */
		id: number;
		quantity?: number;
	};
	'session.get': Record<string, never>;
	'settings.listFinancialSettings': Record<string, never>;
	'settings.updateFinancialSettings': {
		system_wide_financials?: 'ADMIN';
		allow_credit_card?: boolean;
		allow_public_giving?: boolean;
	};
	'songs.getDetail': {
		/** The song description */
		song_id: number;
	};
	'songs.getVersionLinks': {
		/** The song version id */
		version_id: number;
	};
	'stepIndividuals.complete': {
		/** The step individual ID */
		step_individual_id: number;
		/** Runtime choices submitted for actions while completing this individual */
		actions?: Array<PushpayChmsStepActionRuntimeChoiceInputInput>;
		/** Completion timestamp for the step individual */
		completed_date: string;
	};
	'stepIndividuals.delete': {
		/** The step individual ID */
		step_individual_id: number;
	};
	'stepIndividuals.get': {
		/** The step individual ID */
		step_individual_id: number;
	};
	'stepIndividuals.list': {
		/** Filter by individual name */
		name?: string;
		/** Filter by assigned manager IDs */
		manager_ids?: Array<number>;
		/** Filter by the individual IDs of step guides */
		manager_individual_ids?: Array<number>;
		/** Filter by assignment state */
		assignment_filter?: 'ANY' | 'ASSIGNED' | 'UNASSIGNED';
		/** Include inactive individuals in results. Defaults to false. */
		include_inactive?: boolean;
		/** Only return overdue individuals. */
		overdue_only?: boolean;
		/** When true, combine statuses, assignment_filter=UNASSIGNED, and overdue_only with OR semantics instead of AND. Used by step detail stat card filters. Defaults to false. */
		card_filters_any?: boolean;
		/** Filter by status. Defaults to NOT_STARTED, IN_PROCESS, and WAITING when omitted. */
		statuses?: Array<'NOT_STARTED' | 'IN_PROCESS' | 'WAITING' | 'DONE'>;
		/** Field to sort by */
		sort?:
			| 'NAME'
			| 'STATUS'
			| 'DATE_ADDED'
			| 'TIME_IN_STEP'
			| 'DATE_DUE'
			| 'ASSIGNED_TO'
			| 'LAST_ACTIVITY'
			| 'STEP'
			| 'WORKFLOW'
			| 'CAMPUS';
		/** Sort direction */
		direction?: 'ASC' | 'DESC';
		/** Start of the date added range (inclusive). Required when date_added_end is provided. */
		date_added_start?: string;
		/** End of the date added range (inclusive). Required when date_added_start is provided. */
		date_added_end?: string;
		/** Filter by step IDs */
		step_ids?: Array<number>;
		/** Filter by workflow IDs */
		workflow_ids?: Array<number>;
		/** Filter by individual IDs */
		individual_ids?: Array<number>;
		/** Filter to individuals belonging to these families */
		family_ids?: Array<number>;
		/** Filter by campus IDs */
		campus_ids?: Array<number>;
		/** Filter by specific step individual IDs */
		step_individuals_ids?: Array<number>;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'stepIndividuals.update': {
		/** The step individual ID */
		step_individual_id: number;
		status?: 'NOT_STARTED' | 'IN_PROCESS' | 'WAITING' | 'DONE' | null;
		/** ID of the step manager to assign. Pass null to unassign. */
		wf_step_manager_id?: number | null;
		due_date?: string | null;
		completed_date?: string | null;
	};
	'templates.create': {
		campus_id?: number;
		description?: string;
		entity_type?: PushpayChmsTemplateEntityTypeInput;
		name?: string;
		originating_entity_id?: number;
		shared_campus_ids?: Array<number>;
		sharing_level?: PushpayChmsTemplateSharingLevelInput;
	};
	'templates.delete': {
		/** The template id */
		id: number;
	};
	'templates.get': {
		/** The template id */
		id: number;
	};
	'templates.list': {
		/** array of campus ids the template has been shared to */
		shared_with_campus_ids?: Array<number>;
		/** array of individual ids who created template */
		creator_ids?: Array<number>;
		/** array of different entity types */
		entity_types?: Array<PushpayChmsTemplateEntityTypeInput>;
		is_system_defined?: boolean;
		/** sort templates by name, last used by date, or last modified date */
		sort_by?: string;
		/** sort templates in ascending or descending in order */
		sort_direction?: string;
		/** query page number */
		page?: number;
		/** number of results per page */
		perPage?: number;
	};
	'templates.update': {
		/** The template id */
		id: number;
		name?: string;
		description?: string;
		template_sharing_level?: PushpayChmsTemplateSharingLevelInput;
		shared_campus_ids?: Array<number>;
	};
	'templates.useTemplateToCreateEntity': {
		/** The template id */
		id: number;
		title?: string;
		campus_id?: number;
	};
	'volunteers.update': {
		/** unique id for the volunteer */
		id: number;
		status?: 'ACTIVE' | 'HIDDEN' | 'INACTIVE';
	};
	'workflowSteps.get': {
		/** The step ID */
		step_id: number;
	};
	'workflowSteps.list': {
		/** Filter by campus IDs */
		campus_ids?: Array<number>;
		/** Filter by workflow IDs */
		workflow_ids?: Array<number>;
		/** Filter by step IDs */
		step_ids?: Array<number>;
		/** Filter by step status. Defaults to ACTIVE, so archived steps are only returned when requested. Ignored unless step archiving is enabled. */
		statuses?: Array<'ACTIVE' | 'ARCHIVED'>;
		/** When false, skip hydrating actions, managers, and integrations (empty arrays) and omit status counts (`status_counts` is null, not zeros) */
		include_details?: boolean;
		managed_by_me?: boolean;
		has_unassigned?: boolean;
		search_term?: string;
		sort_by?: 'CAMPUS' | 'WORKFLOW_NAME' | 'NAME' | 'UNASSIGNED';
		sort_direction?: 'ASC' | 'DESC';
		page?: number;
		per_page?: 25 | 50 | 75 | 100;
	};
	'workflowSteps.listForWorkflow': {
		/** The workflow ID */
		workflow_id: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
		/** The page number to return */
		page?: number;
	};
	'workflowSteps.listManagers': {
		/** The step ID */
		step_id: number;
	};
	'workflows.get': {
		/** The workflow ID */
		workflow_id: number;
	};
	'workflows.list': {
		/** Filter by campus IDs */
		campus_ids?: Array<number>;
		/** Filter by workflow status */
		statuses?: Array<'ACTIVE' | 'ARCHIVED' | 'PRIVATE'>;
		name?: string;
		/** Filter by the individual who created the workflow */
		creator_id?: number;
		managed_by_me?: boolean;
		sort_by?: 'NAME' | 'CAMPUS' | 'STATUS';
		sort_direction?: 'ASC' | 'DESC';
		/** The page number to return */
		page?: number;
		/** The size of a page */
		per_page?: 25 | 50 | 75 | 100;
	};
	'workflows.listManagers': {
		/** The ID of the workflow */
		workflow_id: number;
	};
};

export type PushpayChmsOperationOutputs = {
	'assignmentSwaps.get':
		| PushpayChmsAssignmentSwapSerializer
		| { ok: true; status: number; body?: unknown };
	'assignmentSwaps.update':
		| PushpayChmsAssignmentSwapSerializer
		| { ok: true; status: number; body?: unknown };
	'assignments.createSwap':
		| PushpayChmsAssignmentSwapSerializer
		| { ok: true; status: number; body?: unknown };
	'assignments.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'assignments.deleteMany': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'assignments.get':
		| PushpayChmsAssignmentSerializer
		| { ok: true; status: number; body?: unknown };
	'assignments.getAssociatedTimes':
		| PushpayChmsAssociatedTimeSerializer
		| { ok: true; status: number; body?: unknown };
	'assignments.getAvailableAssignmentSwaps':
		| PushpayChmsAvailableAssignmentSwapSerializer
		| { ok: true; status: number; body?: unknown };
	'assignments.update':
		| PushpayChmsAssignmentSerializer
		| { ok: true; status: number; body?: unknown };
	'assignments.updateAssociatedTimes':
		| Array<PushpayChmsAssignmentAssociatedTimeSerializer>
		| { ok: true; status: number; body?: unknown };
	'autoSchedule.autoScheduleAssignments':
		| {
				needed?: number | null;
				scheduled?: number | null;
				events?: Array<{
					id?: number | null;
					name?: string | null;
					start?: string | null;
					needed?: number | null;
					scheduled?: number | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'blockoutDates.deleteIndividualBlockoutDate': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'blockoutDates.deleteIndividualBlockoutDateOccurrence': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'blockoutDates.updateIndividualBlockoutDate':
		| PushpayChmsIndividualBlockoutDateSerializer
		| { ok: true; status: number; body?: unknown };
	'campuses.list':
		| Array<PushpayChmsBasicCampusSerializer>
		| { ok: true; status: number; body?: unknown };
	'campuses.updateCampus':
		| PushpayChmsBasicCampusSerializer
		| { ok: true; status: number; body?: unknown };
	'church.addIndividualFavoriteCampus':
		| PushpayChmsIndividualFavoriteCampusSerializer
		| { ok: true; status: number; body?: unknown };
	'church.deleteIndividualFavoriteCampus': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'church.get':
		| PushpayChmsBasicChurchSerializer
		| { ok: true; status: number; body?: unknown };
	'church.getPrivacyDefaults':
		| PushpayChmsPrivacyDefaultsSerializer
		| { ok: true; status: number; body?: unknown };
	'church.listAreasOfTown':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'church.listAttendanceGroupings':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'church.listCampusServiceTimes':
		| Array<PushpayChmsCampusServiceSerializer>
		| { ok: true; status: number; body?: unknown };
	'church.listCountries':
		| Array<PushpayChmsBasicCountrySerializer>
		| { ok: true; status: number; body?: unknown };
	'church.listCustomFields':
		| Array<PushpayChmsBasicCustomFieldSerializer>
		| { ok: true; status: number; body?: unknown };
	'church.listEnvelopeUserOptions':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listEthnicities':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listHomeboundMinistryOptions':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listLeadershipRoles':
		| Array<PushpayChmsBasicLeadershipRoleSerializer>
		| { ok: true; status: number; body?: unknown };
	'church.listMembershipTypes':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listMobileCarriers':
		| Array<PushpayChmsBasicMobileCarrierSerializer>
		| { ok: true; status: number; body?: unknown };
	'church.listPreferredLanguages':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listReasonsLeft':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listReligions':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listSchoolGrades':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listSchools':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listServices':
		| Array<PushpayChmsIdName>
		| { ok: true; status: number; body?: unknown };
	'church.listSocialNetworks':
		| Array<PushpayChmsBasicSocialNetworkSerializer>
		| { ok: true; status: number; body?: unknown };
	'church.updatePrivacyDefaults':
		| PushpayChmsPrivacyDefaultsSerializer
		| { ok: true; status: number; body?: unknown };
	'departments.list':
		| {
				data?: Array<PushpayChmsBasicDepartmentSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'departments.listIndividualsDepartments':
		| Array<PushpayChmsIndividualsDepartmentSerializer>
		| { ok: true; status: number; body?: unknown };
	'eventPositions.copyEventPositionAssignments':
		| PushpayChmsEventPositionSerializer
		| { ok: true; status: number; body?: unknown };
	'eventPositions.createAssignment':
		| Array<PushpayChmsAssignmentSerializer>
		| { ok: true; status: number; body?: unknown };
	'eventPositions.listCandidates':
		| {
				data?: Array<PushpayChmsVolunteerSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'eventPositions.update':
		| PushpayChmsBasicEventPositionSerializer
		| { ok: true; status: number; body?: unknown };
	'eventPositions.updateAssociatedTimes':
		| Array<PushpayChmsAssignmentAssociatedTimeSerializer>
		| { ok: true; status: number; body?: unknown };
	'eventTeams.updateAssociatedTimes':
		| Array<PushpayChmsAssignmentAssociatedTimeSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.assignEventAttendanceGrouping':
		| PushpayChmsAssignEventAttendanceGroupingResponse
		| { ok: true; status: number; body?: unknown };
	'events.create':
		| PushpayChmsFullEventSerializer
		| { ok: true; status: number; body?: unknown };
	'events.createSharedCampuses':
		| Array<PushpayChmsSharedEventSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'events.deleteOccurrence': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'events.deletePhoto': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'events.get':
		| PushpayChmsFullEventSerializer
		| { ok: true; status: number; body?: unknown };
	'events.getCalendar':
		| Array<PushpayChmsBasicEventOccurrenceSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.getOccurrence':
		| Array<PushpayChmsFullEventOccurrenceType>
		| { ok: true; status: number; body?: unknown };
	'events.getRegistration':
		| PushpayChmsBasicIndividualEventsProfileWithEventSerializer
		| { ok: true; status: number; body?: unknown };
	'events.getSummary':
		| PushpayChmsBasicEventSummarySerializer
		| { ok: true; status: number; body?: unknown };
	'events.list':
		| {
				data?: Array<PushpayChmsBasicEventOccurrenceSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listAttendees':
		| {
				data?: Array<PushpayChmsEventAttendeesIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listCalendar':
		| Array<PushpayChmsBasicEventOccurrenceSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.listCandidates':
		| {
				data?: Array<PushpayChmsEventCandidateIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listGuests':
		| {
				data?: Array<PushpayChmsBasicIndividualEventsProfileWithIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listIndividualAdminEvents':
		| {
				data?: Array<PushpayChmsBasicEventSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listIndividualCalendar':
		| Array<PushpayChmsBasicEventSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.listResources':
		| {
				data?: Array<PushpayChmsEventResourceSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listRooms':
		| {
				data?: Array<PushpayChmsEventRoomSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.listSharedCampuses':
		| Array<PushpayChmsSharedEventSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.listSharedEvent':
		| Array<PushpayChmsSharedEventSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.listSharedEvents':
		| {
				data?: Array<PushpayChmsSharedEventSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.registerIndividual':
		| Array<PushpayChmsCreateIndividualEventsSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.search':
		| {
				data?: Array<PushpayChmsFullEventSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.update':
		| PushpayChmsFullEventSerializer
		| { ok: true; status: number; body?: unknown };
	'events.updateAttendees':
		| {
				data?: Array<PushpayChmsEventAttendeesIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.updateInvitationSettings':
		| PushpayChmsFullEventSerializer
		| { ok: true; status: number; body?: unknown };
	'events.updateRegistration':
		| PushpayChmsBasicIndividualEventsProfileWithEventSerializer
		| { ok: true; status: number; body?: unknown };
	'events.updateSharedCampus':
		| Array<PushpayChmsSharedEventSerializer>
		| { ok: true; status: number; body?: unknown };
	'events.updateSummary':
		| PushpayChmsBasicEventSummarySerializer
		| { ok: true; status: number; body?: unknown };
	'families.create':
		| PushpayChmsFamilyProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'families.deletePhoto': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'families.get':
		| PushpayChmsFamilyProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'families.list':
		| {
				data?: Array<PushpayChmsBasicFamilyProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'families.listFamilyMetricsGiving':
		| Array<PushpayChmsFamilyGivingMetricSerializer>
		| { ok: true; status: number; body?: unknown };
	'families.listFamilyNotes':
		| {
				data?: Array<PushpayChmsBasicNoteWithIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'families.update':
		| PushpayChmsFamilyProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'files.deleteIndividualFile': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'files.get':
		| PushpayChmsFileSerializer
		| { ok: true; status: number; body?: unknown };
	'files.importIndividuals':
		| PushpayChmsImportSerializer
		| { ok: true; status: number; body?: unknown };
	'files.importSacraments':
		| PushpayChmsImportSerializer
		| { ok: true; status: number; body?: unknown };
	'files.listIndividualFiles':
		| Array<PushpayChmsIndividualFileSerializer>
		| { ok: true; status: number; body?: unknown };
	'files.updateIndividualFile':
		| Array<PushpayChmsIndividualFileSerializer>
		| { ok: true; status: number; body?: unknown };
	'files.upload':
		| PushpayChmsFileSerializer
		| { ok: true; status: number; body?: unknown };
	'files.uploadIndividualFile':
		| Array<PushpayChmsIndividualFileSerializer>
		| { ok: true; status: number; body?: unknown };
	'forms.addManager':
		| PushpayChmsBasicFormManagerSerializer
		| { ok: true; status: number; body?: unknown };
	'forms.createAutomation':
		| PushpayChmsFormAutomationSerializer
		| { ok: true; status: number; body?: unknown };
	'forms.createResponse':
		| (
				| PushpayChmsFormPaymentNeededSerializer
				| PushpayChmsFullFormResponseSerializer
		  )
		| { ok: true; status: number; body?: unknown };
	'forms.deleteAutomation': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'forms.deleteManager': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'forms.get':
		| PushpayChmsFullFormSerializer
		| { ok: true; status: number; body?: unknown };
	'forms.getIndividualForms':
		| {
				data?: PushpayChmsBasicFormSerializer | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'forms.getResponse':
		| PushpayChmsFullFormResponseSerializer
		| { ok: true; status: number; body?: unknown };
	'forms.list':
		| {
				data?: Array<
					PushpayChmsBasicFormSerializer & {
						actions?: {
							canRespondToForm?: PushpayChmsAction | null;
						} | null;
					}
				> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'forms.listAutomations':
		| Array<PushpayChmsFormAutomationSerializer>
		| { ok: true; status: number; body?: unknown };
	'forms.listIndividualFormResponses':
		| {
				data?: Array<PushpayChmsBasicFormResponseSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'forms.listQuestions':
		| {
				data?: Array<PushpayChmsFormQuestionSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'forms.listRespondents':
		| {
				data?: Array<PushpayChmsFormRespondentSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'forms.listResponses':
		| {
				data?: Array<PushpayChmsFullFormResponseSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'forms.updateAutomation':
		| PushpayChmsFormAutomationSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.addMembers':
		| Array<PushpayChmsBasicIndividualGroupsProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.createMessageComment':
		| PushpayChmsGroupMessageCommentSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.deleteMembers':
		| Array<PushpayChmsRemoveBasicIndividualGroupsProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.deleteMessage': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.deleteMessageComment': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.deletePhoto': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.get':
		| PushpayChmsFullGroupSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.getAttendanceNeededCount':
		| number
		| { ok: true; status: number; body?: unknown };
	'groups.getIndividualsGroup':
		| PushpayChmsBasicIndividualGroupsProfileWithGroupSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.getMessage':
		| PushpayChmsGroupMessageSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.getSettings':
		| {
				meeting?: {
					meeting_day_id?: number | null;
					meeting_day_name?: string | null;
					meeting_time_id?: number | null;
					meeting_time_name?: string | null;
					childcare_available?: boolean | null;
				} | null;
				location?: {
					area_id?: number | null;
					area_name?: string | null;
					street?: string | null;
					city?: string | null;
					state?: string | null;
					postal_code?: string | null;
					country_iso?: string | null;
					country_name?: string | null;
				} | null;
				notifications?: {
					notify_leaders_on_join_or_leave?: boolean | null;
					member_default_emails?: boolean | null;
					member_default_comments?: boolean | null;
					member_default_weekly_digest?: boolean | null;
					member_default_texts?: boolean | null;
				} | null;
				privileges?: {
					can_edit_group_settings?: boolean | null;
					can_add_or_remove_participants?: boolean | null;
					can_update_participant_contact?: boolean | null;
					can_upload_files?: boolean | null;
					can_auto_generate_logins?: boolean | null;
					can_publish_events_to_campus_calendar?: boolean | null;
					can_request_rooms_and_resources?: boolean | null;
					can_access_family_info_in_reports?: boolean | null;
				} | null;
				organization?: {
					group_type_id?: number | null;
					group_type_name?: string | null;
					department_id?: number | null;
					department_name?: string | null;
					cross_reference_search_id?: number | null;
					is_approval_group?: boolean | null;
				} | null;
				attendance_groupings?: Array<{
					id?: number | null;
					name?: string | null;
					is_selected?: boolean | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.joinGroup':
		| PushpayChmsBasicIndividualGroupsProfileWithGroupSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.leaveGroup': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.list':
		| {
				data?: Array<PushpayChmsBasicGroupSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listAdmin':
		| {
				data?: Array<PushpayChmsBasicGroupSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listAreas':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listAttendance':
		| Array<PushpayChmsAttendanceSummarySerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.listAttendanceGroupings':
		| Array<PushpayChmsGroupAttendanceGroupingsSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.listCalendar':
		| Array<PushpayChmsBasicGroupEventOccurrenceSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.listEventOwnerCandidates':
		| {
				data?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listEvents':
		| Array<PushpayChmsBasicGroupEventOccurrenceSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.listIndividualsGroups':
		| {
				data?: Array<PushpayChmsBasicIndividualGroupsProfileWithGroupSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listIndividualsGroupsHistory':
		| Array<PushpayChmsIndividualGroupsHistorySerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.listIndividualsRequestingToJoinGroup':
		| {
				data?: Array<PushpayChmsBasicIndividualGroupsProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listLeaders':
		| {
				data?: Array<PushpayChmsBasicIndividualGroupsProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listMeetDays':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listMeetTimes':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listMembers':
		| {
				data?: Array<
					PushpayChmsBasicIndividualGroupsProfileSerializer & {
						actions?: {
							can_view_individual?: PushpayChmsAction | null;
						} | null;
					}
				> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listMessageComments':
		| Array<PushpayChmsGroupMessageCommentSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.listMessages':
		| {
				data?: Array<PushpayChmsGroupMessageSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listSpecialDays':
		| {
				data?: Array<PushpayChmsGroupSpecialDaysSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listTypes':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.searchParticipantCandidates':
		| {
				data?: Array<PushpayChmsGroupParticipantCandidateSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.syncGroupAttendanceGroupings':
		| Array<PushpayChmsGroupAttendanceGroupingsSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.update':
		| PushpayChmsFullGroupSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.updateIndividualGroups':
		| PushpayChmsUpdateIndividualGroupsOutputSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.updateIndividualsGroup':
		| PushpayChmsBasicIndividualGroupsProfileWithGroupSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.updateMemberRoles': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.updateMembers':
		| Array<PushpayChmsBasicIndividualGroupsProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'groups.updateMessage':
		| PushpayChmsGroupMessageSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.updateMessageComment':
		| PushpayChmsGroupMessageCommentSerializer
		| { ok: true; status: number; body?: unknown };
	'groups.updateSettings': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'individuals.create':
		| PushpayChmsIndividualDetailsWithCustomFieldsSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.createNote':
		| PushpayChmsBasicNoteWithIndividualSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.deleteMessage': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'individuals.deleteMessageReply': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'individuals.deletePhoto': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'individuals.get':
		| PushpayChmsIndividualDetailsWithCustomFieldsSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.getDuplicateIndividualsForIndividual':
		| PushpayChmsDuplicateIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.getIgnoredIndividualsForIndividual':
		| PushpayChmsDuplicateIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.getMergedIndividualHistory':
		| {
				items?: Array<PushpayChmsMergedIndividualOutputType> | null;
				total?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.getMetricsDuplicates':
		| {
				/** The total number of profiles that have a possible duplicate */
				possible?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.getMetricsFormResponses':
		| {
				/** The total form responses for the individual */
				total?: number | null;
				/** The number of unpaid form responses for the individual */
				unpaid?: number | null;
				/** The number of recent form responses */
				recent?: number | null;
				/** The recent responses are those created within this many days of the current date */
				recent_range?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.getMetricsGroups':
		| PushpayChmsGroupMetricSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.getPrivacySettings':
		| PushpayChmsIndividualPrivacySettingsSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.list':
		| {
				data?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listAbilities':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listCategorizedTimelines':
		| {
				data?: Array<PushpayChmsIndividualTimelineSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listContextualTimelines':
		| {
				data?: Array<PushpayChmsIndividualTimelineSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listDuplicateIndividuals':
		| {
				data?: Array<PushpayChmsDuplicateIndividualProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listGifts':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listHistory':
		| {
				data?: Array<PushpayChmsIndividualHistorySerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listMergeIndividuals':
		| {
				data?: Array<PushpayChmsIndividualDetailsSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listMessageReplies':
		| {
				data?: Array<PushpayChmsIndividualMessageReplySerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listMessages':
		| {
				data?: Array<PushpayChmsIndividualMessageWithRecentRepliesSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsAttendance':
		| Array<PushpayChmsBasicIndividualMetricSerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsAttendanceRange':
		| Array<PushpayChmsBasicIndividualMetricSummarySerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsGiving':
		| Array<PushpayChmsBasicIndividualMetricSerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsGivingRange':
		| Array<PushpayChmsBasicIndividualMetricSummarySerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsGroupsHistory':
		| Array<PushpayChmsGroupsHistoryMetricSerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsServing':
		| Array<PushpayChmsBasicIndividualMetricSerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listMetricsServingRange':
		| Array<PushpayChmsBasicIndividualMetricSummarySerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listNotes':
		| {
				data?: Array<PushpayChmsBasicNoteSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listPassions':
		| {
				data?: Array<PushpayChmsIdName> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listPledges':
		| {
				data?: Array<PushpayChmsBasicPledgeSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listScheduledGifts':
		| {
				data?: Array<PushpayChmsBasicScheduledGiftSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.listSocialNetworks':
		| Array<PushpayChmsIndividualsSocialNetworkSerializer>
		| { ok: true; status: number; body?: unknown };
	'individuals.listTimeline':
		| {
				data?: Array<PushpayChmsIndividualTimelineSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'individuals.mergeIndividuals':
		| PushpayChmsIndividualDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.sendIndividualMessage':
		| PushpayChmsIndividualMessageSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.sendIndividualMessageReply':
		| PushpayChmsIndividualMessageReplySerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.update':
		| PushpayChmsIndividualDetailsWithCustomFieldsSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.updateContactInfo':
		| PushpayChmsBasicIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.updateMessage':
		| PushpayChmsIndividualMessageSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.updateMessageReply':
		| PushpayChmsIndividualMessageReplySerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.updatePrivacySettings':
		| PushpayChmsIndividualPrivacySettingsSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.updateScheduledGift':
		| PushpayChmsBasicScheduledGiftSerializer
		| { ok: true; status: number; body?: unknown };
	'individuals.updateSocialNetworks':
		| Array<PushpayChmsIndividualsSocialNetworkSerializer>
		| { ok: true; status: number; body?: unknown };
	'needs.create':
		| PushpayChmsNeedDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'needs.createItem':
		| PushpayChmsNeedItemDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'needs.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'needs.deleteItem': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'needs.deleteItemAssignee': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'needs.listGroupNeeds':
		| {
				data?: Array<PushpayChmsBasicNeedDetailsSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'needs.listIndividualNeeds':
		| {
				data?: Array<PushpayChmsBasicNeedSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'needs.listItems':
		| {
				data?: Array<PushpayChmsNeedItemDetailsSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'needs.reassignNeedCoordinator':
		| PushpayChmsBasicNeedDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'needs.sendNeedInformEmail': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'needs.update':
		| PushpayChmsBasicNeedDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'needs.updateItem':
		| PushpayChmsNeedItemDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'needs.updateItemAssignee':
		| PushpayChmsNeedItemDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'notes.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'notes.get':
		| PushpayChmsBasicNoteWithIndividualSerializer
		| { ok: true; status: number; body?: unknown };
	'notes.list':
		| {
				data?: Array<PushpayChmsBasicNoteWithIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notes.listIndividualNoteLeaders':
		| {
				data?: Array<PushpayChmsBasicIndividualProfileSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'notes.update':
		| PushpayChmsBasicNoteWithIndividualSerializer
		| { ok: true; status: number; body?: unknown };
	'sacraments.create':
		| PushpayChmsSacramentSerializer
		| { ok: true; status: number; body?: unknown };
	'sacraments.deleteIndividualSacrament': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'sacraments.get':
		| PushpayChmsSacramentSerializer
		| { ok: true; status: number; body?: unknown };
	'sacraments.updateIndividualSacrament':
		| PushpayChmsSacramentSerializer
		| { ok: true; status: number; body?: unknown };
	'savedSearches.addUpdateSavedAdvancedSearchIndividual':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.deleteSavedSearch': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'savedSearches.duplicateSavedAdvancedSearch':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.leaveSavedSearch': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'savedSearches.listSavedAdvancedSearch':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.listSavedAdvancedSearchIndividual':
		| {
				data?:
					| (PushpayChmsBasicIndividualProfileSerializer &
							PushpayChmsIndividualSavedSearchDetails)
					| null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.listSavedAdvancedSearchIndividuals':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.listSavedAdvancedSearches':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.listSavedAdvancedSearchesList':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'savedSearches.updateSavedSearchIndividualStar':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.createCategoryFile':
		| PushpayChmsFileSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.createCategoryOrganizer':
		| PushpayChmsBasicIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.createPlanOrganizer':
		| PushpayChmsBasicIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.createScheduleCategory':
		| PushpayChmsCategorySerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.createScheduleServicePlan':
		| PushpayChmsServicePlanSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.createServingRotationPlan':
		| PushpayChmsServingRotationSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.deleteEvents': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'scheduleCategories.deletePlanOrganizer': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'scheduleCategories.deleteScheduleCategory':
		| PushpayChmsCategorySerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.deleteSchedules': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'scheduleCategories.deleteServingRotationPlan':
		| PushpayChmsServingRotationSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.get':
		| PushpayChmsCategorySerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.getNotificationMetrics':
		| {
				total_recipients_count?: number | null;
				email_recipients_count?: number | null;
				text_recipients_count?: number | null;
				missing_or_unsubscribed_count?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.list':
		| PushpayChmsCategorySerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listCategoryEvents':
		| {
				data?: Array<PushpayChmsSchedulingEventSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listCategoryIndividuals':
		| {
				data?: Array<PushpayChmsSchedulingIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listCategoryOrganizers':
		| Array<PushpayChmsBasicIndividualProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listPlanOrganizers':
		| Array<PushpayChmsBasicIndividualProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listScheduleDates':
		| {
				data?: Array<PushpayChmsAvailableScheduleDateSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listScheduleServicePlan':
		| Array<PushpayChmsServicePlanSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.listServingRotations':
		| Array<PushpayChmsServingRotationSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.messageVolunteers':
		| PushpayChmsVolunteerMessageSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.sendScheduleCategoryNotifications': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'scheduleCategories.updateScheduleCategory':
		| PushpayChmsCategorySerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleCategories.updateServingRotationPlan':
		| PushpayChmsServingRotationSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.assignServingRotationToEvent':
		| PushpayChmsSchedulingEventSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.conflictsServingRotationToEvent':
		| Array<PushpayChmsVolunteerSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.copyEventAssignmentsEvent':
		| PushpayChmsSchedulingEventSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.copyEventsAssignmentsEvent':
		| Array<PushpayChmsSchedulingEventSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.createEventFile':
		| Array<PushpayChmsEventFileSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.getSchedulingEvent':
		| PushpayChmsSchedulingEventSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.setCheckinLabels':
		| Array<PushpayChmsBasicEventPositionSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.updateEventPositionsAssociatedTimes':
		| PushpayChmsSchedulingEventSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleEvents.updateSchedulingEvent':
		| PushpayChmsSchedulingEventSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleFamilies.createFamilyBlockoutDate':
		| Array<PushpayChmsIndividualBlockoutDateSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleFamilies.listFamilyAssignments':
		| {
				data?: Array<PushpayChmsAssignmentSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleFamilies.listFamilyBlockoutDates':
		| Array<PushpayChmsIndividualBlockoutDateSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleFamilies.listFamilyOpenEventPositions':
		| {
				data?: Array<PushpayChmsBasicIndividualEventPositionSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleFamilies.updateFamilyAssignments':
		| Array<PushpayChmsAssignmentSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.createIndividualBlockoutDate':
		| PushpayChmsIndividualBlockoutDateSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.createVolunteerPosition':
		| Array<PushpayChmsVolunteerSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.getIndividualOpenEventPosition':
		| PushpayChmsIndividualEventPositionSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.getIndividualUnifiedServingPreferences':
		| PushpayChmsUnifiedServingPreferencesSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.listIndividualBlockoutDates':
		| Array<PushpayChmsIndividualBlockoutDateSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.listIndividualOpenEventPositions':
		| {
				data?: Array<PushpayChmsBasicIndividualEventPositionSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.listIndividualPositions':
		| {
				data?: Array<PushpayChmsIndividualPositionSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduleIndividuals.updateIndividualUnifiedServingPreferences':
		| PushpayChmsUnifiedServingPreferencesSerializer
		| { ok: true; status: number; body?: unknown };
	'schedulePositions.createVolunteer':
		| Array<PushpayChmsVolunteerSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedulePositions.migrateVolunteer':
		| Array<PushpayChmsVolunteerMigrationSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedulePositions.searchPositions':
		| Array<PushpayChmsPositionSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedulePositions.updatePosition':
		| PushpayChmsPositionSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleTeams.createTeamOrganizer':
		| PushpayChmsBasicIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduleTeams.deleteTeamOrganizer': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'scheduleTeams.listTeamOrganizers':
		| Array<PushpayChmsBasicIndividualProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'scheduleTeams.searchTeams':
		| Array<PushpayChmsTeamSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedules.createMany':
		| PushpayChmsSchedulesSerializer
		| { ok: true; status: number; body?: unknown };
	'schedules.createOrganizer':
		| PushpayChmsBasicIndividualProfileSerializer
		| { ok: true; status: number; body?: unknown };
	'schedules.createServingReminderTime':
		| PushpayChmsServingReminderTimeSerializer
		| { ok: true; status: number; body?: unknown };
	'schedules.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'schedules.deleteOrganizer': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'schedules.get':
		| PushpayChmsScheduleSerializer
		| { ok: true; status: number; body?: unknown };
	'schedules.list':
		| {
				data?: Array<PushpayChmsScheduleSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'schedules.listAssignmentMetrics':
		| Array<PushpayChmsScheduleAssignmentMetric>
		| { ok: true; status: number; body?: unknown };
	'schedules.listOrganizer':
		| Array<PushpayChmsBasicIndividualProfileSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedules.listServingReminderTimes':
		| Array<PushpayChmsServingReminderTimeSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedules.messageSchedulers': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'schedules.openEventPositions':
		| Array<PushpayChmsBasicEventPositionSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedules.openScheduleNotification':
		| PushpayChmsVolunteerMessageSerializer
		| { ok: true; status: number; body?: unknown };
	'schedules.openScheduleNotificationRecipients':
		| Array<PushpayChmsSchedulingIndividualSerializer>
		| { ok: true; status: number; body?: unknown };
	'schedules.update':
		| PushpayChmsScheduleSerializer
		| { ok: true; status: number; body?: unknown };
	'scheduling.listIndividualAssignments':
		| {
				data?: Array<PushpayChmsAssignmentSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'scheduling.updateIndividualAssignments':
		| Array<PushpayChmsAssignmentSerializer>
		| { ok: true; status: number; body?: unknown };
	'search.listDepartmentDetailAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsDepartmentDetailsSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listEventAttendanceAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsEventAttendanceSummarySerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listGroupAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsBasicGroupSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listIndividualAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsIndividualDetailsSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listIndividualGroupAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsBasicIndividualGroupsProfileWithGroupSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listScheduleAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsScheduleAdvanceSearchSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listScheduleFileAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsSearchFileDetailSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listScheduleTotalAdvancedSearchResults':
		| {
				data?: PushpayChmsScheduleTotalsAdvanceSearchSerializer | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSchedulingAssignmentAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsAssignmentAdvanceSearchSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSchedulingCategoriesAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsCategorySerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSchedulingIndividualAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsSchedulingIndividualSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSchedulingOrganizerAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsOrganizerAdvanceSearchSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSchedulingPositionAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsPositionAdvanceSearchSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSchedulingVolunteerAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsVolunteerAdvanceSearchSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.listSongAdvancedSearchResults':
		| {
				data?: Array<PushpayChmsSongSearchSerializer> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.saveAdvancedSearch':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'search.updateAdvancedSearch':
		| {
				data?: Record<string, PushpayChmsJsonValue> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'servicePlans.createScheduleServicePlanItem':
		| PushpayChmsServicePlanSerializer
		| { ok: true; status: number; body?: unknown };
	'servicePlans.deleteScheduleServicePlan': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'servicePlans.deleteScheduleServicePlanItem': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'servicePlans.updateBulkServicePlanItems':
		| PushpayChmsServicePlanSerializer
		| { ok: true; status: number; body?: unknown };
	'servicePlans.updateScheduleServicePlan':
		| Array<PushpayChmsServicePlanSerializer>
		| { ok: true; status: number; body?: unknown };
	'servicePlans.updateScheduleServicePlanItem':
		| PushpayChmsServicePlanItemSerializer
		| { ok: true; status: number; body?: unknown };
	'servingReminders.deleteTime': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'servingReminders.updateTime':
		| PushpayChmsServingReminderTimeSerializer
		| { ok: true; status: number; body?: unknown };
	'servingRotations.createPositionAssignment':
		| Array<PushpayChmsServingRotationAssignmentSerializer>
		| { ok: true; status: number; body?: unknown };
	'servingRotations.listPositionCandidates':
		| Array<PushpayChmsVolunteerSerializer>
		| { ok: true; status: number; body?: unknown };
	'servingRotations.updatePosition':
		| PushpayChmsServingRotationPositionSerializer
		| { ok: true; status: number; body?: unknown };
	'session.get':
		| PushpayChmsMeDetailsSerializer
		| { ok: true; status: number; body?: unknown };
	'settings.listFinancialSettings':
		| Array<PushpayChmsBasicFinancialSettingsSerializer>
		| { ok: true; status: number; body?: unknown };
	'settings.updateFinancialSettings':
		| PushpayChmsBasicFinancialSettingsSerializer
		| { ok: true; status: number; body?: unknown };
	'songs.getDetail':
		| PushpayChmsSongSerializer
		| { ok: true; status: number; body?: unknown };
	'songs.getVersionLinks':
		| PushpayChmsSongVersionLinkSerializer
		| { ok: true; status: number; body?: unknown };
	'stepIndividuals.complete':
		| PushpayChmsStepIndividualOutput
		| { ok: true; status: number; body?: unknown };
	'stepIndividuals.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'stepIndividuals.get':
		| PushpayChmsStepIndividualOutput
		| { ok: true; status: number; body?: unknown };
	'stepIndividuals.list':
		| {
				data?: Array<PushpayChmsStepIndividualOutput> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'stepIndividuals.update':
		| PushpayChmsStepIndividualOutput
		| { ok: true; status: number; body?: unknown };
	'templates.create':
		| PushpayChmsTemplate
		| { ok: true; status: number; body?: unknown };
	'templates.delete': {
		/** PushpayChms accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'templates.get':
		| PushpayChmsTemplate
		| { ok: true; status: number; body?: unknown };
	'templates.list':
		| Array<PushpayChmsTemplate>
		| { ok: true; status: number; body?: unknown };
	'templates.update':
		| PushpayChmsTemplate
		| { ok: true; status: number; body?: unknown };
	'templates.useTemplateToCreateEntity':
		| {
				id?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'volunteers.update':
		| PushpayChmsVolunteerSerializer
		| { ok: true; status: number; body?: unknown };
	'workflowSteps.get':
		| PushpayChmsStepOutput
		| { ok: true; status: number; body?: unknown };
	'workflowSteps.list':
		| {
				data?:
					| (PushpayChmsPaginatedList & {
							items?: Array<PushpayChmsStepOutput> | null;
					  })
					| null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workflowSteps.listForWorkflow':
		| {
				data?: Array<PushpayChmsStepOutput> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workflowSteps.listManagers':
		| Array<PushpayChmsStepManagerOutput>
		| { ok: true; status: number; body?: unknown };
	'workflows.get':
		| PushpayChmsWorkflowOutput
		| { ok: true; status: number; body?: unknown };
	'workflows.list':
		| {
				data?: Array<PushpayChmsWorkflowOutput> | null;
				pagination?: {
					page?: number | null;
					perPage?: number | null;
					totalPages?: number | null;
					total?: number | null;
					offset?: number | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'workflows.listManagers':
		| Array<PushpayChmsWorkflowManagerOutput>
		| { ok: true; status: number; body?: unknown };
};
