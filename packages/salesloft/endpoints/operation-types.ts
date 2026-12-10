// Generated from Salesloft's OpenAPI spec (https://developers.salesloft.com/docs/api/,
// fetched 2026-12-10); salesloft-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SalesloftJsonValue =
	| null
	| boolean
	| number
	| string
	| SalesloftJsonValue[]
	| { [key: string]: SalesloftJsonValue | undefined };

export const SALESLOFT_OPERATION_IDS = [
	'accountStages.get',
	'accountStages.list',
	'accountTeamMemberRoles.list',
	'accountTiers.get',
	'accountTiers.list',
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.listTypes',
	'accounts.update',
	'accounts.upsert',
	'actions.get',
	'actions.list',
	'activities.completeAction',
	'activityHistories.list',
	'auditReports.create',
	'auditReports.get',
	'auditReports.list',
	'bulkJobs.addJobData',
	'bulkJobs.cancel',
	'bulkJobs.create',
	'bulkJobs.get',
	'bulkJobs.list',
	'bulkJobs.listJobData',
	'bulkJobs.listResults',
	'bulkJobs.update',
	'cadenceCollections.emailExport',
	'cadenceCollections.get',
	'cadenceCollections.getExport',
	'cadenceCollections.import',
	'cadenceCollections.list',
	'cadenceMemberships.bulkCreate',
	'cadenceMemberships.create',
	'cadenceMemberships.delete',
	'cadenceMemberships.get',
	'cadenceMemberships.list',
	'cadences.activate',
	'cadences.bulkArchive',
	'cadences.emailExport',
	'cadences.get',
	'cadences.getExport',
	'cadences.getStats',
	'cadences.getStepGroup',
	'cadences.import',
	'cadences.list',
	'cadences.listStepGroups',
	'calendarEvents.availability',
	'calendarEvents.create',
	'calendarEvents.list',
	'calendarEvents.listWithRecurring',
	'calendarEvents.update',
	'calendarEvents.upsert',
	'callDataRecords.create',
	'callDataRecords.get',
	'callDataRecords.getRecordingLink',
	'callDataRecords.list',
	'callDataRecords.update',
	'callDispositions.get',
	'callDispositions.list',
	'callInstructions.get',
	'callInstructions.list',
	'callSentiments.get',
	'callSentiments.list',
	'calls.create',
	'calls.get',
	'calls.getRecordingLinks',
	'calls.list',
	'conversations.createCall',
	'conversations.get',
	'conversations.getExtensive',
	'conversations.getRecording',
	'conversations.list',
	'crmAccountTeamMembers.list',
	'crmActivities.get',
	'crmActivities.list',
	'crmActivityFields.list',
	'crmTeamMembersWithRoles.list',
	'crmUsers.list',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customRoles.get',
	'customRoles.list',
	'dataControl.forgetPeople',
	'dataControl.getRequest',
	'dataControl.listRequests',
	'dataControl.redactAccount',
	'dataControl.redactAccountAndPeople',
	'dataControl.softDeletePeople',
	'emailTemplateAttachments.list',
	'emailTemplates.create',
	'emailTemplates.findMissingTags',
	'emailTemplates.get',
	'emailTemplates.list',
	'emailTemplates.update',
	'emails.get',
	'emails.list',
	'externalConfigurations.create',
	'externalConfigurations.delete',
	'externalConfigurations.list',
	'externalEmails.create',
	'externalIds.deleteOpportunity',
	'externalIds.list',
	'externalIds.upsert',
	'externalMappings.create',
	'externalMappings.delete',
	'externalMappings.list',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'imports.create',
	'imports.delete',
	'imports.get',
	'imports.list',
	'imports.update',
	'liveFeedItems.create',
	'me.get',
	'meetingSettings.list',
	'meetingSettings.update',
	'meetings.getRescheduleLink',
	'meetings.list',
	'meetings.update',
	'mimeEmailPayloads.get',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.update',
	'ongoingActions.create',
	'opportunities.get',
	'opportunities.list',
	'opportunityPeople.create',
	'opportunityPeople.delete',
	'opportunityPeople.list',
	'opportunityStages.create',
	'opportunityStages.delete',
	'opportunityStages.get',
	'opportunityStages.list',
	'opportunityStages.update',
	'pendingEmails.list',
	'pendingEmails.update',
	'people.create',
	'people.createTrackingParameter',
	'people.delete',
	'people.get',
	'people.list',
	'people.update',
	'people.upsert',
	'personStages.create',
	'personStages.delete',
	'personStages.get',
	'personStages.list',
	'personStages.update',
	'phoneNumberAssignments.get',
	'phoneNumberAssignments.list',
	'phoneNumbers.getRecordingSettings',
	'phoneNumbers.listCallerIds',
	'playRegistrations.create',
	'playRegistrations.delete',
	'playRegistrations.get',
	'playRegistrations.list',
	'playRegistrations.update',
	'savedListViews.create',
	'savedListViews.delete',
	'savedListViews.get',
	'savedListViews.list',
	'savedListViews.update',
	'signalRegistrations.create',
	'signalRegistrations.delete',
	'signalRegistrations.get',
	'signalRegistrations.list',
	'signalRegistrations.update',
	'signals.create',
	'steps.get',
	'steps.list',
	'successes.list',
	'tags.list',
	'tasks.bulkReschedule',
	'tasks.counts',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'team.get',
	'teamTemplateAttachments.list',
	'teamTemplates.create',
	'teamTemplates.get',
	'teamTemplates.list',
	'teamTemplates.update',
	'transcriptions.get',
	'transcriptions.getArtifact',
	'transcriptions.list',
	'transcriptions.listSentences',
	'users.get',
	'users.list',
	'users.update',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
] as const;

export type SalesloftOperationId = (typeof SALESLOFT_OPERATION_IDS)[number];

export type SalesloftOperationInputs = {
	'accountStages.get': {
		/** Account Stage ID */
		id: string;
	};
	'accountStages.list': {
		/** IDs of account stages to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Flag signalizing whether the Account Stage is active */
		active?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at, order. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'order';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'accountTeamMemberRoles.list': {
		/** Search term to filter Account Team Members Roles */
		search?: string;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'accountTiers.get': {
		/** Account Tier ID */
		id: string;
	};
	'accountTiers.list': {
		/** IDs of Account Tiers to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters Account Tiers by name. Multiple names can be applied */
		name?: Array<string>;
		/** Filters Account Tiers by the value of the active flag */
		active?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at, order. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'order';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'accounts.create': {
		/** Account Full Name */
		name?: string;
		/** Website domain, not a fully qualified URI */
		domain?: string;
		/** Conversational name of the Account */
		conversational_name?: string;
		/** Description */
		description?: string;
		/** Phone number without formatting */
		phone?: string;
		/** Website */
		website?: string;
		/** Full LinkedIn url */
		linkedin_url?: string;
		/** Twitter handle, with @ */
		twitter_handle?: string;
		/** Street name and number */
		street?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Postal code */
		postal_code?: string;
		/** Country */
		country?: string;
		/** Time locale */
		locale?: string;
		/** Industry */
		industry?: string;
		/** Type of the Account's company */
		company_type?: string;
		/** Date or year of founding */
		founded?: string;
		/** Estimated revenue range */
		revenue_range?: string;
		/** Estimated number of people in employment */
		size?: string;
		/** Whether this company can not be contacted. Values are either true or false. Setting this to true will remove all associated people from all active communications */
		do_not_contact?: boolean;
		/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
		custom_fields?: Record<string, string>;
		/** All tags applied to this Account */
		tags?: Array<string>;
		/** ID of the User that owns this Account */
		owner_id?: number;
		/** ID of the CompanyStage assigned to this Account */
		company_stage_id?: number;
		/** ID of the Account Tier for this Account */
		account_tier_id?: number;
		/** The CRM that the provided crm_id is for. Must be one of: salesforce */
		crm_id_type?: 'salesforce';
		/** Requires Salesforce. ID of the person in your external CRM. You must provide a crm_id_type if this is included. Validations will be applied to the crm_id depending on the crm_id_type. A "salesforce" ID must be exactly 18 characters. A "salesforce" ID must be either an Account (001) object. The… */
		crm_id?: string;
	};
	'accounts.delete': {
		/** Account ID */
		id: string;
	};
	'accounts.get': {
		/** Account ID */
		id: string;
	};
	'accounts.list': {
		/** IDs of accounts to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters accounts by crm_id. Multiple crm ids can be applied */
		crm_id?: Array<string>;
		/** Filters accounts by the tags applied to the account. Multiple tags can be applied */
		tag?: Array<string>;
		/** Filters accounts by tag_id. Multiple values can be applied. Special values of "_is_not_null" or "_is_null" can be passed to filter accounts with or without tags. A "_not_in" modifier can be used to exclude specific tags, for example: "tag_id[_not_in][]=123" */
		tag_id?:
			| Array<number | '_is_not_null' | '_is_null'>
			| {
					/** Values to exclude. */
					_not_in?: Array<number | '_is_not_null' | '_is_null'>;
			  };
		/** Domain of the accounts to fetch. Domains are unique and lowercase */
		domain?: string;
		/** Filters accounts by website. Multiple websites can be applied. An additional value of "_is_null" can be passed to filter accounts that do not have a website. */
		website?: Array<string>;
		/** Filters accounts by archived_at status. Returns only accounts where archived_at is not null if this field is true. Returns only accounts where archived_at is null if this field is false. Do not pass this parameter to return both archived and unarchived accounts. This filter is not applied if any… */
		archived?: boolean;
		/** Names of accounts to fetch. Name matches are exact and case insensitive. Multiple names can be fetched. Partial match is supported and applied when the "_starts_with" value is passed: v2/accounts?name[_starts_with]=value */
		name?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters accounts by account type using exact or partial matching. */
		account_type?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters accounts by account_stage_id. Multiple account_stage_ids can be applied. An additional value of "_is_null" can be passed to filter accounts that do not have account_stage_id */
		account_stage_id?: Array<number | '_is_null'>;
		/** Filters accounts by account_tier_id. Multiple account tier ids can be applied */
		account_tier_id?: Array<number>;
		/** Filters accounts by owner_id. Multiple owner_ids can be applied. An additional value of "_is_null" can be passed to filter accounts that are unowned */
		owner_id?: Array<string>;
		/** Filters accounts by whether the owner is active or not. */
		owner_is_active?: boolean;
		/** Filters by accounts matching all given custom fields. The custom field names are case-sensitive, but the provided values are case-insensitive. Example: v2/accounts?custom_fields[custom_field_name]=custom_field_value */
		custom_fields?: Record<string, string>;
		/** Filters accounts by industry by exact match. Supports partial matching */
		industry?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters accounts by country by exact match. Supports partial matching */
		country?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters accounts by state by exact match. Supports partial matching */
		state?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters accounts by city by exact match. Supports partial matching */
		city?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters accounts by owner_crm_id. Multiple owner_crm_ids can be applied. An additional value of "_is_null" can be passed to filter accounts that are unowned. A "_not_in" modifier can be used to exclude specific owner_crm_ids. Example: v2/accounts?owner_crm_id[_not_in]=id */
		owner_crm_id?:
			| Array<string>
			| {
					/** Values to exclude. */
					_not_in?: Array<string>;
			  };
		/** Filters accounts by different levels of account engagement. Multiple levels of account engagement can be applied */
		prospector_engagement_level?: Array<string>;
		/** Filters accounts by opportunity status. This filter is not applied if any value other than "true" or "false" is passed. When this field is true, it returns only accounts that have at least one open opportunity. When this field is false, it returns only accounts that do not have any open… */
		has_open_opportunity?: boolean;
		/** Filters accounts by locale. Multiple locales are allowed */
		locales?: Array<string>;
		/** Filters by accounts matching all given user relationship fields, _is_null or _unmapped can be passed to filter accounts with null or unmapped user relationship values. Example: v2/accounts?user_relationships[name]=value */
		user_relationships?: Record<string, string>;
		/** Filter accounts by user on Account teams or User Relationship */
		your_related_accounts_active?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at, last_contacted_at, account_stage, account_stage_name, account_tier, account_tier_name, name, counts_people, prospector_engagement_score. Defaults to updated_at */
		sort_by?:
			| 'created_at'
			| 'updated_at'
			| 'last_contacted_at'
			| 'account_stage'
			| 'account_stage_name'
			| 'account_tier'
			| 'account_tier_name'
			| 'name'
			| 'counts_people'
			| 'prospector_engagement_score';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on last_contacted: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `last_contacted[gt]=...`). */
		last_contacted?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'accounts.listTypes': Record<string, never>;
	'accounts.update': {
		/** Account ID */
		id: string;
		/** Account Full Name */
		name?: string;
		/** Website domain, not a fully qualified URI */
		domain?: string;
		/** Conversational name of the Account */
		conversational_name?: string;
		/** Description */
		description?: string;
		/** Phone number without formatting */
		phone?: string;
		/** Website */
		website?: string;
		/** Full LinkedIn url */
		linkedin_url?: string;
		/** Twitter handle, with @ */
		twitter_handle?: string;
		/** Street name and number */
		street?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Postal code */
		postal_code?: string;
		/** Country */
		country?: string;
		/** Time locale */
		locale?: string;
		/** Industry */
		industry?: string;
		/** Type of the Account's company */
		company_type?: string;
		/** Date or year of founding */
		founded?: string;
		/** Estimated revenue range */
		revenue_range?: string;
		/** Estimated number of people in employment */
		size?: string;
		/** Whether this company can not be contacted. Values are either true or false. Setting this to true will remove all associated people from all active communications */
		do_not_contact?: boolean;
		/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
		custom_fields?: Record<string, string>;
		/** All tags applied to this Account */
		tags?: Array<string>;
		/** ID of the User that owns this Account */
		owner_id?: number;
		/** ID of the CompanyStage assigned to this Account */
		company_stage_id?: number;
		/** ID of the Account Tier for this Account */
		account_tier_id?: number;
		/** The CRM that the provided crm_id is for. Must be one of: salesforce */
		crm_id_type?: 'salesforce';
		/** Requires Salesforce. ID of the person in your external CRM. You must provide a crm_id_type if this is included. Validations will be applied to the crm_id depending on the crm_id_type. A "salesforce" ID must be exactly 18 characters. A "salesforce" ID must be either an Account (001) object. The… */
		crm_id?: string;
		/** Whether this Account should be archived or not. Setting this to true sets archived_at to the current time if it's not already set. Setting this to false will set archived_at to null */
		archived?: boolean | null;
	};
	'accounts.upsert': {
		/** Name of the parameter to upsert on. The field must be provided in the input parameters, or the request will fail. The request will also fail if there are multiple records matched by the upsert field. If upsert_key is not provided, this endpoint will not update an existing record. Valid options… */
		upsert_key?: 'id' | 'crm_id' | 'domain';
		/** ID of the account to update. Used if the upsert_key=id. When id and another upsert_key are provided, the request will fail if the upsert record id and id parameter don't match. */
		id?: number;
		/** Account Full Name */
		name?: string;
		/** Website domain, not a fully qualified URI */
		domain?: string;
		/** Conversational name of the Account */
		conversational_name?: string;
		/** Description */
		description?: string;
		/** Phone number without formatting */
		phone?: string;
		/** Website */
		website?: string;
		/** Full LinkedIn url */
		linkedin_url?: string;
		/** Twitter handle, with @ */
		twitter_handle?: string;
		/** Street name and number */
		street?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Postal code */
		postal_code?: string;
		/** Country */
		country?: string;
		/** Time locale */
		locale?: string;
		/** Industry */
		industry?: string;
		/** Type of the Account's company */
		company_type?: string;
		/** Date or year of founding */
		founded?: string;
		/** Estimated revenue range */
		revenue_range?: string;
		/** Estimated number of people in employment */
		size?: string;
		/** Whether this company can not be contacted. Values are either true or false. Setting this to true will remove all associated people from all active communications */
		do_not_contact?: boolean;
		/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
		custom_fields?: Record<string, string>;
		/** All tags applied to this Account */
		tags?: Array<string>;
		/** ID of the User that owns this Account */
		owner_id?: number;
		/** ID of the CompanyStage assigned to this Account */
		company_stage_id?: number;
		/** ID of the Account Tier for this Account */
		account_tier_id?: number;
		/** The CRM that the provided crm_id is for. Must be one of: salesforce */
		crm_id_type?: 'salesforce';
		/** Requires Salesforce. ID of the person in your external CRM. You must provide a crm_id_type if this is included. Validations will be applied to the crm_id depending on the crm_id_type. A "salesforce" ID must be exactly 18 characters. A "salesforce" ID must be either an Account (001) object. The… */
		crm_id?: string;
	};
	'actions.get': {
		/** Action ID */
		id: string;
	};
	'actions.list': {
		/** IDs of actions to fetch. */
		ids?: Array<number>;
		/** Fetch actions by step ID */
		step_id?: number;
		/** Filter actions by type */
		type?: string;
		/** Filters actions by the user's guid. Multiple user guids can be applied. The user must be a team admin to filter other users' actions */
		user_guid?: Array<string>;
		/** Filters actions by person_id. Multiple person ids can be applied */
		person_id?: Array<number>;
		/** Filters actions by cadence_id. Multiple cadence ids can be applied */
		cadence_id?: Array<number>;
		/** Filters actions by multitouch_group_id. Multiple multitouch group ids can be applied */
		multitouch_group_id?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on due_on: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `due_on[gt]=...`). */
		due_on?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'activities.completeAction': {
		/** Action that is being completed. This will validate that the action is still valid before completed it. The same action can never be successfully passed twice to this endpoint. The action must have a type of 'integration'. */
		action_id?: number;
		/** Task that is being completed. This will validate that the task is still valid before completed it. The same action can never be successfully passed twice to this endpoint. The task must have a type of 'integration'. */
		task_id?: number;
	};
	'activityHistories.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: occurred_at, updated_at. Defaults to occurred_at */
		sort_by?: 'occurred_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Filter by the type of activity. Must be one of: added_to_cadence, account_added_to_cadence, call, completed_action, dnc_event, email_reply, external_meeting, missed_call, live_chat, meeting, meeting_held, meeting_logged, message_conversation, note, opportunity_amount_change,… */
		type?:
			| 'added_to_cadence'
			| 'account_added_to_cadence'
			| 'call'
			| 'completed_action'
			| 'dnc_event'
			| 'email_reply'
			| 'external_meeting'
			| 'missed_call'
			| 'live_chat'
			| 'meeting'
			| 'meeting_held'
			| 'meeting_logged'
			| 'message_conversation'
			| 'note'
			| 'opportunity_amount_change'
			| 'opportunity_close_date_change'
			| 'opportunity_stage_change'
			| 'received_email'
			| 'requested_email'
			| 'residency_change'
			| 'sent_email'
			| 'site_visit'
			| 'share_internal_note'
			| 'signal'
			| 'success'
			| 'task'
			| 'voicemail'
			| 'review'
			| Array<
					| 'added_to_cadence'
					| 'account_added_to_cadence'
					| 'call'
					| 'completed_action'
					| 'dnc_event'
					| 'email_reply'
					| 'external_meeting'
					| 'missed_call'
					| 'live_chat'
					| 'meeting'
					| 'meeting_held'
					| 'meeting_logged'
					| 'message_conversation'
					| 'note'
					| 'opportunity_amount_change'
					| 'opportunity_close_date_change'
					| 'opportunity_stage_change'
					| 'received_email'
					| 'requested_email'
					| 'residency_change'
					| 'sent_email'
					| 'site_visit'
					| 'share_internal_note'
					| 'signal'
					| 'success'
					| 'task'
					| 'voicemail'
					| 'review'
			  >
			| {
					person?: Array<
						| 'added_to_cadence'
						| 'account_added_to_cadence'
						| 'call'
						| 'completed_action'
						| 'dnc_event'
						| 'email_reply'
						| 'external_meeting'
						| 'missed_call'
						| 'live_chat'
						| 'meeting'
						| 'meeting_held'
						| 'meeting_logged'
						| 'message_conversation'
						| 'note'
						| 'opportunity_amount_change'
						| 'opportunity_close_date_change'
						| 'opportunity_stage_change'
						| 'received_email'
						| 'requested_email'
						| 'residency_change'
						| 'sent_email'
						| 'site_visit'
						| 'share_internal_note'
						| 'signal'
						| 'success'
						| 'task'
						| 'voicemail'
						| 'review'
					>;
					account?: Array<
						| 'added_to_cadence'
						| 'account_added_to_cadence'
						| 'call'
						| 'completed_action'
						| 'dnc_event'
						| 'email_reply'
						| 'external_meeting'
						| 'missed_call'
						| 'live_chat'
						| 'meeting'
						| 'meeting_held'
						| 'meeting_logged'
						| 'message_conversation'
						| 'note'
						| 'opportunity_amount_change'
						| 'opportunity_close_date_change'
						| 'opportunity_stage_change'
						| 'received_email'
						| 'requested_email'
						| 'residency_change'
						| 'sent_email'
						| 'site_visit'
						| 'share_internal_note'
						| 'signal'
						| 'success'
						| 'task'
						| 'voicemail'
						| 'review'
					>;
					crm_opportunity?: Array<
						| 'added_to_cadence'
						| 'account_added_to_cadence'
						| 'call'
						| 'completed_action'
						| 'dnc_event'
						| 'email_reply'
						| 'external_meeting'
						| 'missed_call'
						| 'live_chat'
						| 'meeting'
						| 'meeting_held'
						| 'meeting_logged'
						| 'message_conversation'
						| 'note'
						| 'opportunity_amount_change'
						| 'opportunity_close_date_change'
						| 'opportunity_stage_change'
						| 'received_email'
						| 'requested_email'
						| 'residency_change'
						| 'sent_email'
						| 'site_visit'
						| 'share_internal_note'
						| 'signal'
						| 'success'
						| 'task'
						| 'voicemail'
						| 'review'
					>;
			  };
		/** Filter by the pinned status of activity. Must be 'true' or 'false' */
		pinned?: boolean;
		/** Filter by the resource type. A resource is a Salesloft object that the activity is attributed to. A valid resource types must be one of person, account, crm_opportunity. Can be provided as an array */
		resource_type?:
			| 'person'
			| 'account'
			| 'crm_opportunity'
			| Array<'person' | 'account' | 'crm_opportunity'>;
		/** Filter by the resource id. "resource_type" filter is required to use this filter. */
		resource_id?: Array<SalesloftJsonValue>;
		/** Filter by the activity id. */
		ids?: Array<SalesloftJsonValue>;
		/** Filter activities by a user's guid. */
		user_guid?: string;
		/** Range filter on occurred_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `occurred_at[gt]=...`). */
		occurred_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'auditReports.create': {
		/** Type of Record */
		record_type?: string;
		/** Ids of the records for the audit report */
		record_ids?: number;
		/** Name of the audit report */
		name?: string;
		/** Whether or not an email notification should be sent out */
		email_notification?: boolean;
		/** The data source of the records. E.G. 'datalakehouse' */
		data_source?: string;
		/** The actions to be audited */
		actions?: string;
	};
	'auditReports.get': {
		/** The id of the audit report to show */
		id: number;
	};
	'auditReports.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: inserted_at. Defaults to inserted_at */
		sort_by?: 'inserted_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
	};
	'bulkJobs.addJobData': {
		/** The id for the bulk job to which the job data relates */
		bulk_jobs_id: number;
		/** Array of objects containing parameters to be used to execute an instance of each. Array must be 5,000 records or less. */
		data: Array<Record<string, SalesloftJsonValue>>;
	};
	'bulkJobs.cancel': {
		/** The id for the bulk job to cancel */
		id: number;
	};
	'bulkJobs.create': {
		/** The bulk type: `person/upsert` (POST /person_upserts), `account/upsert` (POST /account_upserts) or `calendar/events/upsert` (POST /calendar/events/upsert). */
		type: 'account/upsert' | 'calendar/events/upsert' | 'person/upsert';
		/** Name for your bulk job */
		name?: string;
	};
	'bulkJobs.get': {
		/** The id for the Bulk Job */
		id: number;
	};
	'bulkJobs.list': {
		/** The state of the bulk job. Accepts multiple states. Each state must be one of: open, executing, done */
		state?: Array<'open' | 'executing' | 'done'>;
		/** Filter by id using comparison operators. Only supports greater than (gt) comparison (i.e. id[gt]=123) */
		id?: {
			/** Only records with a greater id. */
			gt: number;
		};
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
	};
	'bulkJobs.listJobData': {
		/** The id for the bulk job to which the job data relates */
		bulk_jobs_id: number;
		/** Filter by result status. Accepts multiple statuses. Each status must be one of pending, success, error, retrying, cancelled */
		status?: Array<'pending' | 'success' | 'error' | 'retrying' | 'cancelled'>;
		/** Filter by id using comparison operators. Only supports greater than (gt) comparison (i.e. id[gt]=123) */
		id?: {
			/** Only records with a greater id. */
			gt: number;
		};
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
	};
	'bulkJobs.listResults': {
		/** The id for the Bulk Job */
		bulk_jobs_id: number;
		/** Filter by result status. Accepts multiple statuses. Each status must be one of pending, success, error, retrying, cancelled */
		status?: Array<'pending' | 'success' | 'error' | 'retrying' | 'cancelled'>;
		/** Filter by id using comparison operators. Only supports greater than (gt) comparison (i.e. id[gt]=123) */
		id?: {
			/** Only records with a greater id. */
			gt: number;
		};
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
	};
	'bulkJobs.update': {
		/** The id for the bulk job to which the job data relates */
		id: number;
		/** Whether the job is ready to be executed. Must be true or false. */
		ready_to_execute?: boolean;
		/** Name for your bulk job */
		name?: string;
	};
	'cadenceCollections.emailExport': {
		/** Filter cadence collections by team collection flag. */
		team_collection?: boolean;
		/** Filter to export only the specified collections and their associated cadences. */
		collection_ids?: Array<number>;
	};
	'cadenceCollections.get': {
		/** ID of the cadence collection */
		id: number;
	};
	'cadenceCollections.getExport': {
		/** Cadence Collection ID */
		id: string;
	};
	'cadenceCollections.import': {
		/** Settings for a cadence collection */
		settings?: Record<string, SalesloftJsonValue>;
		/** The sharing settings for a cadence collection */
		sharing_settings?: Record<string, SalesloftJsonValue>;
		/** IDs of cadences to attach to the new collection */
		cadence_ids?: Array<number>;
	};
	'cadenceCollections.list': {
		/** Filter by collection type: 'team' or 'personal' */
		collection_type?: string;
		/** Filters cadence collections by name */
		search?: string;
		/** Key to sort on, must be one of: name. When omitted, results are ordered by starred collections first, then most recently created. */
		sort_by?: 'name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to ASC. Only applies when sort_by is provided; otherwise it is ignored. */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'cadenceMemberships.bulkCreate': {
		/** Which people to add: the filters `people.list` takes (`ids`, `email_addresses`, `account_id`, `tag_id`, `updated_at`, ...), at least one. Salesloft ignores a filter name it does not know, which would match every person, so any other key is refused. */
		people_filter: {
			/** IDs of people to fetch. If a record can't be found, that record won't be returned and your request will be successful */
			ids?: Array<number>;
			/** Filters people by email address. Multiple emails can be applied. An additional value of "_is_null" can be passed to filter people that do not have an email address. */
			email_addresses?: Array<string>;
			/** Filters people by first name. Multiple first names can be applied */
			first_name?: Array<string>;
			/** Filters people by last name. Multiple last names can be applied */
			last_name?: Array<string>;
			/** Filters people by company. Multiple last company names can be applied */
			company?: Array<string>;
			/** Filters people by last contacted type. Multiple last contact types can be applied */
			last_contacted_type?: Array<string>;
			/** Filters people by the owner's guid. Multiple owner guids can be applied */
			owned_by_guid?: Array<string>;
			/** Includes people that have a given person_stage. Multiple person stage ids can be applied. An additional value of "_is_null" can be passed to filter people that do not have a stage set. */
			person_stage_id?: Array<number | '_is_null'>;
			/** Filters people by crm_id. Multiple crm ids can be applied */
			crm_id?: Array<string>;
			/** Filters people by owner_crm_id. Multiple owner_crm_ids can be applied. An additional value of "_is_null" can be passed to filter people that are unowned. A "_not_in" modifier can be used to exclude specific owner_crm_ids. Example: v2/people?owner_crm_id[_not_in]=id */
			owner_crm_id?:
				| Array<string>
				| {
						/** Values to exclude. */
						_not_in?: Array<string>;
				  };
			/** Includes people that have a given do_not_contact property */
			do_not_contact?: boolean;
			/** Includes people that can be emailed given do_not_contact and contact_restrictions property */
			can_email?: boolean;
			/** Includes people that can be called given do_not_contact and contact_restrictions property */
			can_call?: boolean;
			/** Includes people that can be sent a text message given do_not_contact and contact_restrictions property */
			can_text?: boolean;
			/** Filters people by the account they are linked to. Multiple account ids can be applied */
			account_id?: Array<number>;
			/** Filters by people matching all given custom fields. The custom field names are case-sensitive, but the provided values are case-insensitive. Example: v2/people?custom_fields[custom_field_name]=custom_field_value */
			custom_fields?: Record<string, string>;
			/** Filters people that were imported by the given import ids. Multiple import ids can be applied. An additional value of "_is_null" can be passed to filter people that were not imported. */
			import_id?: Array<number | '_is_null'>;
			/** Filters people by job seniorty. Multiple job seniorities can be applied. An additional value of "_is_null" can be passed to filter people do not have a job_seniority. */
			job_seniority?: Array<string>;
			/** Filters people by tag_id. Multiple values can be applied. Special values of "_is_not_null" or "_is_null" can be passed to filter people with or without tags. A "_not_in" modifier can be used to exclude specific tags, for example: "tag_id[_not_in][]=123" */
			tag_id?:
				| Array<number | '_is_not_null' | '_is_null'>
				| {
						/** Values to exclude. */
						_not_in?: Array<number | '_is_not_null' | '_is_null'>;
				  };
			/** Filters people by whether the owner is active or not. */
			owner_is_active?: boolean;
			/** Filters people by the cadence that they are currently on. Multiple cadence_ids can be applied. An additional value of "_is_null" can be passed to filter people that are not on a cadence. */
			cadence_id?: Array<number | '_is_null'>;
			/** Filters people by whether or not they have active cadence. */
			active_cadences?: boolean;
			/** Filters people who have been starred by the user guids given. */
			starred_by_guid?: Array<string>;
			/** Filters people by whether or not they have replied to an email or not. */
			replied?: boolean;
			/** Filters people by whether an email that was sent to them bounced or not. */
			bounced?: boolean;
			/** Filters people by whether or not they have been marked as a success or not. */
			success?: boolean;
			/** Filters people by whether or not they are marked as an European Union Resident or not. */
			eu_resident?: boolean;
			/** Filters people by their title by exact match. Supports partial matching */
			title?:
				| Array<string>
				| {
						/** Case-insensitive prefix, at least 3 characters. */
						_starts_with?: string;
				  };
			/** Filters people by their country by exact match. Supports partial matching */
			country?:
				| Array<string>
				| {
						/** Case-insensitive prefix, at least 3 characters. */
						_starts_with?: string;
				  };
			/** Filters people by their state by exact match. Supports partial matching */
			state?:
				| Array<string>
				| {
						/** Case-insensitive prefix, at least 3 characters. */
						_starts_with?: string;
				  };
			/** Filters people by their city by exact match. Supports partial matching */
			city?:
				| Array<string>
				| {
						/** Case-insensitive prefix, at least 3 characters. */
						_starts_with?: string;
				  };
			/** Filters people by whether or not that person is on a cadence or if they have been contacted in any way. */
			new?: boolean;
			/** Filter people by whether or not they have a phone number or not */
			phone_number?: boolean;
			/** Filters people by locales. Multiple locales can be applied. An additional value of "Null" can be passed to filter people that do not have a locale. */
			locales?: Array<string>;
			/** Filters people by owner_id. Multiple owner_ids can be applied. */
			owner_id?: Array<number>;
			/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
			updated_at?: {
				/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				gt?: string;
				/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				gte?: string;
				/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				lt?: string;
				/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				lte?: string;
			};
			/** Range filter on last_contacted: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `last_contacted[gt]=...`). */
			last_contacted?: {
				/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				gt?: string;
				/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				gte?: string;
				/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				lt?: string;
				/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				lte?: string;
			};
			/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
			created_at?: {
				/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				gt?: string;
				/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				gte?: string;
				/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				lt?: string;
				/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
				lte?: string;
			};
		};
		/** ID of the cadence to create a cadence membership for */
		cadence_id: number;
		/** ID of the step on which the people should start the cadence. Start on first step is the default behavior without this parameter. */
		step_id?: number;
		/** ID of the user to create a cadence membership for. The associated cadence must be owned by the user, or it must be a team cadence. If null is passed, it defaults to the current owner of the person record. */
		user_id?: number | null;
		/** ID of the task that causes the requested action. The task will be completed automatically upon success. */
		task_id?: number;
	};
	'cadenceMemberships.create': {
		/** ID of the person to create a cadence membership for */
		person_id: number;
		/** ID of the cadence to create a cadence membership for */
		cadence_id: number;
		/** ID of the user to create a cadence membership for. The associated cadence must be owned by the user, or it must be a team cadence */
		user_id?: number;
		/** ID of the step on which the person should start the cadence. Start on first step is the default behavior without this parameter. */
		step_id?: number;
		/** ID of the task that causes the requested action. The task will be completed automatically upon success */
		task_id?: number;
	};
	'cadenceMemberships.delete': {
		/** CadenceMembership ID */
		id: string;
	};
	'cadenceMemberships.get': {
		/** CadenceMembership ID */
		id: string;
	};
	'cadenceMemberships.list': {
		/** IDs of cadence memberships to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** ID of the person to find cadence memberships for */
		person_id?: number;
		/** ID of the cadence to find cadence memberships for */
		cadence_id?: number;
		/** If true, return only cadence memberships for people currently on cadences. If false, return cadence memberships for people who have been removed from or have completed a cadence. */
		currently_on_cadence?: boolean;
		/** Key to sort on, must be one of: added_at, updated_at. Defaults to updated_at */
		sort_by?: 'added_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'cadences.activate': {
		/** Cadence ID */
		cadence_id: number;
	};
	'cadences.bulkArchive': {
		/** IDs of the cadences to archive. Up to 100 IDs are accepted. */
		cadence_ids: Array<number>;
		/** Remove all people from the cadences when they are archived. Defaults to false. */
		remove_all_people?: boolean;
		/** Ignore cadences owned by inactive users when set to true. Any other value is treated as false. Defaults to false. */
		all?: boolean;
	};
	'cadences.emailExport': {
		/** Only include operational cadences in the export. */
		operational_only?: boolean;
		/** Filter cadences by owner. Options are 'all', 'all_including_inactive', 'inactive', 'specific'. */
		selected_owner_option?:
			| 'all'
			| 'all_including_inactive'
			| 'inactive'
			| 'specific';
		/** Filter cadences by tags. */
		filter_tags?: Array<string>;
		/** Filter cadences by tag ids. */
		filter_tag_ids?: Array<number>;
		/** Filter cadences by current state. */
		current_state?: Array<string>;
		/** Filter cadences by campaign linking status: `linked` or `not_linked`. */
		campaign_linking_status?: 'linked' | 'not_linked';
		/** Filter cadences with active people. */
		filter_by_active_people?: string;
		/** Filter cadences by team cadences. */
		team_cadence?: boolean;
		/** Filter cadences by account id when selected_owner_option is set to 'specific' */
		account_id?: number;
		/** Filter cadences by group ids. */
		filter_group_ids?: Array<number>;
	};
	'cadences.get': {
		/** Cadence ID */
		id: string;
	};
	'cadences.getExport': {
		/** Cadence ID */
		id: string;
	};
	'cadences.getStats': {
		/** Cadence ID */
		id: string;
	};
	'cadences.getStepGroup': {
		/** Cadence ID */
		cadence_id: string;
		/** Step Group ID */
		id: string;
	};
	'cadences.import': {
		/** Settings for a cadence */
		settings?: Record<string, SalesloftJsonValue>;
		/** The shared settings for a cadence */
		sharing_settings?: Record<string, SalesloftJsonValue>;
		/** Import data for cadence */
		cadence_content?: Record<string, SalesloftJsonValue>;
		/** ID of the cadence collection to place the imported cadence into */
		collection_id?: number;
	};
	'cadences.list': {
		/** IDs of cadences to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters cadences by whether they are a team cadence or not */
		team_cadence?: boolean;
		/** Filters cadences by whether they are shared */
		shared?: boolean;
		/** Filters cadences by the owner's guid. Multiple owner guids can be applied */
		owned_by_guid?: Array<string>;
		/** Filters cadences by whether they are able to have people added to them */
		people_addable?: boolean;
		/** Filters cadences by name */
		name?: Array<string>;
		/** Filters by group ids. Also supports group ids passed in as a JSON array string */
		group_ids?: string;
		/** Filters by tags. */
		tag_ids?: Array<number>;
		/** Filters by whether the Cadences have been archived. Excluding this field will result in both archived and unarchived Cadences to return. */
		archived?: boolean;
		/** Filters by whether the Cadences are operational. Excluding this field will result in both operational and standard Cadences to return. */
		override_contact_restrictions?: boolean;
		/** Filters by whether the Cadence has at least one pending cadence action assigned to any of the provided accounts */
		pending_actions_assigned_to?: Array<string>;
		/** Key to sort on, must be one of: created_at, updated_at, name. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'cadences.listStepGroups': {
		/** Cadence ID */
		cadence_id: string;
		/** IDs of step groups to fetch */
		ids?: Array<number>;
		/** Filter by the day the step group is scheduled on */
		day?: number;
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'calendarEvents.availability': {
		/** Availability start date */
		start_date: string;
		/** Availability end date */
		end_date: string;
		/** Duration of desired open time in minutes */
		duration: number;
		/** Browser timezone */
		client_tz?: string;
		/** Include available slots */
		with_slots?: boolean;
	};
	'calendarEvents.create': {
		/** Calendar id */
		calendar_id?: string;
		/** Calendar type. Supported values: gmail, azure, nylas, cerebro, external, internal. Use 'internal' for events that should not sync to external calendars. */
		calendar_type?:
			| 'gmail'
			| 'azure'
			| 'nylas'
			| 'cerebro'
			| 'external'
			| 'internal';
		/** Title of the meeting */
		title?: string;
		/** Description of the meeting */
		description?: string;
		/** Start time of the meeting */
		start_time?: string;
		/** End time of the meeting */
		end_time?: string;
		/** Location of the meeting */
		location?: string;
		/** User GUID on behalf of whom meeting is created */
		on_behalf_of?: string;
		/** Recipient name of the meeting */
		recipient_name?: string;
		/** Recipient email of the meeting */
		recipient_email?: string;
		/** Recipient company of the meeting */
		recipient_company?: string;
		/** Recipient phone of the meeting */
		recipient_phone?: string;
		/** Emails of attendees to invite */
		guests?: Array<string>;
		/** Emails of attendees that do not yet exist as Salesloft people; merged into guests when the event is on-demand and the ENABLE_LOG_MEETING_CREATE_PERSON flag is enabled. Must contain valid emails and at most 15 entries. */
		partial_persons?: Array<string>;
		/** Mark the event as busy on the calendar */
		mark_busy?: boolean;
		/** Associated person ID */
		person_id?: string;
		/** Meeting details */
		meeting_detail?: string;
		/** Meeting type ID */
		meeting_type_id?: number;
		/** Cadence ID */
		cadence_id?: number;
		/** Enable dynamic location for the meeting */
		enable_dynamic_location?: boolean;
		/** CRM references of the meeting */
		crm_references?: Record<string, SalesloftJsonValue>;
		/** Prevent notifications to the organizer */
		do_not_notify_organizer?: boolean;
		/** Prevent event from syncing to external calendar */
		do_not_sync_external_calendar?: boolean;
		/** List of ID's of events on the User's calendar to ignore when calculating availability. */
		ignored_meeting_ids?: Array<string>;
		/** Activities custom fields */
		crm_custom_fields?: Record<string, SalesloftJsonValue>;
		/** Notes for the event */
		notes?: string;
	};
	'calendarEvents.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: start_time. Defaults to start_time */
		sort_by?: 'start_time';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Lower bound (inclusive) for a calendar event's end time to filter by. Must be in ISO 8601 format. Example: `2022-02-14T10:12:59+00:00`. */
		start_time?: string;
		/** Upper bound (exclusive) for a calendar event's start time to filter by. Must be in ISO 8601 format. Example: `2022-02-14T10:12:59+00:00`. */
		end_time?: string;
		/** user_guid of the user who created or included as a guest to the event. */
		user_guid?: string;
	};
	'calendarEvents.listWithRecurring': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: start_time. Defaults to start_time */
		sort_by?: 'start_time';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Lower bound (inclusive) for a calendar event's end time to filter by. Must be in ISO 8601 format. Example: `2022-02-14T10:12:59+00:00`. */
		start_time: string;
		/** Upper bound (exclusive) for a calendar event's start time to filter by. Must be in ISO 8601 format. Example: `2022-02-14T10:12:59+00:00`. */
		end_time: string;
		/** user_guid of the user who created or included as a guest to the event. */
		user_guid?: string;
	};
	'calendarEvents.update': {
		/** Meeting ID */
		id: string;
		/** Whether the meeting is a No Show meeting */
		no_show?: boolean;
		/** Status of the meeting creation progress. Possible values are: pending, booked, failed, retry */
		status?: 'pending' | 'booked' | 'failed' | 'retry';
		/** Status of the meeting rescheduling progress. Possible values are: pending, booked, failed, retry */
		reschedule_status?: 'pending' | 'booked' | 'failed' | 'retry';
		/** Meeting ID from the calendar provider */
		event_id?: string;
		/** Meeting unique identifier (iCalUID) */
		i_cal_uid?: string;
	};
	'calendarEvents.upsert': {
		/** This parameter customizes the keys used for identifying events in our database. Default: `["id", "i_cal_uid"]`. By default, events are identified based on both :id and :i_cal_uid fields. Example: If `:upsert_key` is set to `["id"]`, events will be identified using :id & :user_guid as keys. This… */
		upsert_key?: Array<SalesloftJsonValue>;
		/** Last modification time of the event in the ISO 8601 format with a time zone offset. The event will not be updated if the 'updated_at' timestamp from the payload is earlier than the one in the database. Example: `2022-02-14T10:12:59+00:00`. */
		updated_at?: string;
		/** Transparency of the calendar event. Possible values: `opaque`, `transparent`. Example: `opaque`. */
		transparency?: 'opaque' | 'transparent';
		/** Title of the calendar event */
		title?: string;
		/** Status of the calendar event. Depending on the status, the calendar event will or will not impact user's availability. Possible values: `confirmed`, `tentative`, `cancelled`. Example: `confirmed`. */
		status?: 'confirmed' | 'tentative' | 'cancelled';
		/** Start time of the calendar event, as a combined date-time value in the ISO 8601 format with a time zone offset. Example: `2022-02-14T10:12:59+00:00`. */
		start_time: string;
		/** Should be set to `true` if this is one of recurring series calendar event. */
		recurring?: boolean;
		/** List of RRULE for a recurring event, as specified in RFC5545. This field is omitted for single events or instances of recurring events. For recurring events, you can optionally include the 'UNTIL' key to specify the date/time after which the recurrence rule should stop repeating. The 'UNTIL'… */
		recurrence?: Array<SalesloftJsonValue>;
		/** Email address of the organizer */
		organizer?: string;
		/** Location of the calendar event as free-form text. */
		location?: string;
		/** Id of the calendar event, different for each occurrence in a recurring series. Used as an upsert key. */
		id: string;
		/** icalUID of the calendar event. Unique identifier for a calendar event across calendars. Used as an upsert key. */
		i_cal_uid: string;
		/** End time of the calendar event, as a combined date-time value in the ISO 8601 format with a time zone offset. Example: `2022-02-14T10:12:59+00:00`. */
		end_time: string;
		/** Description of the calendar event */
		description?: string;
		/** Cancellation time of the calendar event, as a combined date-time value in the ISO 8601 format with a time zone offset. Example: `2022-02-14T10:12:59+00:00`. */
		canceled_at?: string;
		/** Calendar ID of the calendar event owner. For the External Calendar connection use `external_{salesloft_user_guid}` format. Example: `external_00210d1a-df8a-459f-af75-89b953b618b0`. */
		calendar_id: string;
		/** Should be set to `true` if the user is busy during the calendar event. Can be used in exchange with transparency param. Busy param has higher priority. Default: `true`. */
		busy?: boolean;
		/** The attendees of the calendar event. */
		attendees?: Array<{
			/** Full name of the attendee. */
			name?: string;
			/** Email address of the attendee. */
			email?: string;
			status?: 'needsAction' | 'accepted' | 'tentative' | 'declined';
			/** Whether the attendee organizes the event. */
			organizer?: boolean;
		}>;
		/** Should be set to `true` for all day calendar events. */
		all_day?: boolean;
	};
	'callDataRecords.create': {
		/** Phone number that received the call */
		to: string;
		/** The status of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
		status?:
			| 'queued'
			| 'initiated'
			| 'ringing'
			| 'in-progress'
			| 'completed'
			| 'busy'
			| 'no-answer'
			| 'canceled'
			| 'failed';
		/** Object with a "url" property containing the URL of the recording file. This will be processed asynchronously. */
		recording?: {
			/** The URL of the recording file. */
			url: string;
		};
		/** Provider of the call */
		provider?: string;
		/** Person ID */
		person_id?: number;
		/** Call Log ID */
		melody_call_id?: number;
		/** Phone number that placed the call */
		from: string;
		/** External call ID. Must be unique, or the request will be treated as an update to the existing record */
		external_call_id: string;
		/** Length of the call in seconds */
		duration?: number;
		/** Direction of the call. Can be one of: inbound, outbound */
		direction?: 'inbound' | 'outbound';
		/** Type of the call. Can be one of: call, bridge, collaboration. Though exact values may change over time */
		call_type?: string;
		/** Timestamp when the call started */
		call_started_at?: number;
		/** Timestamp when the call ended */
		call_ended_at?: number;
		/** Account ID */
		account_id?: number;
	};
	'callDataRecords.get': {
		/** The ID of the call data record */
		id: number;
	};
	'callDataRecords.getRecordingLink': {
		/** The ID of the call data record */
		id: number;
	};
	'callDataRecords.list': {
		/** IDs of call data records to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<SalesloftJsonValue>;
		/** UUIDs of calls to fetch call data records for. If a record can't be found, that record won't be returned and your request will be successful */
		call_uuids?: Array<SalesloftJsonValue>;
		/** Return only call data records which have or do not have a call logged for them */
		has_call?: boolean;
		/** Equality filters that are applied to the created_at field. A single filter can be used by itself or combined with other filters to create a range */
		created_at?: Array<SalesloftJsonValue>;
		/** Equality filters that are applied to the updated_at field. A single filter can be used by itself or combined with other filters to create a range */
		updated_at?: Array<SalesloftJsonValue>;
		/** Filters list to only include guids */
		user_guid?: Array<SalesloftJsonValue>;
		/** Filters list by person_id. Multiple person ids can be applied */
		person_id?: Array<SalesloftJsonValue>;
		/** Filters by specified direction (inbound or outbound) */
		direction?: string;
		/** Filters by specified status */
		status?: string;
		/** Filters by specified sentiment */
		sentiment?: string;
		/** Filters by specified disposition */
		disposition?: string;
		/** Filters based on the recording existence */
		recordings_only?: boolean;
		/** Filters list by group id */
		group_id?: number;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to created_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Filter by call start time. Supports gt, gte, lt and lte. Combine with more filters to create a range */
		started_at?: string;
	};
	'callDataRecords.update': {
		/** ID of the call data record */
		id: number;
		/** The status of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
		status?:
			| 'queued'
			| 'initiated'
			| 'ringing'
			| 'in-progress'
			| 'completed'
			| 'busy'
			| 'no-answer'
			| 'canceled'
			| 'failed';
		/** Object with a "url" property containing the URL of the recording file. This will be processed asynchronously. Cannot be updated once it is set. */
		recording?: {
			/** The URL of the recording file. */
			url: string;
		};
		/** Person ID */
		person_id?: number;
		/** Call Log ID. Cannot be updated once it is set. */
		melody_call_id?: number;
		/** Length of the call in seconds */
		duration?: number;
		/** Timestamp when the call started */
		call_started_at?: number;
		/** Timestamp when the call ended */
		call_ended_at?: number;
	};
	'callDispositions.get': {
		/** Call Disposition ID */
		id: number;
	};
	'callDispositions.list': {
		/** Key to sort on, must be one of: name, updated_at. Defaults to name */
		sort_by?: 'name' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to ASC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'callInstructions.get': {
		/** Call instructions ID */
		id: string;
	};
	'callInstructions.list': {
		/** IDs of call instructions to fetch. */
		ids?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'callSentiments.get': {
		/** Call Sentiment ID */
		id: number;
	};
	'callSentiments.list': {
		/** Filters call sentiments by name */
		name?: string;
		/** Key to sort on, must be one of: name, updated_at. Defaults to name */
		sort_by?: 'name' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to ASC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'calls.create': {
		/** The ID of the person whom this call will be logged for */
		person_id?: number;
		/** The phone number that was called */
		to?: string;
		/** The length of the call, in seconds */
		duration?: number;
		/** The disposition of the call. Can be required on a per-team basis. Must be present in the disposition list. */
		disposition?: string;
		/** The sentiment of the call. Can be required on a per-team basis. Must be present in the sentiment list. */
		sentiment?: string;
		/** Notes to log for the call. This is similar to the notes endpoint, but ensures that the notes get synced to the user's CRM */
		notes?: string;
		/** Guid of the user whom this call should be logged for. Defaults to the authenticated user. Only team admins can pass another user's guid */
		user_guid?: string;
		/** Action that this call is being logged for. This will validate that the action is still valid before completing it. The same action can never be successfully passed twice to this endpoint. The action must have a type of 'phone'. */
		action_id?: number;
		/** Task that this call is being logged for. This will validate that the task is still valid before completing it. The same task can never be successfully passed twice to this endpoint. The task must have a type of 'call.' Can not be present if action_id was also provided. */
		task_id?: number;
		/** CRM specific parameters. Some parameters are required on a per-team basis. Consume the CrmActivityFields endpoint to receive a list of valid parameters. The "field" property is passed as the key of this object, and the value of this object is the value that you would like to set. If… */
		crm_params?: Record<string, SalesloftJsonValue>;
		/** CallDataRecord associations that will become linked to the created call. It is possible to pass multiple CallDataRecord ids in this field; this can be used to represent multiple phone calls that made up a single call. Any call data record that is used must not already be linked to a call. It is… */
		linked_call_data_record_ids?: Array<number>;
		/** Sets the CRM activity metadata on the call log: keys with plain values. */
		crm_activity_metadata?: Record<string, (string | number | boolean) | null>;
	};
	'calls.get': {
		/** Call ID */
		id: string;
	};
	'calls.getRecordingLinks': {
		/** Call ID */
		id: string;
	};
	'calls.list': {
		/** IDs of calls to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters list to only include guids */
		user_guid?: Array<string>;
		/** Filters calls by person_id. Multiple person ids can be applied */
		person_id?: Array<number>;
		/** Filters calls by sentiment. Sentiment matches are exact and case sensitive. Multiple sentiments are allowed. */
		sentiment?: Array<string>;
		/** Filters calls by disposition. Disposition matches are exact and case sensitive. Multiple dispositions are allowed. */
		disposition?: Array<string>;
		/** Filters calls by positive sentiment */
		positive?: boolean;
		/** Filters calls by connected disposition */
		connected?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'conversations.createCall': {
		/** Phone number that call was made to */
		to: string;
		/** Phone number that call was made from */
		from: string;
		/** Duration of call in seconds */
		duration: number;
		/** Timestamp for when the call started. If not provided, will default to the time the request was received */
		call_created_at?: string;
		/** Guid of the Salesloft User to assign the call to. If not provided, will default to the user within the authentication token */
		user_guid?: string;
		/** Direction of the call */
		direction?: 'inbound' | 'outbound';
		/** Object containing recording info including the supported audio file (.mp3, .wav, .ogg, .m4a) */
		recording: {
			url: string;
		};
	};
	'conversations.get': {
		/** Conversation ID */
		id: string;
	};
	'conversations.getExtensive': {
		/** Conversation ID */
		id: string;
	};
	'conversations.getRecording': {
		/** Conversation Recording ID */
		id: string;
	};
	'conversations.list': {
		/** Filter conversations by title, this validation is an exact match of the title; or `{_starts_with: "..."}` for a prefix match. */
		title?:
			| string
			| {
					/** Filter conversations by title starting with, this validation is a partial match of the title */
					_starts_with: string;
			  };
		/** Filter conversations by language code of the transcription, this is the language of the conversation */
		language_code?:
			| 'en-AU'
			| 'en-AB'
			| 'en-GB'
			| 'en-IN'
			| 'en-IE'
			| 'en-NZ'
			| 'en-ZA'
			| 'en-US'
			| 'en-WL'
			| 'es-ES'
			| 'es-US'
			| 'nl-NL'
			| 'it-IT'
			| 'fr-FR'
			| 'fr-CA'
			| 'de-DE'
			| 'de-CH';
		/** Filter conversations by the source platform, this is the platform where the conversation was recorded */
		platform?:
			| 'bluejeans'
			| 'gotomeeting'
			| 'joinme'
			| 'manual_upload'
			| 'ms_teams'
			| 'salesloft'
			| 'uberconference'
			| 'webex'
			| 'zoom'
			| 'google_meet'
			| 'external_audio';
		/** Filter conversations by owner uuids, this is the user who owns the conversation */
		owner_ids?: Array<string>;
		/** Filter conversations by user uuids, this is the user who recorded the conversation */
		user_guids?: Array<string>;
		/** Filter conversations by conversation identifiers. This parameter can be use to get multiple conversations by their identifiers */
		ids?: Array<string>;
		/** Filter conversations by account ids, this is the account that the conversation is associated with */
		account_ids?: Array<number>;
		/** Filter conversations by person ids, this is the person that the conversation is associated with */
		person_ids?: Array<number>;
		/** Filter conversations by whether the API created them (`true` or `false`). */
		is_api?: boolean;
		/** Filter conversations by media type, this is the type of media that the conversation is */
		media_type?: 'audio' | 'video';
		/** Direction to sort in, must be one of: `asc`, `desc`. Defaults to `desc` */
		sort_direction?: 'asc' | 'desc';
		/** Sort by field, this is the field that the results will be sorted by. Defaults to created_at */
		sort_by?: 'created_at' | 'updated_at' | 'duration';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are less than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
			/** Returns all matching records that are greater than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are less than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
			/** Returns all matching records that are greater than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
		};
		/** Range filter on duration: any of `gt`, `gte`, `lt`, `lte` with whole milliseconds (sent as `duration[gt]=...`). */
		duration?: {
			/** Returns all matching records that are less than to the provided number of whole milliseconds. */
			lt?: number;
			/** Returns all matching records that are less than or equal to the provided number of whole milliseconds. */
			lte?: number;
			/** Returns all matching records that are greater than to the provided number of whole milliseconds. */
			gt?: number;
			/** Returns all matching records that are greater than or equal to the provided number of whole milliseconds. */
			gte?: number;
		};
	};
	'crmAccountTeamMembers.list': {
		/** crm_id of the company to fetch CRM Account Team Members for */
		company_crm_id?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'crmActivities.get': {
		/** Crm activity ID */
		id: string;
	};
	'crmActivities.list': {
		/** IDs of crm activities to fetch. */
		ids?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'crmActivityFields.list': {
		/** Return only records with this source */
		source?: string;
		/** Return only records with this editable source */
		editable_source?: string;
		/** Key to sort on, must be one of: title, updated_at. Defaults to title */
		sort_by?: 'title' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to ASC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'crmTeamMembersWithRoles.list': {
		/** Search term to filter CRM Account Team Members by email, name, or role */
		search?: string;
		/** Person ID */
		person_id?: string;
		/** Key to sort on, must be one of: team_member_role. Defaults to team_member_role */
		sort_by?: 'team_member_role';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to asc */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'crmUsers.list': {
		/** IDs of crm users to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters crm users by crm_ids */
		crm_id?: Array<string>;
		/** Filters crm users by user_ids */
		user_id?: Array<number>;
		/** Filters crm users by user guids */
		user_guid?: Array<string>;
		/** List of keywords used to find case-insensitive substring matches against account First Name, Last Name */
		search?: Array<string>;
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Key to sort on, must be one of: id, name, updated_at. Defaults to id */
		sort_by?: 'id' | 'name' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'customFields.create': {
		/** The name of the custom field */
		name?: string;
		/** The field type of the custom field. Value must be one of: person, company, opportunity */
		field_type?: 'person' | 'company' | 'opportunity';
	};
	'customFields.delete': {
		/** Custom Field ID */
		id: string;
	};
	'customFields.get': {
		/** Custom Field ID */
		id: string;
	};
	'customFields.list': {
		/** IDs of custom fields to fetch. */
		ids?: Array<number>;
		/** Type of field to fetch. Value must be one of: person, company, opportunity */
		field_type?: 'person' | 'company' | 'opportunity';
		/** Value type of fields to fetch. Value must be one of: text, date, datetime, picklist, user_reference */
		value_type?: 'text' | 'date' | 'datetime' | 'picklist' | 'user_reference';
		/** Key to sort on, must be one of: created_at, updated_at, name. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'customRoles.get': {
		/** Custom Role ID */
		id: string;
	};
	'customRoles.list': {
		/** IDs of roles to fetch. */
		ids?: Array<string>;
		/** Key to sort on, must be one of: id, name. Defaults to id */
		sort_by?: 'id' | 'name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'dataControl.forgetPeople': {
		/** People IDs */
		people_ids: Array<SalesloftJsonValue>;
		/** Internal Use Only */
		team_id?: number;
		/** When and how often the workflow runs; without it the workflow runs once, now. A `time_of_day` or `initial_date` already past starts the first run now. */
		schedule?: {
			/** The time of day, UTC. */
			time_of_day?: {
				hour?: number;
				minute?: number;
			};
			/** The first date runs may start (YYYY-MM-DD). */
			initial_date?: string;
			/** Run again every `days` days, or on `day_of_month` (31 = the last day). */
			recurrence?: {
				days?: number;
				day_of_month?: number;
			};
		};
		/** Whether or not to change data. Defaults to true. */
		dry_run?: boolean;
	};
	'dataControl.getRequest': {
		/** ID of the Request */
		id: number;
	};
	'dataControl.listRequests': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: inserted_at. Defaults to inserted_at */
		sort_by?: 'inserted_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Internal Use Only */
		team_id?: number;
		/** Standardized type of the Request */
		request_type?: string;
		/** Whether or not the Request was a dry run */
		dry_run?: boolean;
		/** User guid */
		user_guid?: string;
	};
	'dataControl.redactAccount': {
		/** Internal Use Only */
		team_id?: number;
		/** The ID of the account to be redacted */
		account_id: number;
		/** When and how often the workflow runs; without it the workflow runs once, now. A `time_of_day` or `initial_date` already past starts the first run now. */
		schedule?: {
			/** The time of day, UTC. */
			time_of_day?: {
				hour?: number;
				minute?: number;
			};
			/** The first date runs may start (YYYY-MM-DD). */
			initial_date?: string;
			/** Run again every `days` days, or on `day_of_month` (31 = the last day). */
			recurrence?: {
				days?: number;
				day_of_month?: number;
			};
		};
		/** Whether or not to change data. Defaults to true. */
		dry_run?: boolean;
	};
	'dataControl.redactAccountAndPeople': {
		/** Internal Use Only */
		team_id?: number;
		/** The ID of the account to be redacted */
		account_id: number;
		/** When and how often the workflow runs; without it the workflow runs once, now. A `time_of_day` or `initial_date` already past starts the first run now. */
		schedule?: {
			/** The time of day, UTC. */
			time_of_day?: {
				hour?: number;
				minute?: number;
			};
			/** The first date runs may start (YYYY-MM-DD). */
			initial_date?: string;
			/** Run again every `days` days, or on `day_of_month` (31 = the last day). */
			recurrence?: {
				days?: number;
				day_of_month?: number;
			};
		};
		/** Whether or not to change data. Defaults to true. */
		dry_run?: boolean;
	};
	'dataControl.softDeletePeople': {
		/** List of people IDs */
		people_ids: Array<SalesloftJsonValue>;
		/** Internal Use Only */
		team_id?: number;
		/** When and how often the workflow runs; without it the workflow runs once, now. A `time_of_day` or `initial_date` already past starts the first run now. */
		schedule?: {
			/** The time of day, UTC. */
			time_of_day?: {
				hour?: number;
				minute?: number;
			};
			/** The first date runs may start (YYYY-MM-DD). */
			initial_date?: string;
			/** Run again every `days` days, or on `day_of_month` (31 = the last day). */
			recurrence?: {
				days?: number;
				day_of_month?: number;
			};
		};
		/** Whether or not to change data. Defaults to true. */
		dry_run?: boolean;
	};
	'emailTemplateAttachments.list': {
		/** IDs of email template attachments to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters email template attachments by email template IDs */
		email_template_id?: Array<number>;
		/** Key to sort on, must be one of: id. Defaults to id */
		sort_by?: 'id';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to ASC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'emailTemplates.create': {
		/** The title of the email content. */
		title?: string;
		/** The subject line of the email content. */
		subject?: string;
		/** The main body of the email content. */
		body?: string;
		/** Indicates if open tracking is enabled for the email. */
		open_tracking?: boolean;
		/** Indicates if click tracking is enabled for the email. */
		click_tracking?: boolean;
		/** A list of attachment IDs to associate with the email template. */
		attachment_ids?: Array<number>;
		/** Indicates if the email template is shared with the team. */
		shared?: boolean;
		/** ID of the User that will own this email template. Only available for team admins. */
		owner_id?: number;
	};
	'emailTemplates.findMissingTags': {
		/** Person ID that is used as a context for the check */
		person_id?: number;
		/** BoSubjectdy of the template */
		subject?: string;
		/** Body of the template */
		body?: string;
	};
	'emailTemplates.get': {
		/** EmailTemplate ID */
		id: string;
		/** Optionally will return the templates with the current user's email signature */
		include_signature?: boolean;
	};
	'emailTemplates.list': {
		/** IDs of email templates to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters email templates by whether they are linked to a team template or not */
		linked_to_team_template?: boolean;
		/** Filters email templates by title or subject */
		search?: string;
		/** Filters email templates by tags applied to the template by tag ID, not to exceed 100 IDs */
		tag_ids?: Array<number>;
		/** Filters email templates by tags applied to the template, not to exceed 100 tags */
		tag?: Array<string>;
		/** Filters email templates by current authenticated user */
		filter_by_owner?: boolean;
		/** Filters email templates by groups applied to the template by group ID. Not to exceed 500 IDs. Returns templates that are assigned to any of the group ids. */
		group_id?: Array<number>;
		/** Filters email templates based on whether or not the template has been used on a cadence */
		include_cadence_templates?: boolean;
		/** Filters email templates to include archived templates or not */
		include_archived_templates?: boolean;
		/** Filters email templates to those belonging to the cadence. Not to exceed 100 IDs. If a record can't be found, that record won't be returned and your request will be successful */
		cadence_id?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at, last_used_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'last_used_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'emailTemplates.update': {
		/** Template ID */
		id: string;
		/** The title of the email content. */
		title?: string;
		/** The subject line of the email content. */
		subject?: string;
		/** The main body of the email content. */
		body?: string;
		/** Indicates if open tracking is enabled for the email. */
		open_tracking?: boolean;
		/** Indicates if click tracking is enabled for the email. */
		click_tracking?: boolean;
		/** Indicates if the email template is shared with the team. */
		shared?: boolean;
		/** The date and time the email template was archived. */
		archived_at?: string;
		/** A list of attachment IDs to associate with the email template. */
		attachment_ids?: Array<number>;
		/** ID of the User that will own this email template. Only available for team admins. */
		owner_id?: number;
	};
	'emails.get': {
		/** Email ID */
		id: string;
		/** Specify explicit scoped fields desired on the Email Resource. */
		scoped_fields?: Array<string>;
	};
	'emails.list': {
		/** IDs of emails to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters emails by whether they have bounced or not */
		bounced?: boolean;
		/** Filters emails by crm_activity_id. Multiple crm activity ids can be applied */
		crm_activity_id?: Array<number>;
		/** Filters emails by action_id. Multiple action ids can be applied */
		action_id?: Array<number>;
		/** Filters emails by user_id. Multiple User ids can be applied */
		user_id?: Array<number>;
		/** Filters emails by status. Multiple status can be applied, possible values are sent, sent_from_gmail, sent_from_external, pending, pending_reply_check, scheduled, sending, delivering, failed, cancelled, pending_through_gmail, pending_through_external */
		status?: Array<
			| 'sent'
			| 'sent_from_gmail'
			| 'sent_from_external'
			| 'pending'
			| 'pending_reply_check'
			| 'scheduled'
			| 'sending'
			| 'delivering'
			| 'failed'
			| 'cancelled'
			| 'pending_through_gmail'
			| 'pending_through_external'
		>;
		/** Filters emails by cadence. Multiple cadence ids can be applied */
		cadence_id?: Array<number>;
		/** Filters emails by step. Multiple step ids can be applied */
		step_id?: Array<number>;
		/** Filters emails by one-off only */
		one_off?: boolean;
		/** Specify explicit scoped fields desired on the Email Resource. */
		scoped_fields?: Array<string>;
		/** Filters emails by person_id. Multiple person ids can be applied */
		person_id?: Array<number>;
		/** Filters emails by recipient email address. Multiple emails can be applied. */
		email_addresses?: Array<string>;
		/** Filters emails by personalization score */
		personalization?: Array<string>;
		/** Filters emails by email_template_id. Multiple Email Template ids can be applied */
		email_template_id?: Array<number>;
		/** Filters emails by account_id. Multiple Account ids can be applied */
		account_id?: Array<number>;
		/** Filters emails by whether they have any replies or none */
		has_replies?: boolean;
		/** Filters emails by whether they have any clicks or none */
		has_clicks?: boolean;
		/** Filters emails by whether they have any views or none */
		has_views?: boolean;
		/** Filters emails by whether they were drafted with AI assistance or not */
		draft_with_ai?: boolean;
		/** Key to sort on, must be one of: updated_at, recipient, send_time, account, subject, views, clicks, replies. Defaults to updated_at */
		sort_by?:
			| 'updated_at'
			| 'recipient'
			| 'send_time'
			| 'account'
			| 'subject'
			| 'views'
			| 'clicks'
			| 'replies';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on sent_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `sent_at[gt]=...`). */
		sent_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'externalConfigurations.create': {
		/** Object type. Valid object types are: people, users, accounts, and opportunities. Example: people */
		object_type: string;
		/** External type. This is a user created value to identify your system of record. Example: salesforce */
		external_type: string;
	};
	'externalConfigurations.delete': {
		/** Id of the configuration */
		id: number;
	};
	'externalConfigurations.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: id. Defaults to id */
		sort_by?: 'id';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Filter by external type */
		external_type?: string;
		/** Filter by object type */
		object_type?: string;
		/** Filter by deleted */
		deleted?: boolean;
	};
	'externalEmails.create': {
		/** Email address of mailbox email was sent to */
		mailbox?: string;
		/** Base64 encoded MIME email content */
		raw?: string;
	};
	'externalIds.deleteOpportunity': {
		/** The external id type a configuration registered (`crm_lead`, `external_id`). */
		external_type: string;
		/** The id in the external system (`CONTACT3456`). */
		external_id: string;
	};
	'externalIds.list': {
		/** The external id type a configuration registered (`crm_lead`, `external_id`). */
		external_type: string;
		/** The kind of record. */
		object_type: 'people' | 'users' | 'accounts' | 'opportunities';
		/** The external ids to look up (sent as `external_ids[]`). */
		external_ids: Array<string>;
	};
	'externalIds.upsert': {
		/** The external id type a configuration registered (`crm_lead`, `external_id`). */
		external_type: string;
		/** The kind of record. */
		object_type: 'people' | 'accounts' | 'opportunities';
		/** The id in the external system (`CONTACT3456`). */
		external_id: string;
		/** The fields of the record, as its create route takes them (for an opportunity: name, close_date, stage_name, amount, account_id, owner_id, tags, custom_fields). */
		body: Record<string, SalesloftJsonValue>;
	};
	'externalMappings.create': {
		/** Object type. Valid object types are: people, users, accounts, and opportunities. Example: people */
		object_type: string;
		/** Object ID. This is the unique identifier for the object in Salesloft. Example: 1343567 */
		object_id: number;
		/** External type. This is a user created value to identify your system of record. Example: salesforce */
		external_type: string;
		/** External ID. This is the unique identifier for the object in your system of record. Example: 3456 */
		external_id: string;
	};
	'externalMappings.delete': {
		/** ID of the mapping */
		id: number;
	};
	'externalMappings.list': {
		/** Filter by external type. Example: salesforce */
		external_type?: string;
		/** Filter by external id. Example: ABC1234 */
		external_id?: string;
		/** Filter by SalesLoft object type. Example: person */
		object_type?: string;
		/** Filter by SalesLoft object id. Example: 1343567 */
		object_id?: number;
		/** Filter by deleted status. Example: true */
		deleted?: boolean;
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: id. Defaults to id */
		sort_by?: 'id';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
	};
	'groups.create': {
		/** The name of the group */
		name?: string;
		/** ID of the parent group */
		parent_id?: number;
	};
	'groups.delete': {
		/** ID of the Group record */
		id: number;
	};
	'groups.get': {
		/** Group ID */
		id: string;
	};
	'groups.list': {
		/** IDs of groups to fetch. */
		ids?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
	};
	'groups.update': {
		/** ID of the Group record */
		id: number;
		/** The name of the group */
		name?: string;
		/** ID of the parent group */
		parent_id?: number;
	};
	'imports.create': {
		/** ID of the User that owns this Import */
		user_id?: number;
		/** Name, recommended to be easily identifiable to a user */
		name?: string;
	};
	'imports.delete': {
		/** Import ID */
		id: string;
		/** Whether to delete people on this Import. Possible values are: [not present], all, single. 'single' will delete people who are only present in this Import. 'all' will delete people even if they are present in other Imports. Not specifying this parameter will not delete any people */
		undo?: 'all' | 'single';
	};
	'imports.get': {
		/** Import ID */
		id: string;
	};
	'imports.list': {
		/** IDs of imports to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** ID of users to fetch imports for. Using this filter will return an empty array for non-admin users who request other user's imports */
		user_ids?: Array<number>;
		/** Filter imports by import type or import types */
		import_type?: Array<string>;
		/** Names of imports to fetch, name matches are partial and case insensitive */
		name?: Array<string>;
		/** Key to sort on, must be one of: created_at, updated_at, user_id, import_type, name, imported_people_count. Defaults to created_at */
		sort_by?:
			| 'created_at'
			| 'updated_at'
			| 'user_id'
			| 'import_type'
			| 'name'
			| 'imported_people_count';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'imports.update': {
		/** Import ID */
		id: string;
		/** ID of the User that owns this Import */
		user_id?: number;
		/** Name, recommended to be easily identifiable to a user */
		name?: string;
	};
	'liveFeedItems.create': {
		/** The guid for the user that this live feed item should be shown to. */
		user_guid: string;
		/** The type of the subject of the live feed item. */
		subject_type: string;
		/** The ID of the subject of the live feed item (i.e. the "person" id). */
		subject_id: number;
		/** The message that relates to the subject. This message should start with a lower-case past-tense verb and end with a period (e.g. "received a package."). When live feed items are displayed to users, the subject's name is concatenated with the message and a joining space. Only <a> HTML tags with… */
		message: string;
		/** Uniquely provided string specific to this event. This should be a value which can't be duplicated between external systems, meaning that an id is not sufficient. */
		idempotency_key: string;
		/** The iso8601 time the item was created. Provide this to account for any latency */
		event_occurred_at: string;
	};
	'me.get': Record<string, never>;
	'meetingSettings.list': {
		/** Filters meeting settings by array of user_guids */
		user_guids?: Array<string>;
		/** Filters meeting settings by calendar type */
		calendar_type?: Array<string>;
		/** Key to sort on, must be one of: id, created_at, updated_at. Defaults to id */
		sort_by?: 'id' | 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'meetingSettings.update': {
		/** MeetingSetting ID */
		id: string;
		/** ID of the primary calendar */
		primary_calendar_id?: string;
		/** Display name of the primary calendar */
		primary_calendar_name?: string;
		/** Calendar type */
		calendar_type?: string;
		/** Default title of the meeting */
		title?: string;
		/** Default description of the meeting */
		description?: string;
		/** Default location of the meeting */
		location?: string;
		/** Default meeting length in minutes set by the user */
		default_meeting_length?: number;
		/** Default buffer duration in minutes set by a user */
		buffer_time_duration?: number;
		/** Times available set by a user that can be used to book meetings */
		times_available?: Record<string, SalesloftJsonValue>;
		/** Determines if meetings are scheduled with a 15 minute buffer between them */
		schedule_buffer_enabled?: boolean;
		/** If Availability Limits have been turned on */
		availability_limit_enabled?: boolean;
		/** The number of days out the user allows a prospect to schedule a meeting */
		availability_limit?: number;
		/** The number of hours in advance a user requires someone to a book a meeting with them */
		schedule_delay?: number;
		/** Allow other team members to schedule on you behalf. */
		allow_booking_on_behalf?: boolean;
		/** Allow team members to insert available time outside your working hours. */
		allow_booking_overtime?: boolean;
		/** Allow team members to double book events on your calendar. */
		allow_event_overlap?: boolean;
		/** Allow team members to see the details of events on your calendar. */
		share_event_detail?: boolean;
		/** Determines if location will be filled via third-party service (Zoom, GoToMeeting, etc.) */
		enable_dynamic_location?: boolean;
		/** Determines if a user enabled Calendar Sync feature */
		enable_calendar_sync?: boolean;
		/** Time zone for current calendar */
		time_zone?: string;
		/** Determines if the user lost calendar connection */
		primary_calendar_connection_failed?: boolean;
		/** Determines if a user enabled reschedule meetings feature */
		reschedule_meetings_enabled?: boolean;
		/** Determines if out-of-office calendar sync is enabled */
		enable_ooo_calendar_sync?: boolean;
		/** Timestamp when the user resumed/activated their calendar settings (ISO8601 format) */
		resumed_at?: string;
		/** OOO automation action. Allowed values: "pause_only" (pause meetings during the OOO period) and "shift_relative" (shift meetings relative to the OOO period). */
		ooo_automation_action?: 'pause_only' | 'shift_relative';
	};
	'meetings.getRescheduleLink': {
		/** Reschedule GUID */
		id: string;
	};
	'meetings.list': {
		/** IDs of meetings to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters meetings by status. Possible values are: pending, booked, failed, retry */
		status?: 'pending' | 'booked' | 'failed' | 'retry';
		/** Filters meetings by person_id. Multiple person ids can be applied */
		person_id?: string;
		/** Filters meetings by account_id. Multiple account ids can be applied */
		account_id?: string;
		/** Filters meetings by person_id. Multiple person ids can be applied */
		person_ids?: Array<number>;
		/** List of event IDs. If both event_ids and i_cal_uids params are passed, this filters will be ORed. If a record can't be found, that record won't be returned and your request will be successful */
		event_ids?: Array<string>;
		/** List of UIDs provided by calendar provider. If both event_ids and i_cal_uids params are passed, this filters will be ORed. If a record can't be found, that record won't be returned and your request will be successful */
		i_cal_uids?: Array<string>;
		/** Filters meetings by task_id. Multiple task ids can be applied */
		task_ids?: Array<number>;
		/** Flag to indicate whether to include owned_by_meetings_settings and booked_by_meetings_settings objects */
		include_meetings_settings?: boolean;
		/** Filters meetings by user_guid. Multiple user guids can be applied */
		user_guids?: Array<string>;
		/** Flag to show only canceled events in the results when set to 'true'. Shows only active events when set to 'false' */
		show_deleted?: boolean;
		/** Filters meetings by booked_by_user_uuid */
		booked_by_user_uuid?: string;
		/** Flag to include or exclude 'no show' meetings in results */
		no_show?: boolean;
		/** Filters meetings by meeting_type_id. Set to 'default_personal_meeting' to filter for default personal meetings. Multiple meeting type ids can be applied */
		meeting_type_id?: string;
		/** Filters meetings by cadence_id */
		cadence_id?: string;
		/** Filters meetings by step_id */
		step_id?: string;
		/** Filters meetings complying with Meetings Attended configurable metric */
		counted_towards_meetings_attended_metric?: boolean;
		/** Filters meetings complying with Meetings Booked configurable metric */
		counted_towards_meetings_booked_metric?: boolean;
		/** Filters meetings by recording failure status. Set to 'true' to return only meetings with a failed recording. Set to 'false' to return only meetings without a failed recording */
		recording_failed?: boolean;
		/** Key to sort on, must be one of: start_time, created_at, updated_at. Defaults to start_time */
		sort_by?: 'start_time' | 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on start_time: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `start_time[gt]=...`). */
		start_time?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'meetings.update': {
		/** Meeting ID */
		id: string;
		/** Whether the meeting is a No Show meeting */
		no_show?: boolean;
		/** Status of the meeting creation progress. Possible values are: pending, booked, failed, retry */
		status?: 'pending' | 'booked' | 'failed' | 'retry';
		/** Status of the meeting rescheduling progress. Possible values are: pending, booked, failed, retry */
		reschedule_status?: 'pending' | 'booked' | 'failed' | 'retry';
		/** Meeting ID from the calendar provider */
		event_id?: string;
		/** Meeting unique identifier (iCalUID) */
		i_cal_uid?: string;
	};
	'mimeEmailPayloads.get': {
		/** ID of Email */
		id: string;
	};
	'notes.create': {
		/** The content of the note */
		content?: string;
		/** Case insensitive type of item with which the note is associated. Value must be one of: person, account */
		associated_with_type?: 'person' | 'account';
		/** ID of the item with which the note is associated */
		associated_with_id?: number;
		/** Boolean indicating if the CRM sync should be skipped. No syncing will occur if true */
		skip_crm_sync?: boolean;
		/** ID of the call with which the note is associated. The call cannot already have a note */
		call_id?: number;
		/** The subject of the note's crm activity, defaults to 'Note' */
		subject?: string;
		/** The user to create the note for. Only team admins may create notes on behalf of other users. Defaults to the requesting user */
		user_guid?: string;
		/** JSONB metadata for CRM activity tracking: keys with plain values. */
		crm_activity_metadata?: Record<string, (string | number | boolean) | null>;
	};
	'notes.delete': {
		/** Note ID */
		id: string;
	};
	'notes.get': {
		/** Note ID */
		id: string;
	};
	'notes.list': {
		/** Case insensitive type of item with which the note is associated. Value must be one of: person, account */
		associated_with_type?: 'person' | 'account';
		/** ID of the item with which the note is associated. The associated_with_type must also be present if this parameter is used */
		associated_with_id?: number;
		/** IDs of notes to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'notes.update': {
		/** Note ID */
		id: string;
		/** The content of the note */
		content?: string;
		/** ID of the call with which the note is associated. The call cannot already have a note. If the note is associated to a call already, it will become associated to the requested call */
		call_id?: number;
		/** JSONB metadata for CRM activity tracking: keys with plain values. */
		crm_activity_metadata?: Record<string, (string | number | boolean) | null>;
	};
	'ongoingActions.create': {
		/** Action that is being marked ongoing. This will validate that the action is still valid before modifying it. Ongoing actions can not be marked ongoing. */
		action_id?: number;
	};
	'opportunities.get': {
		/** Opportunity ID */
		id: string;
	};
	'opportunities.list': {
		/** IDs of opportunities to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** CRM IDs of opportunities to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		crm_id?: Array<string>;
		/** Filters to only opportunities associated with the given person */
		person_id?: number;
		/** Filters opportunities by the tags applied to the opportunity. Multiple tags can be applied */
		tag?: Array<string>;
		/** Filters opportunities by the tag id's applied to the opportunity. Multiple tag id's can be applied */
		tag_id?: Array<number>;
		/** Filters to only opportunities associated with the given crm account */
		account_crm_id?: string;
		/** Filters to only opportunities associated with the given account for teams without a CRM connected */
		account_id?: number;
		/** Filters to only opportunities associated with the given associated account for CRM connected teams */
		associated_account_id?: number;
		/** Filters to only opportunities associated with the given crm owner */
		owner_crm_id?: string;
		/** Filters to only opportunities associated with the opportunity type */
		opportunity_type?: string;
		/** Filters to only opportunities associated with the given user */
		owner_id?: number;
		/** Filters to only opportunities associated with the given name */
		name?: Array<string>;
		/** Filters to only opportunities associated with the given stage name */
		stage_name?: string;
		/** Filters to only opportunities that are closed */
		is_closed?: boolean;
		/** Filters to only opportunities that are won */
		is_won?: boolean;
		/** Filters to only opportunities associated with the most recent cadence id */
		most_recent_cadence_id?: number;
		/** Specify explicit scoped fields desired on the Opportunity Resource. */
		scoped_fields?: Array<string>;
		/** Key to sort on, must be one of: created_at, updated_at, crm_last_updated_date, close_date. Defaults to updated_at */
		sort_by?:
			| 'created_at'
			| 'updated_at'
			| 'crm_last_updated_date'
			| 'close_date';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on created_date: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_date[gt]=...`). */
		created_date?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on close_date: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `close_date[gt]=...`). */
		close_date?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'opportunityPeople.create': {
		/** Opportunity ID */
		opportunity_id?: number;
		/** Person ID */
		person_id?: number;
	};
	'opportunityPeople.delete': {
		/** ID of the Sales Opportunity record */
		id: number;
	};
	'opportunityPeople.list': {
		/** IDs of the records to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters to only opportunities associated with the given person */
		person_id?: number;
		/** IDs of opportunities to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		opportunity_id?: Array<number>;
		/** Key to sort on, must be one of: created_at, opportunity_id, person_id, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'opportunity_id' | 'person_id' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'opportunityStages.create': {
		/** The name of the new stage */
		name?: string;
		/** The order of the new stage */
		order?: number;
	};
	'opportunityStages.delete': {
		/** ID of the Opportunity Stage record to delete */
		id: number;
	};
	'opportunityStages.get': {
		/** Opportunity Stage ID */
		id: string;
	};
	'opportunityStages.list': {
		/** IDs of Opportunity Stages to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Flag signalizing whether the Opportunity Stage is active */
		active?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at, order. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'order';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'opportunityStages.update': {
		/** Opportunity Stage ID */
		id: string;
		/** The name of the Opportunity Stage */
		name?: string;
		/** The order of the Opportunity Stage */
		order?: number;
	};
	'pendingEmails.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'pendingEmails.update': {
		/** Email ID */
		id: string;
		/** The message id of the email that was sent */
		message_id?: string;
		/** Delivery status of the email. Valid statuses are 'sent' and 'failed' */
		status?: 'sent' | 'failed';
		/** The error message indicating why the email failed to send */
		error_message?: string;
		/** The time that the email was actually sent in iso8601 format */
		sent_at?: string;
	};
	'people.create': {
		/** Email address */
		email_address?: string;
		/** Alternate email address */
		secondary_email_address?: string;
		/** Personal email address */
		personal_email_address?: string;
		/** First name */
		first_name?: string;
		/** Last name */
		last_name?: string;
		/** Phone without formatting */
		phone?: string;
		/** Phone extension without formatting */
		phone_extension?: string;
		/** Mobile phone without formatting */
		mobile_phone?: string;
		/** Home phone without formatting */
		home_phone?: string;
		/** Linkedin URL */
		linkedin_url?: string;
		/** Job title */
		title?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Country */
		country?: string;
		/** Work location - city */
		work_city?: string;
		/** Work location - state */
		work_state?: string;
		/** Work location - country */
		work_country?: string;
		/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_name?: string;
		/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_website?: string;
		/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_industry?: string;
		/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
		job_seniority?:
			| 'director'
			| 'executive'
			| 'individual_contributor'
			| 'manager'
			| 'vice_president'
			| 'unknown';
		/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
		do_not_contact?: boolean;
		/** Whether or not this person is a European Resident in order to keep in accordance with GDPR protocols. */
		eu_resident?: boolean;
		/** Time locale of the person */
		locale?: string;
		/** The website of this person */
		personal_website?: string;
		/** The twitter handle of this person */
		twitter_handle?: string;
		/** All tags applied to this person */
		tags?: Array<string>;
		/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
		contact_restrictions?: Array<'call' | 'email' | 'message'>;
		/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
		custom_fields?: Record<string, string>;
		/** ID of the Account to link this person to */
		account_id?: number;
		/** ID of the User that owns this person */
		owner_id?: number;
		/** ID of the Import this person is a part of. A person can be part of multiple imports, but this ID will always be the most recent Import */
		import_id?: number;
		/** ID of the PersonStage of this person */
		person_stage_id?: number;
		/** The CRM that the provided crm_id is for. Must be one of: salesforce */
		crm_id_type?: 'salesforce';
		/** The name of the external source from where this user was imported */
		external_source?: string;
		/** Requires Salesforce. ID of the person in your external CRM. You must provide a crm_id_type if this is included. Validations will be applied to the crm_id depending on the crm_id_type. A "salesforce" ID must be exactly 18 characters. A "salesforce" ID must be either a Lead (00Q) or Contact (003)… */
		crm_id?: string;
		/** Whether the date should be added to this person as a tag. Default is false. The tag will be Y-m-d format. */
		autotag_date?: boolean;
	};
	'people.createTrackingParameter': {
		/** The person to create the LiveWebsiteTrackingParameter for */
		person_id?: number;
	};
	'people.delete': {
		/** Person id */
		id: string;
	};
	'people.get': {
		/** Person ID */
		id: string;
	};
	'people.list': {
		/** IDs of people to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters people by email address. Multiple emails can be applied. An additional value of "_is_null" can be passed to filter people that do not have an email address. */
		email_addresses?: Array<string>;
		/** Filters people by first name. Multiple first names can be applied */
		first_name?: Array<string>;
		/** Filters people by last name. Multiple last names can be applied */
		last_name?: Array<string>;
		/** Filters people by company. Multiple last company names can be applied */
		company?: Array<string>;
		/** Filters people by last contacted type. Multiple last contact types can be applied */
		last_contacted_type?: Array<string>;
		/** Filters people by the owner's guid. Multiple owner guids can be applied */
		owned_by_guid?: Array<string>;
		/** Includes people that have a given person_stage. Multiple person stage ids can be applied. An additional value of "_is_null" can be passed to filter people that do not have a stage set. */
		person_stage_id?: Array<number | '_is_null'>;
		/** Filters people by crm_id. Multiple crm ids can be applied */
		crm_id?: Array<string>;
		/** Filters people by owner_crm_id. Multiple owner_crm_ids can be applied. An additional value of "_is_null" can be passed to filter people that are unowned. A "_not_in" modifier can be used to exclude specific owner_crm_ids. Example: v2/people?owner_crm_id[_not_in]=id */
		owner_crm_id?:
			| Array<string>
			| {
					/** Values to exclude. */
					_not_in?: Array<string>;
			  };
		/** Includes people that have a given do_not_contact property */
		do_not_contact?: boolean;
		/** Includes people that can be emailed given do_not_contact and contact_restrictions property */
		can_email?: boolean;
		/** Includes people that can be called given do_not_contact and contact_restrictions property */
		can_call?: boolean;
		/** Includes people that can be sent a text message given do_not_contact and contact_restrictions property */
		can_text?: boolean;
		/** Filters people by the account they are linked to. Multiple account ids can be applied */
		account_id?: Array<number>;
		/** Filters by people matching all given custom fields. The custom field names are case-sensitive, but the provided values are case-insensitive. Example: v2/people?custom_fields[custom_field_name]=custom_field_value */
		custom_fields?: Record<string, string>;
		/** Filters people that were imported by the given import ids. Multiple import ids can be applied. An additional value of "_is_null" can be passed to filter people that were not imported. */
		import_id?: Array<number | '_is_null'>;
		/** Filters people by job seniorty. Multiple job seniorities can be applied. An additional value of "_is_null" can be passed to filter people do not have a job_seniority. */
		job_seniority?: Array<string>;
		/** Filters people by tag_id. Multiple values can be applied. Special values of "_is_not_null" or "_is_null" can be passed to filter people with or without tags. A "_not_in" modifier can be used to exclude specific tags, for example: "tag_id[_not_in][]=123" */
		tag_id?:
			| Array<number | '_is_not_null' | '_is_null'>
			| {
					/** Values to exclude. */
					_not_in?: Array<number | '_is_not_null' | '_is_null'>;
			  };
		/** Filters people by whether the owner is active or not. */
		owner_is_active?: boolean;
		/** Filters people by the cadence that they are currently on. Multiple cadence_ids can be applied. An additional value of "_is_null" can be passed to filter people that are not on a cadence. */
		cadence_id?: Array<number | '_is_null'>;
		/** Filters people by whether or not they have active cadence. */
		active_cadences?: boolean;
		/** Filters people who have been starred by the user guids given. */
		starred_by_guid?: Array<string>;
		/** Filters people by whether or not they have replied to an email or not. */
		replied?: boolean;
		/** Filters people by whether an email that was sent to them bounced or not. */
		bounced?: boolean;
		/** Filters people by whether or not they have been marked as a success or not. */
		success?: boolean;
		/** Filters people by whether or not they are marked as an European Union Resident or not. */
		eu_resident?: boolean;
		/** Filters people by their title by exact match. Supports partial matching */
		title?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters people by their country by exact match. Supports partial matching */
		country?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters people by their state by exact match. Supports partial matching */
		state?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters people by their city by exact match. Supports partial matching */
		city?:
			| Array<string>
			| {
					/** Case-insensitive prefix, at least 3 characters. */
					_starts_with?: string;
			  };
		/** Filters people by whether or not that person is on a cadence or if they have been contacted in any way. */
		new?: boolean;
		/** Filter people by whether or not they have a phone number or not */
		phone_number?: boolean;
		/** Filters people by locales. Multiple locales can be applied. An additional value of "Null" can be passed to filter people that do not have a locale. */
		locales?: Array<string>;
		/** Filters people by owner_id. Multiple owner_ids can be applied. */
		owner_id?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at, last_contacted_at, name, title, job_seniority, call_count, sent_emails, clicked_emails, replied_emails, viewed_emails, account, cadence_stage_name. Defaults to updated_at */
		sort_by?:
			| 'created_at'
			| 'updated_at'
			| 'last_contacted_at'
			| 'name'
			| 'title'
			| 'job_seniority'
			| 'call_count'
			| 'sent_emails'
			| 'clicked_emails'
			| 'replied_emails'
			| 'viewed_emails'
			| 'account'
			| 'cadence_stage_name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on last_contacted: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `last_contacted[gt]=...`). */
		last_contacted?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'people.update': {
		/** Person id */
		id: string;
		/** Email address */
		email_address?: string;
		/** Alternate email address */
		secondary_email_address?: string;
		/** Personal email address */
		personal_email_address?: string;
		/** First name */
		first_name?: string;
		/** Last name */
		last_name?: string;
		/** Phone without formatting */
		phone?: string;
		/** Phone extension without formatting */
		phone_extension?: string;
		/** Mobile phone without formatting */
		mobile_phone?: string;
		/** Home phone without formatting */
		home_phone?: string;
		/** Linkedin URL */
		linkedin_url?: string;
		/** Job title */
		title?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Country */
		country?: string;
		/** Work location - city */
		work_city?: string;
		/** Work location - state */
		work_state?: string;
		/** Work location - country */
		work_country?: string;
		/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_name?: string;
		/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_website?: string;
		/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_industry?: string;
		/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
		job_seniority?:
			| 'director'
			| 'executive'
			| 'individual_contributor'
			| 'manager'
			| 'vice_president'
			| 'unknown';
		/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
		do_not_contact?: boolean;
		/** Whether or not this person is a European Resident in order to keep in accordance with GDPR protocols. */
		eu_resident?: boolean;
		/** Time locale of the person */
		locale?: string;
		/** The website of this person */
		personal_website?: string;
		/** The twitter handle of this person */
		twitter_handle?: string;
		/** All tags applied to this person */
		tags?: Array<string>;
		/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
		contact_restrictions?: Array<'call' | 'email' | 'message'>;
		/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
		custom_fields?: Record<string, string>;
		/** ID of the Account to link this person to */
		account_id?: number;
		/** ID of the User that owns this person */
		owner_id?: number;
		/** ID of the Import this person is a part of. A person can be part of multiple imports, but this ID will always be the most recent Import */
		import_id?: number;
		/** ID of the PersonStage of this person */
		person_stage_id?: number;
		/** The CRM that the provided crm_id is for. Must be one of: salesforce */
		crm_id_type?: 'salesforce';
		/** The name of the external source from where this user was imported */
		external_source?: string;
		/** Requires Salesforce. ID of the person in your external CRM. You must provide a crm_id_type if this is included. Validations will be applied to the crm_id depending on the crm_id_type. A "salesforce" ID must be exactly 18 characters. A "salesforce" ID must be either a Lead (00Q) or Contact (003)… */
		crm_id?: string;
	};
	'people.upsert': {
		/** Name of the parameter to upsert on. The field must be provided in the input parameters, or the request will fail. The request will also fail if there are multiple records matched by the upsert field. This can occur if intentional duplicates by email address is enabled. If upsert_key is not… */
		upsert_key?: 'id' | 'crm_id' | 'email_address';
		/** ID of the person to update. Used if the upsert_key=id. When id and another upsert_key are provided, the request will fail if the upsert record id and id parameter don't match. */
		id?: number;
		/** Email address */
		email_address?: string;
		/** Alternate email address */
		secondary_email_address?: string;
		/** Personal email address */
		personal_email_address?: string;
		/** First name */
		first_name?: string;
		/** Last name */
		last_name?: string;
		/** Phone without formatting */
		phone?: string;
		/** Phone extension without formatting */
		phone_extension?: string;
		/** Mobile phone without formatting */
		mobile_phone?: string;
		/** Home phone without formatting */
		home_phone?: string;
		/** Linkedin URL */
		linkedin_url?: string;
		/** Job title */
		title?: string;
		/** City */
		city?: string;
		/** State */
		state?: string;
		/** Country */
		country?: string;
		/** Work location - city */
		work_city?: string;
		/** Work location - state */
		work_state?: string;
		/** Work location - country */
		work_country?: string;
		/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_name?: string;
		/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_website?: string;
		/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
		person_company_industry?: string;
		/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
		job_seniority?:
			| 'director'
			| 'executive'
			| 'individual_contributor'
			| 'manager'
			| 'vice_president'
			| 'unknown';
		/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
		do_not_contact?: boolean;
		/** Whether or not this person is a European Resident in order to keep in accordance with GDPR protocols. */
		eu_resident?: boolean;
		/** Time locale of the person */
		locale?: string;
		/** The website of this person */
		personal_website?: string;
		/** The twitter handle of this person */
		twitter_handle?: string;
		/** All tags applied to this person */
		tags?: Array<string>;
		/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
		contact_restrictions?: Array<'call' | 'email' | 'message'>;
		/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
		custom_fields?: Record<string, string>;
		/** ID of the Account to link this person to */
		account_id?: number;
		/** ID of the User that owns this person */
		owner_id?: number;
		/** ID of the Import this person is a part of. A person can be part of multiple imports, but this ID will always be the most recent Import */
		import_id?: number;
		/** ID of the PersonStage of this person */
		person_stage_id?: number;
		/** The CRM that the provided crm_id is for. Must be one of: salesforce */
		crm_id_type?: 'salesforce';
		/** The name of the external source from where this user was imported */
		external_source?: string;
		/** Requires Salesforce. ID of the person in your external CRM. You must provide a crm_id_type if this is included. Validations will be applied to the crm_id depending on the crm_id_type. A "salesforce" ID must be exactly 18 characters. A "salesforce" ID must be either a Lead (00Q) or Contact (003)… */
		crm_id?: string;
	};
	'personStages.create': {
		/** The name of the new stage */
		name?: string;
	};
	'personStages.delete': {
		/** Stage ID */
		id: string;
	};
	'personStages.get': {
		/** Stage ID */
		id: string;
	};
	'personStages.list': {
		/** IDs of person stages to fetch. */
		ids?: Array<number>;
		/** Flag signalizing whether the fetched Person Stages should be active */
		active?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'personStages.update': {
		/** Stage ID */
		id: string;
		/** The name of the stage. */
		name?: string;
	};
	'phoneNumberAssignments.get': {
		/** PhoneNumberAssignment ID */
		id: string;
	};
	'phoneNumberAssignments.list': {
		/** IDs of phone number assignments to fetch */
		ids?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'phoneNumbers.getRecordingSettings': {
		/** E.164 Phone Number */
		id: string;
	};
	'phoneNumbers.listCallerIds': {
		/** E.164 Phone Number */
		phone_number: string;
	};
	'playRegistrations.create': {
		/** The Signal Registration ID to be associated with this Play Registration. */
		signal_registration_id: number;
		/** The localized mapping of the Play Registration's name, which is displayed as the default title for the Play. Example: ``` { "en-us": "Video Watched", "es-mx": "Vídeo Visto" } ``` */
		name: Record<string, SalesloftJsonValue>;
		/** The localized mapping of the Play Registration's label, which provides a short description used to explain the signal and action combination. Example: ``` { "en-us": "Video Fully Watched", "es-mx": "Vídeo Visto en su Totalidad" } ``` */
		label: Record<string, SalesloftJsonValue>;
		/** List of indicators that must be present on the Signal for the Play to execute. Indicators come from Signal Registration Indicators. Only one indicator per Play is suggested. Example: ``` ["indicator_key_0"] ``` Execution Examples: ``` - Example 1 - Indicator present on Signal:… */
		indicators: Array<string>;
		/** The localized mapping of the Play Registration's description, which provides a more detailed description of the signal and action combination. ``` { "en-us": "This Play helps convert potential buyers by surfacing buyer actions. When a potential buyer watches a video completely, this play will… */
		description: Record<string, SalesloftJsonValue>;
		/** The attributes that describe the default settings for the Play, including default task values. The supported task types are 'call', 'email', and 'add_to_cadence'. **Call task - fields** ``` - `task_type`: The default type of task to be created. Must be `"call"` for call tasks. - type: `"call"` -… */
		attributes: Record<string, SalesloftJsonValue>;
	};
	'playRegistrations.delete': {
		/** The Play Registration ID. */
		id: number;
	};
	'playRegistrations.get': {
		/** The Play Registration ID. */
		id: number;
	};
	'playRegistrations.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: id, updated_at, enabled_at. Defaults to enabled_at */
		sort_by?: 'id' | 'updated_at' | 'enabled_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** When present, returns any registrations enabled after this time. */
		enabled_at?: {
			/** Greater than this time. */
			gt?: string;
			/** Greater than or equal to this time. */
			gte?: string;
			/** Less than this time. */
			lt?: string;
			/** Less than or equal to this time. */
			lte?: string;
		};
		/** The number to limit results returned. Defaults to 2000 */
		limit?: number;
	};
	'playRegistrations.update': {
		/** The Play Registration ID. */
		id: number;
		/** The localized mapping of the Play Registration's name, which is displayed as the default title for the Play. Example: ``` { "en-us": "Video Watched", "es-mx": "Vídeo Visto" } ``` */
		name?: Record<string, SalesloftJsonValue>;
		/** The localized mapping of the Play Registration's label, which provides a short description used to explain the signal and action combination. Example: ``` { "en-us": "Video Fully Watched", "es-mx": "Vídeo Visto en su Totalidad" } ``` */
		label?: Record<string, SalesloftJsonValue>;
		/** List of indicators that must be present on the Signal for the Play to execute. Indicators come from Signal Registration Indicators. Only one indicator per Play is suggested. See Create Play Registration documentation for examples of how indicators are used to trigger Plays. Note: Indicators… */
		indicators?: Array<string>;
		/** The localized mapping of the Play Registration's description, which provides a more detailed description of the signal and action combination. ``` { "en-us": "This Play helps convert potential buyers by surfacing buyer actions. When a potential buyer watches a video completely, this play will… */
		description?: Record<string, SalesloftJsonValue>;
		/** The attributes that describe the default settings for the Play, including default task values. Values will be merged into existing `attributes`. If you would like to remove a field's value, set it to `null`. See Create Play Registration documentation for supported attributes. Example: ``` {… */
		attributes?: Record<string, SalesloftJsonValue>;
	};
	'savedListViews.create': {
		/** The name of the saved list view */
		name?: string;
		/** The type of objects in the saved list view. Value must be one of: people, companies, or recordings */
		view?: 'people' | 'companies' | 'recordings';
		/** Whether the saved list view is the default */
		is_default?: boolean;
		/** JSON object of list view parameters */
		view_params?: Record<string, SalesloftJsonValue>;
		/** Whether the saved list view is public or not */
		shared?: boolean;
	};
	'savedListViews.delete': {
		/** Saved List View ID */
		id: string;
	};
	'savedListViews.get': {
		/** Saved List View ID */
		id: string;
	};
	'savedListViews.list': {
		/** IDs of saved list views to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Type of saved list views to fetch. */
		view?: string;
		/** Whether the view is shared or not */
		shared?: boolean;
		/** Whether including shared views or not */
		include_shared?: boolean;
		/** Key to sort on, must be one of: name. Defaults to name */
		sort_by?: 'name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'savedListViews.update': {
		/** Saved List View ID */
		id: string;
		/** The name of the saved list view */
		name?: string;
		/** Whether the saved list view is the default */
		is_default?: boolean;
		/** JSON object of list view parameters */
		view_params?: Record<string, SalesloftJsonValue>;
		/** Whether the saved list view is shared or not */
		shared?: boolean;
	};
	'signalRegistrations.create': {
		/** Signal type. */
		type: string;
		/** Signal name. */
		signal_name: string;
		/** Integration id linked to this registration. */
		integration_id: number;
		/** Array of signal indicators. Example: ``` [ { "description": { "de-de": "Signal, das erzeugt wird, wenn ein Video Co.-Video angesehen wurde - {view_count}", "en-gb": "Signal produced when a Video Co. video has been watched - {view_count}", "en-us": "Signal produced when a Video Co. video has been… */
		indicators: Array<Record<string, SalesloftJsonValue>>;
		/** Signal description. */
		description: Record<string, SalesloftJsonValue>;
		/** JSON schema of the signal data. */
		data_shape?: Record<string, SalesloftJsonValue>;
		/** List of possible attributions the signals can have */
		attribution: Array<string>;
	};
	'signalRegistrations.delete': {
		/** Registration ID. */
		id: number;
	};
	'signalRegistrations.get': {
		/** The signal registration to show */
		id: number;
	};
	'signalRegistrations.list': {
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Key to sort on, must be one of: id, updated_at. Defaults to updated_at */
		sort_by?: 'id' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** Globally installed at time filters */
		globally_installed_at?: {
			/** Greater than this time. */
			gt?: string;
			/** Greater than or equal to this time. */
			gte?: string;
			/** Less than this time. */
			lt?: string;
			/** Less than or equal to this time. */
			lte?: string;
		};
		/** Types of signal registrations to fetch */
		type?: Array<SalesloftJsonValue>;
		/** Conversational name of the signal */
		signal_name?: string;
		/** Integration IDs of signal registrations to fetch. Not applied by default */
		integration_id?: Array<SalesloftJsonValue>;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'signalRegistrations.update': {
		/** Registration ID. */
		id: number;
		/** Signal registration type. */
		type?: string;
		/** Signal name. */
		signal_name?: string;
		/** Array of signal indicators. Example: ``` [ { "description": { "de-de": "Signal, das erzeugt wird, wenn ein Video Co.-Video angesehen wurde - {view_count}", "en-gb": "Signal produced when a Video Co. video has been watched - {view_count}", "en-us": "Signal produced when a Video Co. video has been… */
		indicators?: Array<Record<string, SalesloftJsonValue>>;
		/** Localized signal description. */
		description?: Record<string, SalesloftJsonValue>;
		/** JSON schema of the signal data. */
		data_shape?: Record<string, SalesloftJsonValue>;
		/** Array of possible attributions. */
		attribution?: Array<string>;
	};
	'signals.create': {
		/** A way for the partner to define the urgency level. Accepted values are: high, medium, and low. */
		urgency: 'high' | 'medium' | 'low';
		/** Signal type */
		type: string;
		/** The ISO 8601 timestamp of when the signal happened on the partner's system. */
		occurred_at: string;
		/** Array of signal events that happened during the session. Example: ``` [ { "key": "shared", "metadata":{ "share_count": 8 } } ] ``` */
		indicators: Array<Record<string, SalesloftJsonValue>>;
		/** A UUID4 that uniquely identifies the signal in the partner system. If we receive two signals with the same idempotency_key one of them will be dropped. The first one wins. */
		idempotency_key: string;
		/** The object containing the context metadata that could be shown to the end user. Example: ``` { "video_url": "https://salesloft_video.com/some-video", "video_date": "2018-11-13" } ``` */
		data: Record<string, SalesloftJsonValue>;
		/** Determines if the signal will display in the user's live feed. Defaults to true. */
		broadcast_notification?: boolean;
		/** The object containing Salesloft object IDs that were defined on signal_type registration. These ids can be retrieved using Salesloft API or integration context. Example: ``` { "person_id": 12, "account_id": 22 } ``` */
		attribution: Record<string, SalesloftJsonValue>;
	};
	'steps.get': {
		/** Step ID */
		id: string;
	};
	'steps.list': {
		/** IDs of steps to fetch. */
		ids?: Array<number>;
		/** Filter by cadence ID */
		cadence_id?: number;
		/** Filter by step type */
		type?: string;
		/** Filter by whether a step has due actions */
		has_due_actions?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'successes.list': {
		/** IDs of successes to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters successes by person_id. Multiple person ids can be applied */
		person_id?: Array<number>;
		/** Key to sort on, must be one of: created_at, updated_at, succeeded_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'succeeded_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'tags.list': {
		/** Filters tags by name */
		search?: string;
		/** Filters tags by their IDs */
		ids?: Array<number>;
		/** Key to sort on, must be one of: name. Defaults to name */
		sort_by?: 'name';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'tasks.bulkReschedule': {
		/** The IDs of the tasks */
		task_ids?: Array<number>;
		/** Date of when the Task is due, ISO-8601 date format required */
		due_date?: string;
	};
	'tasks.counts': {
		/** IDs of tasks to fetch. */
		ids?: Array<number>;
		/** Filters tasks by the user to which they are assigned. */
		user_id?: Array<number>;
		/** Filters tasks by the person to which they are associated. */
		person_id?: Array<number>;
		/** Filters tasks by the account to which they are associated. */
		account_id?: Array<number>;
		/** Filters tasks by their current state. Valid current_states include: ['scheduled', 'completed']. */
		current_state?: Array<string>;
		/** Filters tasks by their task type. Valid task_types include: ['call', 'email', 'general']. */
		task_type?: Array<string>;
		/** Filters tasks by time interval. Valid time_intervals include: ['overdue', 'today', 'tomorrow', 'this_week', 'next_week']. */
		time_interval_filter?: string;
		/** Filters tasks by time interval. Valid time_intervals include: ['today', 'yesterday', 'this_week', 'previous_week', 'this_month']. */
		completed_time_interval?: string;
		/** Filters tasks by idempotency key. */
		idempotency_key?: string;
		/** Filters tasks by locale of the person to which they are associated. */
		locale?: Array<string>;
		/** Filters tasks by source. */
		source?: Array<string>;
		/** Key to sort on, must be one of: salesloft.prioritizers/rhythm. */
		sort_by?: 'salesloft.prioritizers/rhythm';
		/** Direction to sort in, must be one of: ASC, DESC. */
		sort_direction?: 'ASC' | 'DESC';
	};
	'tasks.create': {
		/** Subject line of the task. */
		subject?: string;
		/** ID of the person to be contacted */
		person_id?: string;
		/** ID of the user linked to the task. Defaults to the authenticated user. */
		user_id?: number;
		/** Guid of the user linked to the task. Defaults to the authenticated user. */
		user_guid?: string;
		/** Task type, valid options are: call, email, general */
		task_type?: 'call' | 'email' | 'general';
		/** Date of when the Task is due, ISO-8601 date format required */
		due_date?: string;
		/** Datetime of when the user will be reminded of the task, ISO-8601 datetime format required */
		remind_at?: string;
		/** Establishes a unique identifier to prevent duplicates from being created */
		idempotency_key?: string;
		/** A description of the task recorded for person at completion time */
		description?: string;
	};
	'tasks.delete': {
		/** Task ID */
		id: string;
	};
	'tasks.get': {
		/** Task ID */
		id: string;
	};
	'tasks.list': {
		/** IDs of tasks to fetch. */
		ids?: Array<number>;
		/** Filters tasks by the user to which they are assigned. */
		user_id?: Array<number>;
		/** Filters tasks by the person to which they are associated. */
		person_id?: Array<number>;
		/** Filters tasks by the account to which they are associated. */
		account_id?: Array<number>;
		/** Filters tasks by their current state. Valid current_states include: ['scheduled', 'completed']. */
		current_state?: Array<string>;
		/** Filters tasks by their task type. Valid task_types include: ['call', 'email', 'general']. */
		task_type?: Array<string>;
		/** Filters tasks by time interval. Valid time_intervals include: ['overdue', 'today', 'tomorrow', 'this_week', 'next_week']. */
		time_interval_filter?: string;
		/** Filters tasks by time interval. Valid time_intervals include: ['today', 'yesterday', 'this_week', 'previous_week', 'this_month']. */
		completed_time_interval?: string;
		/** Filters tasks by idempotency key. */
		idempotency_key?: string;
		/** Filters tasks by locale of the person to which they are associated. */
		locale?: Array<string>;
		/** Filters tasks by source. */
		source?: Array<string>;
		/** Key to sort on, must be one of: due_date, due_at, utc_offset, company, updated_at, completed_at, salesloft.prioritizers/rhythm. Defaults to due_date */
		sort_by?:
			| 'due_date'
			| 'due_at'
			| 'utc_offset'
			| 'company'
			| 'updated_at'
			| 'completed_at'
			| 'salesloft.prioritizers/rhythm';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to ASC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on completed_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `completed_at[gt]=...`). */
		completed_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
		/** Range filter on include_counts_acted_on: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `include_counts_acted_on[gt]=...`). */
		include_counts_acted_on?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'tasks.update': {
		/** Task ID */
		id: string;
		/** Subject line of the task */
		subject?: string;
		/** ID of the person to be contacted */
		person_id?: string;
		/** Task type, valid options are: call, email, general */
		task_type?: 'call' | 'email' | 'general';
		/** Date of when the Task is due, ISO-8601 date format required */
		due_date?: string;
		/** DateTime of when the Task is due, ISO-8601 date format required */
		due_at?: string;
		/** Current state of the task, valid options are: completed */
		current_state?: 'completed';
		/** ID of the user linked to the task. Defaults to the authenticated user. */
		user_id?: number;
		/** Guid of the user linked to the task. Defaults to the authenticated user. */
		user_guid?: string;
		/** Datetime of when the user will be reminded of the task, ISO-8601 datetime format required */
		remind_at?: string;
		/** A description of the task recorded for person at completion time */
		description?: string;
		/** A flag to indicate that the task should only be logged */
		is_logged?: boolean;
	};
	'team.get': Record<string, never>;
	'teamTemplateAttachments.list': {
		/** IDs of team template attachments to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters template attachments by team template IDs */
		team_template_id?: Array<number>;
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
	};
	'teamTemplates.create': {
		/** The title of the email content. */
		title?: string;
		/** The subject line of the email content. */
		subject?: string;
		/** The main body of the email content. */
		body?: string;
		/** Indicates if open tracking is enabled for the email. */
		open_tracking?: boolean;
		/** Indicates if click tracking is enabled for the email. */
		click_tracking?: boolean;
		/** A list of attachment IDs to associate with the email template. */
		attachment_ids?: Array<number>;
		/** The ID of the user to create the team template for. Requires team admin permissions. When not provided, defaults to the authenticated user. */
		owner_id?: number;
	};
	'teamTemplates.get': {
		/** Team Template ID */
		id: string;
		/** Optionally will return the templates with the current user's email signature */
		include_signature?: boolean;
	};
	'teamTemplates.list': {
		/** IDs of team templates to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<string>;
		/** Filters email templates by title or subject */
		search?: string;
		/** Filters email templates by tags applied to the template by tag ID, not to exceed 100 IDs */
		tag_ids?: Array<number>;
		/** Filters team templates by tags applied to the template, not to exceed 100 tags */
		tag?: Array<string>;
		/** Filters email templates to include archived templates or not */
		include_archived_templates?: boolean;
		/** Key to sort on, must be one of: created_at, updated_at, last_used_at. Defaults to updated_at */
		sort_by?: 'created_at' | 'updated_at' | 'last_used_at';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Specifies whether the max limit of 10k records should be applied to pagination counts. Affects the total_count and total_pages data */
		limit_paging_counts?: boolean;
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are greater than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
			/** Returns all matching records that are less than the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
		};
	};
	'teamTemplates.update': {
		/** Template ID */
		id: string;
		/** The title of the email content. */
		title?: string;
		/** The subject line of the email content. */
		subject?: string;
		/** The main body of the email content. */
		body?: string;
		/** Indicates if open tracking is enabled for the email. */
		open_tracking?: boolean;
		/** Indicates if click tracking is enabled for the email. */
		click_tracking?: boolean;
		/** A list of attachment IDs to associate with the email template. */
		attachment_ids?: Array<number>;
		/** The ID of the user to transfer ownership of the team template to. Requires team admin permissions. */
		owner_id?: number;
	};
	'transcriptions.get': {
		/** Transcription ID */
		id: string;
	};
	'transcriptions.getArtifact': {
		/** Transcription ID */
		id: string;
	};
	'transcriptions.list': {
		/** Filter transcriptions by language code of the transcription, this is the language of the conversation */
		language_code?:
			| 'en-AU'
			| 'en-AB'
			| 'en-GB'
			| 'en-IN'
			| 'en-IE'
			| 'en-NZ'
			| 'en-ZA'
			| 'en-US'
			| 'en-WL'
			| 'es-ES'
			| 'es-US'
			| 'nl-NL'
			| 'it-IT'
			| 'fr-FR'
			| 'fr-CA'
			| 'de-DE'
			| 'de-CH';
		/** Filter transcriptions by identifiers. This parameter can be use to get multiple transcriptions by their identifiers */
		ids?: Array<string>;
		/** Sort by field, this is the field that the results will be sorted by. Defaults to created_at */
		sort_by?: 'created_at' | 'updated_at';
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Range filter on created_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `created_at[gt]=...`). */
		created_at?: {
			/** Returns all matching records that are less than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
			/** Returns all matching records that are greater than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
		};
		/** Range filter on updated_at: any of `gt`, `gte`, `lt`, `lte` with an ISO 8601 timestamp (sent as `updated_at[gt]=...`). */
		updated_at?: {
			/** Returns all matching records that are less than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lt?: string;
			/** Returns all matching records that are less than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			lte?: string;
			/** Returns all matching records that are greater than to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gt?: string;
			/** Returns all matching records that are greater than or equal to the provided iso8601 timestamp. The comparison is done using microsecond precision. */
			gte?: string;
		};
	};
	'transcriptions.listSentences': {
		/** Transcription ID */
		id: string;
		/** How many records to show per page in the range [1, 100]. Defaults to 25 */
		per_page?: number;
		/** The current page to fetch results from. Defaults to 1. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
	};
	'users.get': {
		/** User ID or User GUID */
		id: string;
	};
	'users.list': {
		/** IDs of users to fetch. If a record can't be found, that record won't be returned and your request will be successful */
		ids?: Array<number>;
		/** Filters list to only include guids */
		guid?: Array<string>;
		/** Filters users by group_id. An additional value of "_is_null" can be passed to filter users that are not in a group */
		group_id?: Array<string>;
		/** Filters users by role_id */
		role_id?: Array<string>;
		/** Space-separated list of keywords used to find case-insensitive substring matches against First Name, Last Name, or Email */
		search?: string;
		/** Array of email addresses to search for exact matches */
		emails?: Array<string>;
		/** Filters users based on active attribute. Defaults to not applied */
		active?: boolean;
		/** Defaults to true. When true, only shows users that are actionable based on the team's privacy settings. When false, shows all users on the team, even if you can't take action on that user. Deactivated users are also included when false. */
		visible_only?: boolean;
		/** How many users to show per page in the range [1, 100]. Defaults to 25. Results are only paginated if the page parameter is defined */
		per_page?: number;
		/** The current page to fetch users from. Defaults to returning all users. Pages above 100 cost more of the team's 600 points a minute (3 points each for pages 101-150, 8 up to 250, 10 up to 500, 30 above); read long lists with an `updated_at` range instead. */
		page?: number;
		/** Whether to include total_pages and total_count in the metadata. Defaults to false */
		include_paging_counts?: boolean;
		/** Filters users based on if they have a crm user mapped or not. */
		has_crm_user?: boolean;
		/** Filters users based on assigned work_country. */
		work_country?: Array<string>;
		/** Filters users based on assigned license. */
		seat_package?: Array<string>;
		/** Filters users based on managing the Automation Rules. */
		managed_ar?: boolean;
		/** Filters users based on the manager's user_guid */
		manager_user_guid?: Array<string>;
		/** Filters users based on specific permissions. */
		permissions?: Array<string>;
		/** Filters users based on last login time */
		last_login?: string;
		/** Filters users by calendar connection status. When true, returns only users with a connected calendar. When false, returns only users without a connected calendar. */
		calendar_connection_status?: boolean;
		/** Whether to include calendar connection status in the response. Defaults to false. When true, adds a calendar_connection_status object to each user in the response that includes booleans for whether the user has a calendar connected and whether that calendar connection is valid */
		include_calendar_connection_status?: boolean;
		/** Key to sort on, must be one of: id, seat_package, email, name, group, last_login, role. Defaults to id */
		sort_by?:
			| 'id'
			| 'seat_package'
			| 'email'
			| 'name'
			| 'group'
			| 'last_login'
			| 'role';
		/** Direction to sort in, must be one of: ASC, DESC. Defaults to DESC */
		sort_direction?: 'ASC' | 'DESC';
	};
	'users.update': {
		/** User ID or User GUID */
		id: string;
		/** Active status of the user's account */
		active?: boolean;
		/** The user's work country (alpha-2 code) */
		work_country?: string;
		/** Role assigned to the user. Must be one of: Admin, User, or a custom role ID */
		role_id?: string;
		/** Group assigned to the user */
		group_id?: number;
		/** Seat package assigned to the user */
		seat_package?: string;
		/** Manager user guid */
		manager_user_guid?: string;
	};
	'webhookSubscriptions.create': {
		/** Type of event the subscription is for. Visit the "Event Types" section of the webhooks page to find a list of supported event types. */
		event_type:
			| 'account_created'
			| 'account_deleted'
			| 'account_updated'
			| 'bulk_job_completed'
			| 'cadence_created'
			| 'cadence_deleted'
			| 'cadence_membership_created'
			| 'cadence_membership_updated'
			| 'cadence_updated'
			| 'call_created'
			| 'call_data_record_created'
			| 'call_data_record_updated'
			| 'call_updated'
			| 'conversation_created'
			| 'conversation_recording_created'
			| 'conversation_transcript_created'
			| 'email_updated'
			| 'email_with_body_and_subject_updated'
			| 'meeting_booked'
			| 'meeting_updated'
			| 'note_created'
			| 'note_deleted'
			| 'note_updated'
			| 'person_created'
			| 'person_deleted'
			| 'person_updated'
			| 'step_created'
			| 'step_deleted'
			| 'step_updated'
			| 'success_created'
			| 'task_completed'
			| 'task_created'
			| 'task_deleted'
			| 'task_updated'
			| 'user_created'
			| 'user_updated';
		/** URL for your callback handler */
		callback_url: string;
	};
	'webhookSubscriptions.delete': {
		/** The id of the Webhook Subscription to delete */
		id: number;
	};
	'webhookSubscriptions.get': {
		/** The id for the Webhook Subscription */
		id: number;
	};
	'webhookSubscriptions.list': {
		/** Filters webhook subscriptions by whether is enabled or not. */
		enabled?: boolean;
	};
	'webhookSubscriptions.update': {
		/** The Webhook Suscription id to update */
		id: number;
		/** Enable or disable the webhook subscription */
		enabled?: boolean;
	};
};

export type SalesloftOperationOutputs = {
	'accountStages.get': {
		data?: {
			/** ID of Account Stage */
			id?: number | null;
			/** Name of Account Stage */
			name?: string | null;
			/** Datetime of when the Account Stage was created */
			created_at?: string | null;
			/** Datetime of when the Account Stage was last updated */
			updated_at?: string | null;
			/** Order of Account Stage */
			order?: number | null;
			/** Flag signalizing whether the Account Stage is active */
			active?: boolean | null;
		} | null;
	};
	'accountStages.list': {
		data?: Array<{
			/** ID of Account Stage */
			id?: number | null;
			/** Name of Account Stage */
			name?: string | null;
			/** Datetime of when the Account Stage was created */
			created_at?: string | null;
			/** Datetime of when the Account Stage was last updated */
			updated_at?: string | null;
			/** Order of Account Stage */
			order?: number | null;
			/** Flag signalizing whether the Account Stage is active */
			active?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'accountTeamMemberRoles.list': {
		data?: Array<{
			/** ID of CRM Account Team Member Role */
			id?: number | null;
			/** Name of CRM Account Team Member Role */
			name?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'accountTiers.get': {
		data?: {
			/** ID of Account Tier */
			id?: number | null;
			/** Name of the Account Tier */
			name?: string | null;
			/** The order of the account tier */
			order?: number | null;
			/** Datetime of when the Account Tier was created */
			created_at?: string | null;
			/** Datetime of when the Account Tier was last updated */
			updated_at?: string | null;
			/** Flag signalizing whether the Person Stage is active */
			active?: boolean | null;
		} | null;
	};
	'accountTiers.list': {
		data?: Array<{
			/** ID of Account Tier */
			id?: number | null;
			/** Name of the Account Tier */
			name?: string | null;
			/** The order of the account tier */
			order?: number | null;
			/** Datetime of when the Account Tier was created */
			created_at?: string | null;
			/** Datetime of when the Account Tier was last updated */
			updated_at?: string | null;
			/** Flag signalizing whether the Person Stage is active */
			active?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'accounts.create': {
		data?: {
			/** ID of Account */
			id?: number | null;
			/** Datetime of when the Account was created */
			created_at?: string | null;
			/** Datetime of when the Account was last updated */
			updated_at?: string | null;
			/** Datetime of when the Account was archived, if archived */
			archived_at?: string | null;
			/** Account Full Name */
			name?: string | null;
			/** Website domain, not a fully qualified URI */
			domain?: string | null;
			/** Conversational name of the Account */
			conversational_name?: string | null;
			/** Description */
			description?: string | null;
			/** Phone number without formatting */
			phone?: string | null;
			/** Website */
			website?: string | null;
			/** Full LinkedIn url */
			linkedin_url?: string | null;
			/** Twitter handle, with @ */
			twitter_handle?: string | null;
			/** Street name and number */
			street?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Postal code */
			postal_code?: string | null;
			/** Country */
			country?: string | null;
			/** Time locale */
			locale?: string | null;
			/** Industry */
			industry?: string | null;
			/** Type of the Account's company */
			company_type?: string | null;
			/** Date or year of founding */
			founded?: string | null;
			/** Estimated revenue range */
			revenue_range?: string | null;
			/** Estimated number of people in employment */
			size?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from the CRM */
			owner_crm_id?: string | null;
			/** Prospector engagement score for this account, normalized on a scale of 0.0 to 5.0. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_score?: string | null;
			/** Prospector engagement level for this account, derived from prospector_engagement_score. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_level?: string | null;
			/** Datetime this Account was last contacted */
			last_contacted_at?: string | null;
			/** The type of the last touch to this Account. Can be call, email, other */
			last_contacted_type?: string | null;
			/** Whether this company has opted out of communications. Do not contact someone at this company when this is set to true */
			do_not_contact?: boolean | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** Filters by accounts matching all given user relationship fields, _is_null or _unmapped can be passed to filter accounts with null or unmapped user relationship values */
			user_relationships?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this Account */
			tags?: Array<string> | null;
			counts?: {
				/** Number of people in SalesLoft associated with this Account */
				people?: number | null;
			} | null;
			/** User that is marked as the owner of this Account */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that created this Account */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this Account */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person who was last contacted at this Account */
			last_contacted_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Company Stage that this Account has set. This is referred to as Account Stage in other parts of the API. When sorting by account_stage, the company stage's order is used */
			company_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Account Tier that this Account has set */
			account_tier?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'accounts.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': {
		data?: {
			/** ID of Account */
			id?: number | null;
			/** Datetime of when the Account was created */
			created_at?: string | null;
			/** Datetime of when the Account was last updated */
			updated_at?: string | null;
			/** Datetime of when the Account was archived, if archived */
			archived_at?: string | null;
			/** Account Full Name */
			name?: string | null;
			/** Website domain, not a fully qualified URI */
			domain?: string | null;
			/** Conversational name of the Account */
			conversational_name?: string | null;
			/** Description */
			description?: string | null;
			/** Phone number without formatting */
			phone?: string | null;
			/** Website */
			website?: string | null;
			/** Full LinkedIn url */
			linkedin_url?: string | null;
			/** Twitter handle, with @ */
			twitter_handle?: string | null;
			/** Street name and number */
			street?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Postal code */
			postal_code?: string | null;
			/** Country */
			country?: string | null;
			/** Time locale */
			locale?: string | null;
			/** Industry */
			industry?: string | null;
			/** Type of the Account's company */
			company_type?: string | null;
			/** Date or year of founding */
			founded?: string | null;
			/** Estimated revenue range */
			revenue_range?: string | null;
			/** Estimated number of people in employment */
			size?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from the CRM */
			owner_crm_id?: string | null;
			/** Prospector engagement score for this account, normalized on a scale of 0.0 to 5.0. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_score?: string | null;
			/** Prospector engagement level for this account, derived from prospector_engagement_score. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_level?: string | null;
			/** Datetime this Account was last contacted */
			last_contacted_at?: string | null;
			/** The type of the last touch to this Account. Can be call, email, other */
			last_contacted_type?: string | null;
			/** Whether this company has opted out of communications. Do not contact someone at this company when this is set to true */
			do_not_contact?: boolean | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** Filters by accounts matching all given user relationship fields, _is_null or _unmapped can be passed to filter accounts with null or unmapped user relationship values */
			user_relationships?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this Account */
			tags?: Array<string> | null;
			counts?: {
				/** Number of people in SalesLoft associated with this Account */
				people?: number | null;
			} | null;
			/** User that is marked as the owner of this Account */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that created this Account */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this Account */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person who was last contacted at this Account */
			last_contacted_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Company Stage that this Account has set. This is referred to as Account Stage in other parts of the API. When sorting by account_stage, the company stage's order is used */
			company_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Account Tier that this Account has set */
			account_tier?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'accounts.list': {
		data?: Array<{
			/** ID of Account */
			id?: number | null;
			/** Datetime of when the Account was created */
			created_at?: string | null;
			/** Datetime of when the Account was last updated */
			updated_at?: string | null;
			/** Datetime of when the Account was archived, if archived */
			archived_at?: string | null;
			/** Account Full Name */
			name?: string | null;
			/** Website domain, not a fully qualified URI */
			domain?: string | null;
			/** Conversational name of the Account */
			conversational_name?: string | null;
			/** Description */
			description?: string | null;
			/** Phone number without formatting */
			phone?: string | null;
			/** Website */
			website?: string | null;
			/** Full LinkedIn url */
			linkedin_url?: string | null;
			/** Twitter handle, with @ */
			twitter_handle?: string | null;
			/** Street name and number */
			street?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Postal code */
			postal_code?: string | null;
			/** Country */
			country?: string | null;
			/** Time locale */
			locale?: string | null;
			/** Industry */
			industry?: string | null;
			/** Type of the Account's company */
			company_type?: string | null;
			/** Date or year of founding */
			founded?: string | null;
			/** Estimated revenue range */
			revenue_range?: string | null;
			/** Estimated number of people in employment */
			size?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from the CRM */
			owner_crm_id?: string | null;
			/** Prospector engagement score for this account, normalized on a scale of 0.0 to 5.0. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_score?: string | null;
			/** Prospector engagement level for this account, derived from prospector_engagement_score. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_level?: string | null;
			/** Datetime this Account was last contacted */
			last_contacted_at?: string | null;
			/** The type of the last touch to this Account. Can be call, email, other */
			last_contacted_type?: string | null;
			/** Whether this company has opted out of communications. Do not contact someone at this company when this is set to true */
			do_not_contact?: boolean | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** Filters by accounts matching all given user relationship fields, _is_null or _unmapped can be passed to filter accounts with null or unmapped user relationship values */
			user_relationships?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this Account */
			tags?: Array<string> | null;
			counts?: {
				/** Number of people in SalesLoft associated with this Account */
				people?: number | null;
			} | null;
			/** User that is marked as the owner of this Account */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that created this Account */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this Account */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person who was last contacted at this Account */
			last_contacted_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Company Stage that this Account has set. This is referred to as Account Stage in other parts of the API. When sorting by account_stage, the company stage's order is used */
			company_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Account Tier that this Account has set */
			account_tier?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'accounts.listTypes': {
		data?: Array<{
			/** Name of Account Type */
			name?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'accounts.update': {
		data?: {
			/** ID of Account */
			id?: number | null;
			/** Datetime of when the Account was created */
			created_at?: string | null;
			/** Datetime of when the Account was last updated */
			updated_at?: string | null;
			/** Datetime of when the Account was archived, if archived */
			archived_at?: string | null;
			/** Account Full Name */
			name?: string | null;
			/** Website domain, not a fully qualified URI */
			domain?: string | null;
			/** Conversational name of the Account */
			conversational_name?: string | null;
			/** Description */
			description?: string | null;
			/** Phone number without formatting */
			phone?: string | null;
			/** Website */
			website?: string | null;
			/** Full LinkedIn url */
			linkedin_url?: string | null;
			/** Twitter handle, with @ */
			twitter_handle?: string | null;
			/** Street name and number */
			street?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Postal code */
			postal_code?: string | null;
			/** Country */
			country?: string | null;
			/** Time locale */
			locale?: string | null;
			/** Industry */
			industry?: string | null;
			/** Type of the Account's company */
			company_type?: string | null;
			/** Date or year of founding */
			founded?: string | null;
			/** Estimated revenue range */
			revenue_range?: string | null;
			/** Estimated number of people in employment */
			size?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from the CRM */
			owner_crm_id?: string | null;
			/** Prospector engagement score for this account, normalized on a scale of 0.0 to 5.0. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_score?: string | null;
			/** Prospector engagement level for this account, derived from prospector_engagement_score. For the customers that do not opt-in to account engagement scoring, it will always be null */
			prospector_engagement_level?: string | null;
			/** Datetime this Account was last contacted */
			last_contacted_at?: string | null;
			/** The type of the last touch to this Account. Can be call, email, other */
			last_contacted_type?: string | null;
			/** Whether this company has opted out of communications. Do not contact someone at this company when this is set to true */
			do_not_contact?: boolean | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** Filters by accounts matching all given user relationship fields, _is_null or _unmapped can be passed to filter accounts with null or unmapped user relationship values */
			user_relationships?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this Account */
			tags?: Array<string> | null;
			counts?: {
				/** Number of people in SalesLoft associated with this Account */
				people?: number | null;
			} | null;
			/** User that is marked as the owner of this Account */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that created this Account */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this Account */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person who was last contacted at this Account */
			last_contacted_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Company Stage that this Account has set. This is referred to as Account Stage in other parts of the API. When sorting by account_stage, the company stage's order is used */
			company_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Account Tier that this Account has set */
			account_tier?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'accounts.upsert': {
		data?: {
			/** The type of upsert. One of: create, update */
			upsert_type?: string | null;
			account?: {
				/** ID of Account */
				id?: number | null;
				/** Datetime of when the Account was created */
				created_at?: string | null;
				/** Datetime of when the Account was last updated */
				updated_at?: string | null;
				/** Datetime of when the Account was archived, if archived */
				archived_at?: string | null;
				/** Account Full Name */
				name?: string | null;
				/** Website domain, not a fully qualified URI */
				domain?: string | null;
				/** Conversational name of the Account */
				conversational_name?: string | null;
				/** Description */
				description?: string | null;
				/** Phone number without formatting */
				phone?: string | null;
				/** Website */
				website?: string | null;
				/** Full LinkedIn url */
				linkedin_url?: string | null;
				/** Twitter handle, with @ */
				twitter_handle?: string | null;
				/** Street name and number */
				street?: string | null;
				/** City */
				city?: string | null;
				/** State */
				state?: string | null;
				/** Postal code */
				postal_code?: string | null;
				/** Country */
				country?: string | null;
				/** Time locale */
				locale?: string | null;
				/** Industry */
				industry?: string | null;
				/** Type of the Account's company */
				company_type?: string | null;
				/** Date or year of founding */
				founded?: string | null;
				/** Estimated revenue range */
				revenue_range?: string | null;
				/** Estimated number of people in employment */
				size?: string | null;
				/** CRM ID */
				crm_id?: string | null;
				/** CRM url */
				crm_url?: string | null;
				/** CRM object type */
				crm_object_type?: string | null;
				/** Mapped owner field from the CRM */
				owner_crm_id?: string | null;
				/** Prospector engagement score for this account, normalized on a scale of 0.0 to 5.0. For the customers that do not opt-in to account engagement scoring, it will always be null */
				prospector_engagement_score?: string | null;
				/** Prospector engagement level for this account, derived from prospector_engagement_score. For the customers that do not opt-in to account engagement scoring, it will always be null */
				prospector_engagement_level?: string | null;
				/** Datetime this Account was last contacted */
				last_contacted_at?: string | null;
				/** The type of the last touch to this Account. Can be call, email, other */
				last_contacted_type?: string | null;
				/** Whether this company has opted out of communications. Do not contact someone at this company when this is set to true */
				do_not_contact?: boolean | null;
				/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
				custom_fields?: Record<string, SalesloftJsonValue> | null;
				/** Filters by accounts matching all given user relationship fields, _is_null or _unmapped can be passed to filter accounts with null or unmapped user relationship values */
				user_relationships?: Record<string, SalesloftJsonValue> | null;
				/** All tags applied to this Account */
				tags?: Array<string> | null;
				counts?: {
					/** Number of people in SalesLoft associated with this Account */
					people?: number | null;
				} | null;
				/** User that is marked as the owner of this Account */
				owner?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** User that created this Account */
				creator?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** User that last contacted this Account */
				last_contacted_by?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Person who was last contacted at this Account */
				last_contacted_person?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Company Stage that this Account has set. This is referred to as Account Stage in other parts of the API. When sorting by account_stage, the company stage's order is used */
				company_stage?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Account Tier that this Account has set */
				account_tier?: {
					id?: number | null;
					_href?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'actions.get': {
		data?: {
			/** ID of Action */
			id?: number | null;
			/** Whether this step is due */
			due?: boolean | null;
			/** Datetime of when the Action was created */
			created_at?: string | null;
			/** Datetime of when the Action was last updated */
			updated_at?: string | null;
			/** The type of this action. Valid types are: email, phone, other. New types may be added in the future. */
			type?: string | null;
			/** The current state of the person on the cadence. Possible values are: in_progress: this action has not been completed pending_activity: this action has been acted upon, but the action has not been completed. (i.e. the email is scheduled to send, but has not been delivered yet) */
			status?: string | null;
			/** When action is due */
			due_on?: string | null;
			/** ID of the multitouch group */
			multitouch_group_id?: number | null;
			/** Reasons the automated email for this action could not be scheduled, as of the last automated send attempt. Empty when there are no errors, automation has not run yet, or the action is not an automated email. detected_at is when the error was detected; it does not change while the error persists.… */
			automation_errors?: Array<Record<string, SalesloftJsonValue>> | null;
			/** The type specific action details */
			action_details?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User assigned to action */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The subject of an action */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence of an action */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The step of an action */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The task associated with an action */
			task?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'actions.list': {
		data?: Array<{
			/** ID of Action */
			id?: number | null;
			/** Whether this step is due */
			due?: boolean | null;
			/** Datetime of when the Action was created */
			created_at?: string | null;
			/** Datetime of when the Action was last updated */
			updated_at?: string | null;
			/** The type of this action. Valid types are: email, phone, other. New types may be added in the future. */
			type?: string | null;
			/** The current state of the person on the cadence. Possible values are: in_progress: this action has not been completed pending_activity: this action has been acted upon, but the action has not been completed. (i.e. the email is scheduled to send, but has not been delivered yet) */
			status?: string | null;
			/** When action is due */
			due_on?: string | null;
			/** ID of the multitouch group */
			multitouch_group_id?: number | null;
			/** Reasons the automated email for this action could not be scheduled, as of the last automated send attempt. Empty when there are no errors, automation has not run yet, or the action is not an automated email. detected_at is when the error was detected; it does not change while the error persists.… */
			automation_errors?: Array<Record<string, SalesloftJsonValue>> | null;
			/** The type specific action details */
			action_details?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User assigned to action */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The subject of an action */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence of an action */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The step of an action */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The task associated with an action */
			task?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'activities.completeAction': {
		data?: {
			/** Datetime of when the Activity was last updated */
			updated_at?: string | null;
		} | null;
	};
	'activityHistories.list': {
		data?: Array<{
			/** UUID of the user this activity is for */
			user_guid?: string | null;
			/** When this record was updated */
			updated_at?: string | null;
			/** The type of activity */
			type?: string | null;
			/** A list of tags for this activity */
			tags?: Array<string> | null;
			/** The static data for this activity */
			static_data?: Record<string, SalesloftJsonValue> | null;
			/** Type of the resource this activity is for. One of: account, person */
			resource_type?: string | null;
			/** ID of the resource this activity is for. It will be a string for the following resource types: crm_opportunity */
			resource_id?: (number | string) | null;
			/** When this record was pinned */
			pinned_at?: string | null;
			/** When this activity occurred */
			occurred_at?: string | null;
			/** ID of this activity in {type}-{id} format */
			id?: string | null;
			/** A list of remote resource names that failed to load. */
			failed_dynamic_resources?: Array<string> | null;
			/** Attributes from associated records. This is specific to the type of activity and may change over time. Not returned for create requests */
			dynamic_data?: Record<string, SalesloftJsonValue> | null;
			/** When this record was created */
			created_at?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'auditReports.create': {
		data?: {
			/** Uuid of the user who requested report */
			user_guid?: string | null;
			/** End time for Date range */
			until?: string | null;
			/** The staus of the report */
			status?: string | null;
			/** The date the report request was started */
			started_on?: string | null;
			/** Start time for Date range */
			since?: string | null;
			/** Name of user who requested report */
			requestor_name?: string | null;
			/** Email of who requested report */
			requestor_email?: string | null;
			/** Requested on date */
			requested_on?: string | null;
			/** The type of the record requested. E.G. 'Account' */
			record_type?: string | null;
			/** Salesloft object ids for record type */
			record_ids?: number | null;
			/** The name of the repor */
			name?: string | null;
			/** Primary key ID */
			id?: number | null;
			/** Any error message that was returned */
			error?: string | null;
			/** Whether or not an email notication will be sent */
			email_notification?: boolean | null;
			/** The primary source of the data. E.G. 'Database' */
			data_source?: string | null;
			/** The date the report request was completed */
			completed_on?: string | null;
			/** the user that made the audited action */
			audited_user_guids?: string | null;
			/** the action that was audited */
			actions?: string | null;
		} | null;
	};
	'auditReports.get': {
		data?: {
			/** Uuid of the user who requested report */
			user_guid?: string | null;
			/** End time for Date range */
			until?: string | null;
			/** The staus of the report */
			status?: string | null;
			/** The date the report request was started */
			started_on?: string | null;
			/** Start time for Date range */
			since?: string | null;
			/** Name of user who requested report */
			requestor_name?: string | null;
			/** Email of who requested report */
			requestor_email?: string | null;
			/** Requested on date */
			requested_on?: string | null;
			/** The type of the record requested. E.G. 'Account' */
			record_type?: string | null;
			/** Salesloft object ids for record type */
			record_ids?: number | null;
			/** The name of the repor */
			name?: string | null;
			/** Primary key ID */
			id?: number | null;
			/** Any error message that was returned */
			error?: string | null;
			/** Whether or not an email notication will be sent */
			email_notification?: boolean | null;
			/** The download url from aws */
			download_url?: string | null;
			/** The primary source of the data. E.G. 'Database' */
			data_source?: string | null;
			/** The date the report request was completed */
			completed_on?: string | null;
			/** the user that made the audited action */
			audited_user_guids?: string | null;
			/** the action that was audited */
			actions?: string | null;
		} | null;
	};
	'auditReports.list': {
		data?: Array<{
			/** Uuid of the user who requested report */
			user_guid?: string | null;
			/** End time for Date range */
			until?: string | null;
			/** The staus of the report */
			status?: string | null;
			/** The date the report request was started */
			started_on?: string | null;
			/** Start time for Date range */
			since?: string | null;
			/** Name of user who requested report */
			requestor_name?: string | null;
			/** Email of who requested report */
			requestor_email?: string | null;
			/** Requested on date */
			requested_on?: string | null;
			/** The type of the record requested. E.G. 'Account' */
			record_type?: string | null;
			/** Salesloft object ids for record type */
			record_ids?: number | null;
			/** The name of the repor */
			name?: string | null;
			/** Primary key ID */
			id?: number | null;
			/** Any error message that was returned */
			error?: string | null;
			/** Whether or not an email notication will be sent */
			email_notification?: boolean | null;
			/** The primary source of the data. E.G. 'Database' */
			data_source?: string | null;
			/** The date the report request was completed */
			completed_on?: string | null;
			/** the user that made the audited action */
			audited_user_guids?: string | null;
			/** the action that was audited */
			actions?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'bulkJobs.addJobData': {
		data?: {
			/** Number of records created */
			records?: number | null;
		} | null;
	};
	'bulkJobs.cancel': {
		data?: {
			/** When this bulk job was updated */
			updated_at?: string | null;
			/** Type of the Bulk Job. */
			type?: string | null;
			/** Number of total records for this Bulk Job */
			total?: number | null;
			/** State of the Bulk Job. Must be one of: open, executing, done. */
			state?: string | null;
			/** When this bulk job started processing. null until bulk job is done */
			started_at?: string | null;
			/** Scopes */
			scopes?: Array<string> | null;
			/** Whether the Bulk Job is ready to be executed */
			ready_to_execute?: boolean | null;
			/** Number of processed records at the time of request for this Bulk Job */
			processed?: number | null;
			/** Name of this Bulk Job */
			name?: string | null;
			/** When this bulk job was marked as ready to execute */
			marked_ready_at?: string | null;
			/** ID of this Bulk Job */
			id?: number | null;
			/** When this bulk job finished processing */
			finished_at?: string | null;
			/** Number of errored records at the time of request for this Bulk Job */
			errors?: number | null;
			/** When this bulk job was created */
			created_at?: string | null;
		} | null;
	};
	'bulkJobs.create': {
		data?: {
			/** When this bulk job was updated */
			updated_at?: string | null;
			/** Type of the Bulk Job. */
			type?: string | null;
			/** Number of total records for this Bulk Job */
			total?: number | null;
			/** State of the Bulk Job. Must be one of: open, executing, done. */
			state?: string | null;
			/** When this bulk job started processing. null until bulk job is done */
			started_at?: string | null;
			/** Scopes */
			scopes?: Array<string> | null;
			/** Whether the Bulk Job is ready to be executed */
			ready_to_execute?: boolean | null;
			/** Number of processed records at the time of request for this Bulk Job */
			processed?: number | null;
			/** Name of this Bulk Job */
			name?: string | null;
			/** When this bulk job was marked as ready to execute */
			marked_ready_at?: string | null;
			/** ID of this Bulk Job */
			id?: number | null;
			/** When this bulk job finished processing */
			finished_at?: string | null;
			/** Number of errored records at the time of request for this Bulk Job */
			errors?: number | null;
			/** When this bulk job was created */
			created_at?: string | null;
		} | null;
	};
	'bulkJobs.get': {
		data?: {
			/** When this bulk job was updated */
			updated_at?: string | null;
			/** Type of the Bulk Job. */
			type?: string | null;
			/** Number of total records for this Bulk Job */
			total?: number | null;
			/** State of the Bulk Job. Must be one of: open, executing, done. */
			state?: string | null;
			/** When this bulk job started processing. null until bulk job is done */
			started_at?: string | null;
			/** Scopes */
			scopes?: Array<string> | null;
			/** Whether the Bulk Job is ready to be executed */
			ready_to_execute?: boolean | null;
			/** Number of processed records at the time of request for this Bulk Job */
			processed?: number | null;
			/** Name of this Bulk Job */
			name?: string | null;
			/** When this bulk job was marked as ready to execute */
			marked_ready_at?: string | null;
			/** ID of this Bulk Job */
			id?: number | null;
			/** When this bulk job finished processing */
			finished_at?: string | null;
			/** Number of errored records at the time of request for this Bulk Job */
			errors?: number | null;
			/** When this bulk job was created */
			created_at?: string | null;
		} | null;
	};
	'bulkJobs.list': {
		data?: Array<{
			/** When this bulk job was updated */
			updated_at?: string | null;
			/** Type of the Bulk Job. */
			type?: string | null;
			/** Number of total records for this Bulk Job */
			total?: number | null;
			/** State of the Bulk Job. Must be one of: open, executing, done. */
			state?: string | null;
			/** When this bulk job started processing. null until bulk job is done */
			started_at?: string | null;
			/** Scopes */
			scopes?: Array<string> | null;
			/** Whether the Bulk Job is ready to be executed */
			ready_to_execute?: boolean | null;
			/** Number of processed records at the time of request for this Bulk Job */
			processed?: number | null;
			/** Name of this Bulk Job */
			name?: string | null;
			/** When this bulk job was marked as ready to execute */
			marked_ready_at?: string | null;
			/** ID of this Bulk Job */
			id?: number | null;
			/** When this bulk job finished processing */
			finished_at?: string | null;
			/** Number of errored records at the time of request for this Bulk Job */
			errors?: number | null;
			/** When this bulk job was created */
			created_at?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'bulkJobs.listJobData': {
		data?: Array<{
			/** Status of the record that was processed. Will be one of: success, error */
			status?: string | null;
			/** The object containing the resulting resource from performing the bulk action on this record */
			resource?: Record<string, SalesloftJsonValue> | null;
			/** The data that was used to process the operation */
			record?: Record<string, SalesloftJsonValue> | null;
			/** ID of the record that was processed */
			id?: number | null;
			/** Error message for the record that was processed. Will be null if there was no error. */
			error?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'bulkJobs.listResults': {
		data?: Array<{
			/** Status of the record that was processed. Will be one of: success, error */
			status?: string | null;
			/** The object containing the resulting resource from performing the bulk action on this record */
			resource?: Record<string, SalesloftJsonValue> | null;
			/** The data that was used to process the operation */
			record?: Record<string, SalesloftJsonValue> | null;
			/** ID of the record that was processed */
			id?: number | null;
			/** Error message for the record that was processed. Will be null if there was no error. */
			error?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'bulkJobs.update': {
		data?: {
			/** When this bulk job was updated */
			updated_at?: string | null;
			/** Type of the Bulk Job. */
			type?: string | null;
			/** Number of total records for this Bulk Job */
			total?: number | null;
			/** State of the Bulk Job. Must be one of: open, executing, done. */
			state?: string | null;
			/** When this bulk job started processing. null until bulk job is done */
			started_at?: string | null;
			/** Scopes */
			scopes?: Array<string> | null;
			/** Whether the Bulk Job is ready to be executed */
			ready_to_execute?: boolean | null;
			/** Number of processed records at the time of request for this Bulk Job */
			processed?: number | null;
			/** Name of this Bulk Job */
			name?: string | null;
			/** When this bulk job was marked as ready to execute */
			marked_ready_at?: string | null;
			/** ID of this Bulk Job */
			id?: number | null;
			/** When this bulk job finished processing */
			finished_at?: string | null;
			/** Number of errored records at the time of request for this Bulk Job */
			errors?: number | null;
			/** When this bulk job was created */
			created_at?: string | null;
		} | null;
	};
	'cadenceCollections.emailExport': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'cadenceCollections.get': {
		data?: {
			/** ID of the cadence collection */
			id?: number | null;
			/** Name of the cadence collection */
			name?: string | null;
			/** Description of the cadence collection */
			description?: string | null;
			/** ID of the account that owns the collection */
			account_id?: number | null;
			/** Whether this is a team collection */
			team_collection?: boolean | null;
			/** Whether this collection is starred for the team */
			starred?: boolean | null;
			/** ID of the bounced stage setting */
			bounced_stage_setting_id?: number | null;
			/** ID of the replied stage setting */
			replied_stage_setting_id?: number | null;
			/** ID of the added stage setting */
			added_stage_setting_id?: number | null;
			/** ID of the finished stage setting */
			finished_stage_setting_id?: number | null;
			/** ID of the cadence priority */
			cadence_priority_id?: number | null;
			/** Datetime of when the collection was created */
			created_at?: string | null;
			/** Datetime of when the collection was last updated */
			updated_at?: string | null;
			/** Target daily people for the collection */
			target_daily_people?: number | null;
			/** Whether the collection is shared */
			shared?: boolean | null;
			/** Whether to remove replied people */
			remove_replied?: boolean | null;
			/** Whether to remove bounced people */
			remove_bounced?: boolean | null;
			/** Whether to remove people when a meeting is booked */
			remove_people_when_meeting_booked?: boolean | null;
			/** Whether reschedule from pause is enabled */
			reschedule_from_pause_enabled?: boolean | null;
			/** ID of the email footer */
			email_footer_id?: number | null;
			/** Whether cadence-level throttling is enabled */
			cadence_level_throttling_enabled?: boolean | null;
			/** Override maximum daily starts */
			override_max_daily_starts?: number | null;
			/** Override maximum active contacts */
			override_max_active_contacts?: number | null;
			/** Whether the collection has an opt-out link */
			has_opt_out_link?: boolean | null;
			/** Tags associated with the cadence collection */
			tags?: Array<string> | null;
			/** IDs of groups to which this cadence collection is assigned, if any */
			group_ids?: Array<number> | null;
			/** External identifier for the cadence collection */
			external_identifier?: string | null;
			/** The function of the cadence collection. Possible values are: outbound, inbound, event, renewal, nurture, other */
			cadence_function?: string | null;
			/** Number of active cadences in this collection */
			cadences_count?: number | null;
			/** Total number of people across active cadences in this collection */
			total_people_count?: number | null;
		} | null;
	};
	'cadenceCollections.getExport': {
		data?: {
			/** The content of the cadence collection */
			cadence_collection_content?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'cadenceCollections.import': {
		data?: {
			cadence_collection?: {
				/** ID of the Cadence Collection */
				id?: number | null;
			} | null;
		} | null;
	};
	'cadenceCollections.list': {
		data?: Array<{
			/** ID of the cadence collection */
			id?: number | null;
			/** Name of the cadence collection */
			name?: string | null;
			/** Description of the cadence collection */
			description?: string | null;
			/** ID of the account that owns the collection */
			account_id?: number | null;
			/** Whether this is a team collection */
			team_collection?: boolean | null;
			/** Whether this collection is starred for the team */
			starred?: boolean | null;
			/** ID of the bounced stage setting */
			bounced_stage_setting_id?: number | null;
			/** ID of the replied stage setting */
			replied_stage_setting_id?: number | null;
			/** ID of the added stage setting */
			added_stage_setting_id?: number | null;
			/** ID of the finished stage setting */
			finished_stage_setting_id?: number | null;
			/** ID of the cadence priority */
			cadence_priority_id?: number | null;
			/** Datetime of when the collection was created */
			created_at?: string | null;
			/** Datetime of when the collection was last updated */
			updated_at?: string | null;
			/** Target daily people for the collection */
			target_daily_people?: number | null;
			/** Whether the collection is shared */
			shared?: boolean | null;
			/** Whether to remove replied people */
			remove_replied?: boolean | null;
			/** Whether to remove bounced people */
			remove_bounced?: boolean | null;
			/** Whether to remove people when a meeting is booked */
			remove_people_when_meeting_booked?: boolean | null;
			/** Whether reschedule from pause is enabled */
			reschedule_from_pause_enabled?: boolean | null;
			/** ID of the email footer */
			email_footer_id?: number | null;
			/** Whether cadence-level throttling is enabled */
			cadence_level_throttling_enabled?: boolean | null;
			/** Override maximum daily starts */
			override_max_daily_starts?: number | null;
			/** Override maximum active contacts */
			override_max_active_contacts?: number | null;
			/** Whether the collection has an opt-out link */
			has_opt_out_link?: boolean | null;
			/** Tags associated with the cadence collection */
			tags?: Array<string> | null;
			/** IDs of groups to which this cadence collection is assigned, if any */
			group_ids?: Array<number> | null;
			/** External identifier for the cadence collection */
			external_identifier?: string | null;
			/** The function of the cadence collection. Possible values are: outbound, inbound, event, renewal, nurture, other */
			cadence_function?: string | null;
			/** Number of active cadences in this collection */
			cadences_count?: number | null;
			/** Total number of people across active cadences in this collection */
			total_people_count?: number | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'cadenceMemberships.bulkCreate': {
		data?: {
			/** People filter parameters accepted for processing */
			people_filter?: Record<string, SalesloftJsonValue> | null;
			/** Count of people records matches the filter */
			people_found?: number | null;
			/** Cadence to create memberships for */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User to create cadence memberships for */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'cadenceMemberships.create': {
		data?: {
			/** Cadence membership ID */
			id?: number | null;
			/** Datetime of when the person was last added to this cadence */
			added_at?: string | null;
			/** Datetime of when the person was first added to this cadence */
			created_at?: string | null;
			/** Datetime of when the record was last updated */
			updated_at?: string | null;
			/** Whether the associated person has since been deleted */
			person_deleted?: boolean | null;
			/** Whether the person is currently on the cadence */
			currently_on_cadence?: boolean | null;
			/** The current state of the person on the cadence. Possible values are: processing: The person is being processed on a cadence. Cadence-related changes cannot be made at this time staged: The person is waiting for the first step in the cadence to occur active: The cadence has begun processing this… */
			current_state?: string | null;
			/** The cadence that the person is on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence step that the person is on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The person that is on the cadence */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The user that is acting on the person in the cadence */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent action associated with the record */
			latest_action?: {
				id?: number | null;
			} | null;
			counts?: {
				/** The number of times emails sent from the cadence to the person were opened */
				views?: number | null;
				/** The number of times emails sent from the cadence to the person were clicked */
				clicks?: number | null;
				/** The number of times emails sent from the cadence to the person were replied to */
				replies?: number | null;
				/** The number of times a call was logged from the cadence to the person */
				calls?: number | null;
				/** The number of times emails were sent from the cadence to the person */
				sent_emails?: number | null;
				/** The number of times emails sent from the cadence to the person bounced */
				bounces?: number | null;
			} | null;
		} | null;
	};
	'cadenceMemberships.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'cadenceMemberships.get': {
		data?: {
			/** Cadence membership ID */
			id?: number | null;
			/** Datetime of when the person was last added to this cadence */
			added_at?: string | null;
			/** Datetime of when the person was first added to this cadence */
			created_at?: string | null;
			/** Datetime of when the record was last updated */
			updated_at?: string | null;
			/** Whether the associated person has since been deleted */
			person_deleted?: boolean | null;
			/** Whether the person is currently on the cadence */
			currently_on_cadence?: boolean | null;
			/** The current state of the person on the cadence. Possible values are: processing: The person is being processed on a cadence. Cadence-related changes cannot be made at this time staged: The person is waiting for the first step in the cadence to occur active: The cadence has begun processing this… */
			current_state?: string | null;
			/** The cadence that the person is on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence step that the person is on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The person that is on the cadence */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The user that is acting on the person in the cadence */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent action associated with the record */
			latest_action?: {
				id?: number | null;
			} | null;
			counts?: {
				/** The number of times emails sent from the cadence to the person were opened */
				views?: number | null;
				/** The number of times emails sent from the cadence to the person were clicked */
				clicks?: number | null;
				/** The number of times emails sent from the cadence to the person were replied to */
				replies?: number | null;
				/** The number of times a call was logged from the cadence to the person */
				calls?: number | null;
				/** The number of times emails were sent from the cadence to the person */
				sent_emails?: number | null;
				/** The number of times emails sent from the cadence to the person bounced */
				bounces?: number | null;
			} | null;
		} | null;
	};
	'cadenceMemberships.list': {
		data?: Array<{
			/** Cadence membership ID */
			id?: number | null;
			/** Datetime of when the person was last added to this cadence */
			added_at?: string | null;
			/** Datetime of when the person was first added to this cadence */
			created_at?: string | null;
			/** Datetime of when the record was last updated */
			updated_at?: string | null;
			/** Whether the associated person has since been deleted */
			person_deleted?: boolean | null;
			/** Whether the person is currently on the cadence */
			currently_on_cadence?: boolean | null;
			/** The current state of the person on the cadence. Possible values are: processing: The person is being processed on a cadence. Cadence-related changes cannot be made at this time staged: The person is waiting for the first step in the cadence to occur active: The cadence has begun processing this… */
			current_state?: string | null;
			/** The cadence that the person is on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence step that the person is on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The person that is on the cadence */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The user that is acting on the person in the cadence */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent action associated with the record */
			latest_action?: {
				id?: number | null;
			} | null;
			counts?: {
				/** The number of times emails sent from the cadence to the person were opened */
				views?: number | null;
				/** The number of times emails sent from the cadence to the person were clicked */
				clicks?: number | null;
				/** The number of times emails sent from the cadence to the person were replied to */
				replies?: number | null;
				/** The number of times a call was logged from the cadence to the person */
				calls?: number | null;
				/** The number of times emails were sent from the cadence to the person */
				sent_emails?: number | null;
				/** The number of times emails sent from the cadence to the person bounced */
				bounces?: number | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'cadences.activate': {
		data?: {
			/** ID of cadence */
			id?: number | null;
			/** Datetime of when the cadence was created */
			created_at?: string | null;
			/** Datetime of when the cadence was last updated */
			updated_at?: string | null;
			/** Datetime of when the cadence was archived, if archived */
			archived_at?: string | null;
			/** Date of when the cadence was last used */
			latest_active_date?: string | null;
			/** Whether this cadence is a team cadence. A team cadence is created by an admin and can be run by all users */
			team_cadence?: boolean | null;
			/** Whether this cadence is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether this cadence is archived */
			archived?: boolean | null;
			/** Whether this cadence is configured to automatically remove people who have bounced */
			remove_bounces_enabled?: boolean | null;
			/** Whether this cadence is configured to automatically remove people who have replied */
			remove_replies_enabled?: boolean | null;
			/** Whether this cadence is configured to include an opt-out link by default */
			opt_out_link_included?: boolean | null;
			/** Whether this cadence is in draft mode */
			draft?: boolean | null;
			/** Whether this cadence is an Operational Cadence. An operational cadence is only created by an admin and accounts with the correct permission */
			override_contact_restrictions?: boolean | null;
			/** ID of the cadence framework used to create steps for the cadence */
			cadence_framework_id?: number | null;
			/** Name or email of the user who archived the cadence */
			archived_by?: string | null;
			/** IDs of knowledge library documents associated with this cadence */
			knowledge_library_document_ids?: Array<number> | null;
			/** The use case of the cadence. Possible values are: outbound: Denotes an outbound cadence, typically for sales purposes inbound: Denotes an inbound sales cadence event: Denotes a cadence used for an upcoming event other: Denotes a cadence outside of the standard process */
			cadence_function?: string | null;
			/** Cadence name */
			name?: string | null;
			/** Cadence External ID */
			external_identifier?: string | null;
			/** All tags applied to this cadence */
			tags?: Array<string> | null;
			/** The state of the Cadence. Read Only. Valid states are: draft, pending_review, active, archived, expired, deleted */
			current_state?: string | null;
			/** User that created this cadence */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this cadence */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person on cadence bounces */
			bounced_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person on cadence replies */
			replied_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person is added to cadence */
			added_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person is finished with cadence */
			finished_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Priority of the cadence */
			cadence_priority?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this cadence is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			counts?: {
				/** The number of people that have ever been added to the cadence */
				cadence_people?: number | null;
				/** The number of people that have been skipped, scheduled, or advanced in a cadence */
				people_acted_on_count?: number | null;
				/** The user defined target for number of people to add to the cadence each day */
				target_daily_people?: number | null;
				/** The number of opportunities created and attributed to the cadence */
				opportunities_created?: number | null;
				/** The number of meetings booked and attributed to the cadence */
				meetings_booked?: number | null;
			} | null;
		} | null;
	};
	'cadences.bulkArchive': {
		data?: {
			/** IDs of the cadences submitted for archiving */
			cadence_ids?: Array<number> | null;
			/** IDs of visible cadences that were not submitted because they cannot be archived in their current state, such as drafts when cadence approval is disabled */
			skipped_cadence_ids?: Array<number> | null;
			/** Whether people are removed from the cadences when they are archived */
			remove_all_people?: boolean | null;
		} | null;
	};
	'cadences.emailExport': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'cadences.get': {
		data?: {
			/** ID of cadence */
			id?: number | null;
			/** Datetime of when the cadence was created */
			created_at?: string | null;
			/** Datetime of when the cadence was last updated */
			updated_at?: string | null;
			/** Datetime of when the cadence was archived, if archived */
			archived_at?: string | null;
			/** Date of when the cadence was last used */
			latest_active_date?: string | null;
			/** Whether this cadence is a team cadence. A team cadence is created by an admin and can be run by all users */
			team_cadence?: boolean | null;
			/** Whether this cadence is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether this cadence is archived */
			archived?: boolean | null;
			/** Whether this cadence is configured to automatically remove people who have bounced */
			remove_bounces_enabled?: boolean | null;
			/** Whether this cadence is configured to automatically remove people who have replied */
			remove_replies_enabled?: boolean | null;
			/** Whether this cadence is configured to include an opt-out link by default */
			opt_out_link_included?: boolean | null;
			/** Whether this cadence is in draft mode */
			draft?: boolean | null;
			/** Whether this cadence is an Operational Cadence. An operational cadence is only created by an admin and accounts with the correct permission */
			override_contact_restrictions?: boolean | null;
			/** ID of the cadence framework used to create steps for the cadence */
			cadence_framework_id?: number | null;
			/** Name or email of the user who archived the cadence */
			archived_by?: string | null;
			/** IDs of knowledge library documents associated with this cadence */
			knowledge_library_document_ids?: Array<number> | null;
			/** The use case of the cadence. Possible values are: outbound: Denotes an outbound cadence, typically for sales purposes inbound: Denotes an inbound sales cadence event: Denotes a cadence used for an upcoming event other: Denotes a cadence outside of the standard process */
			cadence_function?: string | null;
			/** Cadence name */
			name?: string | null;
			/** Cadence External ID */
			external_identifier?: string | null;
			/** All tags applied to this cadence */
			tags?: Array<string> | null;
			/** The state of the Cadence. Read Only. Valid states are: draft, pending_review, active, archived, expired, deleted */
			current_state?: string | null;
			/** User that created this cadence */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this cadence */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person on cadence bounces */
			bounced_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person on cadence replies */
			replied_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person is added to cadence */
			added_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person is finished with cadence */
			finished_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Priority of the cadence */
			cadence_priority?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this cadence is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			counts?: {
				/** The number of people that have ever been added to the cadence */
				cadence_people?: number | null;
				/** The number of people that have been skipped, scheduled, or advanced in a cadence */
				people_acted_on_count?: number | null;
				/** The user defined target for number of people to add to the cadence each day */
				target_daily_people?: number | null;
				/** The number of opportunities created and attributed to the cadence */
				opportunities_created?: number | null;
				/** The number of meetings booked and attributed to the cadence */
				meetings_booked?: number | null;
			} | null;
		} | null;
	};
	'cadences.getExport': {
		data?: {
			/** The content of the cadence */
			cadence_content?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'cadences.getStats': {
		data?: {
			/** The number of people that have ever been added to the cadence */
			cadence_people_count?: number | null;
			/** The number of people that have been skipped, scheduled, or advanced in a cadence */
			people_acted_on_count?: number | null;
			/** The number of people that are currently in the cadence */
			in_progress_people_count?: number | null;
			/** The number of emails sent in the cadence */
			sent_emails_count?: number | null;
			/** The number of emails that bounced in the cadence */
			bounced_count?: number | null;
			/** The number of emails that were successfully delivered in the cadence */
			delivered_count?: number | null;
			/** The number of calls made in the cadence */
			calls_count?: number | null;
			/** The number of emails that received a reply in the cadence */
			replied_count?: number | null;
			/** The number of links clicked in the cadence */
			clicked_count?: number | null;
			/** The number of emails that were viewed in the cadence */
			viewed_count?: number | null;
			/** The number of step groups in the cadence */
			step_group_count?: number | null;
			/** The number of due actions in the cadence */
			due_action_count?: number | null;
			/** The percentage of emails that received a reply in the cadence. */
			replied_rate?: string | null;
			/** The percentage of delivered emails where a link was clicked. */
			clicked_rate?: string | null;
			/** The percentage of emails that were viewed in the cadence. */
			viewed_rate?: string | null;
			/** The number of opportunities created and attributed to the cadence */
			meetings_booked_count?: number | null;
			/** The number of meetings booked and attributed to the cadence */
			opportunities_created_count?: number | null;
			/** The percentage of people who turned into an opportunity after being added to the cadence. */
			opportunities_created_rate?: string | null;
			/** The percentage of people who booked a meeting after being added to the cadence. */
			meetings_booked_rate?: string | null;
			/** Whether or not outcome attribution is enabled for the cadence */
			outcome_attribution_enabled?: boolean | null;
			/** The duration of the cadence in days */
			cadence_duration?: number | null;
		} | null;
	};
	'cadences.getStepGroup': {
		data?: {
			/** ID of the step group */
			id?: number | null;
			/** Datetime of when the step group was created */
			created_at?: string | null;
			/** Datetime of when the step group was last updated */
			updated_at?: string | null;
			/** Day of the cadence this step group is scheduled on */
			day?: number | null;
			/** Position of this step group within its day, starting at zero */
			order?: number | null;
			/** Whether the steps in this group are due immediately alongside the previous group */
			multitouch_enabled?: boolean | null;
			/** Whether the emails in this step group are sent automatically */
			automated?: boolean | null;
			/** Automation settings for the step group, or null when the step group is not automated. send_type is either at_time, which requires time_of_day and timezone_mode, or after_time_delay, which requires delay_time. */
			automated_settings?: Record<string, SalesloftJsonValue> | null;
			/** The cadence this step group belongs to */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The steps in this step group */
			steps?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'cadences.import': {
		data?: {
			/** Cadence affected by the import */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'cadences.list': {
		data?: Array<{
			/** ID of cadence */
			id?: number | null;
			/** Datetime of when the cadence was created */
			created_at?: string | null;
			/** Datetime of when the cadence was last updated */
			updated_at?: string | null;
			/** Datetime of when the cadence was archived, if archived */
			archived_at?: string | null;
			/** Date of when the cadence was last used */
			latest_active_date?: string | null;
			/** Whether this cadence is a team cadence. A team cadence is created by an admin and can be run by all users */
			team_cadence?: boolean | null;
			/** Whether this cadence is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether this cadence is archived */
			archived?: boolean | null;
			/** Whether this cadence is configured to automatically remove people who have bounced */
			remove_bounces_enabled?: boolean | null;
			/** Whether this cadence is configured to automatically remove people who have replied */
			remove_replies_enabled?: boolean | null;
			/** Whether this cadence is configured to include an opt-out link by default */
			opt_out_link_included?: boolean | null;
			/** Whether this cadence is in draft mode */
			draft?: boolean | null;
			/** Whether this cadence is an Operational Cadence. An operational cadence is only created by an admin and accounts with the correct permission */
			override_contact_restrictions?: boolean | null;
			/** ID of the cadence framework used to create steps for the cadence */
			cadence_framework_id?: number | null;
			/** Name or email of the user who archived the cadence */
			archived_by?: string | null;
			/** IDs of knowledge library documents associated with this cadence */
			knowledge_library_document_ids?: Array<number> | null;
			/** The use case of the cadence. Possible values are: outbound: Denotes an outbound cadence, typically for sales purposes inbound: Denotes an inbound sales cadence event: Denotes a cadence used for an upcoming event other: Denotes a cadence outside of the standard process */
			cadence_function?: string | null;
			/** Cadence name */
			name?: string | null;
			/** Cadence External ID */
			external_identifier?: string | null;
			/** All tags applied to this cadence */
			tags?: Array<string> | null;
			/** The state of the Cadence. Read Only. Valid states are: draft, pending_review, active, archived, expired, deleted */
			current_state?: string | null;
			/** User that created this cadence */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this cadence */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person on cadence bounces */
			bounced_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person on cadence replies */
			replied_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person is added to cadence */
			added_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Stage set when person is finished with cadence */
			finished_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Priority of the cadence */
			cadence_priority?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this cadence is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			counts?: {
				/** The number of people that have ever been added to the cadence */
				cadence_people?: number | null;
				/** The number of people that have been skipped, scheduled, or advanced in a cadence */
				people_acted_on_count?: number | null;
				/** The user defined target for number of people to add to the cadence each day */
				target_daily_people?: number | null;
				/** The number of opportunities created and attributed to the cadence */
				opportunities_created?: number | null;
				/** The number of meetings booked and attributed to the cadence */
				meetings_booked?: number | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'cadences.listStepGroups': {
		data?: Array<{
			/** ID of the step group */
			id?: number | null;
			/** Datetime of when the step group was created */
			created_at?: string | null;
			/** Datetime of when the step group was last updated */
			updated_at?: string | null;
			/** Day of the cadence this step group is scheduled on */
			day?: number | null;
			/** Position of this step group within its day, starting at zero */
			order?: number | null;
			/** Whether the steps in this group are due immediately alongside the previous group */
			multitouch_enabled?: boolean | null;
			/** Whether the emails in this step group are sent automatically */
			automated?: boolean | null;
			/** Automation settings for the step group, or null when the step group is not automated. send_type is either at_time, which requires time_of_day and timezone_mode, or after_time_delay, which requires delay_time. */
			automated_settings?: Record<string, SalesloftJsonValue> | null;
			/** The cadence this step group belongs to */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The steps in this step group */
			steps?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'calendarEvents.availability': {
		data?: {
			/** Calendar date of availability window */
			calendar_date?: string | null;
			/** Duration of meeting request in minutes */
			meeting_duration?: number | null;
			/** Number of available windows */
			total_available_count?: number | null;
			/** Availability Windows */
			calendar_available_times?: Array<{
				/** Window start time */
				start_time?: string | null;
				/** Window end time */
				end_time?: string | null;
				/** Number of windows available */
				available_count?: number | null;
				/** Available slots */
				slots?: Array<Record<string, SalesloftJsonValue>> | null;
			}> | null;
		} | null;
	};
	'calendarEvents.create': {
		data?: {
			/** iCalendar UID of the calendar event linked to the Conversation */
			i_cal_uid?: string | null;
		} | null;
	};
	'calendarEvents.list': {
		data?: Array<{
			/** INTERNAL: The ID of the recurring event series master event. This field is omitted for single events or instances of recurring events. */
			series_master_event_id?: string | null;
			/** The attendees of the calendar event. */
			attendees?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Previous values of the calendar event fields before the last update. */
			previous_values?: Record<string, SalesloftJsonValue> | null;
			/** Title of the calendar event */
			title?: string | null;
			/** Creation time of the calendar event. */
			created_at?: string | null;
			/** The IANA time zone identifier of the calendar event (e.g. the recurrence time zone for a series). Omitted when the provider does not supply a time zone. */
			time_zone?: string | null;
			/** The organizer email of the calendar event. */
			organizer?: string | null;
			/** Specifies how often a recurring event repeats (Daily, Weekly, Monthly, Yearly). This field is omitted for single events or instances of recurring events. */
			recurring_interval?: string | null;
			/** Raw body content from Microsoft calendar events */
			body_html?: string | null;
			/** Calendar ID of the user calendar. */
			calendar_id?: string | null;
			/** Busy/free status of the calendar event */
			busy?: boolean | null;
			/** The conference-related information, such as details of a Google Meet conference. */
			conference_data?: Record<string, SalesloftJsonValue> | null;
			/** The status of the calendar event. It can be empty for non-google events. */
			status?: string | null;
			/** Out-of-office properties for Google Calendar out-of-office events. Contains decline message and auto decline mode. */
			out_of_office_properties?: Record<string, SalesloftJsonValue> | null;
			/** The canceled date of the calendar event. */
			canceled_at?: string | null;
			/** Whether the calendar event is a recurring event. */
			recurring?: boolean | null;
			/** The provider of the calendar event. */
			provider?: string | null;
			/** The meeting join URL (e.g. Google Meet or Microsoft Teams link), if available. */
			meeting_link?: string | null;
			/** Last modification time of the calendar event. */
			updated_at?: string | null;
			/** Calendar event unique identifier (iCalUID) */
			i_cal_uid?: string | null;
			/** Whether the calendar event is an all-day event. */
			all_day?: boolean | null;
			/** Tenant ID of the user calendar */
			tenant_id?: number | null;
			/** Whether the action on this calendar event was performed by the organizer of the event. False when a non-organizer attendee removes the event from their calendar (e.g. 'this and following' decline). */
			is_performed_by_organizer?: boolean | null;
			/** The creator email of the calendar event. */
			creator?: string | null;
			/** Description of the calendar event */
			description?: string | null;
			/** The calendar event original ID from calendar provider */
			id?: string | null;
			/** The timestamp of the last occurrence in a series of recurring events. */
			last_occurrence_at?: string | null;
			/** List of RRULE for a recurring event, as specified in RFC5545. This field is omitted for single events or instances of recurring events. */
			recurrence?: Array<string> | null;
			/** The (inclusive) start time of the calendar event. */
			start_time?: string | null;
			/** An absolute link to this calendar event in the Google Calendar Web UI. */
			html_link?: string | null;
			/** The (exclusive) end time of the calendar event. */
			end_time?: string | null;
			/** User GUID of the user calendar. */
			user_guid?: string | null;
			/** Extended properties of the calendar event. */
			extended_properties?: Record<string, SalesloftJsonValue> | null;
			/** Location of the calendar event */
			location?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'calendarEvents.listWithRecurring': {
		data?: Array<{
			/** INTERNAL: The ID of the recurring event series master event. This field is omitted for single events or instances of recurring events. */
			series_master_event_id?: string | null;
			/** The attendees of the calendar event. */
			attendees?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Previous values of the calendar event fields before the last update. */
			previous_values?: Record<string, SalesloftJsonValue> | null;
			/** Title of the calendar event */
			title?: string | null;
			/** Creation time of the calendar event. */
			created_at?: string | null;
			/** The IANA time zone identifier of the calendar event (e.g. the recurrence time zone for a series). Omitted when the provider does not supply a time zone. */
			time_zone?: string | null;
			/** The organizer email of the calendar event. */
			organizer?: string | null;
			/** Specifies how often a recurring event repeats (Daily, Weekly, Monthly, Yearly). This field is omitted for single events or instances of recurring events. */
			recurring_interval?: string | null;
			/** Raw body content from Microsoft calendar events */
			body_html?: string | null;
			/** Calendar ID of the user calendar. */
			calendar_id?: string | null;
			/** Busy/free status of the calendar event */
			busy?: boolean | null;
			/** The conference-related information, such as details of a Google Meet conference. */
			conference_data?: Record<string, SalesloftJsonValue> | null;
			/** The status of the calendar event. It can be empty for non-google events. */
			status?: string | null;
			/** Out-of-office properties for Google Calendar out-of-office events. Contains decline message and auto decline mode. */
			out_of_office_properties?: Record<string, SalesloftJsonValue> | null;
			/** The canceled date of the calendar event. */
			canceled_at?: string | null;
			/** Whether the calendar event is a recurring event. */
			recurring?: boolean | null;
			/** The provider of the calendar event. */
			provider?: string | null;
			/** The meeting join URL (e.g. Google Meet or Microsoft Teams link), if available. */
			meeting_link?: string | null;
			/** Last modification time of the calendar event. */
			updated_at?: string | null;
			/** Calendar event unique identifier (iCalUID) */
			i_cal_uid?: string | null;
			/** Whether the calendar event is an all-day event. */
			all_day?: boolean | null;
			/** Tenant ID of the user calendar */
			tenant_id?: number | null;
			/** Whether the action on this calendar event was performed by the organizer of the event. False when a non-organizer attendee removes the event from their calendar (e.g. 'this and following' decline). */
			is_performed_by_organizer?: boolean | null;
			/** The creator email of the calendar event. */
			creator?: string | null;
			/** Description of the calendar event */
			description?: string | null;
			/** The calendar event original ID from calendar provider */
			id?: string | null;
			/** The timestamp of the last occurrence in a series of recurring events. */
			last_occurrence_at?: string | null;
			/** List of RRULE for a recurring event, as specified in RFC5545. This field is omitted for single events or instances of recurring events. */
			recurrence?: Array<string> | null;
			/** The (inclusive) start time of the calendar event. */
			start_time?: string | null;
			/** An absolute link to this calendar event in the Google Calendar Web UI. */
			html_link?: string | null;
			/** The (exclusive) end time of the calendar event. */
			end_time?: string | null;
			/** User GUID of the user calendar. */
			user_guid?: string | null;
			/** Extended properties of the calendar event. */
			extended_properties?: Record<string, SalesloftJsonValue> | null;
			/** Location of the calendar event */
			location?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'calendarEvents.update': {
		data?: {
			/** iCalendar UID of the calendar event linked to the Conversation */
			i_cal_uid?: string | null;
		} | null;
	};
	'calendarEvents.upsert': {
		data?: {
			/** INTERNAL: The ID of the recurring event series master event. This field is omitted for single events or instances of recurring events. */
			series_master_event_id?: string | null;
			/** The attendees of the calendar event. */
			attendees?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Previous values of the calendar event fields before the last update. */
			previous_values?: Record<string, SalesloftJsonValue> | null;
			/** Title of the calendar event */
			title?: string | null;
			/** Creation time of the calendar event. */
			created_at?: string | null;
			/** The IANA time zone identifier of the calendar event (e.g. the recurrence time zone for a series). Omitted when the provider does not supply a time zone. */
			time_zone?: string | null;
			/** The organizer email of the calendar event. */
			organizer?: string | null;
			/** Specifies how often a recurring event repeats (Daily, Weekly, Monthly, Yearly). This field is omitted for single events or instances of recurring events. */
			recurring_interval?: string | null;
			/** Raw body content from Microsoft calendar events */
			body_html?: string | null;
			/** Calendar ID of the user calendar. */
			calendar_id?: string | null;
			/** Busy/free status of the calendar event */
			busy?: boolean | null;
			/** The conference-related information, such as details of a Google Meet conference. */
			conference_data?: Record<string, SalesloftJsonValue> | null;
			/** The status of the calendar event. It can be empty for non-google events. */
			status?: string | null;
			/** Out-of-office properties for Google Calendar out-of-office events. Contains decline message and auto decline mode. */
			out_of_office_properties?: Record<string, SalesloftJsonValue> | null;
			/** The canceled date of the calendar event. */
			canceled_at?: string | null;
			/** Whether the calendar event is a recurring event. */
			recurring?: boolean | null;
			/** The provider of the calendar event. */
			provider?: string | null;
			/** The meeting join URL (e.g. Google Meet or Microsoft Teams link), if available. */
			meeting_link?: string | null;
			/** Last modification time of the calendar event. */
			updated_at?: string | null;
			/** Calendar event unique identifier (iCalUID) */
			i_cal_uid?: string | null;
			/** Whether the calendar event is an all-day event. */
			all_day?: boolean | null;
			/** Tenant ID of the user calendar */
			tenant_id?: number | null;
			/** Whether the action on this calendar event was performed by the organizer of the event. False when a non-organizer attendee removes the event from their calendar (e.g. 'this and following' decline). */
			is_performed_by_organizer?: boolean | null;
			/** The creator email of the calendar event. */
			creator?: string | null;
			/** Description of the calendar event */
			description?: string | null;
			/** The calendar event original ID from calendar provider */
			id?: string | null;
			/** The timestamp of the last occurrence in a series of recurring events. */
			last_occurrence_at?: string | null;
			/** List of RRULE for a recurring event, as specified in RFC5545. This field is omitted for single events or instances of recurring events. */
			recurrence?: Array<string> | null;
			/** The (inclusive) start time of the calendar event. */
			start_time?: string | null;
			/** An absolute link to this calendar event in the Google Calendar Web UI. */
			html_link?: string | null;
			/** The (exclusive) end time of the calendar event. */
			end_time?: string | null;
			/** User GUID of the user calendar. */
			user_guid?: string | null;
			/** Extended properties of the calendar event. */
			extended_properties?: Record<string, SalesloftJsonValue> | null;
			/** Location of the calendar event */
			location?: string | null;
		} | null;
	};
	'callDataRecords.create': {
		data?: {
			/** User that made or received the call, if the call was to a user */
			user?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** Phone number that received the call */
			to?: string | null;
			/** The outcome of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
			status?: string | null;
			/** Datetime of when the call started */
			started_at?: string | null;
			/** The recording for this this call data record, with a status */
			recording?: {
				status?: string | null;
				recording_status?: string | null;
			} | null;
			/** ID of CallDataRecord */
			id?: number | null;
			/** Phone number that placed the call */
			from?: string | null;
			/** Datetime of when the call ended */
			ended_at?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** The dialer recording resource for the call recording */
			dialer_recording?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** The person called */
			called_person?: Record<string, SalesloftJsonValue> | null;
			/** UUID of the call. Legs of the same call will have the same call_uuid. */
			call_uuid?: string | null;
			/** Type of the call. Can be one of: call, bridge, collaboration. Though exact values may change over time */
			call_type?: string | null;
			/** Call that this record was logged to, if logged to a call */
			call?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'callDataRecords.get': {
		data?: {
			/** User that made or received the call, if the call was to a user */
			user?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** Phone number that received the call */
			to?: string | null;
			/** The outcome of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
			status?: string | null;
			/** Datetime of when the call started */
			started_at?: string | null;
			/** The recording for this this call data record, with a status */
			recording?: {
				status?: string | null;
				recording_status?: string | null;
			} | null;
			/** ID of CallDataRecord */
			id?: number | null;
			/** Phone number that placed the call */
			from?: string | null;
			/** Datetime of when the call ended */
			ended_at?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** The dialer recording resource for the call recording */
			dialer_recording?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** The person called */
			called_person?: Record<string, SalesloftJsonValue> | null;
			/** UUID of the call. Legs of the same call will have the same call_uuid. */
			call_uuid?: string | null;
			/** Type of the call. Can be one of: call, bridge, collaboration. Though exact values may change over time */
			call_type?: string | null;
			/** Call that this record was logged to, if logged to a call */
			call?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'callDataRecords.getRecordingLink': {
		data?: {
			/** User that made or received the call, if the call was to a user */
			user?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** Phone number that received the call */
			to?: string | null;
			/** The outcome of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
			status?: string | null;
			/** Datetime of when the call started */
			started_at?: string | null;
			/** The recording for this this call data record, with a status */
			recording?: Record<string, SalesloftJsonValue> | null;
			/** ID of CallDataRecord */
			id?: number | null;
			/** Phone number that placed the call */
			from?: string | null;
			/** Datetime of when the call ended */
			ended_at?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** The dialer recording resource for the call recording */
			dialer_recording?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** The person called */
			called_person?: Record<string, SalesloftJsonValue> | null;
			/** UUID of the call. Legs of the same call will have the same call_uuid. */
			call_uuid?: string | null;
			/** Type of the call. Can be one of: call, bridge, collaboration. Though exact values may change over time */
			call_type?: string | null;
			/** Call that this record was logged to, if logged to a call */
			call?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'callDataRecords.list': {
		data?: Array<{
			/** User that made or received the call, if the call was to a user */
			user?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** Phone number that received the call */
			to?: string | null;
			/** The outcome of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
			status?: string | null;
			/** Datetime of when the call started */
			started_at?: string | null;
			/** The recording for this this call data record, with a status */
			recording?: {
				status?: string | null;
				recording_status?: string | null;
			} | null;
			/** ID of CallDataRecord */
			id?: number | null;
			/** Phone number that placed the call */
			from?: string | null;
			/** Datetime of when the call ended */
			ended_at?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** The dialer recording resource for the call recording */
			dialer_recording?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** The person called */
			called_person?: Record<string, SalesloftJsonValue> | null;
			/** UUID of the call. Legs of the same call will have the same call_uuid. */
			call_uuid?: string | null;
			/** Type of the call. Can be one of: call, bridge, collaboration. Though exact values may change over time */
			call_type?: string | null;
			/** Call that this record was logged to, if logged to a call */
			call?: Record<string, SalesloftJsonValue> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'callDataRecords.update': {
		data?: {
			/** User that made or received the call, if the call was to a user */
			user?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** Phone number that received the call */
			to?: string | null;
			/** The outcome of the call. Can be one of: queued, initiated, ringing, in-progress, completed, busy, no-answer, canceled, failed */
			status?: string | null;
			/** Datetime of when the call started */
			started_at?: string | null;
			/** The recording for this this call data record, with a status */
			recording?: {
				status?: string | null;
				recording_status?: string | null;
			} | null;
			/** ID of CallDataRecord */
			id?: number | null;
			/** Phone number that placed the call */
			from?: string | null;
			/** Datetime of when the call ended */
			ended_at?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** The dialer recording resource for the call recording */
			dialer_recording?: Record<string, SalesloftJsonValue> | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** The person called */
			called_person?: Record<string, SalesloftJsonValue> | null;
			/** UUID of the call. Legs of the same call will have the same call_uuid. */
			call_uuid?: string | null;
			/** Type of the call. Can be one of: call, bridge, collaboration. Though exact values may change over time */
			call_type?: string | null;
			/** Call that this record was logged to, if logged to a call */
			call?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'callDispositions.get': {
		data?: {
			/** ID of CallDisposition */
			id?: number | null;
			/** Datetime of when the call disposition was created */
			created_at?: string | null;
			/** Datetime of when the call disposition was last updated */
			updated_at?: string | null;
			/** An available call disposition text */
			name?: string | null;
			/** CRM value associated with the call disposition */
			crm_value?: string | null;
		} | null;
	};
	'callDispositions.list': {
		data?: Array<{
			/** ID of CallDisposition */
			id?: number | null;
			/** Datetime of when the call disposition was created */
			created_at?: string | null;
			/** Datetime of when the call disposition was last updated */
			updated_at?: string | null;
			/** An available call disposition text */
			name?: string | null;
			/** CRM value associated with the call disposition */
			crm_value?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'callInstructions.get': {
		data?: {
			/** ID of call instructions */
			id?: number | null;
			/** Datetime of when the call instructions were created */
			created_at?: string | null;
			/** Datetime of when the call instructions were last updated */
			updated_at?: string | null;
			/** The instructions */
			instructions?: string | null;
		} | null;
	};
	'callInstructions.list': {
		data?: Array<{
			/** ID of call instructions */
			id?: number | null;
			/** Datetime of when the call instructions were created */
			created_at?: string | null;
			/** Datetime of when the call instructions were last updated */
			updated_at?: string | null;
			/** The instructions */
			instructions?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'callSentiments.get': {
		data?: {
			/** ID of CallSentiment */
			id?: number | null;
			/** Datetime of when the call sentiment was created */
			created_at?: string | null;
			/** Datetime of when the call sentiment was last updated */
			updated_at?: string | null;
			/** An available call sentiment text */
			name?: string | null;
		} | null;
	};
	'callSentiments.list': {
		data?: Array<{
			/** ID of CallSentiment */
			id?: number | null;
			/** Datetime of when the call sentiment was created */
			created_at?: string | null;
			/** Datetime of when the call sentiment was last updated */
			updated_at?: string | null;
			/** An available call sentiment text */
			name?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'calls.create': {
		data?: {
			/** ID of Call */
			id?: number | null;
			/** Phone number that received the call */
			to?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Outcome of the conversation */
			sentiment?: string | null;
			/** Result of the call */
			disposition?: string | null;
			/** Indicates if the call is positive (according to current Positive Calls metric configuration) */
			positive?: boolean | null;
			/** Indicates if the call is connected (according to current Connected Calls metric configuration) */
			connected?: boolean | null;
			/** IDs of associated CallDataRecords */
			call_data_record_ids?: Array<number> | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** Source of the call log */
			log_source?: string | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** The recordings for this this call and their status */
			recordings?: Array<{
				/** The status of the call that produced this recording. Possible values are (but not limited to): no-answer: The call was not answered failed: The call was not able to be placed busy: The call was busy ringing: The call is ringing in-progress: The call is ongoing completed: The call is finished */
				status?: string | null;
				/** The processing status of the recording. Possible values are (but not limited to): not_recorded: there is no recording available, and there will not be one becoming available pending: the recording is currently being processed by the system processing: the recording is currently being processed… */
				recording_status?: string | null;
			}> | null;
			/** User that made the call */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Action associated to the call */
			action?: {
				id?: number | null;
			} | null;
			/** Task that this call was loged from, or null if not sent through a cadence */
			task?: {
				id?: number | null;
			} | null;
			/** The person called */
			called_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** CRM Activity associated with the call */
			crm_activity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Note for this call */
			note?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence the call was made on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Step the call was made on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'calls.get': {
		data?: {
			/** ID of Call */
			id?: number | null;
			/** Phone number that received the call */
			to?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Outcome of the conversation */
			sentiment?: string | null;
			/** Result of the call */
			disposition?: string | null;
			/** Indicates if the call is positive (according to current Positive Calls metric configuration) */
			positive?: boolean | null;
			/** Indicates if the call is connected (according to current Connected Calls metric configuration) */
			connected?: boolean | null;
			/** IDs of associated CallDataRecords */
			call_data_record_ids?: Array<number> | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** Source of the call log */
			log_source?: string | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** The recordings for this this call and their status */
			recordings?: Array<{
				/** The status of the call that produced this recording. Possible values are (but not limited to): no-answer: The call was not answered failed: The call was not able to be placed busy: The call was busy ringing: The call is ringing in-progress: The call is ongoing completed: The call is finished */
				status?: string | null;
				/** The processing status of the recording. Possible values are (but not limited to): not_recorded: there is no recording available, and there will not be one becoming available pending: the recording is currently being processed by the system processing: the recording is currently being processed… */
				recording_status?: string | null;
			}> | null;
			/** User that made the call */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Action associated to the call */
			action?: {
				id?: number | null;
			} | null;
			/** Task that this call was loged from, or null if not sent through a cadence */
			task?: {
				id?: number | null;
			} | null;
			/** The person called */
			called_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** CRM Activity associated with the call */
			crm_activity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Note for this call */
			note?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence the call was made on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Step the call was made on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'calls.getRecordingLinks': {
		data?: {
			/** ID of Call */
			id?: number | null;
			/** Phone number that received the call */
			to?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Outcome of the conversation */
			sentiment?: string | null;
			/** Result of the call */
			disposition?: string | null;
			/** Indicates if the call is positive (according to current Positive Calls metric configuration) */
			positive?: boolean | null;
			/** Indicates if the call is connected (according to current Connected Calls metric configuration) */
			connected?: boolean | null;
			/** IDs of associated CallDataRecords */
			call_data_record_ids?: Array<number> | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** Source of the call log */
			log_source?: string | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** The recordings for this this call and their status */
			recordings?: Array<{
				/** The url of the recording */
				url?: string | null;
				/** The status of the call that produced this recording. Possible values are (but not limited to): no-answer: The call was not answered failed: The call was not able to be placed busy: The call was busy ringing: The call is ringing in-progress: The call is ongoing completed: The call is finished */
				status?: string | null;
				/** The processing status of the recording. Possible values are (but not limited to): not_recorded: there is no recording available, and there will not be one becoming available pending: the recording is currently being processed by the system processing: the recording is currently being processed… */
				recording_status?: string | null;
			}> | null;
			/** User that made the call */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Action associated to the call */
			action?: {
				id?: number | null;
			} | null;
			/** Task that this call was loged from, or null if not sent through a cadence */
			task?: {
				id?: number | null;
			} | null;
			/** The person called */
			called_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** CRM Activity associated with the call */
			crm_activity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Note for this call */
			note?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence the call was made on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Step the call was made on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'calls.list': {
		data?: Array<{
			/** ID of Call */
			id?: number | null;
			/** Phone number that received the call */
			to?: string | null;
			/** Length of the call in seconds */
			duration?: number | null;
			/** Outcome of the conversation */
			sentiment?: string | null;
			/** Result of the call */
			disposition?: string | null;
			/** Indicates if the call is positive (according to current Positive Calls metric configuration) */
			positive?: boolean | null;
			/** Indicates if the call is connected (according to current Connected Calls metric configuration) */
			connected?: boolean | null;
			/** IDs of associated CallDataRecords */
			call_data_record_ids?: Array<number> | null;
			/** Direction of the call. Can be one of: inbound, outbound */
			direction?: string | null;
			/** Source of the call log */
			log_source?: string | null;
			/** Datetime of when the call was created */
			created_at?: string | null;
			/** Datetime of when the call was last updated */
			updated_at?: string | null;
			/** The recordings for this this call and their status */
			recordings?: Array<{
				/** The status of the call that produced this recording. Possible values are (but not limited to): no-answer: The call was not answered failed: The call was not able to be placed busy: The call was busy ringing: The call is ringing in-progress: The call is ongoing completed: The call is finished */
				status?: string | null;
				/** The processing status of the recording. Possible values are (but not limited to): not_recorded: there is no recording available, and there will not be one becoming available pending: the recording is currently being processed by the system processing: the recording is currently being processed… */
				recording_status?: string | null;
			}> | null;
			/** User that made the call */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Action associated to the call */
			action?: {
				id?: number | null;
			} | null;
			/** Task that this call was loged from, or null if not sent through a cadence */
			task?: {
				id?: number | null;
			} | null;
			/** The person called */
			called_person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** CRM Activity associated with the call */
			crm_activity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Note for this call */
			note?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence the call was made on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Step the call was made on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'conversations.createCall': {
		data?: {
			/** Phone number that call was made to */
			to?: string | null;
			/** Phone number that call was made from */
			from?: string | null;
			/** Duration of call in seconds */
			duration?: number | null;
			/** Timestamp for when the call started. If not provided, will default to the time the request was received */
			call_created_at?: string | null;
			/** Guid of the Salesloft User to assign the call to. If not provided, will default to the user within the authentication token */
			user_guid?: string | null;
			/** Direction of the call */
			direction?: string | null;
			/** Object containing recording info including the supported audio file (.mp3, .wav, .ogg, .m4a) */
			recording?: {
				url?: string | null;
			} | null;
		} | null;
	};
	'conversations.get': {
		data?: {
			/** UUID of the Conversation */
			id?: string | null;
			/** Duration of the Conversation in milliseconds */
			duration?: number | null;
			/** Determines if the channel of through this Conversation was processed */
			is_api?: boolean | null;
			/** Source of the Conversation */
			platform?: string | null;
			/** Determines if conversation is video or audio */
			media_type?: string | null;
			/** ID of the Organization */
			organization_id?: string | null;
			/** Title of the Conversation */
			title?: string | null;
			/** ID of the owner */
			owner_id?: string | null;
			/** ID of the user */
			user_guid?: string | null;
			/** Starts of the recording in milliseconds */
			started_recording_at?: number | null;
			/** Datetime of when the Conversation ended. The date time ISO-8601 format */
			event_end_date?: string | null;
			/** Datetime of when the Conversation started. The date time ISO-8601 format */
			event_start_date?: string | null;
			/** The text's BCP-47 language code, such as "en-US" or "sr-Latn". Reference: http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. */
			language_code?: string | null;
			/** Datetime of Conversation creation. The date time ISO-8601 format */
			created_at?: string | null;
			/** Datetime of the last Conversation update. The date time ISO-8601 format */
			updated_at?: string | null;
			/** Id of the call data record */
			call_id?: string | null;
			/** Reference to the Account */
			account?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the People */
			person?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the Recording artifact */
			recording?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription */
			transcription?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription sentences */
			transcription_sentences?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription artifact */
			transcription_artifact?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'conversations.getExtensive': {
		data?: {
			/** UUID of the Conversation */
			id?: string | null;
			/** Duration of the Conversation in milliseconds */
			duration?: number | null;
			/** Determines if the channel of through this Conversation was processed */
			is_api?: boolean | null;
			/** Source of the Conversation */
			platform?: string | null;
			/** Determines if conversation is video or audio */
			media_type?: string | null;
			/** ID of the Organization */
			organization_id?: string | null;
			/** Title of the Conversation */
			title?: string | null;
			/** ID of the owner */
			owner_id?: string | null;
			/** Email of the owner user */
			owner_email?: string | null;
			/** ID of the user */
			user_guid?: string | null;
			/** Starts of the recording in milliseconds */
			started_recording_at?: number | null;
			/** Datetime of when the Conversation ended. The date time ISO-8601 format */
			event_end_date?: string | null;
			/** Datetime of when the Conversation started. The date time ISO-8601 format */
			event_start_date?: string | null;
			/** The text's BCP-47 language code, such as "en-US" or "sr-Latn". Reference: http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. */
			language_code?: string | null;
			/** Datetime of Conversation creation. The date time ISO-8601 format */
			created_at?: string | null;
			/** Id of the call data record */
			call_id?: string | null;
			/** Datetime of the last Conversation update. The date time ISO-8601 format */
			updated_at?: string | null;
			/** Reference to the Account */
			account?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the People */
			person?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the SL Opportunity */
			opportunity?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the Recording artifact */
			recording?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the Transcription */
			transcription?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription sentences */
			transcription_sentences?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription artifact */
			transcription_artifact?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Key Moments of the Conversation */
			key_moments?: {
				/** Status of overall Key Moments */
				status?: string | null;
				/** All Key Moments items */
				items?: Array<{
					/** Name of the Key Moment */
					name?: string | null;
					/** Key Moments categories */
					categories?: Array<{
						/** Category name of the Key Moment */
						category?: string | null;
						/** Total of mentions where the Key Moment summary was based */
						mentions_count?: number | null;
						/** Summary of the Key Moment */
						summary?: string | null;
						/** Mentions from the Key Moment */
						mentions?: Array<{
							/** ID from the Attendees list */
							recording_attendee_id?: string | null;
							/** Index from the transcript when start the mention */
							index_start?: number | null;
							/** Index from the transcript when end the mention */
							index_end?: number | null;
							/** Milliseconds when the mention started */
							start_time?: number | null;
						}> | null;
					}> | null;
				}> | null;
			} | null;
			/** Summary of the Conversation */
			summary?: {
				/** Summary ID */
				id?: string | null;
				/** Summary text of the Conversation */
				text?: string | null;
				/** Status of the Summary */
				status?: string | null;
				/** Datetime of Summary creation. The date time ISO-8601 format */
				created_at?: string | null;
			} | null;
			/** Action Items of the Conversation */
			action_items?: {
				/** Status of the Action Items */
				status?: string | null;
				/** Action Item ID */
				items?: Array<{
					/** Action Item ID */
					id?: string | null;
					/** Action Item text */
					original_text?: string | null;
					/** Action Item text */
					edited_text?: string | null;
					/** Datetime of Action Item creations. The date time ISO-8601 format */
					created_at?: string | null;
					/** Datetime of last Action Item upate. The date time ISO-8601 format */
					updated_at?: string | null;
				}> | null;
			} | null;
			/** List of Attendees of the Conversation */
			attendees?: Array<{
				/** Attendee ID from the Conversation */
				id?: string | null;
				/** Salesloft user id */
				user_guid?: string | null;
				/** Full name of the Attendee */
				full_name?: string | null;
				/** Email of the Attendee */
				email?: string | null;
				/** Phone number of the Attendee */
				phone_number?: string | null;
				/** Tells if this was generated, for example Unkown Speakers */
				auto_generated?: boolean | null;
				/** Tells if the Attendee is an user from the same team */
				is_internal?: boolean | null;
				/** Percentage of talk time */
				percent_talk_time?: number | null;
				/** Talk time in milliseconds */
				talk_time?: number | null;
				/** External ID of the Attendee */
				external_id?: string | null;
			}> | null;
			/** List of Invitees of the Conversation */
			invitees?: Array<{
				/** Invitee ID from the Conversation */
				id?: string | null;
				/** Full name of the Invitee */
				full_name?: string | null;
				/** Email of the Invitee */
				email?: string | null;
				/** Status reponse from invitee */
				status?: string | null;
			}> | null;
			/** Meddpicc of the Conversation */
			meddpicc?: {
				/** Meddpicc ID */
				id?: string | null;
				/** Meddpicc categories */
				categories?: Array<{
					/** Meddpicc category name */
					category?: string | null;
					/** Summary of the Meddpicc */
					summary?: string | null;
					/** Mentions from the Meddpicc */
					mentions?: Array<{
						/** ID from the Attendees list */
						recording_attendee_id?: string | null;
						/** Index from the transcript when start the mention */
						index_start?: number | null;
						/** Index from the transcript when end the mention */
						index_end?: number | null;
						/** Milliseconds when the mention started */
						start_time?: number | null;
					}> | null;
				}> | null;
			} | null;
			/** Calendar meeting metadata linked to the Conversation. Present only for calendar meetings. */
			meeting?: {
				/** iCalendar UID of the calendar event linked to the Conversation */
				i_cal_uid?: string | null;
			} | null;
		} | null;
	};
	'conversations.getRecording': {
		data?: {
			/** UUID of the Conversation */
			id?: string | null;
			/** Duration of the Conversation Recording in milliseconds */
			duration?: number | null;
			/** Content type of Conversation Recording */
			content_type?: string | null;
			/** Signed Url to Conversation Recording */
			url?: string | null;
			/** Datetime of Conversation creation. The date time ISO-8601 format */
			created_at?: string | null;
			/** Datetime of the last Conversation update. The date time ISO-8601 format */
			updated_at?: string | null;
			/** Recording media ID */
			media_id?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'conversations.list': {
		data?: Array<{
			/** UUID of the Conversation */
			id?: string | null;
			/** Duration of the Conversation in milliseconds */
			duration?: number | null;
			/** Determines if the channel of through this Conversation was processed */
			is_api?: boolean | null;
			/** Source of the Conversation */
			platform?: string | null;
			/** Determines if conversation is video or audio */
			media_type?: string | null;
			/** ID of the Organization */
			organization_id?: string | null;
			/** Title of the Conversation */
			title?: string | null;
			/** ID of the owner */
			owner_id?: string | null;
			/** ID of the user */
			user_guid?: string | null;
			/** Starts of the recording in milliseconds */
			started_recording_at?: number | null;
			/** Datetime of when the Conversation ended. The date time ISO-8601 format */
			event_end_date?: string | null;
			/** Datetime of when the Conversation started. The date time ISO-8601 format */
			event_start_date?: string | null;
			/** The text's BCP-47 language code, such as "en-US" or "sr-Latn". Reference: http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. */
			language_code?: string | null;
			/** Datetime of Conversation creation. The date time ISO-8601 format */
			created_at?: string | null;
			/** Datetime of the last Conversation update. The date time ISO-8601 format */
			updated_at?: string | null;
			/** Id of the call data record */
			call_id?: string | null;
			/** Reference to the Account */
			account?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the People */
			person?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the Recording artifact */
			recording?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription */
			transcription?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription sentences */
			transcription_sentences?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription artifact */
			transcription_artifact?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'crmAccountTeamMembers.list': {
		data?: Array<{
			/** ID of CRM Account Team Member */
			id?: number | null;
			/** ID of CRM Account Team Member */
			crm_id?: string | null;
			/** ID of CRM Account */
			account_crm_id?: string | null;
			/** ID of CRM User */
			user_crm_id?: string | null;
			/** Role of CRM Account Team Member */
			team_member_role?: string | null;
			/** Access level for Account */
			account_access_level?: string | null;
			/** Name of CRM User */
			user_crm_name?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'crmActivities.get': {
		data?: {
			/** CrmActivity ID */
			id?: number | null;
			/** Datetime of when the crm activity was created */
			created_at?: string | null;
			/** Datetime of when the crm activity was last updated */
			updated_at?: string | null;
			/** The subject field of the activity in your CRM */
			subject?: string | null;
			/** The description field of the activity in your CRM */
			description?: string | null;
			/** The ID of the activity in your CRM, if written to your CRM */
			crm_id?: string | null;
			/** The type of activity that is being recorded, if available. The values can change over time, but could be one of: email, phone, email reminder, inmail */
			activity_type?: string | null;
			/** Information about why this crm activity failed to sync, if it did fail to sync. Failed activities will be automatically retried and may become successful in the future */
			error?: string | null;
			/** Additional fields that are logged to your CRM, if mapped by the team at the time of writing to your CRM */
			custom_crm_fields?: Record<string, SalesloftJsonValue> | null;
			/** The object type in the CRM for the activity */
			crm_record_type?: string | null;
			/** Person that this crm activity is for */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that triggered this crm activity */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'crmActivities.list': {
		data?: Array<{
			/** CrmActivity ID */
			id?: number | null;
			/** Datetime of when the crm activity was created */
			created_at?: string | null;
			/** Datetime of when the crm activity was last updated */
			updated_at?: string | null;
			/** The subject field of the activity in your CRM */
			subject?: string | null;
			/** The description field of the activity in your CRM */
			description?: string | null;
			/** The ID of the activity in your CRM, if written to your CRM */
			crm_id?: string | null;
			/** The type of activity that is being recorded, if available. The values can change over time, but could be one of: email, phone, email reminder, inmail */
			activity_type?: string | null;
			/** Information about why this crm activity failed to sync, if it did fail to sync. Failed activities will be automatically retried and may become successful in the future */
			error?: string | null;
			/** Additional fields that are logged to your CRM, if mapped by the team at the time of writing to your CRM */
			custom_crm_fields?: Record<string, SalesloftJsonValue> | null;
			/** The object type in the CRM for the activity */
			crm_record_type?: string | null;
			/** Person that this crm activity is for */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that triggered this crm activity */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'crmActivityFields.list': {
		data?: Array<{
			/** ID of CrmActivityField */
			id?: number | null;
			/** Datetime of when the CrmActivityField was created */
			created_at?: string | null;
			/** Datetime of when the CrmActivityField was last updated */
			updated_at?: string | null;
			/** A human friendly title for this field */
			title?: string | null;
			/** The Salesforce object type that this field maps to. Valid object types are: Task. More object types may be added in the future. */
			salesforce_object_type?: string | null;
			/** The CRM object type that this field maps to. Valid object types are CRM dependent: Task, Phonecall, Email. */
			crm_object_type?: string | null;
			/** SalesLoft object that this field is mapped for. Valid sources are: email, phone */
			source?: string | null;
			/** The CRM field name */
			field?: string | null;
			/** The type of this field in your CRM. Certain field types can only accept structured input. */
			field_type?: string | null;
			/** A value to always be written. This value does not need to be sent to other endpoints' crm params, but must be the exact value if sent. Email source fields will always have a value present. */
			value?: string | null;
			/** Valid picklist values, if present for this field. The format is {label => value}. If present, only values in the picklist structure can be used as a crm param. */
			picklist_values?: Record<string, SalesloftJsonValue> | null;
			/** Whether this field can be left empty in the CRM. False means the field is required. */
			nillable?: boolean | null;
			/** Whether this field can be set during record creation. */
			createable?: boolean | null;
			/** Whether this field is automatically populated by the CRM on record creation. */
			defaulted_on_create?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'crmTeamMembersWithRoles.list': {
		data?: Array<{
			/** CRM ID of the associated user */
			user_crm_id?: string | null;
			/** Role of the CRM Account Team Member */
			team_member_role?: string | null;
			/** Email address of the associated account */
			account_email?: string | null;
			/** Name of the associated account */
			account_name?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'crmUsers.list': {
		data?: Array<{
			/** Crm User ID */
			id?: number | null;
			/** CRM ID */
			crm_id?: string | null;
			/** Datetime of when the crm user was created */
			created_at?: string | null;
			/** Datetime of when the crm user was last updated */
			updated_at?: string | null;
			/** Account first name */
			first_name?: string | null;
			/** Account last name */
			last_name?: string | null;
			/** Account name */
			name?: string | null;
			/** CRM Username */
			crm_username?: string | null;
			/** User */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'customFields.create': {
		data?: {
			/** ID of Custom Field */
			id?: number | null;
			/** Name of the Custom Field */
			name?: string | null;
			/** Type of the Custom Field. Value must be one of: person, company, opportunity. */
			field_type?: string | null;
			/** Value Type of the Custom Field. Value must be one of: text, date. */
			value_type?: string | null;
			/** Datetime of when the Custom Field was created */
			created_at?: string | null;
			/** Datetime of when the Custom Field was last updated */
			updated_at?: string | null;
		} | null;
	};
	'customFields.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': {
		data?: {
			/** ID of Custom Field */
			id?: number | null;
			/** Name of the Custom Field */
			name?: string | null;
			/** Type of the Custom Field. Value must be one of: person, company, opportunity. */
			field_type?: string | null;
			/** Value Type of the Custom Field. Value must be one of: text, date. */
			value_type?: string | null;
			/** Datetime of when the Custom Field was created */
			created_at?: string | null;
			/** Datetime of when the Custom Field was last updated */
			updated_at?: string | null;
		} | null;
	};
	'customFields.list': {
		data?: Array<{
			/** ID of Custom Field */
			id?: number | null;
			/** Name of the Custom Field */
			name?: string | null;
			/** Type of the Custom Field. Value must be one of: person, company, opportunity. */
			field_type?: string | null;
			/** Value Type of the Custom Field. Value must be one of: text, date. */
			value_type?: string | null;
			/** Datetime of when the Custom Field was created */
			created_at?: string | null;
			/** Datetime of when the Custom Field was last updated */
			updated_at?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'customRoles.get': {
		data?: {
			/** ID of the custom role */
			id?: string | null;
			/** Name of the custom role */
			name?: string | null;
			/** List of permissions assigned to this custom role */
			permissions?: Array<string> | null;
		} | null;
	};
	'customRoles.list': {
		data?: Array<{
			/** ID of the custom role */
			id?: string | null;
			/** Name of the custom role */
			name?: string | null;
			/** List of permissions assigned to this custom role */
			permissions?: Array<string> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'dataControl.forgetPeople': {
		data?: {
			/** ID of the Request's target team */
			team_id?: number | null;
			/** Standardized type of the Request */
			request_type?: string | null;
			/** ID of the user who created the Request */
			user_guid?: string | null;
			/** Whether or not to change data */
			dry_run?: boolean | null;
			/** Data that varies across Request types */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** Instances in which a Request has been executed */
			events?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the Request */
			id?: number | null;
		} | null;
	};
	'dataControl.getRequest': {
		data?: {
			/** ID of the Request's target team */
			team_id?: number | null;
			/** Standardized type of the Request */
			request_type?: string | null;
			/** ID of the user who created the Request */
			user_guid?: string | null;
			/** Whether or not to change data */
			dry_run?: boolean | null;
			/** Data that varies across Request types */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** Instances in which a Request has been executed */
			events?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the Request */
			id?: number | null;
		} | null;
	};
	'dataControl.listRequests': {
		data?: Array<{
			/** ID of the Request's target team */
			team_id?: number | null;
			/** Standardized type of the Request */
			request_type?: string | null;
			/** ID of the user who created the Request */
			user_guid?: string | null;
			/** Whether or not to change data */
			dry_run?: boolean | null;
			/** Data that varies across Request types */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** Instances in which a Request has been executed */
			events?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the Request */
			id?: number | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'dataControl.redactAccount': {
		data?: {
			/** ID of the Request's target team */
			team_id?: number | null;
			/** Standardized type of the Request */
			request_type?: string | null;
			/** ID of the user who created the Request */
			user_guid?: string | null;
			/** Whether or not to change data */
			dry_run?: boolean | null;
			/** Data that varies across Request types */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** Instances in which a Request has been executed */
			events?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the Request */
			id?: number | null;
		} | null;
	};
	'dataControl.redactAccountAndPeople': {
		data?: {
			/** ID of the Request's target team */
			team_id?: number | null;
			/** Standardized type of the Request */
			request_type?: string | null;
			/** ID of the user who created the Request */
			user_guid?: string | null;
			/** Whether or not to change data */
			dry_run?: boolean | null;
			/** Data that varies across Request types */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** Instances in which a Request has been executed */
			events?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the Request */
			id?: number | null;
		} | null;
	};
	'dataControl.softDeletePeople': {
		data?: {
			/** ID of the Request's target team */
			team_id?: number | null;
			/** Standardized type of the Request */
			request_type?: string | null;
			/** ID of the user who created the Request */
			user_guid?: string | null;
			/** Whether or not to change data */
			dry_run?: boolean | null;
			/** Data that varies across Request types */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** Instances in which a Request has been executed */
			events?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the Request */
			id?: number | null;
		} | null;
	};
	'emailTemplateAttachments.list': {
		data?: Array<{
			/** ID of email template attachment association */
			id?: number | null;
			/** ID of the email template attachment */
			attachment_id?: number | null;
			/** Link and id of specific email template */
			email_template?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Name of the attachment */
			name?: string | null;
			/** Download url of the attachment */
			download_url?: string | null;
			/** The size of the attachment */
			attachment_file_size?: number | null;
			/** Checks if attachment has been scanned */
			scanned?: boolean | null;
			/** Content type of the attachment */
			attachment_content_type?: string | null;
			/** Unique attachment Identifier */
			attachment_fingerprint?: number | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'emailTemplates.create': {
		data?: {
			/** ID of email template */
			id?: number | null;
			/** Title of the email template */
			title?: string | null;
			/** Subject of the email template */
			subject?: string | null;
			/** Sanitized body of the email template without email signature */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the email template */
			body_preview?: string | null;
			/** Datetime of when the email template was created */
			created_at?: string | null;
			/** Datetime of when the email template was last updated */
			updated_at?: string | null;
			/** Datetime of when the email template was last used */
			last_used_at?: string | null;
			/** Datetime of when the email template was archived, if archived */
			archived_at?: string | null;
			/** Whether this email template is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether open tracking is enabled for this email template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this email template */
			click_tracking_enabled?: boolean | null;
			/** Whether this email template is only used on a cadence step. These templates are not visible in the SalesLoft application template list. If false, this email template is visible in the SalesLoft application, and may be used when composing an email or creating a cadence step. */
			cadence_template?: boolean | null;
			counts?: {
				/** The number of times the email template was sent out */
				sent_emails?: number | null;
				/** The number of times the email template was opened */
				views?: number | null;
				/** The number of times links in the email template were clicked */
				clicks?: number | null;
				/** The number of replies the email template received */
				replies?: number | null;
				/** The number of bounces the email template received */
				bounces?: number | null;
			} | null;
			/** User that owns this email template */
			template_owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Associated team template, if any */
			team_template?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Links to attachments and tags resources for this email template. */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this email template */
			tags?: Array<string> | null;
			/** Groups to which this template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'emailTemplates.findMissingTags': {
		data?: {
			/** Name of the tag */
			tags?: Array<string> | null;
		} | null;
	};
	'emailTemplates.get': {
		data?: {
			/** ID of email template */
			id?: number | null;
			/** Title of the email template */
			title?: string | null;
			/** Subject of the email template */
			subject?: string | null;
			/** Sanitized body of the email template without email signature */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the email template */
			body_preview?: string | null;
			/** Datetime of when the email template was created */
			created_at?: string | null;
			/** Datetime of when the email template was last updated */
			updated_at?: string | null;
			/** Datetime of when the email template was last used */
			last_used_at?: string | null;
			/** Datetime of when the email template was archived, if archived */
			archived_at?: string | null;
			/** Whether this email template is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether open tracking is enabled for this email template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this email template */
			click_tracking_enabled?: boolean | null;
			/** Whether this email template is only used on a cadence step. These templates are not visible in the SalesLoft application template list. If false, this email template is visible in the SalesLoft application, and may be used when composing an email or creating a cadence step. */
			cadence_template?: boolean | null;
			counts?: {
				/** The number of times the email template was sent out */
				sent_emails?: number | null;
				/** The number of times the email template was opened */
				views?: number | null;
				/** The number of times links in the email template were clicked */
				clicks?: number | null;
				/** The number of replies the email template received */
				replies?: number | null;
				/** The number of bounces the email template received */
				bounces?: number | null;
			} | null;
			/** User that owns this email template */
			template_owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Associated team template, if any */
			team_template?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Links to attachments and tags resources for this email template. */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this email template */
			tags?: Array<string> | null;
			/** Groups to which this template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'emailTemplates.list': {
		data?: Array<{
			/** ID of email template */
			id?: number | null;
			/** Title of the email template */
			title?: string | null;
			/** Subject of the email template */
			subject?: string | null;
			/** Sanitized body of the email template without email signature */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the email template */
			body_preview?: string | null;
			/** Datetime of when the email template was created */
			created_at?: string | null;
			/** Datetime of when the email template was last updated */
			updated_at?: string | null;
			/** Datetime of when the email template was last used */
			last_used_at?: string | null;
			/** Datetime of when the email template was archived, if archived */
			archived_at?: string | null;
			/** Whether this email template is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether open tracking is enabled for this email template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this email template */
			click_tracking_enabled?: boolean | null;
			/** Whether this email template is only used on a cadence step. These templates are not visible in the SalesLoft application template list. If false, this email template is visible in the SalesLoft application, and may be used when composing an email or creating a cadence step. */
			cadence_template?: boolean | null;
			counts?: {
				/** The number of times the email template was sent out */
				sent_emails?: number | null;
				/** The number of times the email template was opened */
				views?: number | null;
				/** The number of times links in the email template were clicked */
				clicks?: number | null;
				/** The number of replies the email template received */
				replies?: number | null;
				/** The number of bounces the email template received */
				bounces?: number | null;
			} | null;
			/** User that owns this email template */
			template_owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Associated team template, if any */
			team_template?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Links to attachments and tags resources for this email template. */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this email template */
			tags?: Array<string> | null;
			/** Groups to which this template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'emailTemplates.update': {
		data?: {
			/** ID of email template */
			id?: number | null;
			/** Title of the email template */
			title?: string | null;
			/** Subject of the email template */
			subject?: string | null;
			/** Sanitized body of the email template without email signature */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the email template */
			body_preview?: string | null;
			/** Datetime of when the email template was created */
			created_at?: string | null;
			/** Datetime of when the email template was last updated */
			updated_at?: string | null;
			/** Datetime of when the email template was last used */
			last_used_at?: string | null;
			/** Datetime of when the email template was archived, if archived */
			archived_at?: string | null;
			/** Whether this email template is visible to team members (shared) */
			shared?: boolean | null;
			/** Whether open tracking is enabled for this email template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this email template */
			click_tracking_enabled?: boolean | null;
			/** Whether this email template is only used on a cadence step. These templates are not visible in the SalesLoft application template list. If false, this email template is visible in the SalesLoft application, and may be used when composing an email or creating a cadence step. */
			cadence_template?: boolean | null;
			counts?: {
				/** The number of times the email template was sent out */
				sent_emails?: number | null;
				/** The number of times the email template was opened */
				views?: number | null;
				/** The number of times links in the email template were clicked */
				clicks?: number | null;
				/** The number of replies the email template received */
				replies?: number | null;
				/** The number of bounces the email template received */
				bounces?: number | null;
			} | null;
			/** User that owns this email template */
			template_owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Associated team template, if any */
			team_template?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Links to attachments and tags resources for this email template. */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this email template */
			tags?: Array<string> | null;
			/** Groups to which this template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'emails.get': {
		data?: {
			/** ID of Email */
			id?: number | null;
			/** Datetime of when the email was created */
			created_at?: string | null;
			/** Datetime of when the email was last updated */
			updated_at?: string | null;
			/** Email address of the recipient */
			recipient_email_address?: string | null;
			/** Status of this email through the sending process. Possible values are: sent, sent_from_gmail, sent_from_external, pending, pending_reply_check, scheduled, sending, delivering, failed, cancelled, pending_through_gmail, pending_through_external */
			status?: string | null;
			/** Whether this email bounced */
			bounced?: boolean | null;
			/** When this email will be sent, or null if already sent */
			send_after?: string | null;
			/** When this email was sent, or null if it was not sent */
			sent_at?: string | null;
			/** Whether this email had view tracking enabled */
			view_tracking?: boolean | null;
			/** Whether this email had click tracking enabled */
			click_tracking?: boolean | null;
			/** ID of Client Email Message */
			message_id?: string | null;
			/** Selected headers that are included if this email used them. Available keys are: cc, bcc */
			headers?: Record<string, SalesloftJsonValue> | null;
			/** Percentage of this email that has been personalized */
			personalization?: string | null;
			/** Subject of the email. This field has been determined sensitive and requires a specific scope to access it. */
			subject?: string | null;
			/** Email Body */
			body?: string | null;
			/** Error message of the email. This field has been determined sensitive and requires a specific scope to access it. */
			error_message?: string | null;
			/** Whether this email body was drafted with AI assistance */
			draft_with_ai?: boolean | null;
			/** ID of the email thread this email belongs to */
			email_thread_id?: number | null;
			counts?: {
				/** The number of times links in the email were clicked */
				clicks?: number | null;
				/** The number of times the email was opened */
				views?: number | null;
				/** The number of replies the email received */
				replies?: number | null;
				/** The number of unique devices that opened the email */
				unique_devices?: number | null;
				/** The number of unique locations that opened the email */
				unique_locations?: number | null;
				/** The number of attachments on the email */
				attachments?: number | null;
			} | null;
			/** User that sent this email */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The person whom received this email */
			recipient?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The mailing that this email was a part of */
			mailing?: {
				id?: number | null;
			} | null;
			/** Action that this email was sent from, or null if not sent through a cadence */
			action?: {
				id?: number | null;
			} | null;
			/** Task that this email was sent from, or null if not sent through a cadence */
			task?: {
				id?: number | null;
			} | null;
			/** CRM Activity associated with this email */
			crm_activity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence the email was sent on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Step the email was sent on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Template used for this email */
			email_template?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of people, other than the (primary) recipient, who received this email via TO and CC */
			additional_recipients?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'emails.list': {
		data?: Array<{
			/** ID of Email */
			id?: number | null;
			/** Datetime of when the email was created */
			created_at?: string | null;
			/** Datetime of when the email was last updated */
			updated_at?: string | null;
			/** Email address of the recipient */
			recipient_email_address?: string | null;
			/** Status of this email through the sending process. Possible values are: sent, sent_from_gmail, sent_from_external, pending, pending_reply_check, scheduled, sending, delivering, failed, cancelled, pending_through_gmail, pending_through_external */
			status?: string | null;
			/** Whether this email bounced */
			bounced?: boolean | null;
			/** When this email will be sent, or null if already sent */
			send_after?: string | null;
			/** When this email was sent, or null if it was not sent */
			sent_at?: string | null;
			/** Whether this email had view tracking enabled */
			view_tracking?: boolean | null;
			/** Whether this email had click tracking enabled */
			click_tracking?: boolean | null;
			/** ID of Client Email Message */
			message_id?: string | null;
			/** Selected headers that are included if this email used them. Available keys are: cc, bcc */
			headers?: Record<string, SalesloftJsonValue> | null;
			/** Percentage of this email that has been personalized */
			personalization?: string | null;
			/** Subject of the email. This field has been determined sensitive and requires a specific scope to access it. */
			subject?: string | null;
			/** Email Body */
			body?: string | null;
			/** Error message of the email. This field has been determined sensitive and requires a specific scope to access it. */
			error_message?: string | null;
			/** Whether this email body was drafted with AI assistance */
			draft_with_ai?: boolean | null;
			/** ID of the email thread this email belongs to */
			email_thread_id?: number | null;
			counts?: {
				/** The number of times links in the email were clicked */
				clicks?: number | null;
				/** The number of times the email was opened */
				views?: number | null;
				/** The number of replies the email received */
				replies?: number | null;
				/** The number of unique devices that opened the email */
				unique_devices?: number | null;
				/** The number of unique locations that opened the email */
				unique_locations?: number | null;
				/** The number of attachments on the email */
				attachments?: number | null;
			} | null;
			/** User that sent this email */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The person whom received this email */
			recipient?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The mailing that this email was a part of */
			mailing?: {
				id?: number | null;
			} | null;
			/** Action that this email was sent from, or null if not sent through a cadence */
			action?: {
				id?: number | null;
			} | null;
			/** Task that this email was sent from, or null if not sent through a cadence */
			task?: {
				id?: number | null;
			} | null;
			/** CRM Activity associated with this email */
			crm_activity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence the email was sent on */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Step the email was sent on */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Template used for this email */
			email_template?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of people, other than the (primary) recipient, who received this email via TO and CC */
			additional_recipients?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'externalConfigurations.create': {
		data?: {
			/** The type of source that owns the configuration if applicable */
			source_type?: string | null;
			/** The ID of the source integration if applicable */
			source_id?: number | null;
			/** The Salesloft object that should be associated with the external type */
			object_type?: string | null;
			/** ID of the configuration */
			id?: number | null;
			/** The type of external */
			external_type?: string | null;
			/** Whether or not the configuration is deleted. */
			deleted?: boolean | null;
		} | null;
	};
	'externalConfigurations.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'externalConfigurations.list': {
		data?: Array<{
			/** The type of source that owns the configuration if applicable */
			source_type?: string | null;
			/** The ID of the source integration if applicable */
			source_id?: number | null;
			/** The Salesloft object that should be associated with the external type */
			object_type?: string | null;
			/** ID of the configuration */
			id?: number | null;
			/** The type of external */
			external_type?: string | null;
			/** Whether or not the configuration is deleted. */
			deleted?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'externalEmails.create': {
		data?: {
			/** Message id present in the External Email header */
			message_id?: string | null;
		} | null;
	};
	'externalIds.deleteOpportunity': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'externalIds.list': {
		data?: Array<Record<string, SalesloftJsonValue>> | null;
	};
	'externalIds.upsert': {
		/** The Salesloft record, as its own list or get route answers it. */
		data?: Record<string, SalesloftJsonValue> | null;
	};
	'externalMappings.create': {
		data?: {
			/** ID of tenant. */
			tenant_id?: number | null;
			/** The type of object in SalesLoft */
			object_type?: string | null;
			/** The id of the object in SalesLoft */
			object_id?: number | null;
			/** When this mapping was inserted */
			inserted_at?: string | null;
			/** ID of the mapping */
			id?: number | null;
			/** The type of external */
			external_type?: string | null;
			/** External ID */
			external_id?: string | null;
			/** Whether or not the mapping is deleted. */
			deleted?: boolean | null;
		} | null;
	};
	'externalMappings.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'externalMappings.list': {
		data?: Array<{
			/** ID of tenant. */
			tenant_id?: number | null;
			/** The type of object in SalesLoft */
			object_type?: string | null;
			/** The id of the object in SalesLoft */
			object_id?: number | null;
			/** When this mapping was inserted */
			inserted_at?: string | null;
			/** ID of the mapping */
			id?: number | null;
			/** The type of external */
			external_type?: string | null;
			/** External ID */
			external_id?: string | null;
			/** Whether or not the mapping is deleted. */
			deleted?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'groups.create': {
		data?: {
			/** ID of the Group */
			id?: number | null;
			/** Name of the Group */
			name?: string | null;
			/** ID of the parent Group */
			parent_id?: number | null;
			/** Datetime of when the group was created */
			created_at?: string | null;
			/** Datetime of when the group was last updated */
			updated_at?: string | null;
			/** Groups accessible if any */
			accessible_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** Parent groups if any */
			parent_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'groups.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': {
		data?: {
			/** ID of the Group */
			id?: number | null;
			/** Name of the Group */
			name?: string | null;
			/** ID of the parent Group */
			parent_id?: number | null;
			/** Datetime of when the group was created */
			created_at?: string | null;
			/** Datetime of when the group was last updated */
			updated_at?: string | null;
			/** Groups accessible if any */
			accessible_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** Parent groups if any */
			parent_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'groups.list': {
		data?: Array<{
			/** ID of the Group */
			id?: number | null;
			/** Name of the Group */
			name?: string | null;
			/** ID of the parent Group */
			parent_id?: number | null;
			/** Datetime of when the group was created */
			created_at?: string | null;
			/** Datetime of when the group was last updated */
			updated_at?: string | null;
			/** Groups accessible if any */
			accessible_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** Parent groups if any */
			parent_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'groups.update': {
		data?: {
			/** ID of the Group */
			id?: number | null;
			/** Name of the Group */
			name?: string | null;
			/** ID of the parent Group */
			parent_id?: number | null;
			/** Datetime of when the group was created */
			created_at?: string | null;
			/** Datetime of when the group was last updated */
			updated_at?: string | null;
			/** Groups accessible if any */
			accessible_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** Parent groups if any */
			parent_groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'imports.create': {
		data?: {
			/** Import ID */
			id?: number | null;
			/** Name of Import */
			name?: string | null;
			/** Datetime of when the import was created */
			created_at?: string | null;
			/** Datetime of when the import was last updated, ignoring relationship changes */
			updated_at?: string | null;
			/** Count of People that have not been deleted */
			current_people_count?: number | null;
			/** Count of People that have ever been on this Import */
			imported_people_count?: number | null;
			/** Array of the errors */
			errors_list?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the user who created the import */
			user_id?: number | null;
			/** Type of import */
			import_type?: string | null;
		} | null;
	};
	'imports.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'imports.get': {
		data?: {
			/** Import ID */
			id?: number | null;
			/** Name of Import */
			name?: string | null;
			/** Datetime of when the import was created */
			created_at?: string | null;
			/** Datetime of when the import was last updated, ignoring relationship changes */
			updated_at?: string | null;
			/** Count of People that have not been deleted */
			current_people_count?: number | null;
			/** Count of People that have ever been on this Import */
			imported_people_count?: number | null;
			/** Array of the errors */
			errors_list?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the user who created the import */
			user_id?: number | null;
			/** Type of import */
			import_type?: string | null;
		} | null;
	};
	'imports.list': {
		data?: Array<{
			/** Import ID */
			id?: number | null;
			/** Name of Import */
			name?: string | null;
			/** Datetime of when the import was created */
			created_at?: string | null;
			/** Datetime of when the import was last updated, ignoring relationship changes */
			updated_at?: string | null;
			/** Count of People that have not been deleted */
			current_people_count?: number | null;
			/** Count of People that have ever been on this Import */
			imported_people_count?: number | null;
			/** Array of the errors */
			errors_list?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the user who created the import */
			user_id?: number | null;
			/** Type of import */
			import_type?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'imports.update': {
		data?: {
			/** Import ID */
			id?: number | null;
			/** Name of Import */
			name?: string | null;
			/** Datetime of when the import was created */
			created_at?: string | null;
			/** Datetime of when the import was last updated, ignoring relationship changes */
			updated_at?: string | null;
			/** Count of People that have not been deleted */
			current_people_count?: number | null;
			/** Count of People that have ever been on this Import */
			imported_people_count?: number | null;
			/** Array of the errors */
			errors_list?: Array<Record<string, SalesloftJsonValue>> | null;
			/** ID of the user who created the import */
			user_id?: number | null;
			/** Type of import */
			import_type?: string | null;
		} | null;
	};
	'liveFeedItems.create': {
		data?: Array<{
			/** UUID of the user this item is for */
			user_guid?: string | null;
			/** A plaintext title for this event */
			title?: string | null;
			/** The key that should be used to rollup events client side. null or empty values should not be rolled up */
			rollup_key?: string | null;
			/** The path to the application that should be followed */
			path?: string | null;
			/** The metadata created for this event */
			metadata?: Record<string, SalesloftJsonValue> | null;
			/** A plaintext message for this event */
			message?: string | null;
			/** ID of this item */
			id?: number | null;
			/** The type of event */
			event_type?: string | null;
			/** When this event occurred */
			event_occurred_at?: string | null;
			/** Information about whether this event should trigger an alert */
			alert_metadata?: Record<string, SalesloftJsonValue> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'me.get': {
		data?: {
			/** User ID */
			id?: number | null;
			/** Globally unique user ID. New endpoints will explicitly accept this over id */
			guid?: string | null;
			/** Display name of user */
			name?: string | null;
			/** Email address provided to accounts.salesloft.com */
			email?: string | null;
		} | null;
	};
	'meetingSettings.list': {
		data?: Array<{
			/** ID of the MeetingSetting */
			id?: number | null;
			/** Salesloft User record */
			user?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** User slug generated with a full name of the user */
			user_slug?: string | null;
			/** ID of the primary calendar */
			primary_calendar_id?: string | null;
			/** Display name of the primary calendar */
			primary_calendar_name?: string | null;
			/** Calendar owner's email address */
			email_address?: string | null;
			/** User details */
			user_details?: Record<string, SalesloftJsonValue> | null;
			/** Calendar type */
			calendar_type?: string | null;
			/** Connection type for the calendar (user_auth, domain_auth) */
			connection_type?: string | null;
			/** Default title of the meeting */
			title?: string | null;
			/** Default description of the meeting */
			description?: string | null;
			/** Default location of the meeting */
			location?: string | null;
			/** Default meeting length in minutes set by the user */
			default_meeting_length?: number | null;
			/** If Availability Limits have been turned on */
			availability_limit_enabled?: boolean | null;
			/** The number of days out the user allows a prospect to schedule a meeting */
			availability_limit?: number | null;
			/** The number of hours in advance a user requires someone to a book a meeting with them */
			schedule_delay?: number | null;
			/** Default buffer duration in minutes set by a user */
			buffer_time_duration?: number | null;
			/** Determines if meetings are scheduled with a 15 minute buffer between them */
			schedule_buffer_enabled?: boolean | null;
			/** Times available set by a user that can be used to book meetings */
			times_available?: Record<string, SalesloftJsonValue> | null;
			/** Allow other team members to schedule on you behalf. */
			allow_booking_on_behalf?: boolean | null;
			/** Allow team members to insert available time outside your working hours. */
			allow_booking_overtime?: boolean | null;
			/** Allow team members to double book events on your calendar. */
			allow_event_overlap?: boolean | null;
			/** Allow team members to see the details of events on your calendar. */
			share_event_detail?: boolean | null;
			/** Determines if location will be filled via third-party service (Zoom, GoToMeeting, etc.) */
			enable_dynamic_location?: boolean | null;
			/** Determines if out-of-office calendar sync is enabled */
			enable_ooo_calendar_sync?: boolean | null;
			/** Datetime of when the MeetingSetting was created */
			created_at?: string | null;
			/** Datetime of when the MeetingSetting was last updated */
			updated_at?: string | null;
			/** Time zone for current calendar */
			time_zone?: string | null;
			/** Gets true when any issue with fetching calendar occurs */
			primary_calendar_connection_failed?: boolean | null;
			/** Determines if a user enabled Calendar Sync feature */
			enable_calendar_sync?: boolean | null;
			/** Determines if a user enabled reschedule meetings feature */
			reschedule_meetings_enabled?: boolean | null;
			/** Out-of-office automation actions - pause_only and shift_relative */
			ooo_automation_action?: number | null;
			/** Out of office start date */
			ooo_start_date?: string | null;
			/** Out of office end date */
			ooo_end_date?: string | null;
			/** Timestamp when the user resumed/activated their calendar settings */
			resumed_at?: string | null;
			active_meeting_url?: {
				/** Full url of the meeting */
				url?: string | null;
				/** Datetime of when MeetingUrl was created */
				created_at?: string | null;
				/** Datetime of when MeetingUrl was last updated */
				updated_at?: string | null;
			} | null;
			/** Metadata for the user */
			metadata?: Record<string, SalesloftJsonValue> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'meetingSettings.update': {
		data?: {
			/** ID of the MeetingSetting */
			id?: number | null;
			/** Salesloft User record */
			user?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** User slug generated with a full name of the user */
			user_slug?: string | null;
			/** ID of the primary calendar */
			primary_calendar_id?: string | null;
			/** Display name of the primary calendar */
			primary_calendar_name?: string | null;
			/** Calendar owner's email address */
			email_address?: string | null;
			/** User details */
			user_details?: Record<string, SalesloftJsonValue> | null;
			/** Calendar type */
			calendar_type?: string | null;
			/** Connection type for the calendar (user_auth, domain_auth) */
			connection_type?: string | null;
			/** Default title of the meeting */
			title?: string | null;
			/** Default description of the meeting */
			description?: string | null;
			/** Default location of the meeting */
			location?: string | null;
			/** Default meeting length in minutes set by the user */
			default_meeting_length?: number | null;
			/** If Availability Limits have been turned on */
			availability_limit_enabled?: boolean | null;
			/** The number of days out the user allows a prospect to schedule a meeting */
			availability_limit?: number | null;
			/** The number of hours in advance a user requires someone to a book a meeting with them */
			schedule_delay?: number | null;
			/** Default buffer duration in minutes set by a user */
			buffer_time_duration?: number | null;
			/** Determines if meetings are scheduled with a 15 minute buffer between them */
			schedule_buffer_enabled?: boolean | null;
			/** Times available set by a user that can be used to book meetings */
			times_available?: Record<string, SalesloftJsonValue> | null;
			/** Allow other team members to schedule on you behalf. */
			allow_booking_on_behalf?: boolean | null;
			/** Allow team members to insert available time outside your working hours. */
			allow_booking_overtime?: boolean | null;
			/** Allow team members to double book events on your calendar. */
			allow_event_overlap?: boolean | null;
			/** Allow team members to see the details of events on your calendar. */
			share_event_detail?: boolean | null;
			/** Determines if location will be filled via third-party service (Zoom, GoToMeeting, etc.) */
			enable_dynamic_location?: boolean | null;
			/** Determines if out-of-office calendar sync is enabled */
			enable_ooo_calendar_sync?: boolean | null;
			/** Datetime of when the MeetingSetting was created */
			created_at?: string | null;
			/** Datetime of when the MeetingSetting was last updated */
			updated_at?: string | null;
			/** Time zone for current calendar */
			time_zone?: string | null;
			/** Gets true when any issue with fetching calendar occurs */
			primary_calendar_connection_failed?: boolean | null;
			/** Determines if a user enabled Calendar Sync feature */
			enable_calendar_sync?: boolean | null;
			/** Determines if a user enabled reschedule meetings feature */
			reschedule_meetings_enabled?: boolean | null;
			/** Out-of-office automation actions - pause_only and shift_relative */
			ooo_automation_action?: number | null;
			/** Out of office start date */
			ooo_start_date?: string | null;
			/** Out of office end date */
			ooo_end_date?: string | null;
			/** Timestamp when the user resumed/activated their calendar settings */
			resumed_at?: string | null;
			active_meeting_url?: {
				/** Full url of the meeting */
				url?: string | null;
				/** Datetime of when MeetingUrl was created */
				created_at?: string | null;
				/** Datetime of when MeetingUrl was last updated */
				updated_at?: string | null;
			} | null;
			/** Metadata for the user */
			metadata?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'meetings.getRescheduleLink': {
		data?: {
			/** Reschedule Meeting Link */
			reschedule_link?: string | null;
		} | null;
	};
	'meetings.list': {
		data?: Array<{
			/** iCalendar UID of the calendar event linked to the Conversation */
			i_cal_uid?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'meetings.update': {
		data?: {
			/** iCalendar UID of the calendar event linked to the Conversation */
			i_cal_uid?: string | null;
		} | null;
	};
	'mimeEmailPayloads.get': {
		data?: {
			/** Email ID */
			id?: number | null;
			/** Email Address of Sender's mailbox */
			mailbox?: string | null;
			/** Unique Message ID */
			message_id?: string | null;
			/** Base64 encoded MIME email content */
			raw?: string | null;
		} | null;
	};
	'notes.create': {
		data?: {
			/** Note ID */
			id?: number | null;
			/** The content of the note */
			content?: string | null;
			/** Datetime of when the note was created */
			created_at?: string | null;
			/** Datetime of when the note was last updated */
			updated_at?: string | null;
			/** Type of associated resource ('person' or 'account') */
			associated_type?: string | null;
			/** JSONB metadata for CRM activity tracking */
			crm_activity_metadata?: Record<string, SalesloftJsonValue> | null;
			/** User that wrote this note */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Item on which the note was made */
			associated_with?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Call linked to the note */
			call?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'notes.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'notes.get': {
		data?: {
			/** Note ID */
			id?: number | null;
			/** The content of the note */
			content?: string | null;
			/** Datetime of when the note was created */
			created_at?: string | null;
			/** Datetime of when the note was last updated */
			updated_at?: string | null;
			/** Type of associated resource ('person' or 'account') */
			associated_type?: string | null;
			/** JSONB metadata for CRM activity tracking */
			crm_activity_metadata?: Record<string, SalesloftJsonValue> | null;
			/** User that wrote this note */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Item on which the note was made */
			associated_with?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Call linked to the note */
			call?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'notes.list': {
		data?: Array<{
			/** Note ID */
			id?: number | null;
			/** The content of the note */
			content?: string | null;
			/** Datetime of when the note was created */
			created_at?: string | null;
			/** Datetime of when the note was last updated */
			updated_at?: string | null;
			/** Type of associated resource ('person' or 'account') */
			associated_type?: string | null;
			/** JSONB metadata for CRM activity tracking */
			crm_activity_metadata?: Record<string, SalesloftJsonValue> | null;
			/** User that wrote this note */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Item on which the note was made */
			associated_with?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Call linked to the note */
			call?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'notes.update': {
		data?: {
			/** Person ID */
			id?: number | null;
			/** Datetime of when the person was created */
			created_at?: string | null;
			/** Datetime of when the person was last updated */
			updated_at?: string | null;
			/** Last datetime this person was contacted */
			last_contacted_at?: string | null;
			/** Last datetime this person replied to an email */
			last_replied_at?: string | null;
			/** First name */
			first_name?: string | null;
			/** Last name */
			last_name?: string | null;
			/** Either the full name or the email address. Use this when showing a person's name */
			display_name?: string | null;
			/** Email address */
			email_address?: string | null;
			/** Full email address with name */
			full_email_address?: string | null;
			/** Alternate email address */
			secondary_email_address?: string | null;
			/** Personal email address */
			personal_email_address?: string | null;
			/** Phone without formatting */
			phone?: string | null;
			/** Phone extension without formatting */
			phone_extension?: string | null;
			/** Home phone without formatting */
			home_phone?: string | null;
			/** Mobile phone without formatting */
			mobile_phone?: string | null;
			/** Linkedin URL */
			linkedin_url?: string | null;
			/** Job title */
			title?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Country */
			country?: string | null;
			/** Work location - city */
			work_city?: string | null;
			/** Work location - state */
			work_state?: string | null;
			/** Work location - country */
			work_country?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** Account CRM ID */
			account_crm_id?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from your CRM */
			owner_crm_id?: string | null;
			/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_name?: string | null;
			/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_website?: string | null;
			/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_industry?: string | null;
			/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
			do_not_contact?: boolean | null;
			/** Whether this person's current email address has bounced */
			bouncing?: boolean | null;
			/** Time locale of the person */
			locale?: string | null;
			/** The locale's timezone offset from UTC in minutes */
			locale_utc_offset?: number | null;
			/** Whether this person is marked as a European Union Resident or not */
			eu_resident?: boolean | null;
			/** The website of this person */
			personal_website?: string | null;
			/** The twitter handle of this person */
			twitter_handle?: string | null;
			/** The type of the last touch to this person. Can be call, email, other */
			last_contacted_type?: string | null;
			/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
			job_seniority?: string | null;
			/** The Job Function of a Person */
			job_function?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this person */
			tags?: Array<string> | null;
			/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
			contact_restrictions?: Array<string> | null;
			/** The person's success count. 1 if person has any active successes, 0 otherwise. */
			success_count?: number | null;
			/** Whether this person is starred by the current user */
			starred?: boolean | null;
			/** The person's untouched status */
			untouched?: boolean | null;
			/** Whether this person is marked as a hot lead */
			hot_lead?: boolean | null;
			/** True if the person was auto-captured with only an email and has not yet been updated with full name details */
			partially_created?: boolean | null;
			/** The external source from where a person was imported */
			external_source?: string | null;
			counts?: {
				/** The number of emails sent to this person */
				emails_sent?: number | null;
				/** The number of unique emails viewed by this person */
				emails_viewed?: number | null;
				/** The number of unique emails clicked by this person */
				emails_clicked?: number | null;
				/** The number of unique emails replied to by this person */
				emails_replied_to?: number | null;
				/** The number of unique emails sent to this person that bounced */
				emails_bounced?: number | null;
				/** The number of calls logged to this person */
				calls?: number | null;
			} | null;
			/** Account that this person is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this person */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this person */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Import that this person was a part of */
			import?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person stage that this person has set */
			person_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence this person was most recently added to */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence of the last completed step this person */
			last_completed_step_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Last completed step of the cadence */
			last_completed_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of active cadences person is added to */
			cadences?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'ongoingActions.create': {
		data?: {
			/** ID of Action */
			id?: number | null;
			/** Whether this step is due */
			due?: boolean | null;
			/** Datetime of when the Action was created */
			created_at?: string | null;
			/** Datetime of when the Action was last updated */
			updated_at?: string | null;
			/** The type of this action. Valid types are: email, phone, other. New types may be added in the future. */
			type?: string | null;
			/** The current state of the person on the cadence. Possible values are: in_progress: this action has not been completed pending_activity: this action has been acted upon, but the action has not been completed. (i.e. the email is scheduled to send, but has not been delivered yet) */
			status?: string | null;
			/** When action is due */
			due_on?: string | null;
			/** ID of the multitouch group */
			multitouch_group_id?: number | null;
			/** Reasons the automated email for this action could not be scheduled, as of the last automated send attempt. Empty when there are no errors, automation has not run yet, or the action is not an automated email. detected_at is when the error was detected; it does not change while the error persists.… */
			automation_errors?: Array<Record<string, SalesloftJsonValue>> | null;
			/** The type specific action details */
			action_details?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User assigned to action */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The subject of an action */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence of an action */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The step of an action */
			step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The task associated with an action */
			task?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'opportunities.get': {
		data?: {
			/** ID of Opportunity */
			id?: number | null;
			/** Opportunity Name */
			name?: string | null;
			/** Estimated total sale amount */
			amount?: string | null;
			/** Stage name */
			stage_name?: string | null;
			/** Probability */
			probability?: string | null;
			/** The identifier for this record in the CRM */
			crm_id?: string | null;
			/** CRM type */
			crm_type?: string | null;
			/** Account CRM id */
			account_crm_id?: string | null;
			/** Owner CRM id */
			owner_crm_id?: string | null;
			/** Account Full Name */
			account_name?: string | null;
			/** Created By CRM id */
			created_by_crm_id?: string | null;
			/** Opportunity Type */
			opportunity_type?: string | null;
			/** Owner CRM Name */
			owner_crm_name?: string | null;
			/** CRM Owner's Name */
			owner_name?: string | null;
			/** Datetime of when the Opportunity was most recently updated in CRM */
			crm_last_updated_date?: string | null;
			/** Date when the opportunity is expected to close */
			close_date?: string | null;
			/** Whether the opportunity is closed */
			is_closed?: boolean | null;
			/** Whether the opportunity is closed won */
			is_won?: boolean | null;
			/** CRM url, currently Salesforce.com only */
			crm_url?: string | null;
			/** Datetime of when the Opportunity was created */
			created_at?: string | null;
			/** Datetime of when the Opportunity was last updated */
			updated_at?: string | null;
			/** Datetime of when the Opportunity was created in CRM */
			created_date?: string | null;
			/** ID of when the attributed person was created in Salesloft */
			opportunity_window_person_id?: number | null;
			/** Datetime of when the attributed person was created in Salesloft */
			opportunity_window_started_at?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** Currency ISO Code */
			currency_iso_code?: string | null;
			/** All tags applied to this Opportunities */
			tags?: Array<string> | null;
			/** The most recent cadence associated with the Opportunity */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent step associated with the Opportunity */
			most_recent_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent step number associated with the Opportunity */
			most_recent_step_number?: number | null;
			/** The most recent step account id associated with the Opportunity */
			most_recent_step_account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The owner associated with the Opportunity */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The creator associated with the Opportunity */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The account that this opportunity is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'opportunities.list': {
		data?: Array<{
			/** ID of Opportunity */
			id?: number | null;
			/** Opportunity Name */
			name?: string | null;
			/** Estimated total sale amount */
			amount?: string | null;
			/** Stage name */
			stage_name?: string | null;
			/** Probability */
			probability?: string | null;
			/** The identifier for this record in the CRM */
			crm_id?: string | null;
			/** CRM type */
			crm_type?: string | null;
			/** Account CRM id */
			account_crm_id?: string | null;
			/** Owner CRM id */
			owner_crm_id?: string | null;
			/** Account Full Name */
			account_name?: string | null;
			/** Created By CRM id */
			created_by_crm_id?: string | null;
			/** Opportunity Type */
			opportunity_type?: string | null;
			/** Owner CRM Name */
			owner_crm_name?: string | null;
			/** CRM Owner's Name */
			owner_name?: string | null;
			/** Datetime of when the Opportunity was most recently updated in CRM */
			crm_last_updated_date?: string | null;
			/** Date when the opportunity is expected to close */
			close_date?: string | null;
			/** Whether the opportunity is closed */
			is_closed?: boolean | null;
			/** Whether the opportunity is closed won */
			is_won?: boolean | null;
			/** CRM url, currently Salesforce.com only */
			crm_url?: string | null;
			/** Datetime of when the Opportunity was created */
			created_at?: string | null;
			/** Datetime of when the Opportunity was last updated */
			updated_at?: string | null;
			/** Datetime of when the Opportunity was created in CRM */
			created_date?: string | null;
			/** ID of when the attributed person was created in Salesloft */
			opportunity_window_person_id?: number | null;
			/** Datetime of when the attributed person was created in Salesloft */
			opportunity_window_started_at?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** Currency ISO Code */
			currency_iso_code?: string | null;
			/** All tags applied to this Opportunities */
			tags?: Array<string> | null;
			/** The most recent cadence associated with the Opportunity */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent step associated with the Opportunity */
			most_recent_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The most recent step number associated with the Opportunity */
			most_recent_step_number?: number | null;
			/** The most recent step account id associated with the Opportunity */
			most_recent_step_account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The owner associated with the Opportunity */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The creator associated with the Opportunity */
			creator?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The account that this opportunity is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'opportunityPeople.create': {
		data?: {
			/** ID of OpportunityPerson record */
			id?: number | null;
			/** ID of the Salesloft Person */
			person_id?: number | null;
			/** ID of the Salesloft Opportunity */
			opportunity_id?: number | null;
			/** Opportunity CRM ID */
			opportunity_crm_id?: string | null;
			/** Person CRM ID */
			person_crm_id?: string | null;
			/** CRM ID of the Association object, ie the OpportunityContactRole */
			crm_id?: string | null;
			/** Whether the person is the primary contact for the opportunity in the CRM */
			is_primary?: boolean | null;
			/** Datetime of when the OpportunityPerson was created */
			created_at?: string | null;
			/** Datetime of when the OpportunityPerson was last updated */
			updated_at?: string | null;
		} | null;
	};
	'opportunityPeople.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'opportunityPeople.list': {
		data?: Array<{
			/** ID of OpportunityPerson record */
			id?: number | null;
			/** ID of the Salesloft Person */
			person_id?: number | null;
			/** ID of the Salesloft Opportunity */
			opportunity_id?: number | null;
			/** Opportunity CRM ID */
			opportunity_crm_id?: string | null;
			/** Person CRM ID */
			person_crm_id?: string | null;
			/** CRM ID of the Association object, ie the OpportunityContactRole */
			crm_id?: string | null;
			/** Whether the person is the primary contact for the opportunity in the CRM */
			is_primary?: boolean | null;
			/** Datetime of when the OpportunityPerson was created */
			created_at?: string | null;
			/** Datetime of when the OpportunityPerson was last updated */
			updated_at?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'opportunityStages.create': {
		data?: {
			/** ID of Opportunity Stage */
			id?: number | null;
			/** Name of Opportunity Stage */
			name?: string | null;
			/** Datetime of when the Opportunity Stage was created */
			created_at?: string | null;
			/** Datetime of when the Opportunity Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Opportunity Stage order */
			order?: number | null;
			/** Flag signalizing whether the Opportunity Stage is active */
			active?: boolean | null;
		} | null;
	};
	'opportunityStages.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'opportunityStages.get': {
		data?: {
			/** ID of Opportunity Stage */
			id?: number | null;
			/** Name of Opportunity Stage */
			name?: string | null;
			/** Datetime of when the Opportunity Stage was created */
			created_at?: string | null;
			/** Datetime of when the Opportunity Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Opportunity Stage order */
			order?: number | null;
			/** Flag signalizing whether the Opportunity Stage is active */
			active?: boolean | null;
		} | null;
	};
	'opportunityStages.list': {
		data?: Array<{
			/** ID of Opportunity Stage */
			id?: number | null;
			/** Name of Opportunity Stage */
			name?: string | null;
			/** Datetime of when the Opportunity Stage was created */
			created_at?: string | null;
			/** Datetime of when the Opportunity Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Opportunity Stage order */
			order?: number | null;
			/** Flag signalizing whether the Opportunity Stage is active */
			active?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'opportunityStages.update': {
		data?: {
			/** ID of Opportunity Stage */
			id?: number | null;
			/** Name of Opportunity Stage */
			name?: string | null;
			/** Datetime of when the Opportunity Stage was created */
			created_at?: string | null;
			/** Datetime of when the Opportunity Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Opportunity Stage order */
			order?: number | null;
			/** Flag signalizing whether the Opportunity Stage is active */
			active?: boolean | null;
		} | null;
	};
	'pendingEmails.list': {
		data?: Array<{
			/** ID of the email */
			id?: number | null;
			/** Email Address of the pending email */
			mailbox?: string | null;
			/** The email MIME payload */
			mime_email_payload?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'pendingEmails.update': {
		data?: {
			/** ID of the email */
			id?: number | null;
			/** Email Address of the pending email */
			mailbox?: string | null;
			/** The email MIME payload */
			mime_email_payload?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'people.create': {
		data?: {
			/** Person ID */
			id?: number | null;
			/** Datetime of when the person was created */
			created_at?: string | null;
			/** Datetime of when the person was last updated */
			updated_at?: string | null;
			/** Last datetime this person was contacted */
			last_contacted_at?: string | null;
			/** Last datetime this person replied to an email */
			last_replied_at?: string | null;
			/** First name */
			first_name?: string | null;
			/** Last name */
			last_name?: string | null;
			/** Either the full name or the email address. Use this when showing a person's name */
			display_name?: string | null;
			/** Email address */
			email_address?: string | null;
			/** Full email address with name */
			full_email_address?: string | null;
			/** Alternate email address */
			secondary_email_address?: string | null;
			/** Personal email address */
			personal_email_address?: string | null;
			/** Phone without formatting */
			phone?: string | null;
			/** Phone extension without formatting */
			phone_extension?: string | null;
			/** Home phone without formatting */
			home_phone?: string | null;
			/** Mobile phone without formatting */
			mobile_phone?: string | null;
			/** Linkedin URL */
			linkedin_url?: string | null;
			/** Job title */
			title?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Country */
			country?: string | null;
			/** Work location - city */
			work_city?: string | null;
			/** Work location - state */
			work_state?: string | null;
			/** Work location - country */
			work_country?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** Account CRM ID */
			account_crm_id?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from your CRM */
			owner_crm_id?: string | null;
			/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_name?: string | null;
			/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_website?: string | null;
			/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_industry?: string | null;
			/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
			do_not_contact?: boolean | null;
			/** Whether this person's current email address has bounced */
			bouncing?: boolean | null;
			/** Time locale of the person */
			locale?: string | null;
			/** The locale's timezone offset from UTC in minutes */
			locale_utc_offset?: number | null;
			/** Whether this person is marked as a European Union Resident or not */
			eu_resident?: boolean | null;
			/** The website of this person */
			personal_website?: string | null;
			/** The twitter handle of this person */
			twitter_handle?: string | null;
			/** The type of the last touch to this person. Can be call, email, other */
			last_contacted_type?: string | null;
			/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
			job_seniority?: string | null;
			/** The Job Function of a Person */
			job_function?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this person */
			tags?: Array<string> | null;
			/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
			contact_restrictions?: Array<string> | null;
			/** The person's success count. 1 if person has any active successes, 0 otherwise. */
			success_count?: number | null;
			/** Whether this person is starred by the current user */
			starred?: boolean | null;
			/** The person's untouched status */
			untouched?: boolean | null;
			/** Whether this person is marked as a hot lead */
			hot_lead?: boolean | null;
			/** True if the person was auto-captured with only an email and has not yet been updated with full name details */
			partially_created?: boolean | null;
			/** The external source from where a person was imported */
			external_source?: string | null;
			counts?: {
				/** The number of emails sent to this person */
				emails_sent?: number | null;
				/** The number of unique emails viewed by this person */
				emails_viewed?: number | null;
				/** The number of unique emails clicked by this person */
				emails_clicked?: number | null;
				/** The number of unique emails replied to by this person */
				emails_replied_to?: number | null;
				/** The number of unique emails sent to this person that bounced */
				emails_bounced?: number | null;
				/** The number of calls logged to this person */
				calls?: number | null;
			} | null;
			/** Account that this person is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this person */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this person */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Import that this person was a part of */
			import?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person stage that this person has set */
			person_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence this person was most recently added to */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence of the last completed step this person */
			last_completed_step_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Last completed step of the cadence */
			last_completed_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of active cadences person is added to */
			cadences?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'people.createTrackingParameter': {
		data?: {
			/** A SalesLoft identifier */
			parameters?: Array<Record<string, SalesloftJsonValue>> | null;
		} | null;
	};
	'people.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'people.get': {
		data?: {
			/** Person ID */
			id?: number | null;
			/** Datetime of when the person was created */
			created_at?: string | null;
			/** Datetime of when the person was last updated */
			updated_at?: string | null;
			/** Last datetime this person was contacted */
			last_contacted_at?: string | null;
			/** Last datetime this person replied to an email */
			last_replied_at?: string | null;
			/** First name */
			first_name?: string | null;
			/** Last name */
			last_name?: string | null;
			/** Either the full name or the email address. Use this when showing a person's name */
			display_name?: string | null;
			/** Email address */
			email_address?: string | null;
			/** Full email address with name */
			full_email_address?: string | null;
			/** Alternate email address */
			secondary_email_address?: string | null;
			/** Personal email address */
			personal_email_address?: string | null;
			/** Phone without formatting */
			phone?: string | null;
			/** Phone extension without formatting */
			phone_extension?: string | null;
			/** Home phone without formatting */
			home_phone?: string | null;
			/** Mobile phone without formatting */
			mobile_phone?: string | null;
			/** Linkedin URL */
			linkedin_url?: string | null;
			/** Job title */
			title?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Country */
			country?: string | null;
			/** Work location - city */
			work_city?: string | null;
			/** Work location - state */
			work_state?: string | null;
			/** Work location - country */
			work_country?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** Account CRM ID */
			account_crm_id?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from your CRM */
			owner_crm_id?: string | null;
			/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_name?: string | null;
			/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_website?: string | null;
			/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_industry?: string | null;
			/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
			do_not_contact?: boolean | null;
			/** Whether this person's current email address has bounced */
			bouncing?: boolean | null;
			/** Time locale of the person */
			locale?: string | null;
			/** The locale's timezone offset from UTC in minutes */
			locale_utc_offset?: number | null;
			/** Whether this person is marked as a European Union Resident or not */
			eu_resident?: boolean | null;
			/** The website of this person */
			personal_website?: string | null;
			/** The twitter handle of this person */
			twitter_handle?: string | null;
			/** The type of the last touch to this person. Can be call, email, other */
			last_contacted_type?: string | null;
			/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
			job_seniority?: string | null;
			/** The Job Function of a Person */
			job_function?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this person */
			tags?: Array<string> | null;
			/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
			contact_restrictions?: Array<string> | null;
			/** The person's success count. 1 if person has any active successes, 0 otherwise. */
			success_count?: number | null;
			/** Whether this person is starred by the current user */
			starred?: boolean | null;
			/** The person's untouched status */
			untouched?: boolean | null;
			/** Whether this person is marked as a hot lead */
			hot_lead?: boolean | null;
			/** True if the person was auto-captured with only an email and has not yet been updated with full name details */
			partially_created?: boolean | null;
			/** The external source from where a person was imported */
			external_source?: string | null;
			counts?: {
				/** The number of emails sent to this person */
				emails_sent?: number | null;
				/** The number of unique emails viewed by this person */
				emails_viewed?: number | null;
				/** The number of unique emails clicked by this person */
				emails_clicked?: number | null;
				/** The number of unique emails replied to by this person */
				emails_replied_to?: number | null;
				/** The number of unique emails sent to this person that bounced */
				emails_bounced?: number | null;
				/** The number of calls logged to this person */
				calls?: number | null;
			} | null;
			/** Account that this person is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this person */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this person */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Import that this person was a part of */
			import?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person stage that this person has set */
			person_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence this person was most recently added to */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence of the last completed step this person */
			last_completed_step_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Last completed step of the cadence */
			last_completed_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of active cadences person is added to */
			cadences?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'people.list': {
		data?: Array<{
			/** Person ID */
			id?: number | null;
			/** Datetime of when the person was created */
			created_at?: string | null;
			/** Datetime of when the person was last updated */
			updated_at?: string | null;
			/** Last datetime this person was contacted */
			last_contacted_at?: string | null;
			/** Last datetime this person replied to an email */
			last_replied_at?: string | null;
			/** First name */
			first_name?: string | null;
			/** Last name */
			last_name?: string | null;
			/** Either the full name or the email address. Use this when showing a person's name */
			display_name?: string | null;
			/** Email address */
			email_address?: string | null;
			/** Full email address with name */
			full_email_address?: string | null;
			/** Alternate email address */
			secondary_email_address?: string | null;
			/** Personal email address */
			personal_email_address?: string | null;
			/** Phone without formatting */
			phone?: string | null;
			/** Phone extension without formatting */
			phone_extension?: string | null;
			/** Home phone without formatting */
			home_phone?: string | null;
			/** Mobile phone without formatting */
			mobile_phone?: string | null;
			/** Linkedin URL */
			linkedin_url?: string | null;
			/** Job title */
			title?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Country */
			country?: string | null;
			/** Work location - city */
			work_city?: string | null;
			/** Work location - state */
			work_state?: string | null;
			/** Work location - country */
			work_country?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** Account CRM ID */
			account_crm_id?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from your CRM */
			owner_crm_id?: string | null;
			/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_name?: string | null;
			/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_website?: string | null;
			/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_industry?: string | null;
			/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
			do_not_contact?: boolean | null;
			/** Whether this person's current email address has bounced */
			bouncing?: boolean | null;
			/** Time locale of the person */
			locale?: string | null;
			/** The locale's timezone offset from UTC in minutes */
			locale_utc_offset?: number | null;
			/** Whether this person is marked as a European Union Resident or not */
			eu_resident?: boolean | null;
			/** The website of this person */
			personal_website?: string | null;
			/** The twitter handle of this person */
			twitter_handle?: string | null;
			/** The type of the last touch to this person. Can be call, email, other */
			last_contacted_type?: string | null;
			/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
			job_seniority?: string | null;
			/** The Job Function of a Person */
			job_function?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this person */
			tags?: Array<string> | null;
			/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
			contact_restrictions?: Array<string> | null;
			/** The person's success count. 1 if person has any active successes, 0 otherwise. */
			success_count?: number | null;
			/** Whether this person is starred by the current user */
			starred?: boolean | null;
			/** The person's untouched status */
			untouched?: boolean | null;
			/** Whether this person is marked as a hot lead */
			hot_lead?: boolean | null;
			/** True if the person was auto-captured with only an email and has not yet been updated with full name details */
			partially_created?: boolean | null;
			/** The external source from where a person was imported */
			external_source?: string | null;
			counts?: {
				/** The number of emails sent to this person */
				emails_sent?: number | null;
				/** The number of unique emails viewed by this person */
				emails_viewed?: number | null;
				/** The number of unique emails clicked by this person */
				emails_clicked?: number | null;
				/** The number of unique emails replied to by this person */
				emails_replied_to?: number | null;
				/** The number of unique emails sent to this person that bounced */
				emails_bounced?: number | null;
				/** The number of calls logged to this person */
				calls?: number | null;
			} | null;
			/** Account that this person is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this person */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this person */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Import that this person was a part of */
			import?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person stage that this person has set */
			person_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence this person was most recently added to */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence of the last completed step this person */
			last_completed_step_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Last completed step of the cadence */
			last_completed_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of active cadences person is added to */
			cadences?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'people.update': {
		data?: {
			/** Person ID */
			id?: number | null;
			/** Datetime of when the person was created */
			created_at?: string | null;
			/** Datetime of when the person was last updated */
			updated_at?: string | null;
			/** Last datetime this person was contacted */
			last_contacted_at?: string | null;
			/** Last datetime this person replied to an email */
			last_replied_at?: string | null;
			/** First name */
			first_name?: string | null;
			/** Last name */
			last_name?: string | null;
			/** Either the full name or the email address. Use this when showing a person's name */
			display_name?: string | null;
			/** Email address */
			email_address?: string | null;
			/** Full email address with name */
			full_email_address?: string | null;
			/** Alternate email address */
			secondary_email_address?: string | null;
			/** Personal email address */
			personal_email_address?: string | null;
			/** Phone without formatting */
			phone?: string | null;
			/** Phone extension without formatting */
			phone_extension?: string | null;
			/** Home phone without formatting */
			home_phone?: string | null;
			/** Mobile phone without formatting */
			mobile_phone?: string | null;
			/** Linkedin URL */
			linkedin_url?: string | null;
			/** Job title */
			title?: string | null;
			/** City */
			city?: string | null;
			/** State */
			state?: string | null;
			/** Country */
			country?: string | null;
			/** Work location - city */
			work_city?: string | null;
			/** Work location - state */
			work_state?: string | null;
			/** Work location - country */
			work_country?: string | null;
			/** CRM url */
			crm_url?: string | null;
			/** CRM ID */
			crm_id?: string | null;
			/** Account CRM ID */
			account_crm_id?: string | null;
			/** CRM object type */
			crm_object_type?: string | null;
			/** Mapped owner field from your CRM */
			owner_crm_id?: string | null;
			/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_name?: string | null;
			/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_website?: string | null;
			/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
			person_company_industry?: string | null;
			/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
			do_not_contact?: boolean | null;
			/** Whether this person's current email address has bounced */
			bouncing?: boolean | null;
			/** Time locale of the person */
			locale?: string | null;
			/** The locale's timezone offset from UTC in minutes */
			locale_utc_offset?: number | null;
			/** Whether this person is marked as a European Union Resident or not */
			eu_resident?: boolean | null;
			/** The website of this person */
			personal_website?: string | null;
			/** The twitter handle of this person */
			twitter_handle?: string | null;
			/** The type of the last touch to this person. Can be call, email, other */
			last_contacted_type?: string | null;
			/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
			job_seniority?: string | null;
			/** The Job Function of a Person */
			job_function?: string | null;
			/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
			custom_fields?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this person */
			tags?: Array<string> | null;
			/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
			contact_restrictions?: Array<string> | null;
			/** The person's success count. 1 if person has any active successes, 0 otherwise. */
			success_count?: number | null;
			/** Whether this person is starred by the current user */
			starred?: boolean | null;
			/** The person's untouched status */
			untouched?: boolean | null;
			/** Whether this person is marked as a hot lead */
			hot_lead?: boolean | null;
			/** True if the person was auto-captured with only an email and has not yet been updated with full name details */
			partially_created?: boolean | null;
			/** The external source from where a person was imported */
			external_source?: string | null;
			counts?: {
				/** The number of emails sent to this person */
				emails_sent?: number | null;
				/** The number of unique emails viewed by this person */
				emails_viewed?: number | null;
				/** The number of unique emails clicked by this person */
				emails_clicked?: number | null;
				/** The number of unique emails replied to by this person */
				emails_replied_to?: number | null;
				/** The number of unique emails sent to this person that bounced */
				emails_bounced?: number | null;
				/** The number of calls logged to this person */
				calls?: number | null;
			} | null;
			/** Account that this person is associated to */
			account?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that is marked as the owner of this person */
			owner?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User that last contacted this person */
			last_contacted_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Import that this person was a part of */
			import?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Person stage that this person has set */
			person_stage?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence this person was most recently added to */
			most_recent_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Cadence of the last completed step this person */
			last_completed_step_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Last completed step of the cadence */
			last_completed_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The list of active cadences person is added to */
			cadences?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
		} | null;
	};
	'people.upsert': {
		data?: {
			/** The type of upsert. One of: create, update */
			upsert_type?: string | null;
			person?: {
				/** Person ID */
				id?: number | null;
				/** Datetime of when the person was created */
				created_at?: string | null;
				/** Datetime of when the person was last updated */
				updated_at?: string | null;
				/** Last datetime this person was contacted */
				last_contacted_at?: string | null;
				/** Last datetime this person replied to an email */
				last_replied_at?: string | null;
				/** First name */
				first_name?: string | null;
				/** Last name */
				last_name?: string | null;
				/** Either the full name or the email address. Use this when showing a person's name */
				display_name?: string | null;
				/** Email address */
				email_address?: string | null;
				/** Full email address with name */
				full_email_address?: string | null;
				/** Alternate email address */
				secondary_email_address?: string | null;
				/** Personal email address */
				personal_email_address?: string | null;
				/** Phone without formatting */
				phone?: string | null;
				/** Phone extension without formatting */
				phone_extension?: string | null;
				/** Home phone without formatting */
				home_phone?: string | null;
				/** Mobile phone without formatting */
				mobile_phone?: string | null;
				/** Linkedin URL */
				linkedin_url?: string | null;
				/** Job title */
				title?: string | null;
				/** City */
				city?: string | null;
				/** State */
				state?: string | null;
				/** Country */
				country?: string | null;
				/** Work location - city */
				work_city?: string | null;
				/** Work location - state */
				work_state?: string | null;
				/** Work location - country */
				work_country?: string | null;
				/** CRM url */
				crm_url?: string | null;
				/** CRM ID */
				crm_id?: string | null;
				/** Account CRM ID */
				account_crm_id?: string | null;
				/** CRM object type */
				crm_object_type?: string | null;
				/** Mapped owner field from your CRM */
				owner_crm_id?: string | null;
				/** Company name. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
				person_company_name?: string | null;
				/** Company website. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
				person_company_website?: string | null;
				/** Company industry. This property is specific to this person, unrelated to the company object. Updating the company object associated with this person is recommended */
				person_company_industry?: string | null;
				/** Whether or not this person has opted out of all communication. Setting this value to true prevents this person from being called, emailed, or added to a cadence in SalesLoft. If this person is currently in a cadence, they will be removed. */
				do_not_contact?: boolean | null;
				/** Whether this person's current email address has bounced */
				bouncing?: boolean | null;
				/** Time locale of the person */
				locale?: string | null;
				/** The locale's timezone offset from UTC in minutes */
				locale_utc_offset?: number | null;
				/** Whether this person is marked as a European Union Resident or not */
				eu_resident?: boolean | null;
				/** The website of this person */
				personal_website?: string | null;
				/** The twitter handle of this person */
				twitter_handle?: string | null;
				/** The type of the last touch to this person. Can be call, email, other */
				last_contacted_type?: string | null;
				/** The Job Seniority of a Person, must be one of director, executive, individual_contributor, manager, vice_president, unknown */
				job_seniority?: string | null;
				/** The Job Function of a Person */
				job_function?: string | null;
				/** Custom fields are defined by the user's team. Only fields with values are presented in the API. */
				custom_fields?: Record<string, SalesloftJsonValue> | null;
				/** All tags applied to this person */
				tags?: Array<string> | null;
				/** Specific methods of communication to prevent for this person. This will prevent individual execution of these communication types as well as automatically skip cadence steps of this communication type for this person in SalesLoft. Values currently accepted: call, email, message */
				contact_restrictions?: Array<string> | null;
				/** The person's success count. 1 if person has any active successes, 0 otherwise. */
				success_count?: number | null;
				/** Whether this person is starred by the current user */
				starred?: boolean | null;
				/** The person's untouched status */
				untouched?: boolean | null;
				/** Whether this person is marked as a hot lead */
				hot_lead?: boolean | null;
				/** True if the person was auto-captured with only an email and has not yet been updated with full name details */
				partially_created?: boolean | null;
				/** The external source from where a person was imported */
				external_source?: string | null;
				counts?: {
					/** The number of emails sent to this person */
					emails_sent?: number | null;
					/** The number of unique emails viewed by this person */
					emails_viewed?: number | null;
					/** The number of unique emails clicked by this person */
					emails_clicked?: number | null;
					/** The number of unique emails replied to by this person */
					emails_replied_to?: number | null;
					/** The number of unique emails sent to this person that bounced */
					emails_bounced?: number | null;
					/** The number of calls logged to this person */
					calls?: number | null;
				} | null;
				/** Account that this person is associated to */
				account?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** User that is marked as the owner of this person */
				owner?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** User that last contacted this person */
				last_contacted_by?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Import that this person was a part of */
				import?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Person stage that this person has set */
				person_stage?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Cadence this person was most recently added to */
				most_recent_cadence?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Cadence of the last completed step this person */
				last_completed_step_cadence?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** Last completed step of the cadence */
				last_completed_step?: {
					id?: number | null;
					_href?: string | null;
				} | null;
				/** The list of active cadences person is added to */
				cadences?: Array<{
					id?: number | null;
					_href?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'personStages.create': {
		data?: {
			/** ID of Person Stage */
			id?: number | null;
			/** Name of Person Stage */
			name?: string | null;
			/** Datetime of when the Person Stage was created */
			created_at?: string | null;
			/** Datetime of when the Person Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Person Stage order */
			order?: number | null;
			/** Flag signalizing whether the Person Stage is active */
			active?: boolean | null;
		} | null;
	};
	'personStages.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'personStages.get': {
		data?: {
			/** ID of Person Stage */
			id?: number | null;
			/** Name of Person Stage */
			name?: string | null;
			/** Datetime of when the Person Stage was created */
			created_at?: string | null;
			/** Datetime of when the Person Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Person Stage order */
			order?: number | null;
			/** Flag signalizing whether the Person Stage is active */
			active?: boolean | null;
		} | null;
	};
	'personStages.list': {
		data?: Array<{
			/** ID of Person Stage */
			id?: number | null;
			/** Name of Person Stage */
			name?: string | null;
			/** Datetime of when the Person Stage was created */
			created_at?: string | null;
			/** Datetime of when the Person Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Person Stage order */
			order?: number | null;
			/** Flag signalizing whether the Person Stage is active */
			active?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'personStages.update': {
		data?: {
			/** ID of Person Stage */
			id?: number | null;
			/** Name of Person Stage */
			name?: string | null;
			/** Datetime of when the Person Stage was created */
			created_at?: string | null;
			/** Datetime of when the Person Stage was last updated */
			updated_at?: string | null;
			/** Sortable value of Person Stage order */
			order?: number | null;
			/** Flag signalizing whether the Person Stage is active */
			active?: boolean | null;
		} | null;
	};
	'phoneNumberAssignments.get': {
		data?: {
			/** PhoneNumberAssignment ID */
			id?: number | null;
			/** The phone number associated with this assignment */
			number?: string | null;
			/** User associated with this phone number assignment */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'phoneNumberAssignments.list': {
		data?: Array<{
			/** PhoneNumberAssignment ID */
			id?: number | null;
			/** The phone number associated with this assignment */
			number?: string | null;
			/** User associated with this phone number assignment */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'phoneNumbers.getRecordingSettings': {
		data?: {
			/** Whether this phone number should record its calls by default */
			recording_default?: boolean | null;
			/** How many parties to record. Can be one of: none, both, one */
			parties_to_record?: string | null;
		} | null;
	};
	'phoneNumbers.listCallerIds': {
		data?: Array<{
			/** The name of the person calling */
			display_name?: string | null;
			/** The title of the person calling */
			title?: string | null;
			/** The account of the person calling */
			account_name?: string | null;
			/** The person calling */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'playRegistrations.create': {
		data?: {
			/** State of play registration, either 'draft' or 'enabled'. 'draft' means Play is only available to your team and Play can be updated as needed. 'enabled' means Play is available to all teams, and only certain properties of the Play (name, label, etc.) can be updated. */
			state?: string | null;
			/** Signal Type */
			signal_type?: string | null;
			/** Associated signal registration */
			signal_registration?: Record<string, SalesloftJsonValue> | null;
			/** User GUID of Play Registration owner */
			owner_user_guid?: string | null;
			/** Tenant ID of Play Registration owner */
			owner_tenant_id?: number | null;
			/** Localized mapping of the Play Registration's name, which is displayed as a title for the Play */
			name?: Record<string, SalesloftJsonValue> | null;
			/** Localized mapping of the Play Registration's label, which provides a short description used to explain the signal action combination */
			label?: Record<string, SalesloftJsonValue> | null;
			/** Associated integration */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** List of Play Indicators. Come from Signal Registration Indicators. An Indicator set by a Play must be a part of its Signal Registration i.e. if this Indicator is present, then that Play will execute. */
			indicators?: Array<string> | null;
			/** Play Identifier */
			identifier?: string | null;
			/** ID of Play Registration */
			id?: number | null;
			/** ISO8601 timestamp of when play registration was enabled */
			enabled_at?: string | null;
			/** Localized mapping of the Play Registration's description, which provides a more detailed description of the signal action combination */
			description?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when play registration was created */
			created_at?: string | null;
			/** Describe the Task that will get generated, when it will be due, and instructions/template provided to the seller at execution time. (If task_type is email, then you can optionally set an email_subject and email_body.) */
			attributes?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'playRegistrations.delete': {
		data?: {
			/** State of play registration, either 'draft' or 'enabled'. 'draft' means Play is only available to your team and Play can be updated as needed. 'enabled' means Play is available to all teams, and only certain properties of the Play (name, label, etc.) can be updated. */
			state?: string | null;
			/** Signal Type */
			signal_type?: string | null;
			/** Associated signal registration */
			signal_registration?: Record<string, SalesloftJsonValue> | null;
			/** User GUID of Play Registration owner */
			owner_user_guid?: string | null;
			/** Tenant ID of Play Registration owner */
			owner_tenant_id?: number | null;
			/** Localized mapping of the Play Registration's name, which is displayed as a title for the Play */
			name?: Record<string, SalesloftJsonValue> | null;
			/** Localized mapping of the Play Registration's label, which provides a short description used to explain the signal action combination */
			label?: Record<string, SalesloftJsonValue> | null;
			/** Associated integration */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** List of Play Indicators. Come from Signal Registration Indicators. An Indicator set by a Play must be a part of its Signal Registration i.e. if this Indicator is present, then that Play will execute. */
			indicators?: Array<string> | null;
			/** Play Identifier */
			identifier?: string | null;
			/** ID of Play Registration */
			id?: number | null;
			/** ISO8601 timestamp of when play registration was enabled */
			enabled_at?: string | null;
			/** Localized mapping of the Play Registration's description, which provides a more detailed description of the signal action combination */
			description?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when play registration was created */
			created_at?: string | null;
			/** Describe the Task that will get generated, when it will be due, and instructions/template provided to the seller at execution time. (If task_type is email, then you can optionally set an email_subject and email_body.) */
			attributes?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'playRegistrations.get': {
		data?: {
			/** State of play registration, either 'draft' or 'enabled'. 'draft' means Play is only available to your team and Play can be updated as needed. 'enabled' means Play is available to all teams, and only certain properties of the Play (name, label, etc.) can be updated. */
			state?: string | null;
			/** Signal Type */
			signal_type?: string | null;
			/** Associated signal registration */
			signal_registration?: Record<string, SalesloftJsonValue> | null;
			/** User GUID of Play Registration owner */
			owner_user_guid?: string | null;
			/** Tenant ID of Play Registration owner */
			owner_tenant_id?: number | null;
			/** Localized mapping of the Play Registration's name, which is displayed as a title for the Play */
			name?: Record<string, SalesloftJsonValue> | null;
			/** Localized mapping of the Play Registration's label, which provides a short description used to explain the signal action combination */
			label?: Record<string, SalesloftJsonValue> | null;
			/** Associated integration */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** List of Play Indicators. Come from Signal Registration Indicators. An Indicator set by a Play must be a part of its Signal Registration i.e. if this Indicator is present, then that Play will execute. */
			indicators?: Array<string> | null;
			/** Play Identifier */
			identifier?: string | null;
			/** ID of Play Registration */
			id?: number | null;
			/** ISO8601 timestamp of when play registration was enabled */
			enabled_at?: string | null;
			/** Localized mapping of the Play Registration's description, which provides a more detailed description of the signal action combination */
			description?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when play registration was created */
			created_at?: string | null;
			/** Describe the Task that will get generated, when it will be due, and instructions/template provided to the seller at execution time. (If task_type is email, then you can optionally set an email_subject and email_body.) */
			attributes?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'playRegistrations.list': {
		data?: Array<{
			/** State of play registration, either 'draft' or 'enabled'. 'draft' means Play is only available to your team and Play can be updated as needed. 'enabled' means Play is available to all teams, and only certain properties of the Play (name, label, etc.) can be updated. */
			state?: string | null;
			/** Signal Type */
			signal_type?: string | null;
			/** Associated signal registration */
			signal_registration?: Record<string, SalesloftJsonValue> | null;
			/** User GUID of Play Registration owner */
			owner_user_guid?: string | null;
			/** Tenant ID of Play Registration owner */
			owner_tenant_id?: number | null;
			/** Localized mapping of the Play Registration's name, which is displayed as a title for the Play */
			name?: Record<string, SalesloftJsonValue> | null;
			/** Localized mapping of the Play Registration's label, which provides a short description used to explain the signal action combination */
			label?: Record<string, SalesloftJsonValue> | null;
			/** Associated integration */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** List of Play Indicators. Come from Signal Registration Indicators. An Indicator set by a Play must be a part of its Signal Registration i.e. if this Indicator is present, then that Play will execute. */
			indicators?: Array<string> | null;
			/** Play Identifier */
			identifier?: string | null;
			/** ID of Play Registration */
			id?: number | null;
			/** ISO8601 timestamp of when play registration was enabled */
			enabled_at?: string | null;
			/** Localized mapping of the Play Registration's description, which provides a more detailed description of the signal action combination */
			description?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when play registration was created */
			created_at?: string | null;
			/** Describe the Task that will get generated, when it will be due, and instructions/template provided to the seller at execution time. (If task_type is email, then you can optionally set an email_subject and email_body.) */
			attributes?: Record<string, SalesloftJsonValue> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'playRegistrations.update': {
		data?: {
			/** State of play registration, either 'draft' or 'enabled'. 'draft' means Play is only available to your team and Play can be updated as needed. 'enabled' means Play is available to all teams, and only certain properties of the Play (name, label, etc.) can be updated. */
			state?: string | null;
			/** Signal Type */
			signal_type?: string | null;
			/** Associated signal registration */
			signal_registration?: Record<string, SalesloftJsonValue> | null;
			/** User GUID of Play Registration owner */
			owner_user_guid?: string | null;
			/** Tenant ID of Play Registration owner */
			owner_tenant_id?: number | null;
			/** Localized mapping of the Play Registration's name, which is displayed as a title for the Play */
			name?: Record<string, SalesloftJsonValue> | null;
			/** Localized mapping of the Play Registration's label, which provides a short description used to explain the signal action combination */
			label?: Record<string, SalesloftJsonValue> | null;
			/** Associated integration */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** List of Play Indicators. Come from Signal Registration Indicators. An Indicator set by a Play must be a part of its Signal Registration i.e. if this Indicator is present, then that Play will execute. */
			indicators?: Array<string> | null;
			/** Play Identifier */
			identifier?: string | null;
			/** ID of Play Registration */
			id?: number | null;
			/** ISO8601 timestamp of when play registration was enabled */
			enabled_at?: string | null;
			/** Localized mapping of the Play Registration's description, which provides a more detailed description of the signal action combination */
			description?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when play registration was created */
			created_at?: string | null;
			/** Describe the Task that will get generated, when it will be due, and instructions/template provided to the seller at execution time. (If task_type is email, then you can optionally set an email_subject and email_body.) */
			attributes?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'savedListViews.create': {
		data?: {
			/** ID of Ssaved list view */
			id?: number | null;
			/** Type of saved list view */
			view?: string | null;
			/** Name of saved list view */
			name?: string | null;
			/** List of set filters in saved list view */
			view_params?: Record<string, SalesloftJsonValue> | null;
			/** Whether the saved list view is the default view */
			is_default?: boolean | null;
			/** Whether the view is public to the team or not */
			shared?: boolean | null;
		} | null;
	};
	'savedListViews.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'savedListViews.get': {
		data?: {
			/** ID of Ssaved list view */
			id?: number | null;
			/** Type of saved list view */
			view?: string | null;
			/** Name of saved list view */
			name?: string | null;
			/** List of set filters in saved list view */
			view_params?: Record<string, SalesloftJsonValue> | null;
			/** Whether the saved list view is the default view */
			is_default?: boolean | null;
			/** Whether the view is public to the team or not */
			shared?: boolean | null;
		} | null;
	};
	'savedListViews.list': {
		data?: Array<{
			/** ID of Ssaved list view */
			id?: number | null;
			/** Type of saved list view */
			view?: string | null;
			/** Name of saved list view */
			name?: string | null;
			/** List of set filters in saved list view */
			view_params?: Record<string, SalesloftJsonValue> | null;
			/** Whether the saved list view is the default view */
			is_default?: boolean | null;
			/** Whether the view is public to the team or not */
			shared?: boolean | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'savedListViews.update': {
		data?: {
			/** ID of Ssaved list view */
			id?: number | null;
			/** Type of saved list view */
			view?: string | null;
			/** Name of saved list view */
			name?: string | null;
			/** List of set filters in saved list view */
			view_params?: Record<string, SalesloftJsonValue> | null;
			/** Whether the saved list view is the default view */
			is_default?: boolean | null;
			/** Whether the view is public to the team or not */
			shared?: boolean | null;
		} | null;
	};
	'signalRegistrations.create': {
		data?: {
			/** Signal registration type. */
			type?: string | null;
			/** Signal name. */
			signal_name?: string | null;
			/** User GUID of the Registration owner. */
			owner_user_guid?: string | null;
			/** Integration Slug linked to the signal registration. */
			integration_slug?: string | null;
			/** Integration linked to signal registration. */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** Array of signal indicators registrations. */
			indicators?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Registration ID. */
			id?: number | null;
			/** ISO8601 timestamp of when the registration was globally installed. */
			globally_installed_at?: string | null;
			/** Localized signal description. */
			description?: Record<string, SalesloftJsonValue> | null;
			/** JSON schema of the signal data. */
			data_shape?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when the signal registration was created. */
			created_at?: string | null;
			/** Array of possible attributions. */
			attribution?: Array<string> | null;
		} | null;
	};
	'signalRegistrations.delete': {
		data?: {
			/** Signal registration type. */
			type?: string | null;
			/** Signal name. */
			signal_name?: string | null;
			/** User GUID of the Registration owner. */
			owner_user_guid?: string | null;
			/** Integration Slug linked to the signal registration. */
			integration_slug?: string | null;
			/** Integration linked to signal registration. */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** Array of signal indicators registrations. */
			indicators?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Registration ID. */
			id?: number | null;
			/** ISO8601 timestamp of when the registration was globally installed. */
			globally_installed_at?: string | null;
			/** Localized signal description. */
			description?: Record<string, SalesloftJsonValue> | null;
			/** JSON schema of the signal data. */
			data_shape?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when the signal registration was created. */
			created_at?: string | null;
			/** Array of possible attributions. */
			attribution?: Array<string> | null;
		} | null;
	};
	'signalRegistrations.get': {
		data?: {
			/** Signal registration type. */
			type?: string | null;
			/** Signal name. */
			signal_name?: string | null;
			/** User GUID of the Registration owner. */
			owner_user_guid?: string | null;
			/** Integration Slug linked to the signal registration. */
			integration_slug?: string | null;
			/** Integration linked to signal registration. */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** Array of signal indicators registrations. */
			indicators?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Registration ID. */
			id?: number | null;
			/** ISO8601 timestamp of when the registration was globally installed. */
			globally_installed_at?: string | null;
			/** Localized signal description. */
			description?: Record<string, SalesloftJsonValue> | null;
			/** JSON schema of the signal data. */
			data_shape?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when the signal registration was created. */
			created_at?: string | null;
			/** Array of possible attributions. */
			attribution?: Array<string> | null;
		} | null;
	};
	'signalRegistrations.list': {
		data?: Array<{
			/** Signal registration type. */
			type?: string | null;
			/** Signal name. */
			signal_name?: string | null;
			/** User GUID of the Registration owner. */
			owner_user_guid?: string | null;
			/** Integration Slug linked to the signal registration. */
			integration_slug?: string | null;
			/** Integration linked to signal registration. */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** Array of signal indicators registrations. */
			indicators?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Registration ID. */
			id?: number | null;
			/** ISO8601 timestamp of when the registration was globally installed. */
			globally_installed_at?: string | null;
			/** Localized signal description. */
			description?: Record<string, SalesloftJsonValue> | null;
			/** JSON schema of the signal data. */
			data_shape?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when the signal registration was created. */
			created_at?: string | null;
			/** Array of possible attributions. */
			attribution?: Array<string> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'signalRegistrations.update': {
		data?: {
			/** Signal registration type. */
			type?: string | null;
			/** Signal name. */
			signal_name?: string | null;
			/** User GUID of the Registration owner. */
			owner_user_guid?: string | null;
			/** Integration Slug linked to the signal registration. */
			integration_slug?: string | null;
			/** Integration linked to signal registration. */
			integration?: Record<string, SalesloftJsonValue> | null;
			/** Array of signal indicators registrations. */
			indicators?: Array<Record<string, SalesloftJsonValue>> | null;
			/** Registration ID. */
			id?: number | null;
			/** ISO8601 timestamp of when the registration was globally installed. */
			globally_installed_at?: string | null;
			/** Localized signal description. */
			description?: Record<string, SalesloftJsonValue> | null;
			/** JSON schema of the signal data. */
			data_shape?: Record<string, SalesloftJsonValue> | null;
			/** ISO8601 timestamp of when the signal registration was created. */
			created_at?: string | null;
			/** Array of possible attributions. */
			attribution?: Array<string> | null;
		} | null;
	};
	'signals.create': {
		data?: {
			/** The signal type. */
			type?: string | null;
			/** Who the signal is about, e.g. {"person_id": 1}. */
			attribution?: Record<string, SalesloftJsonValue> | null;
			broadcast_notification?: boolean | null;
			/** The data sent with the signal, shaped by its registration. */
			data?: Record<string, SalesloftJsonValue> | null;
			/** The rendered signal description per locale. */
			description?: Record<string, string> | null;
			idempotency_key?: string | null;
			indicators?: Array<{
				key?: string | null;
				/** Text per locale, e.g. {"en-us": "..."}. */
				description?: Record<string, string> | null;
				metadata?: Record<string, SalesloftJsonValue> | null;
			}> | null;
			/** The integration that sent the signal. */
			integration?: {
				_href?: string | null;
				id?: number | null;
			} | null;
			/** The signal registration it matched. */
			registration?: {
				_href?: string | null;
				id?: number | null;
			} | null;
			/** When the event happened (ISO 8601). */
			occurred_at?: string | null;
			/** When Salesloft received the signal. */
			received_at?: string | null;
			urgency?: string | null;
		} | null;
	};
	'steps.get': {
		data?: {
			/** ID of Step */
			id?: number | null;
			/** Datetime of when the Step was created */
			created_at?: string | null;
			/** Datetime of when the Step was last updated */
			updated_at?: string | null;
			/** Whether this step is currently active */
			disabled?: boolean | null;
			/** The type of the action scheduled by this step. Valid types are: email, phone, integration, other. New types may be added in the future. */
			type?: string | null;
			/** Name of the step */
			name?: string | null;
			/** Display name of the step */
			display_name?: string | null;
			/** Day this step is associated with up */
			day?: number | null;
			/** The number of the step for this day */
			step_number?: number | null;
			/** Whether this step is a multitouch cadence step */
			multitouch_enabled?: boolean | null;
			/** ID of the step group this step belongs to */
			step_group_id?: number | null;
			/** The settings of the step that are specific to its type. The keys differ per step type, see the step endpoints for the settings each type accepts. */
			type_settings?: Record<string, SalesloftJsonValue> | null;
			/** Details pertaining to the specific step type */
			details?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence of the step */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'steps.list': {
		data?: Array<{
			/** ID of Step */
			id?: number | null;
			/** Datetime of when the Step was created */
			created_at?: string | null;
			/** Datetime of when the Step was last updated */
			updated_at?: string | null;
			/** Whether this step is currently active */
			disabled?: boolean | null;
			/** The type of the action scheduled by this step. Valid types are: email, phone, integration, other. New types may be added in the future. */
			type?: string | null;
			/** Name of the step */
			name?: string | null;
			/** Display name of the step */
			display_name?: string | null;
			/** Day this step is associated with up */
			day?: number | null;
			/** The number of the step for this day */
			step_number?: number | null;
			/** Whether this step is a multitouch cadence step */
			multitouch_enabled?: boolean | null;
			/** ID of the step group this step belongs to */
			step_group_id?: number | null;
			/** The settings of the step that are specific to its type. The keys differ per step type, see the step endpoints for the settings each type accepts. */
			type_settings?: Record<string, SalesloftJsonValue> | null;
			/** Details pertaining to the specific step type */
			details?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The cadence of the step */
			cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'successes.list': {
		data?: Array<{
			/** ID of success */
			id?: number | null;
			/** Datetime of when the success was created */
			created_at?: string | null;
			/** Datetime of when the success was last updated */
			updated_at?: string | null;
			/** Datetime of when the success was recorded */
			succeeded_at?: string | null;
			/** Datetime of when this person was first worked, leading up to the success */
			success_window_started_at?: string | null;
			/** User that created this success */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The person who a success occurred on */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The email that was most recently sent to this person before the success */
			latest_email?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The call that was most recently made to this person before the success */
			latest_call?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The action that was most recently completed on this person before the success */
			latest_action?: {
				id?: number | null;
			} | null;
			/** The cadence with the action that was most recently completed on this person before the success */
			latest_cadence?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The step of the cadence's action that was most recently completed on this person before the success */
			latest_step?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			counts?: {
				/** The total number of emails made in this success window */
				total_emails?: number | null;
				/** The total number of calls made in this success window */
				total_calls?: number | null;
				/** The total number of other touches made in this success window */
				total_other_touches?: number | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'tags.list': {
		data?: Array<{
			/** ID of Tag */
			id?: number | null;
			/** Name of the tag */
			name?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'tasks.bulkReschedule': {
		data?: {
			/** The number of tasks scheduled for rescheduling */
			tasks_count?: number | null;
			/** The new due date for the tasks */
			new_due_date?: string | null;
		} | null;
	};
	'tasks.counts': {
		data?: {
			/** Number of tasks with type :call */
			call?: number | null;
			/** Number of tasks with type :email */
			email?: number | null;
			/** Number of tasks with type :general */
			general?: number | null;
			/** Number of tasks with type :integration */
			integration?: number | null;
			/** Number of tasks of non-basic types */
			other?: number | null;
			/** Number of all tasks */
			total?: number | null;
			/** Number of tasks for each custom type. Provided as key-value pairs in the form of an object */
			custom?: Record<string, SalesloftJsonValue> | null;
		} | null;
	};
	'tasks.create': {
		data?: {
			/** ID of Task */
			id?: number | null;
			/** Datetime of when the Task was created */
			created_at?: string | null;
			/** Datetime of when the Task was last updated */
			updated_at?: string | null;
			/** A description of the task recorded for person at completion time */
			description?: string | null;
			/** Date of when the Task is due, ISO-8601 date format required */
			due_date?: string | null;
			/** Datetime of when the Task is due, can be null. ISO-8601 datetime format required */
			due_at?: string | null;
			/** Subject line of the task */
			subject?: string | null;
			/** The state of the task. Valid states are: scheduled, completed */
			current_state?: string | null;
			/** The person to be contacted */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The opportunity associated with task */
			opportunity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who is assigned the task */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who created the task */
			created_by_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The type of the task. Valid types are: call, email, general */
			task_type?: string | null;
			/** Datetime of when the user will be reminded of the task, ISO-8601 datetime format required */
			remind_at?: string | null;
			/** Datetime of when the the task will expire, ISO-8601 datetime format required */
			expires_after?: string | null;
			/** Datetime of when the task was completed, ISO-8601 datetime format required */
			completed_at?: string | null;
			/** User who completed the task */
			completed_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'tasks.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': {
		data?: {
			/** ID of Task */
			id?: number | null;
			/** Datetime of when the Task was created */
			created_at?: string | null;
			/** Datetime of when the Task was last updated */
			updated_at?: string | null;
			/** A description of the task recorded for person at completion time */
			description?: string | null;
			/** Date of when the Task is due, ISO-8601 date format required */
			due_date?: string | null;
			/** Datetime of when the Task is due, can be null. ISO-8601 datetime format required */
			due_at?: string | null;
			/** Subject line of the task */
			subject?: string | null;
			/** The state of the task. Valid states are: scheduled, completed */
			current_state?: string | null;
			/** The person to be contacted */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The opportunity associated with task */
			opportunity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who is assigned the task */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who created the task */
			created_by_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The type of the task. Valid types are: call, email, general */
			task_type?: string | null;
			/** Datetime of when the user will be reminded of the task, ISO-8601 datetime format required */
			remind_at?: string | null;
			/** Datetime of when the the task will expire, ISO-8601 datetime format required */
			expires_after?: string | null;
			/** Datetime of when the task was completed, ISO-8601 datetime format required */
			completed_at?: string | null;
			/** User who completed the task */
			completed_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'tasks.list': {
		data?: Array<{
			/** ID of Task */
			id?: number | null;
			/** Datetime of when the Task was created */
			created_at?: string | null;
			/** Datetime of when the Task was last updated */
			updated_at?: string | null;
			/** A description of the task recorded for person at completion time */
			description?: string | null;
			/** Date of when the Task is due, ISO-8601 date format required */
			due_date?: string | null;
			/** Datetime of when the Task is due, can be null. ISO-8601 datetime format required */
			due_at?: string | null;
			/** Subject line of the task */
			subject?: string | null;
			/** The state of the task. Valid states are: scheduled, completed */
			current_state?: string | null;
			/** The person to be contacted */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The opportunity associated with task */
			opportunity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who is assigned the task */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who created the task */
			created_by_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The type of the task. Valid types are: call, email, general */
			task_type?: string | null;
			/** Datetime of when the user will be reminded of the task, ISO-8601 datetime format required */
			remind_at?: string | null;
			/** Datetime of when the the task will expire, ISO-8601 datetime format required */
			expires_after?: string | null;
			/** Datetime of when the task was completed, ISO-8601 datetime format required */
			completed_at?: string | null;
			/** User who completed the task */
			completed_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'tasks.update': {
		data?: {
			/** ID of Task */
			id?: number | null;
			/** Datetime of when the Task was created */
			created_at?: string | null;
			/** Datetime of when the Task was last updated */
			updated_at?: string | null;
			/** A description of the task recorded for person at completion time */
			description?: string | null;
			/** Date of when the Task is due, ISO-8601 date format required */
			due_date?: string | null;
			/** Datetime of when the Task is due, can be null. ISO-8601 datetime format required */
			due_at?: string | null;
			/** Subject line of the task */
			subject?: string | null;
			/** The state of the task. Valid states are: scheduled, completed */
			current_state?: string | null;
			/** The person to be contacted */
			person?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The opportunity associated with task */
			opportunity?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who is assigned the task */
			user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** User who created the task */
			created_by_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** The type of the task. Valid types are: call, email, general */
			task_type?: string | null;
			/** Datetime of when the user will be reminded of the task, ISO-8601 datetime format required */
			remind_at?: string | null;
			/** Datetime of when the the task will expire, ISO-8601 datetime format required */
			expires_after?: string | null;
			/** Datetime of when the task was completed, ISO-8601 datetime format required */
			completed_at?: string | null;
			/** User who completed the task */
			completed_by?: {
				id?: number | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'team.get': {
		data?: {
			/** Team ID */
			id?: number | null;
			/** Team name */
			name?: string | null;
			/** Datetime of when the team was created */
			created_at?: string | null;
			/** Datetime of when the team was last updated */
			updated_at?: string | null;
			/** Visibility setting for resources across the team. Possible values are: group_public, all_public. When the value is group_public, certain resources will only be visible to members of the same group. When the value is all_public, all resources are visible to all users on this team. */
			group_privacy_setting?: string | null;
			/** The default visibility of resources on the team, in the UI only. The API does not utilize this default. Possible values are: public, private. */
			team_visibility_default?: string | null;
			/** Plan type of the team, Possible values are: group, professional, enterprise */
			plan?: string | null;
			/** Add on features for this team */
			plan_features?: Record<string, SalesloftJsonValue> | null;
			/** Count of seats that this team has licensed */
			license_limit?: number | null;
			/** Whether this team has local dial enabled */
			local_dial_enabled?: boolean | null;
			/** Whether calls will record by default */
			record_by_default?: boolean | null;
			/** Whether all call recording is disabled */
			call_recording_disabled?: boolean | null;
			/** Daily email limit for each member on the team */
			email_daily_limit?: number | null;
			/** The team default for click tracking when composing emails */
			click_tracking_default?: boolean | null;
			/** Whether team members are allowed to have automated email steps */
			allow_automated_email_steps?: boolean | null;
			/** The domain click and open tracking will be proxied through */
			custom_tracking_domain?: string | null;
			/** Whether team members are required to mark disposition at the end of calls */
			dispositions_required?: boolean | null;
			/** Whether team members are required to log sentiments */
			sentiments_required?: boolean | null;
			/** Indicates if the team has been deactivated */
			deactivated?: boolean | null;
		} | null;
	};
	'teamTemplateAttachments.list': {
		data?: Array<{
			/** ID of team template attachment association */
			id?: number | null;
			/** ID of the team template attachment */
			attachment_id?: number | null;
			/** Details pertaining to the specific team template */
			team_template?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Name of the attachment */
			name?: string | null;
			/** Download url of the attachment */
			download_url?: string | null;
			/** The size of the attachment */
			attachment_file_size?: number | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'teamTemplates.create': {
		data?: {
			/** ID of team template */
			id?: string | null;
			/** Title of the team template */
			title?: string | null;
			/** Subject of the team template */
			subject?: string | null;
			/** Body of the team template */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the team template */
			body_preview?: string | null;
			/** Datetime of when the team template was created */
			created_at?: string | null;
			/** Datetime of when the team template was last updated */
			updated_at?: string | null;
			/** Datetime of when the team template was last used */
			last_used_at?: string | null;
			/** Datetime of when the team template was archived, if archived */
			archived_at?: string | null;
			/** Datetime of when the team template was last modified */
			last_modified_at?: string | null;
			/** Whether open tracking is enabled for this team template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this team template */
			click_tracking_enabled?: boolean | null;
			counts?: {
				/** The number of times the team template was sent out */
				sent_emails?: number | null;
				/** The number of times the team template was opened */
				views?: number | null;
				/** The number of times links in the team template were clicked */
				clicks?: number | null;
				/** The number of replies the team template received */
				replies?: number | null;
				/** The number of bounces the team template received */
				bounces?: number | null;
			} | null;
			/** User that last modified this team template */
			last_modified_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this team template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** The email template ID created for the owner account, if requested */
			owner_email_template_id?: number | null;
			/** Links to attachments resource for this template */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this team template */
			tags?: Array<string> | null;
		} | null;
	};
	'teamTemplates.get': {
		data?: {
			/** ID of team template */
			id?: string | null;
			/** Title of the team template */
			title?: string | null;
			/** Subject of the team template */
			subject?: string | null;
			/** Body of the team template */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the team template */
			body_preview?: string | null;
			/** Datetime of when the team template was created */
			created_at?: string | null;
			/** Datetime of when the team template was last updated */
			updated_at?: string | null;
			/** Datetime of when the team template was last used */
			last_used_at?: string | null;
			/** Datetime of when the team template was archived, if archived */
			archived_at?: string | null;
			/** Datetime of when the team template was last modified */
			last_modified_at?: string | null;
			/** Whether open tracking is enabled for this team template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this team template */
			click_tracking_enabled?: boolean | null;
			counts?: {
				/** The number of times the team template was sent out */
				sent_emails?: number | null;
				/** The number of times the team template was opened */
				views?: number | null;
				/** The number of times links in the team template were clicked */
				clicks?: number | null;
				/** The number of replies the team template received */
				replies?: number | null;
				/** The number of bounces the team template received */
				bounces?: number | null;
			} | null;
			/** User that last modified this team template */
			last_modified_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this team template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** The email template ID created for the owner account, if requested */
			owner_email_template_id?: number | null;
			/** Links to attachments resource for this template */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this team template */
			tags?: Array<string> | null;
		} | null;
	};
	'teamTemplates.list': {
		data?: Array<{
			/** ID of team template */
			id?: string | null;
			/** Title of the team template */
			title?: string | null;
			/** Subject of the team template */
			subject?: string | null;
			/** Body of the team template */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the team template */
			body_preview?: string | null;
			/** Datetime of when the team template was created */
			created_at?: string | null;
			/** Datetime of when the team template was last updated */
			updated_at?: string | null;
			/** Datetime of when the team template was last used */
			last_used_at?: string | null;
			/** Datetime of when the team template was archived, if archived */
			archived_at?: string | null;
			/** Datetime of when the team template was last modified */
			last_modified_at?: string | null;
			/** Whether open tracking is enabled for this team template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this team template */
			click_tracking_enabled?: boolean | null;
			counts?: {
				/** The number of times the team template was sent out */
				sent_emails?: number | null;
				/** The number of times the team template was opened */
				views?: number | null;
				/** The number of times links in the team template were clicked */
				clicks?: number | null;
				/** The number of replies the team template received */
				replies?: number | null;
				/** The number of bounces the team template received */
				bounces?: number | null;
			} | null;
			/** User that last modified this team template */
			last_modified_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this team template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** The email template ID created for the owner account, if requested */
			owner_email_template_id?: number | null;
			/** Links to attachments resource for this template */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this team template */
			tags?: Array<string> | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'teamTemplates.update': {
		data?: {
			/** ID of team template */
			id?: string | null;
			/** Title of the team template */
			title?: string | null;
			/** Subject of the team template */
			subject?: string | null;
			/** Body of the team template */
			body?: string | null;
			/** A plain text version of the first 100 characters of the body of the team template */
			body_preview?: string | null;
			/** Datetime of when the team template was created */
			created_at?: string | null;
			/** Datetime of when the team template was last updated */
			updated_at?: string | null;
			/** Datetime of when the team template was last used */
			last_used_at?: string | null;
			/** Datetime of when the team template was archived, if archived */
			archived_at?: string | null;
			/** Datetime of when the team template was last modified */
			last_modified_at?: string | null;
			/** Whether open tracking is enabled for this team template */
			open_tracking_enabled?: boolean | null;
			/** Whether click tracking is enabled for this team template */
			click_tracking_enabled?: boolean | null;
			counts?: {
				/** The number of times the team template was sent out */
				sent_emails?: number | null;
				/** The number of times the team template was opened */
				views?: number | null;
				/** The number of times links in the team template were clicked */
				clicks?: number | null;
				/** The number of replies the team template received */
				replies?: number | null;
				/** The number of bounces the team template received */
				bounces?: number | null;
			} | null;
			/** User that last modified this team template */
			last_modified_user?: {
				id?: number | null;
				_href?: string | null;
			} | null;
			/** Groups to which this team template is assigned, if any */
			groups?: Array<{
				id?: number | null;
				_href?: string | null;
			}> | null;
			/** The email template ID created for the owner account, if requested */
			owner_email_template_id?: number | null;
			/** Links to attachments resource for this template */
			_links?: Record<string, SalesloftJsonValue> | null;
			/** All tags applied to this team template */
			tags?: Array<string> | null;
		} | null;
	};
	'transcriptions.get': {
		data?: {
			/** Transcription Id */
			id?: string | null;
			/** The text's BCP-47 language code, such as "en-US" or "sr-Latn". Reference: http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. */
			language_code?: string | null;
			/** Date transcription was created */
			created_at?: string | null;
			/** Date transcription was last updated */
			updated_at?: string | null;
			/** Reference to the Conversation */
			conversation?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription sentences */
			transcription_sentences?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription artifact */
			transcription_artifact?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'transcriptions.getArtifact': {
		data?: {
			/** Transcription Id */
			id?: string | null;
			/** The text's BCP-47 language code, such as "en-US" or "sr-Latn". Reference: http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. */
			language_code?: string | null;
			/** Signed Url to transcription artifact */
			url?: string | null;
			/** Content type of transcription file */
			content_type?: string | null;
			/** Date transcription was created */
			created_at?: string | null;
			/** Date transcription was last updated */
			updated_at?: string | null;
			/** Reference to the Conversation */
			conversation?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		} | null;
	};
	'transcriptions.list': {
		data?: Array<{
			/** Transcription Id */
			id?: string | null;
			/** The text's BCP-47 language code, such as "en-US" or "sr-Latn". Reference: http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. */
			language_code?: string | null;
			/** Date transcription was created */
			created_at?: string | null;
			/** Date transcription was last updated */
			updated_at?: string | null;
			/** Reference to the Conversation */
			conversation?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription sentences */
			transcription_sentences?: {
				id?: string | null;
				_href?: string | null;
			} | null;
			/** Reference to the transcription artifact */
			transcription_artifact?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'transcriptions.listSentences': {
		data?: Array<{
			/** Transcription id */
			id?: string | null;
			/** Sentence start time */
			start_time?: number | null;
			/** Sentence end time */
			end_time?: number | null;
			/** Sentence order number */
			order_number?: number | null;
			/** Attendee id */
			recording_attendee_id?: Record<string, SalesloftJsonValue> | null;
			/** Sentence text */
			text?: string | null;
			/** Reference to the Conversation */
			conversation?: {
				id?: string | null;
				_href?: string | null;
			} | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'users.get': {
		data?: {
			/** User ID */
			id?: number | null;
			/** Globally unique user ID. New endpoints will explicitly accept this over id */
			guid?: string | null;
			/** Display name of user */
			name?: string | null;
			/** Email address provided to accounts.salesloft.com */
			email?: string | null;
		} | null;
	};
	'users.list': {
		data?: Array<{
			/** User ID */
			id?: number | null;
			/** Globally unique user ID. New endpoints will explicitly accept this over id */
			guid?: string | null;
			/** Display name of user */
			name?: string | null;
			/** Email address provided to accounts.salesloft.com */
			email?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'users.update': {
		data?: {
			/** User ID */
			id?: number | null;
			/** Globally unique user ID. New endpoints will explicitly accept this over id */
			guid?: string | null;
			/** Display name of user */
			name?: string | null;
			/** Email address provided to accounts.salesloft.com */
			email?: string | null;
		} | null;
	};
	'webhookSubscriptions.create': {
		data?: {
			/** UUID of the user the token is associated with */
			user_guid?: string | null;
			/** ID for the tenant to which user is assigned */
			tenant_id?: number | null;
			/** ID for the Webhook Subscription */
			id?: number | null;
			/** Type of event the subscription is for */
			event_type?: string | null;
			/** Is the Webhook Subscription enabled or not */
			enabled?: boolean | null;
			/** URL for your callback handler */
			callback_url?: string | null;
		} | null;
	};
	'webhookSubscriptions.delete': {
		/** Salesloft accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': {
		data?: {
			/** UUID of the user the token is associated with */
			user_guid?: string | null;
			/** ID for the tenant to which user is assigned */
			tenant_id?: number | null;
			/** ID for the Webhook Subscription */
			id?: number | null;
			/** Type of event the subscription is for */
			event_type?: string | null;
			/** Is the Webhook Subscription enabled or not */
			enabled?: boolean | null;
			/** URL for your callback handler */
			callback_url?: string | null;
		} | null;
	};
	'webhookSubscriptions.list': {
		data?: Array<{
			/** UUID of the user the token is associated with */
			user_guid?: string | null;
			/** ID for the tenant to which user is assigned */
			tenant_id?: number | null;
			/** ID for the Webhook Subscription */
			id?: number | null;
			/** Type of event the subscription is for */
			event_type?: string | null;
			/** Is the Webhook Subscription enabled or not */
			enabled?: boolean | null;
			/** URL for your callback handler */
			callback_url?: string | null;
		}> | null;
		/** Filters, page and sort the answer used (filtering-paging-sorting). */
		metadata?: {
			/** The filters applied, by name. */
			filtering?: Record<string, SalesloftJsonValue> | null;
			paging?: {
				per_page?: number | null;
				current_page?: number | null;
				next_page?: number | null;
				prev_page?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_pages?: number | null;
				/** Only with `include_paging_counts=true`. */
				total_count?: number | null;
			} | null;
			sorting?: {
				sort_by?: string | null;
				sort_direction?: string | null;
			} | null;
		} | null;
	};
	'webhookSubscriptions.update': {
		data?: {
			/** UUID of the user the token is associated with */
			user_guid?: string | null;
			/** ID for the tenant to which user is assigned */
			tenant_id?: number | null;
			/** ID for the Webhook Subscription */
			id?: number | null;
			/** Type of event the subscription is for */
			event_type?: string | null;
			/** Is the Webhook Subscription enabled or not */
			enabled?: boolean | null;
			/** URL for your callback handler */
			callback_url?: string | null;
		} | null;
	};
};
